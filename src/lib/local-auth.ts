import crypto from "crypto";
import fs from "fs";
import path from "path";
import { StudentState } from "@/types/learning";
import { getLocalDateKey } from "@/data/vocabulary";

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  studentState: StudentState;
  createdAt: string;
}

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "bolenglish-data")
  : path.join(process.cwd(), ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const SESSION_SECRET =
  process.env.AUTH_SECRET || "bolenglish-local-session-secret-v1";

export const SESSION_COOKIE_NAME = "bolenglish_session";

export function getSessionCookieOptions(maxAge = 60 * 60 * 24 * 30) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge,
  };
}

export function createInitialStudentState(name: string): StudentState {
  return {
    name,
    assignedLevel: "beginner",
    streakDays: 1,
    lastActiveDate: getLocalDateKey(),
    xpPoints: 0,
    completedLessons: [],
    masteredCards: [],
    savedPhrases: [],
    dailyChecklist: {
      lesson: false,
      vocab: false,
      speaking: false,
    },
    practiceMinutesToday: 0,
    recentFeedback: [],
  };
}

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, "[]", "utf8");
  }
}

export function readUsers(): StoredUser[] {
  ensureStore();
  try {
    const raw = fs.readFileSync(USERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeUsers(users: StoredUser[]) {
  ensureStore();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function signSessionToken(
  userId: string,
  email: string,
  name = "Learner"
): string {
  const payload = Buffer.from(
    JSON.stringify({ uid: userId, email, name, iat: Date.now() })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined
): { uid: string; email: string; name: string } | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    if (parsed?.uid && parsed?.email) {
      return {
        uid: String(parsed.uid),
        email: String(parsed.email),
        name: String(parsed.name || String(parsed.email).split("@")[0] || "Learner"),
      };
    }
    return null;
  } catch {
    return null;
  }
}
