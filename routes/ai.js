import express from "express";
import {
  suggestTask,
  smartTag,
  nlpSearch,
  suggestDueDate,
  chat,
} from "../controllers/aiController.js";

import authenticateToken from "../middleware/auth.js";
const router = express.Router();

// Protect all AI endpoints (or just /chat if you prefer)
router.use(authenticateToken);

router.post("/suggest-task", suggestTask);
router.post("/smart-tag", smartTag);
router.post("/nlp-search", nlpSearch);
router.post("/suggest-due-date", suggestDueDate);
router.post("/chat", chat);

export default router;
