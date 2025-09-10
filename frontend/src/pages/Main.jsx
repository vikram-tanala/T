import React, { useEffect, useState } from "react";
import { api } from "../api.js";
import AddTask from "../components/AddTask.jsx";
import TaskItem from "../components/TaskItem.jsx";

const Main = ({ token, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await api.listTasks(token);
      setTasks(data);
    } catch (e) {
      setError(e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onAdd = async (title) => {
    const t = await api.createTask(token, title);
    setTasks(prev => [t, ...prev]);
  };

  const onToggle = async (id) => {
    const updated = await api.toggleTask(token, id);
    setTasks(prev => prev.map(t => t._id === id ? updated : t));
  };

  const onUpdate = async (id)=>{
    await api.updateTask(token, id);
    setTasks(prev => prev.map(t => t._id === id ? {...t, completed: !t.completed} : t));
  }

  const onDelete = async (id) => {
    await api.deleteTask(token, id);
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  return (
    <div>
      <div className="topbar">
        <h1>Your Tasks</h1>
        <button className="button secondary" onClick={onLogout}>Logout</button>
      </div>

      <AddTask onAdd={onAdd} />

      {loading ? <p>Loading...</p> :
        error ? <p style={{color:"#fca5a5"}}>{error}</p> :
        tasks.length === 0 ? <p>No tasks yet. Add one!</p> :
        tasks.map(t => <TaskItem key={t._id} task={t} onToggle={onToggle} onDelete={onDelete} />)
      }
    </div>
  );
};

export default Main;
