import React, { useState } from "react";

const AddTask = ({ onAdd }) => {
  const [title, setTitle] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const v = title.trim();
    if (!v) return;
    onAdd(v);
    setTitle("");
  };

  return (
    <form className="card" onSubmit={submit}>
      <div className="row">
        <input className="input" placeholder="Add a new task..." value={title} onChange={e=>setTitle(e.target.value)} />
        <button className="button" type="submit">Add</button>
      </div>
    </form>
  );
};

export default AddTask;
