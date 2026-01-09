import pool from "../services/db.js";

// Create new list
export const createList = async (req, res) => {
  const { list_name, color } = req.body;
  const user_id = req.user.id;
  if (!list_name || !color) {
    return res.status(400).json({ error: "List name and color are required" });
  }
  try {
    const result = await pool.query(
      "INSERT INTO lists (list_name, color, user_id) VALUES ($1, $2, $3) RETURNING *",
      [list_name, color, user_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("List controller error:", err);
    res.status(500).json({ error: err.message || "Server error" });
  }
};

// Get all lists for a user
export const getLists = async (req, res) => {
  const user_id = req.user.id;
  try {
    const result = await pool.query("SELECT * FROM lists WHERE user_id = $1", [
      user_id,
    ]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Get single list
export const getList = async (req, res) => {
  const user_id = req.user.id;
  const { id } = req.params;
  try {
    const result = await pool.query(
      "SELECT * FROM lists WHERE id = $1 AND user_id = $2",
      [id, user_id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "List not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Update list
export const updateList = async (req, res) => {
  const user_id = req.user.id;
  const { id } = req.params;
  const { list_name, color } = req.body;
  try {
    const result = await pool.query(
      "UPDATE lists SET list_name = $1, color = $2 WHERE id = $3 AND user_id = $4 RETURNING *",
      [list_name, color, id, user_id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "List not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Delete list
export const deleteList = async (req, res) => {
  const user_id = req.user.id;
  const { id } = req.params;
  try {
    const result = await pool.query(
      "DELETE FROM lists WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, user_id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ error: "List not found" });
    res.json({ message: "List deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
