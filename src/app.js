import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { rateLimit } from "express-rate-limit";
import { errorMiddleware } from "./middleware/error.middleware.js";
import authRouter from "./modules/auth/auth.routes.js";

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

// Request body parser
app.use(express.json({ limit: "1mb" }));

// HTTP request logger
app.use(morgan("dev"));

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", limiter);

// Health check API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server health is good!",
  });
});

app.use('/api/auth', authRouter)

app.use(errorMiddleware)

export default app;