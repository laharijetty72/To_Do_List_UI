const STORAGE_KEY = 'todo_app_tasks';

export const generateId = () => {
  return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const getTasks = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    return [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

export const addTask = (taskData) => {
  const tasks = getTasks();
  const newTask = {
    id: generateId(),
    serialNumber: tasks.length + 1,
    ...taskData,
    createdAt: new Date().toISOString(),
  };
  const updatedTasks = [...tasks, newTask];
  saveTasks(updatedTasks);
  return newTask;
};

export const updateTask = (taskId, updates) => {
  const tasks = getTasks();
  const updatedTasks = tasks.map(task =>
    task.id === taskId ? { ...task, ...updates } : task
  );
  saveTasks(updatedTasks);
  return updatedTasks.find(task => task.id === taskId);
};

export const deleteTask = (taskId) => {
  const tasks = getTasks();
  const updatedTasks = tasks.filter(task => task.id !== taskId);
  const renumberedTasks = updatedTasks.map((task, index) => ({
    ...task,
    serialNumber: index + 1,
  }));
  saveTasks(renumberedTasks);
  return renumberedTasks;
};

export const clearAllTasks = () => {
  saveTasks([]);
  return [];
};
