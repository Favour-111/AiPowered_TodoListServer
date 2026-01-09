import { askGroq } from "../services/aiService.js";

// Task Suggestion Endpoint
export async function suggestTask(req, res) {
  const { input } = req.body;
  // input: { title, description }
  const prompt = `\n    Based on the following task details, suggest a clear, concise title, a rephrased description, and a list of subtasks.\n    Respond ONLY with a valid JSON object with keys: title, description, subtasks. Do not include any explanation or extra text.\n    Task Title: ${input.title}\n    Task Description: ${input.description}\n  `;
  try {
    const suggestionRaw = await askGroq(prompt);
    let suggestion = null;
    try {
      suggestion = JSON.parse(suggestionRaw);
    } catch (e) {
      // fallback: try to extract JSON from string
      const match = suggestionRaw.match(/\{[\s\S]*\}/);
      if (match) {
        suggestion = JSON.parse(match[0]);
      }
    }
    if (suggestion && suggestion.title && suggestion.description) {
      res.json({ suggestion });
    } else {
      res.status(422).json({ error: "AI did not return a valid suggestion." });
    }
  } catch (err) {
    res.status(500).json({ error: "AI suggestion failed" });
  }
}

// Smart Tagging Endpoint
export async function smartTag(req, res) {
  const { description } = req.body;
  const prompt = `Assign a tag (Urgent, High Priority, Medium Priority, Low Priority) for this task: ${description}`;
  try {
    const tag = await askGroq(prompt);
    res.json({ tag });
  } catch (err) {
    res.status(500).json({ error: "AI tagging failed" });
  }
}

// NLP Search Endpoint
export async function nlpSearch(req, res) {
  const { query } = req.body;
  const prompt = `Find tasks matching: ${query}`;
  try {
    const result = await askGroq(prompt);
    res.json({ result });
  } catch (err) {
    res.status(500).json({ error: "AI search failed" });
  }
}

// AI-powered Calendar & Scheduling Endpoint
export async function suggestDueDate(req, res) {
  const { description, workload } = req.body;
  const prompt = `Given the following task description and workload, suggest ONLY a valid due date in YYYY-MM-DD format. Respond with just the date, nothing else.\nTask: ${description}\nWorkload: ${workload}`;
  try {
    let dueDate = await askGroq(prompt);
    // Extract date in YYYY-MM-DD format
    const match = dueDate.match(/\d{4}-\d{2}-\d{2}/);
    dueDate = match ? match[0] : null;
    res.json({ dueDate });
  } catch (err) {
    res.status(500).json({ error: "AI scheduling failed" });
  }
}

// Chatbot Assistant Endpoint
import pool from "../services/db.js";

export async function chat(req, res) {
  const { message } = req.body;
  try {
    // Get user id from auth middleware (assumes /ai/chat is protected)
    const userId = req.user?.id;
    let tasks = [];
    let lists = [];
    if (userId) {
      // Get all lists for user
      const listsResult = await pool.query(
        "SELECT * FROM lists WHERE user_id = $1",
        [userId]
      );
      lists = listsResult.rows;
      // Get all tasks for user (by joining lists and filtering by user_id)
      const tasksResult = await pool.query(
        `SELECT t.* FROM tasks t JOIN lists l ON t.list_id = l.id WHERE l.user_id = $1`,
        [userId]
      );
      tasks = tasksResult.rows;
    }
    // Compose context for AI
    const context = `\nUser Lists: ${JSON.stringify(
      lists,
      null,
      2
    )}\nUser Tasks: ${JSON.stringify(tasks, null, 2)}`;
    const prompt = `You are a productivity assistant. Use the following user data to answer questions and provide help.\n${context}\nUser: ${message}`;
    const reply = await askGroq(prompt);
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: "AI chat failed" });
  }
}
