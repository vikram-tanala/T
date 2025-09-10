import React from "react";

const TaskItem = ({ task, onToggle, onDelete , onUpdate}) => {
  return (
    <div className="task">
      <div className="title">
        <input className="checkbox" type="checkbox" checked={task.completed} onChange={() => onToggle(task._id)} />
        <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
          {task.title}
        </span>
      </div>
      <button className="button-secondary" onClick={()=> onUpdate(task._id)}>Update</button>
      <button className="button secondary" onClick={() => onDelete(task._id)}>Delete</button>
    </div>
  );
};

export default TaskItem;
