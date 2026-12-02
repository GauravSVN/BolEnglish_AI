import { NextRequest, NextResponse } from "next/server";
import { LearningLevel } from "@/types/learning";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const goal = String(body.goal || "").trim();
    const level: LearningLevel = body.level || "intermediate";

    if (!goal) {
      return NextResponse.json(
        { error: "Please enter a job role or speaking goal." },
        { status: 400 }
      );
    }

    const fallback = {
      title: `Custom Pack: ${goal}`,
      questions: [
        `Tell me about yourself and why you are interested in ${goal}.`,
        `What is your biggest strength for ${goal}?`,
        `Describe a challenge you solved recently related to ${goal}.`,
        `How do you handle tight deadlines or pressure in ${goal}?`,
        `Where do you see yourself growing in the next two years?`,
      ],
      phrases: [
        {
          english: "I bring hands-on experience and a fast-learning mindset.",
          meaning: "Highlights practical capability and adaptability.",
          hindi: "मैं व्यावहारिक अनुभव और तेज़ी से सीखने की सोच लाता हूँ।",
        },
        {
          english: "To put this in perspective, I focus on accuracy and teamwork.",
          meaning: "A polished executive opener to frame your priorities.",
          hindi: "सही संदर्भ में देखें तो, मैं सटीकता और टीमवर्क पर ध्यान देता हूँ।",
        },
        {
          english: "In my previous project, I took ownership of solving the bottleneck.",
          meaning: "Demonstrates proactive accountability and problem solving.",
          hindi: "अपने पिछले प्रोजेक्ट में मैंने समस्या को सुलझाने की ज़िम्मेदारी ली।",
        },
        {
          english: "Could you please clarify the expectations for the first 90 days?",
          meaning: "A smart, goal-oriented closing question for interviewers.",
          hindi: "क्या आप कृपया पहले 90 दिनों की अपेक्षाएं स्पष्ट कर सकते हैं?",
        },
        {
          english: "I look forward to contributing meaningfully to your team.",
          meaning: "A warm, confident closing remark in interviews or emails.",
          hindi: "मैं आपकी टीम में सार्थक योगदान देने के लिए उत्सुक हूँ।",
        },
      ],
      provider: "built-in-pack",
    };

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
            signal: AbortSignal.timeout(10000),
            body: JSON.stringify({
              model: "openai/gpt-oss-20b",
              response_format: { type: "json_object" },
              messages: [
                {
                  role: "user",
                  content: `Create a Spoken English preparation pack for an Indian learner.
Goal/Role: "${goal}". Level: ${level}.
Return ONLY valid JSON:
{
  "title": "Short title",
  "questions": ["5 realistic interview/conversation questions tailored to this goal"],
  "phrases": [
    { "english": "natural power phrase", "meaning": "concise English meaning/usage note", "hindi": "concise Hindi meaning" }
  ]
}
Include exactly 5 questions and 5 phrases.`,
                },
              ],
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const raw = data?.choices?.[0]?.message?.content;
          if (raw) {
            const parsed = JSON.parse(raw);
            if (
              Array.isArray(parsed.questions) &&
              Array.isArray(parsed.phrases)
            ) {
              return NextResponse.json({
                title: parsed.title || fallback.title,
                questions: parsed.questions.slice(0, 5),
                phrases: parsed.phrases.slice(0, 5),
                provider: "groq-ai",
              });
            }
          }
        }
      } catch {
        // Fallback
      }
    }

    return NextResponse.json(fallback);
  } catch {
    return NextResponse.json(
      { error: "Unable to generate custom pack." },
      { status: 500 }
    );
  }
}
