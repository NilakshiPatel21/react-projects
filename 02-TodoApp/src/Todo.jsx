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
    <div  id = "container" >
      <div className="todo-card">
        <p className="subtitle">
          To do List
        </p>
        <h1 className="title">
          To-Do App
        </h1>
        <br></br>

        {/* Controlled form: input value comes from state,
            onSubmit handles adding a new todo */}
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
            <Plus size={18} />
          </button>
        </form>

        {/* Empty state: conditional rendering */}
        {todos.length === 0 ? (
          <p className="text-center text-sm text-zinc-600 py-6">
            No tasks yet. Add one above.
          </p>
        ) : (
          <ul className="flex flex-col gap-2 mb-4">
            {/* .map() turns each todo object into a list item.
                key={todo.id} lets React efficiently track each row
                even as items are added, removed, or reordered. */}
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-3  border border-zinc-800 rounded-lg px-3 py-2 group" style={{
  backgroundColor: "#43637E",
  border: "2px solid #6FD1D7",
}}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`flex items-center justify-center w-5 h-5 rounded-full border shrink-0 transition ${
                    todo.done
                      ? "bg-green-800 border-black text-white hover:bg-purple-600"
                      : "border-white hover:border-purple-500 "
                  }`}
                  aria-label="Toggle complete"
                >
                  {todo.done && <Check size={12} className="text-white" />}
                </button>

                <span
                  className={`flex-1 text-sm transition ${
                    todo.done
                      ? "text-black line-through"
                      : "text-zinc-200"
                  }`}
                >
                  {todo.text}
                </span>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-white hover:text-rose-400 transition opacity-60 group-hover:opacity-100" 
                  aria-label="Delete task" style={{
  color: "#eb1212f5",
}}
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <p className="text-center text-sm rounded-lg py-2"  style={{
  backgroundColor: "#93adad",
  border: "2px solid #045a5e",
}}>
            {remainingCount} task{remainingCount !== 1 ? "s" : ""} remaining
          </p>
        )}
      </div>
    </div>
  );
}