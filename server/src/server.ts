import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import connectDB from "./config/database";
import authRoutes from "./routes/authRoutes";
import errorHandler from "./middleware/errorHandler";

dotenv.config();

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json({ limit: "10kb" }));

app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to HamroMenu API!",
    status: "Running",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "HamroMenu API is healthy.",
  });
});

// Limit repeated login attempts.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

app.use("/api/auth/login", loginLimiter);
app.use("/api/auth", authRoutes);

// Centralized error handling.
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`HamroMenu server running at http://localhost:${PORT}`);
  });
};

startServer();