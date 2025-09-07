import React from "react";

function Task({ text, removeTask, index }) {
  // Random priority for demo
  const priorities = ["High", "Medium", "Low"];
  const priority = priorities[Math.floor(Math.random() * priorities.length)];
  const colors = { High: "#e74c3c", Medium: "#f39c12", Low: "#2ecc71" };

  return (
    <div className="task" style={{ borderLeft: `5px solid ${colors[priority]}` }}>
      <span>{text}</span>
      <span style={{ fontSize: "12px", color: colors[priority], marginLeft: "5px" }}>
        {priority}
      </span>
      <button className="delete-task-btn" onClick={() => removeTask(index)}>
        ✕
      </button>
    </div>
  );
}

export default Task;
