import express from "express";
import {
  getAllTask,
  insertTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

const router = express.Router();

router.get("/api/tasks", getAllTask);
router.post("/api/tasks", insertTask);
router.put("/api/tasks/:id", updateTask);
router.delete("/api/tasks/:id", deleteTask);

export default router;
