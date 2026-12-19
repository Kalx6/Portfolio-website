import { randomBytes, scryptSync } from "node:crypto";

const password = process.env.ADMIN_PW;
if (!password || password.length < 12) {
  console.error("ADMIN_PW must be set and at least 12 characters long.");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64);

console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt.toString("hex")}:${hash.toString("hex")}`);
console.log(`JWT_SECRET=${randomBytes(48).toString("hex")}`);