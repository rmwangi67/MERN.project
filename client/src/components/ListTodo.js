import React, { useState } from "react";

const ListTodo = ({ todos, deleteTodo, updateTodo, busy }) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [error, setError] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setEditText(todo.action);
    setError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
    setError("");
  };

  const saveEdit = async (id) => {
    const action = editText.trim();

    if (!action || action.length > 200) {
      setError("Todo must contain 1 to 200 characters.");
      return;
    }

    try {
      await updateTodo(id, action);
      cancelEdit();
    } catch (err) {
      setError(err.message || "Unable to update Todo.");
    }
  };

  if (!todos || todos.length === 0) {
    return <p>No todo(s) left</p>;
  }

  return (
    <div>
      {error && <p role="alert">{error}</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {editingId === todo._id ? (
              <>
                <input
                  type="text"
                  aria-label="Edit Todo"
                  value={editText}
                  maxLength={200}
                  onChange={(e) => setEditText(e.target.value)}
                  disabled={busy}
                />

                <button
                  type="button"
                  onClick={() => saveEdit(todo._id)}
                  disabled={busy}
                >
                  Save
                </button>

                <button
                  type="button"
                  onClick={cancelEdit}
                  disabled={busy}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span>{todo.action}</span>{" "}

                <button
                  type="button"
                  onClick={() => startEdit(todo)}
                  disabled={busy}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteTodo(todo._id)}
                  disabled={busy}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListTodo;
