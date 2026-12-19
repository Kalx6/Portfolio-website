import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";
import contactRouter from "./routes/contact.routes.js";
import chatRouter from "./routes/chat.routes.js";
import adminRouter from "./routes/admin.routes.js";

export const app = express();
app.set("trust proxy", 1);

app.use(helmet());
// CORS_ORIGIN may hold several comma-separated origins; trailing slashes are ignored
const allowedOrigins = env.CORS_ORIGIN.split(",").map((o) =>
  o.trim().replace(/\/$/, ""),
);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "10kb" }));

app.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server is healthy" });
});

app.use("/api/contact", contactRouter);
app.use("/api/chat", chatRouter);
app.use("/api/admin", adminRouter);

app.use(notFoundHandler);
app.use(errorHandler);
