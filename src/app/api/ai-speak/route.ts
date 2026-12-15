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
  mistakeSpot: string;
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
      mistakeSpot: "Opening with 'Myself' as subject instead of 'I am / My name is'.",
      betterPhrasing: message.replace(/myself\s+/i, "I am "),
      hindiTip:
        "'Myself' से अपना नाम बताना गलत है — हमेशा 'I am' या 'My name is' से शुरू करें।",
      fluencyScore: 76,
      provider: "built-in-coach",
    };
  }

  if (lower.includes("am having") || lower.includes("having experience")) {
    return {
      reply:
        "Good clarity! What was the most interesting part of your experience so far?",
      avoid: "I am having ... experience",
      mistakeSpot: "Used continuous 'am having' for experience/possession instead of simple 'have'.",
      betterPhrasing: message.replace(/am having/i, "have").replace(/\bexperience\b/i, "of experience"),
      hindiTip:
        "Experience या पास होने की बात बताते समय 'am having' नहीं, सीधा 'have' बोलें।",
      fluencyScore: 79,
      provider: "built-in-coach",
    };
  }

  if (lower.includes("revert back") || lower.includes("return back") || lower.includes("discuss about")) {
    const fixed = message
      .replace(/revert back/gi, "get back to you")
      .replace(/return back/gi, "return")
      .replace(/discuss about/gi, "discuss");
    return {
      reply:
        "Got it! That sounds very polite. How quickly can you share an update?",
      avoid: message,
      mistakeSpot: "Added extra word ('back' / 'about') after a verb that already includes that meaning.",
      betterPhrasing: fixed,
      hindiTip: "'Return/Revert' के साथ 'back' और 'Discuss' के साथ 'about' नहीं लगता।",
      fluencyScore: 81,
      provider: "built-in-coach",
    };
  }

  if (lower.includes("didn't knew") || lower.includes("did not knew")) {
    return {
      reply:
        "Thank you for explaining that honestly! What did you do next to fix the situation?",
      avoid: "didn't knew",
      mistakeSpot: "Used Past V2 ('knew') after 'didn't' instead of Base Verb V1 ('know').",
      betterPhrasing: message.replace(/didn't knew/i, "didn't know").replace(/did not knew/i, "did not know"),
      hindiTip: "'Did' या 'Didn't' के बाद हमेशा Verb की 1st Form ('know') लगती है।",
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
      "Strong framing! Try sharpening the impact with a specific outcome. How would you summarize that for a client?",
  };

  return {
    reply: `${followUps[level]} (${scenario} practice)`,
    avoid: "None — natural phrasing!",
    mistakeSpot: "No major grammar or pronunciation error detected. Keep adding connectors for longer fluency!",
    betterPhrasing: message.charAt(0).toUpperCase() + message.slice(1),
    hindiTip:
      "आपका वाक्य सही है! अब इसे एक कदम आगे बढ़ाने के लिए 'Because' या 'For example' जोड़कर बोलें।",
    fluencyScore: 88,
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

    const systemPrompt = `You are BolEnglish AI, a patient, accurate Spoken English & Pronunciation Coach for learners.
Student level: ${level}. Scenario: ${scenario}.
Analyze what the student just spoke/typed carefully for:
1. Grammar, tense, article, preposition, or Indian-English phrasing mistakes.
2. Pronunciation/speech-to-text clues (if a word sounds mispronounced or swapped like seat/sheet, very/worry, etc.).
Point out the EXACT wrong word/phrase in "avoid" (or "None — natural phrasing!" if completely accurate), explain clearly WHERE & WHY the mistake happened in "mistakeSpot", give the complete corrected natural English sentence in "betterPhrasing", give a short conversational follow-up in "reply", and a clear Hinglish/Hindi tip in "hindiTip" explaining "aise nahi, aise bolein".
Respond ONLY with valid JSON:
{
  "reply": "Short 1-2 sentence conversational response & follow-up question",
  "avoid": "Exact wrong phrase/word spoken by user (or 'None — natural phrasing!' if clean)",
  "mistakeSpot": "1 crisp sentence explaining exactly where the mistake occurred and how to fix pronunciation/grammar",
  "betterPhrasing": "Complete, natural corrected English sentence the student should say",
  "hindiTip": "1 concise friendly Hinglish/Hindi tip explaining why & how to say it right",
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
