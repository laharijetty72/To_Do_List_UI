import React, { useEffect } from 'react';
import FilterTabs from './components/FilterTabs';
import TaskTable from './components/TaskTable';
import Pagination from './components/Pagination';
import AddTaskModal from './components/AddTaskModal';
import TaskDetailModal from './components/TaskDetailModal';
import { useTasks } from './context/TasksContext';
import './index.css';

function App() {
  const {
    activeFilter,
    filteredTasks, // Use pre-calculated filtered tasks
    paginatedTasks, // Use pre-calculated paginated tasks
    totalPages,
    currentPage,
    searchQuery,
    isLoading,
    stats,
    pageSize,
    setPageSize,
    setSearchQuery,
    handleFilterChange,
    handlePageChange,
    handleAddTask,
    handleDeleteTask,
    handleUpdateTask,
    handleToggleStatus,
    isAddModalOpen,
    setIsAddModalOpen,
    isDetailModalOpen,
    setIsDetailModalOpen,
    selectedTask,
    setSelectedTask,
  } = useTasks();

  const handleViewTask = (task) => {
    setSelectedTask(task);
    setIsDetailModalOpen(true);
  };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);


  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>Task Manager</h1>
        </div>
      </header>

      <main className="container">
        <div className="flex-between mb-xl">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <FilterTabs
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
              stats={stats}
            />

            <div className="search-container" style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input"
                style={{
                  padding: '0.5rem 1rem 0.5rem 2rem',
                  borderRadius: '20px',
                  border: '1px solid var(--color-border)',
                  width: '200px'
                }}
              />
              <span style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
            </div>

            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
              }}
              className="form-select"
              style={{
                padding: '0.5rem',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                cursor: 'pointer'
              }}
            >
              <option value={15}>15 per page</option>
              <option value={30}>30 per page</option>
              <option value={50}>50 per page</option>
              <option value={100}>100 per page</option>
            </select>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => setIsAddModalOpen(true)}
          >
            <span>+</span>
            <span>Add To-Do</span>
          </button>
        </div>

        <TaskTable
          tasks={paginatedTasks}
          onViewTask={handleViewTask}
          onToggleStatus={handleToggleStatus}
          isLoading={isLoading}
        />

        {!isLoading && filteredTasks.length > pageSize && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </main>

      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddTask}
      />

      <TaskDetailModal
        isOpen={isDetailModalOpen}
        task={selectedTask}
        onClose={() => setIsDetailModalOpen(false)}
        onDelete={handleDeleteTask}
        onUpdate={handleUpdateTask}
      />
    </div>
  );
}

export default App;
