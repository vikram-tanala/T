import Task from "../models/Task.js";

export const listTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(tasks);
};

export const createTask = async (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) return res.status(400).json({ message: "Title is required" });
  const task = await Task.create({ user: req.user.id, title: title.trim() });
  res.status(201).json(task);
};

export const toggleTask = async (req, res) => {
  const { id } = req.params;
  const task = await Task.findOne({ _id: id, user: req.user.id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  task.completed = !task.completed;
  await task.save();
  res.json(task);
};
export const updateTask = async (req, res) => {
  const { title, completed } = req.body;
  const task = await Task.findByIdAndUpdate(req.params.id,{title, completed});
  if (!task) return res.status(404).json({ message: "Task not found" });
  else res.json({ success: true });
};
export const deleteTask = async (req, res) => {
  const { id } = req.params;
  const task = await Task.findOneAndDelete({ _id: id, user: req.user.id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ success: true });
};
