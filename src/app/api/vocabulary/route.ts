import { NextRequest, NextResponse } from "next/server";
import { FlashcardItem, LearningLevel } from "@/types/learning";

interface GenerateVocabBody {
  level?: "all" | LearningLevel;
  excludePhrases?: string[];
  count?: number;
  topicHint?: string;
}

const BACKUP_DYNAMIC_BATCH: Omit<FlashcardItem, "id">[] = [
  {
    level: "beginner",
    category: "Daily Response",
    phrase: "Sounds good to me",
    phonetic: "/saʊndz ɡʊd tuː miː/",
    meaning: "Friendly way to agree with someone's plan or suggestion.",
    hindiMeaning: "मुझे यह प्लान बिल्कुल ठीक लग रहा है।",
    example: "Let's meet at 5 PM outside the metro station — sounds good to me!",
    usageTip: "Far warmer and more natural than saying only 'Okay ok'.",
  },
  {
    level: "beginner",
    category: "Polite Request",
    phrase: "Could you lend me a hand?",
    phonetic: "/kʊd juː lend miː ə hænd/",
    meaning: "Polite everyday way to ask someone for quick help.",
    hindiMeaning: "क्या आप मेरी थोड़ी मदद कर सकते हैं?",
    example: "Could you lend me a hand carrying these bags upstairs?",
    usageTip: "Works naturally at home, college, or in the office.",
  },
  {
    level: "intermediate",
    category: "Conversational",
    phrase: "Bear with me a second",
    phonetic: "/ber wɪð miː ə ˈsekənd/",
    meaning: "Polite way to ask someone to wait briefly while you check something.",
    hindiMeaning: "बस एक सेकंड रुकिए / थोड़ा धैर्य रखें।",
    example: "Bear with me a second while I open the report on my screen.",
    usageTip: "Very useful during calls, interviews, and screen sharing.",
  },
  {
    level: "intermediate",
    category: "Workplace",
    phrase: "I'll keep you in the loop",
    phonetic: "/aɪl kiːp juː ɪn ðə luːp/",
    meaning: "Promise to keep someone updated as things progress.",
    hindiMeaning: "मैं आपको हर अपडेट की जानकारी देता रहूँगा।",
    example: "Once the client replies tonight, I'll keep you in the loop.",
    usageTip: "Common everyday office phrase for teamwork.",
  },
  {
    level: "intermediate",
    category: "Fluency Booster",
    phrase: "On second thought",
    phonetic: "/ɒn ˈsekənd θɔːt/",
    meaning: "Used when you reconsider and change your mind politely.",
    hindiMeaning: "दोबारा सोचने पर / अब मुझे लगता है कि...",
    example: "On second thought, let's take the morning train instead.",
    usageTip: "Smooth transition when updating your decision.",
  },
  {
    level: "advanced",
    category: "Executive Polish",
    phrase: "Let's address the elephant in the room",
    phonetic: "/lets əˈdres ði ˈelɪfənt ɪn ðə ruːm/",
    meaning: "Openly discuss an obvious issue everyone is avoiding.",
    hindiMeaning: "चलिए उस मुख्य समस्या पर सीधी बात करते हैं जिससे सब बच रहे हैं।",
    example: "Before we set deadlines, let's address the elephant in the room — staffing.",
    usageTip: "Shows leadership clarity in tough meetings.",
  },
  {
    level: "advanced",
    category: "Diplomatic",
    phrase: "I see where you're coming from",
    phonetic: "/aɪ siː wer jʊr ˈkʌmɪŋ frʌm/",
    meaning: "Show genuine empathy for another person's viewpoint before replying.",
    hindiMeaning: "मैं समझता हूँ कि आप किस नज़रिए से यह बात कह रहे हैं।",
    example: "I see where you're coming from, though we also need to watch costs.",
    usageTip: "Disarms arguments during negotiations cleanly.",
  },
  {
    level: "beginner",
    category: "Daily Conversation",
    phrase: "That slipped my mind",
    phonetic: "/ðæt slɪpt maɪ maɪnd/",
    meaning: "Polite way to say you completely forgot something.",
    hindiMeaning: "अरे, यह बात मेरे दिमाग से निकल गई।",
    example: "I'm so sorry I didn't call back — it totally slipped my mind.",
    usageTip: "Softer and friendlier than 'I forgot'.",
  },
];

