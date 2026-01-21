export const filterTasksByStatus = (tasks, status) => {
    if (status === 'all') {
        return tasks;
    }
    return tasks.filter(task => task.status === status);
};

export const paginateTasks = (tasks, page, pageSize = 10) => {
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return tasks.slice(startIndex, endIndex);
};

export const getTotalPages = (tasks, pageSize = 10) => {
    return Math.ceil(tasks.length / pageSize);
};

export const getTaskById = (tasks, id) => {
    return tasks.find(task => task.id === id);
};

export const validateTask = (task) => {
    const errors = {};

    if (!task.title || task.title.trim() === '') {
        errors.title = 'Title is required';
    }

    if (task.title && task.title.length > 200) {
        errors.title = 'Title must be less than 200 characters';
    }

    if (!task.status || !['pending', 'completed'].includes(task.status)) {
        errors.status = 'Valid status is required';
    }

    if (!task.priority || !['low', 'medium', 'high'].includes(task.priority)) {
        errors.priority = 'Valid priority is required';
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};

export const sortTasks = (tasks, sortBy = 'serialNumber', order = 'asc') => {
    return [...tasks].sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];

        if (sortBy === 'createdAt') {
            aValue = new Date(aValue);
            bValue = new Date(bValue);
        }

        if (order === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });
};

export const getTaskStats = (tasks) => {
    return {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'completed').length,
        pending: tasks.filter(t => t.status === 'pending').length,
        highPriority: tasks.filter(t => t.priority === 'high').length,
        mediumPriority: tasks.filter(t => t.priority === 'medium').length,
        lowPriority: tasks.filter(t => t.priority === 'low').length,
    };
};
