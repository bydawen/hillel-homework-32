import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  data: [],
  loaded: false,
};

/*
{
  id: string,
  title: string,
  description: string,
  priority: string,
  status: string,
  assignee: string,
  projectId: string,
}
*/

const TASKS_URL = 'http://localhost:3000/tasks';

export const getTasksAsync = createAsyncThunk('tasks/getList', async (projectId = '') => {
  const result = await axios.get(`${TASKS_URL}/${projectId}`);
  return result.data;
});

export const saveTaskAsync = createAsyncThunk('tasks/save', async (task) => {
  const result = await axios.post(TASKS_URL, task);
  return result.data;
});

export const deleteTaskAsync = createAsyncThunk('tasks/delete', async (id) => {
  const result = await axios.delete(`${TASKS_URL}/${id}`);
  return result.data;
});

export const updateTaskAsync = createAsyncThunk('tasks/update', async ({ id, title, description, priority}) => {
  const result = await axios.patch(`${TASKS_URL}/${id}`, { title, description, priority });
  return result.data;
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    taskEdit: (state) => {
      state.loaded = false;
    }
  },
  extraReducers: builder => {
    builder.addCase(getTasksAsync.fulfilled, (state, action) => {
      state.data = action.payload;
    });

    builder.addCase(saveTaskAsync.fulfilled, (state, action) => {
      state.data.push(action.payload);
      state.loaded = true;
    });

    builder.addCase(deleteTaskAsync.fulfilled, (state, action) => {
      state.data = state.data.filter(task => task.id !== action.meta.arg);
    });

    builder.addCase(updateTaskAsync.fulfilled, (state, action) => {
      const task = state.data.find(task => task.id === action.payload.id);

      if (task) {
        task.title = action.payload.title;
        task.description = action.payload.description;
        task.priority = action.payload.priority;
      }

      state.loaded = true;
    });
  }
})

export const { taskEdit } = tasksSlice.actions;
export default tasksSlice.reducer;