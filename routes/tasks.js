import express from "express";
import * as taskController from "../controllers/taskController.js";
import authenticateToken from "../middleware/auth.js";
const router = express.Router();

router.use(authenticateToken);

router.post("/", taskController.createTask);
router.get("/", taskController.getTasks);
router.get("/:id", taskController.getTask);
router.put("/:id", taskController.updateTask);
router.delete("/:id", taskController.deleteTask);
router.patch("/:id/complete", taskController.toggleComplete);

export default router;
