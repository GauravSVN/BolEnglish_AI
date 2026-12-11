import { NextRequest, NextResponse } from "next/server";

type CoachMode =
  | "explain"
  | "quiz"
  | "dictionary"
  | "story-check"
  | "story-explain"
  | "writing-check";

interface TopicCoachRequest {
  mode: CoachMode;
  topicTitle?: string;
  level?: string;
  round?: number;
  query?: string;
  userSpeech?: string;
  storyTitle?: string;
  bilingual?: boolean;
}

async function callLlmJson(prompt: string): Promise<{ data: Record<string, unknown>; provider: string } | null> {
  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          response_format: { type: "json_object" },
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (res.ok) {
        const json = await res.json();
        const raw = json?.choices?.[0]?.message?.content;
        if (raw) {
          return { data: JSON.parse(raw), provider: "groq" };
        }
      }
    } catch {
      // fall through to Gemini
    }
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(12000),
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );
      if (res.ok) {
        const json = await res.json();
        const raw = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (raw) {
          return { data: JSON.parse(raw), provider: "gemini" };
        }
      }
    } catch {
      // fall through to smart fallback
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TopicCoachRequest;
    const mode = body.mode || "explain";
    const bilingual = Boolean(body.bilingual);

    if (mode === "dictionary") {
      const word = (body.query || "").trim();
      if (!word) {
        return NextResponse.json({ error: "Please enter a word to look up." }, { status: 400 });
      }
      const prompt = `You are an English-Hindi Spoken English Dictionary assistant.
Explain the word or phrase "${word}" cleanly for a learner.
Return ONLY valid JSON:
{
  "word": "${word}",
  "pos": "Part of speech (and Transitive/Intransitive if it is a verb)",
  "phonetic": "/IPA/",
  "enMeaning": "Clear simple English definition",
  "hindiMeaning": "Accurate concise Hindi meaning",
  "example": "Natural everyday spoken example sentence"
}`;
      const llm = await callLlmJson(prompt);
      if (llm) {
        return NextResponse.json({ entry: llm.data, provider: llm.provider });
      }
      return NextResponse.json({
        entry: {
          word,
          pos: "Daily Vocabulary",
          phonetic: `/${word.toLowerCase()}/`,
          enMeaning: `Everyday spoken English word/expression: "${word}". Use it inside clear Subject + Verb + Object sentences.`,
          hindiMeaning: `${word} — रोज़मर्रा की बोलचाल में प्रयोग होने वाला शब्द।`,
          example: `I actively used "${word}" in a spoken English sentence today.`,
        },
        provider: "offline-dictionary",
      });
    }

    if (mode === "quiz") {
      const topicTitle = body.topicTitle || "Spoken English Grammar";
      const prompt = `Create 3 fresh interactive spoken-English MCQ quiz items specifically testing "${topicTitle}".
Keep sentences realistic for Indian learners (school, office, phone calls, daily travel).
${bilingual ? "Include brief Hindi explanations if helpful." : "Keep ALL questions, options, and explanations in 100% pure English without Hindi or Hinglish."}
Return ONLY valid JSON:
{
  "questions": [
    {
      "question": "Short clear prompt",
      "options": ["Option A", "Option B", "Option C"],
      "correctIndex": 0,
      "explanation": "Brief why-this-is-correct note"
    }
  ]
}`;
      const llm = await callLlmJson(prompt);
      if (llm && Array.isArray(llm.data.questions)) {
        return NextResponse.json({ questions: llm.data.questions, provider: llm.provider });
      }
      return NextResponse.json({
        questions: [
          {
            question: `Which sentence applies "${topicTitle}" naturally in conversation?`,
            options: [
              "Could you please explain that clearly once more?",
              "You explain me now fast.",
              "Am explaining yesterday easily.",
            ],
            correctIndex: 0,
            explanation: "Polite spoken structure opens cleanly with 'Could you please + V1'.",
          },
          {
            question: "Spot the smooth natural transition:",
            options: [
              "Although I was nervous, yet I spoke.",
              "Although I was nervous, I spoke clearly.",
              "I speaking clearly although nervous.",
            ],
            correctIndex: 1,
            explanation: "Keep tense consistent and omit 'but' after 'although'.",
          },
        ],
        provider: "offline-fallback",
      });
    }

    if (mode === "story-check") {
      const userSpeech = (body.userSpeech || "").trim();
      const storyTitle = body.storyTitle || "Spoken Storytelling";
      if (!userSpeech) {
        return NextResponse.json({ error: "Please type or speak your retelling first." }, { status: 400 });
      }
      const prompt = `You are a friendly Spoken English Coach evaluating a student's retelling / extempore talk on "${storyTitle}".
Student response: "${userSpeech}"
${bilingual ? "Provide a concise, motivating Hinglish tip in hindiTip." : "Set hindiTip to pure clear English coaching tip without any Hindi/Hinglish."}
Return ONLY valid JSON:
{
  "score": 8,
  "strength": "One specific thing the student expressed clearly",
  "polishedVersion": "A natural polished 2-3 sentence version keeping the student's ideas",
  "hindiTip": "1-sentence actionable tip"
}`;
      const llm = await callLlmJson(prompt);
      if (llm) {
        return NextResponse.json({ ...llm.data, provider: llm.provider });
      }
      const words = userSpeech.split(/\s+/).filter(Boolean).length;
      const score = words >= 20 ? 9 : words >= 10 ? 8 : 6;
      return NextResponse.json({
        score,
        strength: `Clear effort expressing your thoughts in ${words} words!`,
        polishedVersion: userSpeech,
        hindiTip: bilingual
          ? "बहुत बढ़िया प्रयास! अब इसे 0.75x शांत गति में एक बार और ज़ोर से बोलकर दोहराएं।"
          : "Great effort! Read your polished lines aloud slowly once more to lock in fluency.",
        provider: "offline-coach",
      });
    }

    if (mode === "writing-check") {
      const userWriting = (body.userSpeech || "").trim();
      if (!userWriting) {
        return NextResponse.json({ error: "Please write at least one sentence to check." }, { status: 400 });
      }
      const prompt = `You are a practical English Writing & Spoken Grammar Coach for learners.
Review this learner's written message, note, or sentence: "${userWriting}"
Focus strictly on practical English Writing & Spoken rules (tense agreement, dropping Indian-English redundancies like 'return back'/'discuss about', prepositions, punctuation, natural phrasing).
${bilingual ? "Write hindiTip in clear, helpful Hinglish." : "Write hindiTip purely in clear English without any Hindi/Hinglish."}
Return ONLY valid JSON:
{
  "score": 8,
  "correctedVersion": "Clean, natural daily written/spoken English version",
  "ruleApplied": "1-sentence concise explanation of the core English writing/spoken rule fixed or praised",
  "hindiTip": "1-sentence encouraging practical tip"
}`;
      const llm = await callLlmJson(prompt);
      if (llm) {
        return NextResponse.json({ ...llm.data, provider: llm.provider });
      }
      const cleaned = userWriting
        .replace(/\breturn back\b/gi, "return")
        .replace(/\bdiscuss about\b/gi, "discuss")
        .replace(/\border for\b/gi, "order")
        .replace(/\bcousin (brother|sister)\b/gi, "cousin");
      return NextResponse.json({
        score: cleaned === userWriting ? 8 : 7,
        correctedVersion: cleaned,
        ruleApplied:
          cleaned === userWriting
            ? "Clear daily sentence! Keep punctuation, tense, and Subject + Verb order tight."
            : "Removed redundant extra prepositions/words ('return back' -> 'return', 'discuss about' -> 'discuss').",
        hindiTip: bilingual
          ? "साफ़ और सीधे शब्दों में लिखें — बिना ज़रूरी दोहराव हटाने से वाक्य तुरंत प्रोफेशनल लगता है।"
          : "Keep sentences concise and drop extra filler words for crisp daily writing.",
        provider: "offline-writing-coach",
      });
    }

    if (mode === "story-explain") {
      const topicTitle = body.topicTitle || "Spoken English Rule";
      const level = body.level || "beginner";
      const round = Number(body.round || 1);
      const settings = [
        "At a College Canteen / Tea Stall",
        "Buying Train Tickets at a Station",
        "First Day Talking to a New Neighbour",
        "Ordering Food & Explaining a Mistake",
        "Helping a Younger Brother with Homework",
        "At a Clothing Shop Asking for Exchange",
      ];
      const scene = settings[(round - 1) % settings.length];

      const prompt = `You are a very patient, encouraging Spoken English tutor teaching a ${level} learner (especially if beginner, avoid heavy technical jargon and explain from scratch cleanly!).
Topic: "${topicTitle}"
Setting for this NEW Story #${round}: "${scene}".
Create a short, relatable 3-sentence mini-story set in "${scene}" showing this exact concept naturally in real life, explain WHY the English phrasing works in simple terms, and provide 3 easy everyday example sentences.
${bilingual ? "Write storyText in English first, then breakdown in simple Hinglish/Hindi, and include Hindi translations in examples." : "Keep storyText, breakdown, and all tips in 100% pure clear English (still populate examples[].hi with standard Hindi for schema)."}
Return ONLY valid JSON:
{
  "storyTitle": "Short catchy title including scene",
  "storyText": "3-4 sentence relatable mini-story illustrating the rule naturally",
  "breakdown": "Simple beginner-friendly 2-sentence explanation of why this rule works in the story",
  "examples": [
    { "en": "Simple sentence from or matching the story", "hi": "Natural Hindi translation" }
  ]
}`;
      const llm = await callLlmJson(prompt);
      if (llm && llm.data.storyText) {
        return NextResponse.json({
          ...llm.data,
          provider: llm.provider,
        });
      }

      const fallbackStories = [
        {
          storyTitle: `${scene}: Step-by-Step Story #${round}`,
          storyText: `Suppose Aarav meets a friend at the station and wants to speak about "${topicTitle}" without translating word-by-word. Instead of freezing, he starts with one calm 6-word anchor sentence, pauses gently, and adds one follow-up detail.`,
          breakdown: bilingual
            ? `रटने के बजाय इस छोटी स्थिति को याद रखें: पहले आसान Subject + Action बोलें, फिर समय या जगह जोड़ें। जब आप एक ही नियम को अलग-अलग कहानियों में देखते हैं तो झिझक खत्म हो जाती है।`
            : `Remember the scene instead of dry theory: start cleanly with Subject + Action, then add time or detail. Seeing the same pattern inside new stories makes recall automatic.`,
          examples: [
            { en: "Excuse me, could you guide me calmly through this step?", hi: "माफ़ कीजिए, क्या आप मुझे शांति से यह कदम समझा सकते हैं?" },
            { en: "I am practicing slowly today so I sound clear tomorrow.", hi: "मैं आज धीरे-धीरे अभ्यास कर रहा हूँ ताकि कल साफ़ बोल सकूँ।" },
            { en: "Once you use this twice in a story, it sticks naturally.", hi: "जब आप इसे कहानी में दो बार बोलते हैं, तो यह अपने आप याद रह जाता है।" },
          ],
        },
        {
          storyTitle: `Everyday Shop Story (#${round}): Real Life Practice`,
          storyText: `Imagine Riya is exchanging a shirt at a shop while practicing "${topicTitle}". She listens patiently, picks the right simple phrasing, and gets her exchange done with a smile.`,
          breakdown: bilingual
            ? `जब आप किसी असली बातचीत (जैसे दुकान या घर) की कल्पना करके वाक्य बनाते हैं, तो दिमाग को नियम याद करने में ज़ोर नहीं पड़ता।`
            : `Imagining a real errand like shopping anchors grammar inside natural muscle memory instead of abstract rules.`,
          examples: [
            { en: "Could I please exchange this size for a medium one?", hi: "क्या मैं कृपया इसे मीडियम साइज से बदल सकती हूँ?" },
            { en: "Thank you for explaining it so patiently to me!", hi: "मुझे इतने धैर्य से समझाने के लिए धन्यवाद!" },
          ],
        },
      ];
      return NextResponse.json({
        ...fallbackStories[(round - 1) % fallbackStories.length],
        provider: "story-fallback",
      });
    }

    // default mode: "explain"
    const topicTitle = body.topicTitle || "Spoken English Rule";
    const prompt = `You are an encouraging Spoken English Coach helping a learner master: "${topicTitle}".
Generate 4 fresh everyday spoken examples (school, work, home, travel) demonstrating this exact rule cleanly.
${bilingual ? "Provide accurate Hindi translations in hi and one Hindi coaching insight." : "Keep tip strictly in pure English without Hindi/Hinglish; still provide standard hi string for schema compatibility."}
Return ONLY valid JSON:
{
  "tip": "2-sentence crisp practical tip on how to use this smoothly while speaking",
  "examples": [
    { "en": "Natural spoken English sentence", "hi": "Natural Hindi translation" }
  ]
}`;
    const llm = await callLlmJson(prompt);
    if (llm && Array.isArray(llm.data.examples)) {
      return NextResponse.json({
        tip: llm.data.tip || "Speak each example aloud twice to build instant recall.",
        examples: llm.data.examples,
        provider: llm.provider,
      });
    }

    return NextResponse.json({
      tip: `Focus on ${topicTitle} inside short 6-to-10-word daily sentences rather than memorizing dry theory.`,
      examples: [
        { en: "Could we quickly review this point before tomorrow's session?", hi: "क्या हम कल के सत्र से पहले इस बिंदु को जल्दी दोहरा सकते हैं?" },
        { en: "I have been practicing aloud for fifteen minutes every morning.", hi: "मैं हर सुबह पंद्रह मिनट ज़ोर से बोलने का अभ्यास कर रहा हूँ।" },
        { en: "Although it sounded tricky at first, daily drills made it effortless.", hi: "हालांकि शुरुआत में यह कठिन लगा, रोज़ के अभ्यास ने इसे आसान बना दिया।" },
      ],
      provider: "offline-fallback",
    });
  } catch {
    return NextResponse.json({ error: "Topic coach error" }, { status: 500 });
  }
}
