import React, { useEffect, useState, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import StatusFilter from "./components/StatusFilter";
import TaskList from "./components/TaskList";
import { fetchTasks } from "./api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loadError, setLoadError] = useState("");

  const loadTasks = useCallback(async (currentFilter) => {
    try {
      const data = await fetchTasks(currentFilter);
      setTasks(data);
      setLoadError("");
    } catch (err) {
      setLoadError(err.message);
    }
  }, []);

  useEffect(() => {
    loadTasks(filter);
  }, [filter, loadTasks]);

  const handleTaskCreated = () => {
    loadTasks(filter);
  };

  const handleTaskUpdated = (updatedTask) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    );
  };

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <TaskForm onTaskCreated={handleTaskCreated} />

      <StatusFilter value={filter} onChange={setFilter} />

      {loadError && <p className="error-text">{loadError}</p>}

      <TaskList tasks={tasks} onTaskUpdated={handleTaskUpdated} />
    </div>
  );
}

export default App;
