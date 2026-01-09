// Delete task
export const deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
import pool from "../services/db.js";
import { askGroq } from "../services/aiService.js";

// Add new task
export const createTask = async (req, res) => {
  let { title, description, list_id, due_date, tags, subtasks } = req.body;
  if (!title || !list_id) {
    return res.status(400).json({ error: "Title and list_id are required" });
  }
  // Smart Tagging: Assign tag using AI before saving
  let tag = tags;
  if ((!tag || tag.length === 0) && description) {
    try {
      const tagPrompt = `Assign ONLY ONE tag for this task. Options: Urgent, High Priority, Medium Priority. Respond with just the tag text, nothing else. Task: ${description}`;
      let aiTag = await askGroq(tagPrompt);
      // Extract only the allowed tag from AI output
      const allowedTags = ["Urgent", "High Priority", "Medium Priority"];
      let foundTag = allowedTags.find((t) =>
        aiTag.toLowerCase().includes(t.toLowerCase())
      );
      tag = [foundTag || "Medium Priority"];
    } catch (err) {
      tag = [];
    }
  }
  try {
    const result = await pool.query(
      "INSERT INTO tasks (title, description, list_id, due_date, tags, subtasks) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [
        title,
        description || null,
        list_id,
        due_date || null,
        tag || [],
        subtasks || [],
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Create task error:", err);
    res.status(500).json({ error: err.message || "Server error" });
  }
};
// Edit task
export const updateTask = async (req, res) => {
  const { id } = req.params;
  let { title, description, due_date, tags, subtasks, completed, list_id } =
    req.body;
  // Convert empty string due_date to null for Postgres compatibility
  if (due_date === "") due_date = null;
  // Smart Tagging: Update tag using AI if description changes
  let tag = tags;
  if ((!tag || tag.length === 0) && description) {
    try {
      const tagPrompt = `Assign a tag (Urgent, High Priority, Medium Priority, Low Priority) for this task: ${description}`;
      tag = [await askGroq(tagPrompt)];
    } catch (err) {
      tag = [];
    }
  }
  try {
    const result = await pool.query(
      "UPDATE tasks SET title = $1, description = $2, due_date = $3, tags = $4, subtasks = $5, completed = $6, list_id = $7, updated_at = CURRENT_TIMESTAMP WHERE id = $8 RETURNING *",
      [title, description, due_date, tag, subtasks, completed, list_id, id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "Task not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Update task error:", err);
    res.status(500).json({ error: err.message || "Server error" });
  }
};

export const getTasks = async (req, res) => {
  const { list_id } = req.query;
  const user_id = req.user?.id;
  try {
    let result;
    if (list_id) {
      result = await pool.query(
        `SELECT tasks.*, lists.list_name, lists.color FROM tasks 
         JOIN lists ON tasks.list_id = lists.id WHERE tasks.list_id = $1 AND lists.user_id = $2`,
        [list_id, user_id]
      );
    } else {
      result = await pool.query(
        `SELECT tasks.*, lists.list_name, lists.color FROM tasks 
         JOIN lists ON tasks.list_id = lists.id WHERE lists.user_id = $1`,
        [user_id]
      );
    }
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Get single task
export const getTask = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `SELECT tasks.*, lists.list_name, lists.color FROM tasks 
       JOIN lists ON tasks.list_id = lists.id WHERE tasks.id = $1`,
      [id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "Task not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Mark task as completed / not completed
export const toggleComplete = async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  try {
    const result = await pool.query(
      "UPDATE tasks SET completed = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *",
      [completed, id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "Task not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
