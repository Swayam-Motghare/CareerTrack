import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import { getDashboardStats } from "./controllers/applicationController.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "CareerTrack API is running",
    health: "/api/health",
    applications: "/api/applications",
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "CareerTrack API is running" });
});

app.use("/api/applications", applicationRoutes);
app.get("/api/dashboard/stats", getDashboardStats);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal server error" });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
