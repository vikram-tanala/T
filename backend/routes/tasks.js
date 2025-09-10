import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { listTasks, createTask, toggleTask, updateTask, deleteTask } from "../controllers/tasksController.js";

const router = Router();

router.get("/", auth, listTasks);
router.post("/", auth, createTask);
router.patch("/:id/toggle", auth, toggleTask);
router.put("/:id", auth, updateTask);
router.delete("/:id", auth, deleteTask);

export default router;
