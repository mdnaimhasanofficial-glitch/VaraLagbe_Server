import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import {rateLimit} from "express-rate-limit";

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(cors({ origin: "http://localhost:5173" }));
app.use(morgan("dev"));

app.use('/api' , rateLimit({windowMs: 15 * 60 * 100, max: 300}))

// Api end point

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: 'Server health is good!'
  })
});

export default app;
