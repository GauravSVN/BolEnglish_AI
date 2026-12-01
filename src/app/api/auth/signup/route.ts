import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  createInitialStudentState,
  hashPassword,
  readUsers,
  SESSION_COOKIE_NAME,
  signSessionToken,
  writeUsers,
} from "@/lib/local-auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim() || "Learner";
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const users = readUsers();
    if (users.some((u) => u.email === email)) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please Login." },
        { status: 409 }
      );
    }

    const id = crypto.randomUUID();
    const studentState = createInitialStudentState(fullName);
    const newUser = {
      id,
      name: fullName,
      email,
      passwordHash: hashPassword(password),
      studentState,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    writeUsers(users);

    const token = signSessionToken(id, email);
    const res = NextResponse.json({
      user: { id, name: fullName, email },
      studentState,
    });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to create account right now." },
      { status: 500 }
    );
  }
}
