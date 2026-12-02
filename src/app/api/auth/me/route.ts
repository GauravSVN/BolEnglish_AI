import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getSessionCookieOptions,
  hashPassword,
  readUsers,
  SESSION_COOKIE_NAME,
  verifySessionToken,
  writeUsers,
} from "@/lib/local-auth";
import { StudentState } from "@/types/learning";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);
  if (!session) {
    return NextResponse.json({ user: null, studentState: null });
  }

  const users = readUsers();
  const user = users.find((u) => u.id === session.uid || u.email === session.email);
  if (!user) {
    // Reconstruct authenticated identity from verified HMAC token across serverless instances
    return NextResponse.json({
      user: { id: session.uid, name: session.name, email: session.email },
      studentState: null,
    });
  }

  return NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email },
    studentState: user.studentState,
  });
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);
  if (!session) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { studentState?: StudentState };
    if (!body.studentState) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const users = readUsers();
    const idx = users.findIndex((u) => u.id === session.uid || u.email === session.email);
    const nextName =
      typeof body.studentState.name === "string" &&
      body.studentState.name.trim()
        ? body.studentState.name.trim()
        : idx !== -1
        ? users[idx].name
        : session.name;

    if (idx === -1) {
      users.push({
        id: session.uid,
        name: nextName,
        email: session.email,
        passwordHash: hashPassword(crypto.randomBytes(32).toString("hex")),
        studentState: {
          ...body.studentState,
          name: nextName,
        },
        createdAt: new Date().toISOString(),
      });
    } else {
      users[idx] = {
        ...users[idx],
        name: nextName,
        studentState: {
          ...body.studentState,
          name: nextName,
        },
      };
    }

    writeUsers(users);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, "", getSessionCookieOptions(0));
  return res;
}
