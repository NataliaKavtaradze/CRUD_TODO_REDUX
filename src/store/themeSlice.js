import { createSlice } from "@reduxjs/toolkit";
import { fetchTodos, addTodoAsync, deleteTodoAsync } from "./todosSlice";

const themeSlice = createSlice({
  name: "theme",

  initialState: "light",

  reducers: {
    toggleTheme: (state) => (state === "light" ? "dark" : "light"),
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
export const todosSlice = createSlice({
  name: "todos",

  initialState: {
    items: [],
    loading: false,
  },

  reducers: {
    updateTodo: (state, action) => {
      const todo = state.items.find((item) => item.id === action.payload.id);

      if (todo) {
        todo.text = action.payload.text;
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(addTodoAsync.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteTodoAsync.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});
