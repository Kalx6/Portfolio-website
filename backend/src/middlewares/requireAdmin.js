import { AppError } from "../utils/AppError.js";
import { verifyAdminToken } from "../services/auth.service.js";

export function requireAdmin(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new AppError("Authentication required", 401);
  }

  try {
    req.admin = verifyAdminToken(token);
  } catch {
    throw new AppError("Invalid or expired session", 401);
  }

  next();
}