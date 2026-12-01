import { NextRequest, NextResponse } from "next/server";
import { LearningLevel } from "@/types/learning";

interface SpeakRequestBody {
  message: string;
  level: LearningLevel;
  scenario: string;
  history?: { role: "user" | "assistant"; content: string }[];
}

interface CoachPayload {
  reply: string;
  avoid: string;
  betterPhrasing: string;
  hindiTip: string;
  fluencyScore: number;
  provider: "gemini" | "groq" | "built-in-coach";
}

function builtInFallbackCoach(
  message: string,
  level: LearningLevel,
  scenario: string
): CoachPayload {
  const lower = message.toLowerCase();

  if (lower.includes("myself ")) {
    return {
      reply:
        "Nice confidence! Tell me a little more about what you currently study or work on.",
      avoid: message,
      betterPhrasing: message.replace(/myself\s+/i, "I am "),
      hindiTip:
        "'Myself' se apna naam batana avoid karein — hamesha 'I am' ya 'My name is' use karein.",
      fluencyScore: 76,
      provider: "built-in-coach",
    };
  }

  if (lower.includes("am having") || lower.includes("having experience")) {
    return {
      reply:
        "Good clarity! What was the most interesting part of your experience so far?",
      avoid: "I am having ... experience",
      betterPhrasing: "I have ... of experience",
      hindiTip:
        "Experience ya possession batate waqt 'am having' nahi, simple 'have' lagayein.",
      fluencyScore: 79,
      provider: "built-in-coach",
    };
  }

  if (lower.includes("revert back")) {
    return {
      reply:
        "Got it! That sounds very polite. How quickly can you share an update with the client?",
      avoid: "revert back",
      betterPhrasing: "get back to you / reply",
      hindiTip: "'Revert' ke saath 'back' nahi lagta — 'get back to you' zyada natural hai.",
      fluencyScore: 81,
      provider: "built-in-coach",
    };
  }

  if (lower.includes("didn't knew") || lower.includes("did not knew")) {
    return {
      reply:
        "Thank you for explaining that honestly! What did you do next to fix the situation?",
      avoid: "didn't knew",
      betterPhrasing: "didn't know",
      hindiTip: "'Did' ya 'Didn't' ke baad hamesha verb ki 1st form ('know') use hoti hai.",
      fluencyScore: 78,
      provider: "built-in-coach",
    };
  }

  const followUps: Record<LearningLevel, string> = {
    beginner:
      "Well done! Your sentence is easy to understand. Can you add one more detail about your daily routine?",
    intermediate:
      "Great flow! To sound even smoother, try connecting your next point with 'Actually' or 'As a result'. What happened next?",
    advanced:
      "Strong framing! Try sharpening the impact with a specific metric or outcome. How would you summarize that for leadership?",
  };

  return {
    reply: `${followUps[level]} (${scenario} practice)`,
    avoid: "Short one-line answers without connectors",
    betterPhrasing: `In my experience, ${message.charAt(0).toLowerCase()}${message.slice(1)}`,
    hindiTip:
      "Aap sahi bol rahe hain! Apne jawab ko lamba karne ke liye 'Because' ya 'For example' jodne ki koshish karein.",
    fluencyScore: 84,
    provider: "built-in-coach",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as SpeakRequestBody;
    const message = (body.message || "").trim();
    const level: LearningLevel = body.level || "intermediate";
    const scenario = body.scenario || "Daily Conversation";

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const systemPrompt = `You are BolEnglish AI, a warm, encouraging Spoken English Coach for Indian learners.
Student level: ${level}. Scenario: ${scenario}.
Respond ONLY with valid JSON matching this exact shape:
{
  "reply": "Short 1-2 sentence conversational follow-up question or response",
  "avoid": "Any unnatural phrase or grammar mistake from the user's message (or 'None — natural phrasing!' if clean)",
  "betterPhrasing": "A cleaner, more natural way to say what the user meant",
  "hindiTip": "1 concise, friendly Hinglish/Hindi tip explaining why",
  "fluencyScore": 85
}`;

    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      try {
        const groqRes = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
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
                { role: "system", content: systemPrompt },
                ...(body.history ?? []).slice(-4),
                { role: "user", content: message },
              ],
            }),
          }
        );

        if (groqRes.ok) {
          const data = await groqRes.json();
          const rawText = data?.choices?.[0]?.message?.content;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            return NextResponse.json({ ...parsed, provider: "groq" });
          }
        }
      } catch {
        // Fall through to Gemini or built-in coach
      }
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(8000),
            body: JSON.stringify({
              contents: [
                {
                  role: "user",
                  parts: [
                    {
                      text: `${systemPrompt}\n\nRecent history: ${JSON.stringify(
                        body.history ?? []
                      )}\nStudent said: "${message}"`,
                    },
                  ],
                },
              ],
              generationConfig: { responseMimeType: "application/json" },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            return NextResponse.json({ ...parsed, provider: "gemini" });
          }
        }
      } catch {
        // Fall through to built-in coach
      }
    }

    return NextResponse.json(builtInFallbackCoach(message, level, scenario));
  } catch {
    return NextResponse.json(
      builtInFallbackCoach("Hello!", "beginner", "General"),
      { status: 200 }
    );
  }
}
