import { NextRequest, NextResponse } from "next/server";
import { FunGameType, FunTestEvaluatedItem } from "@/types/learning";

interface SubmissionItem {
  id: string;
  prompt: string;
  userAnswer: string;
  expectedAnswer: string;
  explanation: string;
}

interface EvaluateBody {
  gameType: FunGameType;
  items: SubmissionItem[];
}

function computeLetterGrade(percentage: number): string {
  if (percentage >= 90) return "A+ (Outstanding)";
  if (percentage >= 80) return "A (Excellent)";
  if (percentage >= 65) return "B (Good)";
  if (percentage >= 50) return "C (Keep Improving)";
  return "D (Needs Practice)";
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s']/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function fallbackEvaluate(
  items: SubmissionItem[],
  gameType?: FunGameType
): {
  results: FunTestEvaluatedItem[];
  overallFeedback: string;
  provider: string;
} {
  const results: FunTestEvaluatedItem[] = items.map((item) => {
    const uNorm = normalize(item.userAnswer);
    const eNorm = normalize(item.expectedAnswer);

    if (!uNorm) {
      return {
        id: item.id,
        prompt: item.prompt,
        userAnswer: "(Skipped / No answer)",
        isCorrect: false,
        marksAwarded: 0,
        maxMarks: 10,
        correctAnswer: item.expectedAnswer,
        mistakeExplanation: "No answer was entered for this question.",
        hindiTip: "Agli baar chhota sa bhi jawab likhne ki koshish zaroor karein!",
      };
    }

    if (gameType === "daily-jam") {
      const wordCount = uNorm.split(" ").filter(Boolean).length;
      const marks = wordCount >= 22 ? 9 : wordCount >= 14 ? 8 : wordCount >= 8 ? 6 : 4;
      return {
        id: item.id,
        prompt: item.prompt,
        userAnswer: item.userAnswer,
        isCorrect: marks >= 7,
        marksAwarded: marks,
        maxMarks: 10,
        correctAnswer: item.expectedAnswer,
        mistakeExplanation:
          wordCount >= 14
            ? `Great 60-second fluency! You delivered ${wordCount} words smoothly.`
            : `Good start (${wordCount} words). Try expanding with 2-3 more supporting sentences.`,
        hindiTip: item.explanation,
      };
    }

    if (uNorm === eNorm) {
      return {
        id: item.id,
        prompt: item.prompt,
        userAnswer: item.userAnswer,
        isCorrect: true,
        marksAwarded: 10,
        maxMarks: 10,
        correctAnswer: item.expectedAnswer,
        mistakeExplanation: "Spot-on! Natural and grammatically accurate.",
        hindiTip: "Bilkul sahi jawab! Isi tarah practice jaari rakhein.",
      };
    }

    // Partial similarity check for open-ended / translate / situation answers
    const expectedWords = new Set(eNorm.split(" ").filter((w) => w.length > 2));
    const userWords = uNorm.split(" ").filter((w) => w.length > 2);
    const hits = userWords.filter((w) => expectedWords.has(w)).length;
    const ratio = expectedWords.size > 0 ? hits / expectedWords.size : 0;

    if (ratio >= 0.55 && userWords.length >= 3) {
      return {
        id: item.id,
        prompt: item.prompt,
        userAnswer: item.userAnswer,
        isCorrect: true,
        marksAwarded: 8,
        maxMarks: 10,
        correctAnswer: item.expectedAnswer,
        mistakeExplanation: `Good meaning! Even cleaner phrasing: "${item.expectedAnswer}"`,
        hindiTip: item.explanation,
      };
    }

    return {
      id: item.id,
      prompt: item.prompt,
      userAnswer: item.userAnswer,
      isCorrect: false,
      marksAwarded: ratio >= 0.3 ? 4 : 0,
      maxMarks: 10,
      correctAnswer: item.expectedAnswer,
      mistakeExplanation: item.explanation,
      hindiTip: `Sahi roop: "${item.expectedAnswer}". ${item.explanation}`,
    };
  });

  const total = results.reduce((acc, r) => acc + r.marksAwarded, 0);
  const max = results.length * 10;
  const pct = max > 0 ? Math.round((total / max) * 100) : 0;

  return {
    results,
    overallFeedback:
      pct >= 80
        ? "Excellent work! Your sentence clarity and phrasing are getting really strong."
        : pct >= 50
        ? "Good effort! Review the highlighted corrections below and play again for a higher score."
        : "Great start! Read each corrected sentence aloud twice and try another round.",
    provider: "smart-evaluator",
  };
}

