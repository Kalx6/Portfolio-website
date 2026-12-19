import { scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const scryptAsync = promisify(scrypt);

export const TOKEN_TTL_SECONDS = 2 * 60 * 60; // 2 hours

// Stored format: scrypt:<saltHex>:<hashHex>
export async function verifyAdminPassword(plain) {
  const [scheme, saltHex, hashHex] = env.ADMIN_PASSWORD_HASH.split(":");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;

  const expected = Buffer.from(hashHex, "hex");
  const actual = await scryptAsync(
    plain,
    Buffer.from(saltHex, "hex"),
    expected.length,
  );
  return timingSafeEqual(actual, expected);
}

export function signAdminToken() {
  return jwt.sign({ role: "admin" }, env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: TOKEN_TTL_SECONDS,
  });
}

export function verifyAdminToken(token) {
  // Pinning the algorithm blocks "alg: none" and algorithm-swap attacks
  return jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });
}