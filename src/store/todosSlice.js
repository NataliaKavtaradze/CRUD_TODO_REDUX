import { createAsyncThunk } from "@reduxjs/toolkit";
import { todosSlice } from "./themeSlice";

const fakeApi = (data, delay = 700) =>
  new Promise((resolve) => setTimeout(() => resolve(data), delay));

export const fetchTodos = createAsyncThunk("todos/fetch", async () => {
  return await fakeApi([
    { id: 1, text: "Learn Redux" },
    { id: 2, text: "Build App" },
  ]);
});

export const addTodoAsync = createAsyncThunk("todos/add", async (text) => {
  return await fakeApi({ id: Date.now(), text });
});

export const deleteTodoAsync = createAsyncThunk("todos/delete", async (id) => {
  return await fakeApi(id);
});

export const { updateTodo } = todosSlice.actions;
export default todosSlice.reducer;
