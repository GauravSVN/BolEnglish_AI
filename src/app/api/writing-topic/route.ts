import { NextRequest, NextResponse } from "next/server";
import { LearningLevel } from "@/types/learning";

interface ReqBody {
  topic: string;
  level?: LearningLevel;
}

function buildFallbackWriting(topic: string, level: LearningLevel) {
  const clean = topic.trim();
  return {
    id: `aiwp-${Date.now()}`,
    level,
    category: "AI Custom",
    title: `Write About: ${clean}`,
    hindiTitle: `लिखने का अभ्यास: ${clean}`,
    promptEn: `Write 4–6 clear English sentences about "${clean}". Include one clear opening line, one supporting example, and avoid redundant words like 'return back' or 'discuss about'.`,
    sampleAnswer: `Today I would like to share my thoughts on ${clean}. In daily life, understanding ${clean} helps us communicate more clearly and thoughtfully. For example, when we take a moment to organize our ideas before writing, our message becomes polite and easy to follow. Overall, consistent practice on topics like ${clean} builds strong written confidence.`,
    relatedLinks: [
      {
        label: `YouTube: Writing Tips on ${clean}`,
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${clean} english writing practice`)}`,
      },
    ],
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ReqBody;
    const topic = (body.topic || "").trim();
    const level: LearningLevel = body.level || "intermediate";
    if (!topic) {
      return NextResponse.json({ error: "Topic is required." }, { status: 400 });
    }
    const fallback = buildFallbackWriting(topic, level);
    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      try {
        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqKey}`,
          },
          signal: AbortSignal.timeout(10000),
          body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            response_format: { type: "json_object" },
            messages: [
              {
                role: "system",
                content: `Create an English writing practice prompt and a clean 4-6 sentence model sample answer on the user's topic for a ${level} learner.
Respond ONLY with valid JSON:
{
  "title": "Prompt title",
  "hindiTitle": "Hindi title",
  "promptEn": "Clear 1-2 sentence writing instruction",
  "sampleAnswer": "Clean 4-6 sentence English model answer"
}`,
              },
              { role: "user", content: `Topic: ${topic}` },
            ],
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const parsed = JSON.parse(data.choices?.[0]?.message?.content || "{}");
          if (parsed.promptEn && parsed.sampleAnswer) {
            return NextResponse.json({
              prompt: {
                ...fallback,
                title: parsed.title || fallback.title,
                hindiTitle: parsed.hindiTitle || fallback.hindiTitle,
                promptEn: parsed.promptEn,
                sampleAnswer: parsed.sampleAnswer,
              },
            });
          }
        }
      } catch {
        // fallback
      }
    }
    return NextResponse.json({ prompt: fallback });
  } catch {
    return NextResponse.json({ error: "Failed to generate writing prompt." }, { status: 500 });
  }
}
