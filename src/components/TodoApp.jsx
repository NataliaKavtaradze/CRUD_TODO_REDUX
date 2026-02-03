import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchTodos,
  addTodoAsync,
  deleteTodoAsync,
  updateTodo,
} from "../store/todosSlice";

import { toggleTheme } from "../store/themeSlice";

export default function TodoApp() {
  const dispatch = useDispatch();

  const { items, loading } = useSelector((state) => state.todos);
  const theme = useSelector((state) => state.theme);

  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const addTodo = () => {
    if (!text.trim()) return;

    dispatch(addTodoAsync(text));
    setText("");
  };

  const saveEdit = (id) => {
    dispatch(updateTodo({ id, text: editText }));
    setEditId(null);
  };

  return (
    <div className={`app ${theme}`}>
      <h1>Redux CRUD App</h1>

      <button onClick={() => dispatch(toggleTheme())}>Switch Theme</button>

      <div className="add">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add todo"
        />
        <button onClick={addTodo}>Add</button>
      </div>

      {loading && <p>Loading...</p>}

      <ul>
        {items.map((todo) => (
          <li key={todo.id}>
            {editId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(todo.id)}>Save</button>
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <button
                  onClick={() => {
                    setEditId(todo.id);
                    setEditText(todo.text);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => dispatch(deleteTodoAsync(todo.id))}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
