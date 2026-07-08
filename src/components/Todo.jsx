import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

function Todo() {
  const [task, setTask] = useState("");

  // Save tasks in Local Storage
  const [tasks, setTasks] = useLocalStorage("tasks", []);

  // Add a new task
  function addTask() {
    if (task.trim() === "") {
      return;
    }

    setTasks([...tasks, task]);
    setTask("");
  }

  // Delete a task
  function deleteTask(indexToDelete) {
    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    );

    setTasks(updatedTasks);
  }

  return (
    <section className="p-10 bg-gray-100 min-h-screen">
      <h2 className="text-4xl font-bold text-center mb-8">
        📝 Todo App
      </h2>

      <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        {/* Input */}
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg mb-4"
        />

        {/* Add Button */}
        <button
          onClick={addTask}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Add Task
        </button>

        {/* Task List */}
        <div className="mt-6">
          {tasks.length === 0 ? (
            <p className="text-center text-gray-500">
              No tasks added yet.
            </p>
          ) : (
            tasks.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-gray-100 p-3 rounded-lg mb-3"
              >
                <span className="font-medium">
                  ✅ {item}
                </span>

                <button
                  onClick={() => deleteTask(index)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Todo;