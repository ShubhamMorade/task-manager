import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, onTaskUpdated }) {
  if (tasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onTaskUpdated={onTaskUpdated} />
      ))}
    </div>
  );
}

export default TaskList;
