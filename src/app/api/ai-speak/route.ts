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
        "बहुत बढ़िया आत्मविश्वास! 'Myself' की जगह 'I am' या 'My name is' बोलें। अब थोड़ा और बताइए कि आप अभी क्या पढ़ाई या काम करते हैं?",
      avoid: message,
      mistakeSpot:
        "वाक्य की शुरुआत 'Myself' से की गई है, जबकि सब्जेक्ट के लिए 'I am' या 'My name is' सही होता है।",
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
        "आपका वाक्य अच्छा है! बस 'am having' की जगह सीधा 'have' बोलें। अब बताइए कि आपके अनुभव का सबसे दिलचस्प हिस्सा क्या रहा?",
      avoid: "I am having ... experience",
      mistakeSpot:
        "अनुभव या किसी चीज़ के पास होने के लिए 'am having' (continuous) नहीं, बल्कि साधारण 'have' इस्तेमाल होता है।",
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
        "बहुत अच्छा और विनम्र तरीका है! बस ध्यान रखें कि 'return' या 'revert' के साथ 'back' और 'discuss' के साथ 'about' नहीं लगता। आप कब तक अपडेट साझा कर सकते हैं?",
      avoid: message,
      mistakeSpot:
        "क्रिया के बाद अनावश्यक शब्द ('back' या 'about') जुड़ा है, जबकि क्रिया में वह अर्थ पहले से शामिल है।",
      betterPhrasing: fixed,
      hindiTip: "'Return/Revert' के साथ 'back' और 'Discuss' के साथ 'about' नहीं लगता।",
      fluencyScore: 81,
      provider: "built-in-coach",
    };
  }

  if (lower.includes("didn't knew") || lower.includes("did not knew")) {
    return {
      reply:
        "ईमानदारी से बताने के लिए धन्यवाद! ध्यान रखें कि 'didn't' के बाद हमेशा Verb की 1st form ('know') आती है। इसके बाद आपने स्थिति को कैसे संभाला?",
      avoid: "didn't knew",
      mistakeSpot:
        "'didn't' के बाद Past फॉर्म V2 ('knew') लगा है, जबकि हमेशा Base Verb V1 ('know') का प्रयोग होता है।",
      betterPhrasing: message.replace(/didn't knew/i, "didn't know").replace(/did not knew/i, "did not know"),
      hindiTip: "'Did' या 'Didn't' के बाद हमेशा Verb की 1st Form ('know') लगती है।",
      fluencyScore: 78,
      provider: "built-in-coach",
    };
  }

  const followUps: Record<LearningLevel, string> = {
    beginner:
      "शाबाश! आपका वाक्य बिल्कुल साफ़ और समझने में आसान है। क्या आप अपनी दिनचर्या (daily routine) के बारे में एक और वाक्य बोल सकते हैं?",
    intermediate:
      "बहुत बढ़िया प्रवाह! और ज़्यादा स्वाभाविक लगने के लिए अगले वाक्य को 'Actually' या 'As a result' से जोड़कर बोलें। आगे क्या हुआ?",
    advanced:
      "मज़बूत और स्पष्ट अभिव्यक्ति! इसे और असरदार बनाने के लिए कोई ठोस परिणाम जोड़ें। आप इसे क्लाइंट को संक्षेप में कैसे समझाएंगे?",
  };

  return {
    reply: `${followUps[level]} (${scenario})`,
    avoid: "कोई बड़ी गलती नहीं — स्वाभाविक वाक्य!",
    mistakeSpot:
      "कोई बड़ी ग्रामर या उच्चारण की गलती नहीं मिली। लंबा बोलने के लिए 'Because' या 'For example' जैसे शब्द जोड़ते रहें!",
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

    const systemPrompt = `You are BolEnglish AI, a patient, accurate Spoken English & Pronunciation Coach for Hindi-speaking learners.
Student level: ${level}. Scenario: ${scenario}.
Analyze what the student just spoke/typed carefully for:
1. Grammar, tense, article, preposition, or Indian-English phrasing mistakes.
2. Pronunciation/speech-to-text clues (if a word sounds mispronounced or swapped like seat/sheet, very/worry, etc.).
IMPORTANT: Explain EVERYTHING to the student in simple, natural Hindi (Devanagari script) instead of English — only keep the corrected English sentence in "betterPhrasing" and the exact wrong English phrase in "avoid".
Respond ONLY with valid JSON:
{
  "reply": "1-2 sentences in simple Hindi encouraging the student, explaining what to improve, and asking a friendly follow-up question in Hindi",
  "avoid": "Exact wrong English phrase/word spoken by user (or 'कोई गलती नहीं — स्वाभाविक वाक्य!' if clean)",
  "mistakeSpot": "1 crisp sentence in Hindi explaining exactly where the mistake occurred and why",
  "betterPhrasing": "Complete, natural corrected English sentence the student should say",
  "hindiTip": "1 concise friendly Hindi tip explaining 'ऐसे नहीं, ऐसे बोलें'",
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
