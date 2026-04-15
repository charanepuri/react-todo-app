import React, { useState, useEffect } from "react";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Load tasks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = () => {
    if (input.trim() === "") return;

    setTasks([
      ...tasks,
      { text: input.trim(), completed: false }
    ]);

    setInput("");
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Edit Task
  const editTask = (index) => {
    const updatedText = prompt("Edit task:", tasks[index].text);

    if (updatedText && updatedText.trim() !== "") {
      const updatedTasks = [...tasks];
      updatedTasks[index].text = updatedText.trim();
      setTasks(updatedTasks);
    }
  };

  // Toggle Complete
  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  // Clear All Tasks
  const clearAll = () => {
    setTasks([]);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        
        <h3 className="text-center mb-3">📝 To-Do App</h3>

        {/* Input Section */}
        <div className="d-flex mb-3">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Enter a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            className="btn btn-primary"
            onClick={addTask}
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="list-group mb-3">
          {tasks.map((task, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <input
                  type="checkbox"
                  className="form-check-input me-2"
                  checked={task.completed}
                  onChange={() => toggleComplete(index)}
                />

                <span className={task.completed ? "completed-task" : ""}>
                  {task.text}
                </span>
              </div>

              <div>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editTask(index)}
                >
                  ✏️
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTask(index)}
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="d-flex justify-content-between align-items-center">
          <span>Total Tasks: {tasks.length}</span>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={clearAll}
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
}

export default Todo;