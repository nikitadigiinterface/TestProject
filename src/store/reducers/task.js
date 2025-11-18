import {createSlice} from '@reduxjs/toolkit';
import {COLUMN_TYPES} from '../../config/constants';

const taskSlice = createSlice({
  name: 'task',
  initialState: {
    tasks: [],
    loading: false,
    error: null,
  },
  reducers: {
    setTasks: (state, action) => {
      state.tasks = action.payload;
    },
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    moveTask: (state, action) => {
      const {id, newColumn} = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) {
        task.column = newColumn;
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    updateTasksFromAPI: (state, action) => {
      const apiTasks = action.payload;
      const savedTasks = state.tasks;
      
      if (savedTasks.length === 0) {
        // First time: transform API tasks
        const transformedTasks = apiTasks.slice(0, 10).map(task => ({
          id: task.id,
          title: task.title,
          completed: task.completed,
          userId: task.userId,
          column: task.completed ? COLUMN_TYPES.DONE : COLUMN_TYPES.TODO,
        }));
        state.tasks = transformedTasks;
      }
    },
  },
});

export const {
  setTasks,
  addTask,
  deleteTask,
  moveTask,
  setLoading,
  setError,
  updateTasksFromAPI,
} = taskSlice.actions;

export default taskSlice.reducer;

