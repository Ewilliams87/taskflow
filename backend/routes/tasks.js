import express from "express";
import pool from "../db.js";
import { authMiddleware, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// Get all tasks for user OR all tasks for admin
router.get("/", authMiddleware, async (req, res) => {
  try {
    let rows;
    if (req.user.role === "admin") {
      [rows] = await pool.query("SELECT tasks.*, users.username FROM tasks LEFT JOIN users ON tasks.user_id = users.id");
    } else {
      [rows] = await pool.query("SELECT * FROM tasks WHERE user_id = ?", [req.user.id]);
    }
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// Add task
router.post("/", authMiddleware, async (req, res) => {
  const { title, description, due_date, priority } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO tasks (title, description, due_date, priority, user_id) VALUES (?, ?, ?, ?, ?)",
      [title, description, due_date, priority || "Medium", req.user.id]
    );
    res.json({ message: "Task created", taskId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create task" });
  }
});

// Update task
router.put("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { title, description, due_date, priority, completed } = req.body;

  try {
    // Check if user owns the task or is admin
    const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Task not found" });
    if (req.user.role !== "admin" && rows[0].user_id !== req.user.id) {
      return res.status(403).json({ error: "Not allowed" });
    }

    await pool.query(
      "UPDATE tasks SET title=?, description=?, due_date=?, priority=?, completed=? WHERE id=?",
      [title, description, due_date, priority, completed, id]
    );

    res.json({ message: "Task updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update task" });
  }
});

// Delete task
router.delete("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Task not found" });
    if (req.user.role !== "admin" && rows[0].user_id !== req.user.id) {
      return res.status(403).json({ error: "Not allowed" });
    }

    await pool.query("DELETE FROM tasks WHERE id = ?", [id]);
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete task" });
  }
});

export default router;
