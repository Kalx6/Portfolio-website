import { AppError } from "../utils/AppError.js";
import { loginSchema } from "../validators/admin.validator.js";
import {
  verifyAdminPassword,
  signAdminToken,
  TOKEN_TTL_SECONDS,
} from "../services/auth.service.js";

export async function login(req, res) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) throw new AppError("Password is required", 400);

  const ok = await verifyAdminPassword(parsed.data.password);
  if (!ok) throw new AppError("Invalid credentials", 401);

  res.status(200).json({
    success: true,
    token: signAdminToken(),
    expiresIn: TOKEN_TTL_SECONDS,
  });
}

// Lets the frontend check "is my stored token still valid?" on page load
export function me(req, res) {
  res.status(200).json({ success: true, admin: true });
}