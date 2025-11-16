import { useState, useEffect } from "react";

export default function TodoApp() {
 
  const [todos, setTodos] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("todos"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  
  const addTodo = () => {
    if (!input.trim()) return;

    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: input, completed: false },
    ]);

    setInput("");
  };

  
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  
  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  
  const filteredTodos = todos.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "incomplete") return !t.completed;
    return true;
  });

 
  return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex justify-center p-10">
    <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        ✨ Todo App
      </h1>

      {/* Input + Add Button */}
      <div className="flex gap-3 mb-6">
        <input
          className="border p-3 flex-1 rounded-xl bg-gray-100 focus:ring-2 focus:ring-indigo-400 outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
        />
        <button
          onClick={addTodo}
          className="bg-indigo-600 text-white px-5 py-2 rounded-xl hover:bg-indigo-700 transition font-medium"
        >
          Add
        </button>
      </div>

      {/* Filters */}
      <div className="flex justify-between mb-6">
        <button
          className={`px-4 py-2 rounded-xl font-medium transition ${
            filter === "all"
              ? "bg-indigo-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className={`px-4 py-2 rounded-xl font-medium transition ${
            filter === "completed"
              ? "bg-indigo-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>

        <button
          className={`px-4 py-2 rounded-xl font-medium transition ${
            filter === "incomplete"
              ? "bg-indigo-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
          onClick={() => setFilter("incomplete")}
        >
          Incomplete
        </button>
      </div>

      {/* Todo List */}
      <ul className="space-y-3">
        {filteredTodos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center bg-gray-100 p-4 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
                className="w-5 h-5"
              />

              <span
                className={
                  todo.completed
                    ? "line-through text-gray-500"
                    : "text-gray-800 font-medium"
                }
              >
                {todo.text}
              </span>
            </div>

            <button
              onClick={() => deleteTodo(todo.id)}
              className="text-red-500 font-bold hover:text-red-700 transition"
            >
              ✕
            </button>
          </li>
        ))}

        {filteredTodos.length === 0 && (
          <p className="text-center text-gray-500 pt-4">
            No tasks found ✨
          </p>
        )}
      </ul>
    </div>
  </div>
);

}
