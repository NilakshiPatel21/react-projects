import "./Todo.css";
import { useState } from "react";
import { Plus, Trash2, Check } from "lucide-react";

export default function TodoApp() {

  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Add a new todo 
  const addTodo = (e) => {
    e.preventDefault(); // stop the form from reloading the page

    const trimmed = inputValue.trim();
    if (trimmed === "") return; // ignore empty submissions

    const newTodo = {
      id: crypto.randomUUID(), // unique id, safe to use as a React key
      text: trimmed,
      done: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);

    setInputValue(""); // clear the input after adding
  };

  // --- Toggle a todo's done state ---
  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  // --- Delete a todo ---
  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const remainingCount = todos.filter((todo) => !todo.done).length;

  return (
    <div id="container" >
      <div className="todo-card">
        <p className="subtitle"> To do List </p>
        <h1 className="title"> To-Do App </h1>
        <br></br>

        <form onSubmit={addTodo} className="todo-form">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a task..."
            className="todo-input"
          />
          <button
            type="submit"
            className="add-btn"
            aria-label="Add task"
          >
            <Plus  size={18} />
          </button>
        </form>

        {/* Empty state: conditional rendering */}
        {todos.length === 0 ? (
          <p className="text-center text-sm text-zinc-600 py-6">
            No tasks yet. Add one above.
          </p>
        ) : (
          <ul className="todo-list">
           
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="todo-item"
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`toggle-btn ${todo.done ? "done" : ""}`}
                >
                  {todo.done && <Check size={12} className="text-white" />}
                </button>

                <span
                  className={`flex-1 text-sm transition ${todo.done
                      ? "text-black line-through"
                      : "text-zinc-200"
                    }`}
                >
                  {todo.text}
                </span>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="delete-btn"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <p className="remaining">
            {remainingCount} task{remainingCount !== 1 ? "s" : ""} remaining
          </p>
        )}
      </div>
    </div>
  );
}