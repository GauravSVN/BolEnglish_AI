import { NextRequest, NextResponse } from "next/server";

interface GdReqBody {
  mode: "generate-gd" | "gd-debate" | "personality-coach";
  topic?: string;
  userMessage?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GdReqBody;
    const groqKey = process.env.GROQ_API_KEY;

    if (body.mode === "generate-gd") {
      const topic = (body.topic || "AI in Daily Life").trim();
      const fallback = {
        id: `aigd-${Date.now()}`,
        title: topic,
        hindiTitle: `AI GD विषय: ${topic}`,
        forPoints: [
          `Encourages innovation, efficiency, and new opportunities around ${topic}.`,
          `Helps individuals and teams adapt faster to modern demands.`,
        ],
        againstPoints: [
          `Requires clear rules, balance, and awareness to avoid misuse.`,
          `Can create challenges if people ignore human values and ethics.`,
        ],
        openingLine: `Good morning everyone. Today's topic, "${topic}", has both promising benefits and important responsibilities. In my view, a balanced and practical approach is the key.`,
      };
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
                  content: `Generate a structured Group Discussion (GD) prep card for the given topic.
Respond ONLY with valid JSON:
{
  "title": "Clean GD topic title",
  "hindiTitle": "Hindi translation of topic",
  "forPoints": ["2 strong supporting points"],
  "againstPoints": ["2 strong counter-points"],
  "openingLine": "Polite, impactful 2-sentence GD opening line"
}`,
                },
                { role: "user", content: `GD Topic: ${topic}` },
              ],
            }),
          });
          if (res.ok) {
            const d = await res.json();
            const parsed = JSON.parse(d.choices?.[0]?.message?.content || "{}");
            if (parsed.openingLine && Array.isArray(parsed.forPoints)) {
              return NextResponse.json({ gdTopic: { ...fallback, ...parsed } });
            }
          }
        } catch {
          // fallback
        }
      }
      return NextResponse.json({ gdTopic: fallback });
    }

    if (body.mode === "personality-coach") {
      const situation = (body.userMessage || body.topic || "Interview nervousness").trim();
      const fallback = {
        adviceHi: `"${situation}" जैसी स्थिति में सबसे पहले अपनी साँस धीमी करें, कंधे सीधे रखें और चेहरे पर शांत मुस्कान रखें। घबराकर तेज़ बोलने के बजाय छोटा विराम (1 सेकंड) लेकर बोलें — इससे आपका आत्मविश्वास तुरंत बढ़ता है।`,
        actionSteps: [
          "Pause for 1 calm breath before answering.",
          "Keep eye contact steady and avoid fidgeting with your hands.",
          "Speak 10% slower than usual and finish your sentence clearly.",
        ],
        powerSentence: "Thank you for that question. Let me share my perspective clearly in two brief points.",
      };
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
                  content: `You are an expert Personality Development, Body Language & Executive Communication Coach for Hindi-speaking learners.
Give practical advice in Hindi ("adviceHi"), 3 crisp action steps in English ("actionSteps"), and 1 confident English power sentence ("powerSentence").
Respond ONLY with valid JSON:
{
  "adviceHi": "2-3 sentences of warm, practical coaching in Hindi",
  "actionSteps": ["Step 1", "Step 2", "Step 3"],
  "powerSentence": "1 confident English sentence they can use right away"
}`,
                },
                { role: "user", content: `Situation: ${situation}` },
              ],
            }),
          });
          if (res.ok) {
            const d = await res.json();
            const parsed = JSON.parse(d.choices?.[0]?.message?.content || "{}");
            if (parsed.adviceHi && parsed.powerSentence) {
              return NextResponse.json({ coaching: parsed });
            }
          }
        } catch {
          // fallback
        }
      }
      return NextResponse.json({ coaching: fallback });
    }

    // gd-debate mode: Multi-panelist AI GD response
    const topic = (body.topic || "Work From Home vs Office").trim();
    const userMsg = (body.userMessage || "").trim();
    const fallback = {
      panelistName: "Ananya (GD Challenger)",
      panelistReplyEn: `That is an interesting point on ${topic}. However, have you considered how team collaboration or long-term adaptability might be affected? How would you handle that challenge?`,
      coachFeedbackHi: `बहुत बढ़िया पॉइंट रखा! अपनी बात को और असरदार बनाने के लिए "I agree with the previous speaker, and I would like to add..." जैसे विनम्र वाक्य से शुरुआत करें।`,
      betterPhrasing: `Building on that point, I strongly believe that a balanced approach to ${topic} delivers the best long-term results.`,
      scores: { logic: 84, politeness: 88, fluency: 82 },
    };

    if (groqKey && userMsg) {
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
                content: `You are simulating a live Group Discussion (GD) panel on "${topic}" AND coaching the student in Hindi.
1. Play a polite co-panelist ("panelistName" + "panelistReplyEn") who responds to the student's point and asks a counter/follow-up question in English.
2. Coach the student in simple Hindi ("coachFeedbackHi") and give a polished executive English version ("betterPhrasing") + scores (0-100).
Respond ONLY with valid JSON:
{
  "panelistName": "Rohan (GD Panelist)",
  "panelistReplyEn": "2 sentences reacting to user's point and asking a follow-up",
  "coachFeedbackHi": "1-2 sentences in Hindi explaining what was good and what to improve",
  "betterPhrasing": "Polished English version of the user's GD point",
  "scores": { "logic": 85, "politeness": 90, "fluency": 82 }
}`,
              },
              { role: "user", content: userMsg },
            ],
          }),
        });
        if (res.ok) {
          const d = await res.json();
          const parsed = JSON.parse(d.choices?.[0]?.message?.content || "{}");
          if (parsed.panelistReplyEn && parsed.coachFeedbackHi) {
            return NextResponse.json({ debate: parsed });
          }
        }
      } catch {
        // fallback
      }
    }
    return NextResponse.json({ debate: fallback });
  } catch {
    return NextResponse.json({ error: "GD AI Coach error." }, { status: 500 });
  }
}