const OBJECTIVE_MCQ_MODES = new Set<FunGameType>([
  "vocab-context",
  "fill-blanks",
  "spot-error",
  "position-grid",
  "grammar-blitz",
  "confusing-words",
  "one-word",
  "voice-causative",
  "sentence-correction",
  "idioms-match",
]);

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as EvaluateBody;
    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length === 0) {
      return NextResponse.json({ error: "No items provided." }, { status: 400 });
    }

    if (OBJECTIVE_MCQ_MODES.has(body.gameType)) {
      const results: FunTestEvaluatedItem[] = items.map((item) => {
        const uNorm = normalize(item.userAnswer);
        const eNorm = normalize(item.expectedAnswer);
        const isCorrect = Boolean(uNorm) && uNorm === eNorm;
        return {
          id: item.id,
          prompt: item.prompt,
          userAnswer: item.userAnswer || "(Skipped)",
          isCorrect,
          marksAwarded: isCorrect ? 10 : 0,
          maxMarks: 10,
          correctAnswer: item.expectedAnswer,
          mistakeExplanation: isCorrect
            ? "Accurate choice! Keep reinforcing this pattern in spoken speech."
            : item.explanation,
          hindiTip: isCorrect
            ? "बिलकुल सही चुनाव! अब इस वाक्य को एक बार ज़ोर से बोलकर अभ्यास करें।"
            : `सही उत्तर: "${item.expectedAnswer}"। ${item.explanation}`,
        };
      });
      const totalMarks = results.reduce((acc, r) => acc + r.marksAwarded, 0);
      const maxMarks = results.length * 10;
      const percentage = Math.round((totalMarks / maxMarks) * 100);
      return NextResponse.json({
        results,
        totalMarks,
        maxMarks,
        percentage,
        grade: computeLetterGrade(percentage),
        overallFeedback:
          percentage >= 80
            ? "Sharp accuracy! Try using these patterns aloud in AI Practice Lab next."
            : "Good drill! Review each explanation above and play another round to hit 100%.",
        provider: "instant-quiz-grader",
      });
    }

    const fallback = fallbackEvaluate(items, body.gameType);

    const promptText = `You are BolEnglish AI Test Grader for Indian Spoken English learners.
Game Type: ${body.gameType}.
Evaluate each of the ${items.length} user answers fairly (accept valid alternative natural English phrasings for open-ended translations/situations).
Give marksAwarded from 0 to 10 for each item.
Return ONLY valid JSON:
{
  "overallFeedback": "1-2 encouraging sentences summarizing performance",
  "results": [
    {
      "id": "item id",
      "isCorrect": true/false (true if marksAwarded >= 7),
      "marksAwarded": 0..10,
      "correctAnswer": "best natural English answer",
      "mistakeExplanation": "brief clear explanation of what was right or wrong",
      "hindiTip": "short friendly Hinglish tip"
    }
  ]
}
Items: ${JSON.stringify(
      items.map((i) => ({
        id: i.id,
        prompt: i.prompt,
        userAnswer: i.userAnswer || "(empty)",
        referenceAnswer: i.expectedAnswer,
      }))
    )}`;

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
            signal: AbortSignal.timeout(12000),
            body: JSON.stringify({
              model: "openai/gpt-oss-20b",
              response_format: { type: "json_object" },
              messages: [{ role: "user", content: promptText }],
            }),
          }
        );

        if (groqRes.ok) {
          const data = await groqRes.json();
          const raw = data?.choices?.[0]?.message?.content;
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed.results) && parsed.results.length > 0) {
              const merged: FunTestEvaluatedItem[] = items.map((orig) => {
                const found = parsed.results.find(
                  (r: { id?: string }) => r.id === orig.id
                );
                const marks = Math.min(
                  10,
                  Math.max(0, Number(found?.marksAwarded ?? 0))
                );
                return {
                  id: orig.id,
                  prompt: orig.prompt,
                  userAnswer: orig.userAnswer || "(Skipped)",
                  isCorrect:
                    typeof found?.isCorrect === "boolean"
                      ? found.isCorrect
                      : marks >= 7,
                  marksAwarded: marks,
                  maxMarks: 10,
                  correctAnswer: found?.correctAnswer || orig.expectedAnswer,
                  mistakeExplanation:
                    found?.mistakeExplanation || orig.explanation,
                  hindiTip: found?.hindiTip || orig.explanation,
                };
              });

              const totalMarks = merged.reduce(
                (s, r) => s + r.marksAwarded,
                0
              );
              const maxMarks = merged.length * 10;
              const percentage = Math.round((totalMarks / maxMarks) * 100);
              return NextResponse.json({
                totalMarks,
                maxMarks,
                percentage,
                grade: computeLetterGrade(percentage),
                overallFeedback:
                  parsed.overallFeedback || fallback.overallFeedback,
                results: merged,
                provider: "groq-ai",
              });
            }
          }
        }
      } catch {
        // Fall through to Gemini or smart evaluator
      }
    }

    const totalMarks = fallback.results.reduce(
      (s, r) => s + r.marksAwarded,
      0
    );
    const maxMarks = fallback.results.length * 10;
    const percentage = Math.round((totalMarks / maxMarks) * 100);
    return NextResponse.json({
      totalMarks,
      maxMarks,
      percentage,
      grade: computeLetterGrade(percentage),
      overallFeedback: fallback.overallFeedback,
      results: fallback.results,
      provider: fallback.provider,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to evaluate test." },
      { status: 500 }
    );
  }
}
