import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
import authRoutes from "./routes/auth.js";
import listRoutes from "./routes/lists.js";
import taskRoutes from "./routes/tasks.js";
import aiRoutes from "./routes/ai.js";
app.use("/api/auth", authRoutes);
app.use("/api/lists", listRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Collaboratos Todo List API" });
});

// Error handler
import errorHandler from "./middleware/errorHandler.js";
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
