const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export const api = {
  async login(email, password) {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error((await res.json()).message || "Login failed");
    return res.json();
  },
  async signup(email, password, name) {
    const res = await fetch(`${API_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name }),
    });
    if (!res.ok) throw new Error((await res.json()).message || "Signup failed");
    return res.json();
  },
  async listTasks(token) {
    const res = await fetch(`${API_URL}/api/tasks`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to load tasks");
    return res.json();
  },
  async createTask(token, title) {
    const res = await fetch(`${API_URL}/api/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) throw new Error("Failed to create task");
    return res.json();
  },
  async toggleTask(token, id) {
    const res = await fetch(`${API_URL}/api/tasks/${id}/toggle`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to update task");
    return res.json();
  },
  async updateTask(token, id){
    const res = await fetch(`${API_URL}/api/tasks/${id}`,{
      method: "PUT",
      headers: {Authorization: `Bearer ${token}`},
    });
    if (!res.ok) throw new Error("Failed to update task");
    return res.json();
  },
  async deleteTask(token, id) {
    const res = await fetch(`${API_URL}/api/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to delete task");
    return res.json();
  },
};
