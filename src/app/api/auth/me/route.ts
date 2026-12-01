import { NextRequest, NextResponse } from "next/server";
import {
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
  const user = users.find((u) => u.id === session.uid);
  if (!user) {
    return NextResponse.json({ user: null, studentState: null });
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
    const idx = users.findIndex((u) => u.id === session.uid);
    if (idx === -1) {
      return NextResponse.json({ ok: false }, { status: 404 });
    }

    const nextName =
      typeof body.studentState.name === "string" &&
      body.studentState.name.trim()
        ? body.studentState.name.trim()
        : users[idx].name;

    users[idx] = {
      ...users[idx],
      name: nextName,
      studentState: {
        ...body.studentState,
        name: nextName,
      },
    };
    writeUsers(users);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
