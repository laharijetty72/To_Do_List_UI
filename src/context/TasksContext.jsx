import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { getTasks, addTask as addTaskToStorage, deleteTask as deleteTaskFromStorage } from '../utils/storage';
import { filterTasksByStatus, paginateTasks, getTotalPages, getTaskStats } from '../utils/taskHelpers';

const TasksContext = createContext();

export const useTasks = () => {
    const context = useContext(TasksContext);
    if (!context) {
        throw new Error('useTasks must be used within a TasksProvider');
    }
    return context;
};

export const TasksProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);
    const [activeFilter, setActiveFilter] = useState('pending');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(15);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    useEffect(() => {
        const loadTasks = async () => {
            setIsLoading(true);
            try {
                const response = await fetch('https://dummyjson.com/todos?limit=0');
                const data = await response.json();

                const mappedTasks = data.todos.map(item => ({
                    ...item,
                    status: item.completed ? 'completed' : 'pending',
                    title: item.todo,
                    priority: 'medium',
                    serialNumber: item.id
                }));

                setTasks(mappedTasks);
            } catch (error) {
                console.error('Failed to fetch todos:', error);
                setTasks([]);
            } finally {
                setIsLoading(false);
            }
        };

        loadTasks();
    }, []);
    const filteredTasks = useMemo(() => {
        let filtered = filterTasksByStatus(tasks, activeFilter);

        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            filtered = filtered.filter(task =>
                task.todo.toLowerCase().includes(lowerQuery) ||
                task.userId.toString().includes(lowerQuery)
            );
        }

        return filtered;
    }, [tasks, activeFilter, searchQuery]);

    const totalPages = useMemo(() => {
        return getTotalPages(filteredTasks, pageSize);
    }, [filteredTasks, pageSize]);

    const paginatedTasks = useMemo(() => {
        return paginateTasks(filteredTasks, currentPage, pageSize);
    }, [filteredTasks, currentPage, pageSize]);

    const stats = useMemo(() => {
        return getTaskStats(tasks);
    }, [tasks]);
    const handleFilterChange = (filter) => {
        setActiveFilter(filter);
        setCurrentPage(1);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleAddTask = async (taskData) => {
        try {
            const response = await fetch('https://dummyjson.com/todos/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    todo: taskData.title,
                    completed: false,
                    userId: 5, // Default for testing
                })
            });
            const data = await response.json();

            const newTask = {
                ...data,
                status: 'pending',
                title: data.todo,
                priority: taskData.priority || 'medium', // Use passed priority or default
                id: data.id // API id
            };

            setTasks(prev => [newTask, ...prev]);

            if (newTask.status !== activeFilter) {
                setActiveFilter(newTask.status);
                setCurrentPage(1);
            }
        } catch (error) {
            console.error("Failed to add task", error);
        }
    };

    const handleDeleteTask = async (taskId) => {
        try {
            const previousTasks = [...tasks];
            setTasks(tasks.filter(t => t.id !== taskId));

            const response = await fetch(`https://dummyjson.com/todos/${taskId}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Failed to delete');
            }
            const newFilteredTasks = filterTasksByStatus(tasks.filter(t => t.id !== taskId), activeFilter);
            const newTotalPages = getTotalPages(newFilteredTasks, pageSize);
            if (currentPage > newTotalPages && newTotalPages > 0) {
                setCurrentPage(newTotalPages);
            }

        } catch (error) {
            console.error("Failed to delete", error);
        }
    };

    const handleUpdateTask = async (taskId, updatedData) => {
        try {
            setTasks(prev => prev.map(task =>
                task.id === taskId ? { ...task, ...updatedData } : task
            ));

            if (selectedTask && selectedTask.id === taskId) {
                setSelectedTask(prev => ({ ...prev, ...updatedData }));
            }

            await fetch(`https://dummyjson.com/todos/${taskId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    todo: updatedData.todo,
                    completed: updatedData.completed,
                    userId: updatedData.userId
                })
            });
        } catch (error) {
            console.error('Failed to update task:', error);
        }
    };

    const handleToggleStatus = (taskId, currentStatus) => {
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            handleUpdateTask(taskId, {
                ...task,
                completed: !task.completed,
                status: !task.completed ? 'completed' : 'pending'
            });
        }
    };

    const value = {
        tasks,
        activeFilter,
        currentPage,
        pageSize,
        searchQuery,
        isLoading,
        filteredTasks,
        totalPages,
        paginatedTasks,
        stats,
        isAddModalOpen,
        isDetailModalOpen,
        selectedTask,
        setPageSize,
        setSearchQuery,
        setIsAddModalOpen,
        setIsDetailModalOpen,
        setSelectedTask,
        handleFilterChange,
        handlePageChange,
        handleAddTask,
        handleDeleteTask,
        handleUpdateTask,
        handleToggleStatus
    };

    return (
        <TasksContext.Provider value={value}>
            {children}
        </TasksContext.Provider>
    );
};
