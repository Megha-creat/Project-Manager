import React, { useState } from "react";
import Column from "./Column";

function Board() {
  const [columns, setColumns] = useState([
    { id: 1, title: "To Do", tasks: [ ] },
    { id: 2, title: "In Progress", tasks: [] },
    { id: 3, title: "Done", tasks: [] },
  ]);

  const [newPhase, setNewPhase] = useState("");

  const columnColors = {
    "To Do": "#74b9ff",
    "In Progress": "#ffeaa7",
    "Done": "#55efc4",
  };

  const addTaskToColumn = (columnId, task) => {
    if (!task.trim()) return;
    setColumns(
      columns.map((col) =>
        col.id === columnId ? { ...col, tasks: [...col.tasks, task] } : col
      )
    );
  };

  const removeTaskFromColumn = (columnId, taskIndex) => {
    setColumns(
      columns.map((col) => {
        if (col.id === columnId) {
          const newTasks = col.tasks.filter((_, i) => i !== taskIndex);
          return { ...col, tasks: newTasks };
        }
        return col;
      })
    );
  };

  const addNewPhase = () => {
    if (!newPhase.trim()) return;
    const newId = columns.length > 0 ? columns[columns.length - 1].id + 1 : 1;
    setColumns([...columns, { id: newId, title: newPhase, tasks: [] }]);
    setNewPhase("");
  };

  const removePhase = (columnId) => {
    setColumns(columns.filter((col) => col.id !== columnId));
  };

  return (
    <div>
      <div className="add-phase-container">
        <input
          className="new-phase-input"
          type="text"
          placeholder="New Phase Name"
          value={newPhase}
          onChange={(e) => setNewPhase(e.target.value)}
        />
        <button className="add-phase-btn" onClick={addNewPhase}>
          Add Phase
        </button>
      </div>

      <div className="board">
        {columns.map((col) => (
          <div key={col.id} className="phase-container">
            <Column
              title={col.title}
              tasks={col.tasks}
              color={columnColors[col.title] || "#dfe6e9"}
              addTask={(task) => addTaskToColumn(col.id, task)}
              removeTask={(index) => removeTaskFromColumn(col.id, index)}
            />
            <button
              className="column-delete-btn"
              onClick={() => removePhase(col.id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Board;
