import express from "express";
import * as listController from "../controllers/listController.js";
import authenticateToken from "../middleware/auth.js";
const router = express.Router();

router.use(authenticateToken);

router.post("/", listController.createList);
router.get("/", listController.getLists);
router.get("/:id", listController.getList);
router.put("/:id", listController.updateList);
router.delete("/:id", listController.deleteList);

export default router;
