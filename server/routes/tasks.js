const express = require("express");
const db = require("../db/setup");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// All routes protected
router.use(authMiddleware);

// GET /api/tasks - get all tasks for logged-in user
router.get("/", (req, res) => {
  const { status, priority, search } = req.query;

  let query = "SELECT * FROM tasks WHERE user_id = ?";
  const params = [req.user.id];

  if (status && status !== "all") {
    query += " AND status = ?";
    params.push(status);
  }

  if (priority && priority !== "all") {
    query += " AND priority = ?";
    params.push(priority);
  }

  if (search) {
    query += " AND (title LIKE ? OR description LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }

  query += " ORDER BY created_at DESC";

  try {
    const tasks = db.prepare(query).all(...params);
    res.json({ tasks });
  } catch (err) {
    console.error("Get tasks error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/tasks/stats - get task counts by status
router.get("/stats", (req, res) => {
  try {
    const stats = db.prepare(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status = 'todo' THEN 1 ELSE 0 END) as todo,
        SUM(CASE WHEN status = 'in-progress' THEN 1 ELSE 0 END) as in_progress,
        SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END) as done
      FROM tasks WHERE user_id = ?
    `).get(req.user.id);
    res.json({ stats });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/tasks - create task
router.post("/", (req, res) => {
  const { title, description, status, priority, due_date } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  const validStatuses = ["todo", "in-progress", "done"];
  const validPriorities = ["low", "medium", "high"];

  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  if (priority && !validPriorities.includes(priority)) {
    return res.status(400).json({ error: "Invalid priority" });
  }

  try {
    const stmt = db.prepare(`
      INSERT INTO tasks (user_id, title, description, status, priority, due_date)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      req.user.id,
      title.trim(),
      description || "",
      status || "todo",
      priority || "medium",
      due_date || null
    );

    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(result.lastInsertRowid);
    res.status(201).json({ task });
  } catch (err) {
    console.error("Create task error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// PUT /api/tasks/:id - update task
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority, due_date } = req.body;

  // Verify task belongs to user
  const existing = db.prepare("SELECT * FROM tasks WHERE id = ? AND user_id = ?").get(id, req.user.id);
  if (!existing) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (title !== undefined && title.trim() === "") {
    return res.status(400).json({ error: "Title cannot be empty" });
  }

  try {
    const stmt = db.prepare(`
      UPDATE tasks SET
        title = COALESCE(?, title),
        description = COALESCE(?, description),
        status = COALESCE(?, status),
        priority = COALESCE(?, priority),
        due_date = COALESCE(?, due_date),
        updated_at = datetime('now')
      WHERE id = ? AND user_id = ?
    `);
    stmt.run(
      title ? title.trim() : null,
      description !== undefined ? description : null,
      status || null,
      priority || null,
      due_date !== undefined ? due_date : null,
      id,
      req.user.id
    );

    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
    res.json({ task });
  } catch (err) {
    console.error("Update task error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE /api/tasks/:id - delete task
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const existing = db.prepare("SELECT * FROM tasks WHERE id = ? AND user_id = ?").get(id, req.user.id);
  if (!existing) {
    return res.status(404).json({ error: "Task not found" });
  }

  try {
    db.prepare("DELETE FROM tasks WHERE id = ? AND user_id = ?").run(id, req.user.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("Delete task error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