function sanitizeCards(
  rawList: unknown[],
  requestedLevel: "all" | LearningLevel,
  excludeSet: Set<string>
): FlashcardItem[] {
  const validLevels: LearningLevel[] = ["beginner", "intermediate", "advanced"];
  const stamp = Date.now().toString(36);
  const out: FlashcardItem[] = [];

  for (let i = 0; i < rawList.length; i++) {
    const row = rawList[i] as Record<string, unknown>;
    if (!row || typeof row.phrase !== "string" || !row.phrase.trim()) continue;
    const phrase = row.phrase.trim();
    const norm = phrase.toLowerCase();
    if (excludeSet.has(norm)) continue;
    excludeSet.add(norm);

    const rawLevel = String(row.level || "").toLowerCase() as LearningLevel;
    const level: LearningLevel =
      requestedLevel !== "all"
        ? requestedLevel
        : validLevels.includes(rawLevel)
        ? rawLevel
        : "intermediate";

    out.push({
      id: `ai-voc-${stamp}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      level,
      category: String(row.category || "Daily Use").trim(),
      partOfSpeech: String(row.partOfSpeech || "").trim() || undefined,
      phrase,
      phonetic: String(row.phonetic || "/spəʊkən ˈɪŋɡlɪʃ/").trim(),
      meaning: String(
        row.meaning || "Useful natural English phrase for everyday speaking."
      ).trim(),
      hindiMeaning: String(
        row.hindiMeaning || "रोज़मर्रा की बातचीत में उपयोगी स्वाभाविक वाक्य।"
      ).trim(),
      example: String(row.example || `Try using "${phrase}" in conversation today.`).trim(),
      usageTip: String(
        row.usageTip || "Practice saying this aloud twice for natural flow."
      ).trim(),
    });
  }

  return out;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as GenerateVocabBody;
    const level = body.level || "all";
    const count = Math.min(12, Math.max(4, Number(body.count || 8)));
    const excludeList = Array.isArray(body.excludePhrases)
      ? body.excludePhrases.slice(-120).map((s) => String(s).trim())
      : [];
    const excludeSet = new Set(excludeList.map((s) => s.toLowerCase()));

    const levelInstruction =
      level === "all"
        ? 'Mix across "beginner", "intermediate", and "advanced" levels.'
        : `All items MUST use level "${level}".`;

    const promptText = `Generate ${count} brand-new, practical Spoken English vocabulary words, idioms, or conversational phrases for Indian learners.
${levelInstruction}
Avoid ALL of these already-seen phrases: ${JSON.stringify(excludeList)}.
Focus area: ${body.topicHint || "everyday conversations, workplace calls, polite requests, confidence boosters, storytelling connectors, modern daily expressions"}.
Return ONLY valid JSON:
{
  "cards": [
    {
      "level": "beginner" | "intermediate" | "advanced",
      "category": "2-word label like Daily Phrase, Workplace, Idiom, Power Verb",
      "partOfSpeech": "Exact grammatical section: Noun | Verb | Adjective | Adverb | Phrasal Verb | Idiom / Expression",
      "phrase": "natural spoken English phrase or word",
      "phonetic": "/IPA pronunciation/",
      "meaning": "1 crisp English definition",
      "hindiMeaning": "concise natural Devanagari Hindi meaning",
      "example": "1 realistic spoken sentence using the phrase",
      "usageTip": "1 short practical tip in English"
    }
  ]
}`;

    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      try {
        const res = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${groqKey}`,
            },
            signal: AbortSignal.timeout(12000),
            body: JSON.stringify({
              model: "openai/gpt-oss-20b",
              temperature: 0.9,
              response_format: { type: "json_object" },
              messages: [{ role: "user", content: promptText }],
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const raw = data?.choices?.[0]?.message?.content;
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed.cards)) {
              const cards = sanitizeCards(parsed.cards, level, excludeSet);
              if (cards.length > 0) {
                return NextResponse.json({ cards, provider: "groq-ai" });
              }
            }
          }
        }
      } catch {
        // Fall through to Gemini or backup
      }
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const gRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(12000),
            body: JSON.stringify({
              contents: [{ parts: [{ text: promptText }] }],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.9,
              },
            }),
          }
        );
        if (gRes.ok) {
          const gData = await gRes.json();
          const raw = gData?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed.cards)) {
              const cards = sanitizeCards(parsed.cards, level, excludeSet);
              if (cards.length > 0) {
                return NextResponse.json({ cards, provider: "gemini-ai" });
              }
            }
          }
        }
      } catch {
        // Fall through to backup
      }
    }

    // Smart built-in backup filtered cleanly against excludeSet
    const fallbackPool =
      level === "all"
        ? BACKUP_DYNAMIC_BATCH
        : BACKUP_DYNAMIC_BATCH.filter((c) => c.level === level);
    const cards = sanitizeCards(
      fallbackPool.length > 0 ? fallbackPool : BACKUP_DYNAMIC_BATCH,
      level,
      excludeSet
    );
    return NextResponse.json({ cards, provider: "curated-pack" });
  } catch {
    return NextResponse.json(
      { error: "Unable to generate new vocabulary right now." },
      { status: 500 }
    );
  }
}
