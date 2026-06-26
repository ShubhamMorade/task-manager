import React, { useState } from "react";
import { updateTaskStatus } from "../api";

function TaskItem({ task, onTaskUpdated }) {
  const [error, setError] = useState("");

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setError("");

    try {
      const updated = await updateTaskStatus(task.id, newStatus);
      onTaskUpdated(updated);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="task-item">
      <div className="task-item-header">
        <strong>{task.title}</strong>
        <span className="status-badge">{task.status.replace("_", " ")}</span>
      </div>

      {task.description && <p>{task.description}</p>}

      <select value={task.status} onChange={handleStatusChange}>
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default TaskItem;
