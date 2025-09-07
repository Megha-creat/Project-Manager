import React, { useState } from "react";
import Task from "./Task";

function Column({ title, tasks, addTask, removeTask, color }) {
  const [newTask, setNewTask] = useState("");

  const handleAddTask = () => {
    addTask(newTask);
    setNewTask("");
  };

  return (
    <div className="column" style={{ backgroundColor: color }}>
      <h3 className="column-title">{title}</h3>
      {tasks.map((t, i) => (
        <Task key={i} text={t} index={i} removeTask={removeTask} />
      ))}

      <input
        className="task-input"
        type="text"
        placeholder="Add new task"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
      />
      <button className="add-task-btn" onClick={handleAddTask}>
        Add
      </button>
    </div>
  );
}

export default Column;
