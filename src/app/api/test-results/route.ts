import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { GameScoreEntry } from "@/types/learning";

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "bolenglish-data")
  : path.join(process.cwd(), ".data");
const RESULTS_FILE = path.join(DATA_DIR, "shared-results.json");

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(RESULTS_FILE)) {
    fs.writeFileSync(RESULTS_FILE, "[]", "utf8");
  }
}

function readResults(): GameScoreEntry[] {
  ensureStore();
  try {
    const raw = fs.readFileSync(RESULTS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Result id is required." }, { status: 400 });
  }
  const all = readResults();
  const found = all.find((r) => r.id === id);
  if (!found) {
    return NextResponse.json({ error: "Result not found." }, { status: 404 });
  }
  return NextResponse.json({ result: found });
}

export async function POST(req: NextRequest) {
  try {
    const entry = (await req.json()) as GameScoreEntry;
    if (!entry?.id || !Array.isArray(entry.results)) {
      return NextResponse.json({ error: "Invalid result payload." }, { status: 400 });
    }
    const all = readResults().filter((r) => r.id !== entry.id);
    all.unshift(entry);
    // Keep latest 200 shared results
    fs.writeFileSync(
      RESULTS_FILE,
      JSON.stringify(all.slice(0, 200), null, 2),
      "utf8"
    );
    return NextResponse.json({ ok: true, id: entry.id });
  } catch {
    return NextResponse.json(
      { error: "Unable to save shared result." },
      { status: 500 }
    );
  }
}
