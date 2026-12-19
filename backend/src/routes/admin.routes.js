import { Router } from "express";
import { adminLoginLimiter } from "../middlewares/rateLimiter.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";
import { login, me } from "../controllers/admin.controller.js";

const router = Router();

// Public: the only unauthenticated admin route
router.post("/login", adminLoginLimiter, login);

// Everything registered below this line requires a valid admin token
router.use(requireAdmin);
router.get("/me", me);

export default router;