# Project Blueprint & System Architecture — **BolEnglish AI** *(Working Title)*

> **Status:** Phase 2 Blueprint (No production code or prototype files created yet).  
> **Platform Type:** Free Spoken English Learning Platform & AI Speaking Practice App (Beginner, Intermediate & Advanced) with Hindi-to-English Bilingual Support.

---

## 1. Project Vision, Brand Identity & Target Audience

- **Working Brand Name:** **BolEnglish AI** *(can be renamed anytime before Phase 4)*
- **Brand Personality & Vibe:** Friendly, encouraging, non-judgmental, and modern EdTech — combining Duolingo-style daily motivation (streaks, bite-sized goals) with Coursera-grade structured clarity.
- **Theme Mode:** **Clean Light Mode (Default)** for distraction-free reading + **Dark Mode Toggle** for night-time learners.
- **Target Audience (All 4 Segments Supported):**
  1. **School & College Students** — Daily speaking confidence, group discussions, presentations.
  2. **Job Seekers** — Interview preparation, self-introduction, HR/technical Q&A roleplays.
  3. **Working Professionals** — Office meetings, client calls, business & executive English.
  4. **Homemakers & General Learners** — Everyday conversations, shopping, parent-teacher meetings, travel, with **Hindi-to-English bilingual support**.

---

## 2. Sitemap & Curriculum Matrix

### 2.1 Pages & Routes
| Route | Page Name | Core Purpose |
| :--- | :--- | :--- |
| `/` | **Home (Landing)** | Hero value proposition, 3-level overview, live AI demo preview, CTA to 3-min Level Test. |
| `/level-test` | **Quick Level Assessment** | 3–5 min interactive quiz (listening + grammar + sentence-building) that places users into Beginner, Intermediate, or Advanced. |
| `/courses` | **Courses & Curriculum Hub** | Overview of all 3 tracks with "Day 1, Day 2..." structured 15–20 min/day learning paths. |
| `/courses/[level]` | **Track Detail (`beginner` / `intermediate` / `advanced`)** | Lesson list, pre-recorded audio/video lessons, bilingual notes, Listen & Repeat (shadowing), and module quizzes. |
| `/practice-lab` | **AI Speaking Partner & Practice Lab** | Mic-based AI Voice/Chat conversation partner, real-life roleplays, Timed JAM (30–60s), and Voice Recorder + Playback. |
| `/vocabulary` | **Vocabulary & Phrasebook Hub** | Daily 5–10 smart flashcards with audio pronunciation, Phrasal Verbs, Idioms, Connectors, and Common Mistake Fixer. |
| `/dashboard` | **Student Dashboard** | Daily streak counter, XP/progress bars, completed modules, saved phrases, AI feedback history, and badges. |
| `/auth` | **Login / Signup** | Email + Password and Google OAuth login via Supabase Auth. |
| `/faq` | **FAQ & Contact** | How the free AI practice works, mic permissions guide, and feedback/contact form. |

### 2.2 Level-Wise Curriculum & Feature Mapping
| Level | Focus Areas Built Into Platform | Key Interactive Tools |
| :--- | :--- | :--- |
| **Beginner** *(Zero Confidence)* | Daily-use sentences & survival phrases (intro, greetings, routine, shopping); speaking-focused basic tenses (`is/am/are`, `do/does`, `did`, `will`); phonics & basic pronunciation. | **Hindi-to-English Bilingual Toggle**, Slow-speed **Listen & Repeat (Shadowing)** player, Phonics audio cards. |
| **Intermediate** *(Hesitation & Fluency)* | Real-life roleplays (job interviews, office meetings, phone calls, restaurant, travel); phrasal verbs, idioms & connectors (*actually, on the other hand, in my opinion*). | **Common Mistake Fixer** (Indian-English & preposition errors), **Timed Speaking Prompts (30–60s)**, **Voice Recorder + Playback**, AI Roleplay Partner. |
| **Advanced** *(Polish & Impact)* | Business & executive English (negotiation, pitching, email-to-meeting transitions); storytelling & public speaking frameworks; advanced collocations & tone control. | **Impromptu JAM & Debate Prompts**, **AI Tone/Filler-Word & Fluency Feedback**, Formal vs. Casual tone switcher. |

---

## 3. Tech Stack & Free/Low-Cost Architecture

| Layer | Choice | Why This Fits Free/Low-Cost Hosting |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js (App Router) + TypeScript** | SEO-friendly landing/course pages, fast navigation, built-in API routes for secure AI calls. |
| **Styling & UI** | **Tailwind CSS + Lucide Icons** | Rapid responsive design, clean Light/Dark theme variables, lightweight bundle. |
| **Database & Auth** | **Supabase (Free Tier)** | PostgreSQL database, Row-Level Security (RLS), Email/Google Auth, 50,000 monthly active users free. |
| **Speech-to-Text (STT) & Text-to-Speech (TTS)** | **Browser Web Speech API** *(Primary, 100% Free)* | Zero server cost for mic transcription and spoken AI playback directly in Chrome/Edge/Android browsers; fallback text chat when mic is unavailable. |
| **AI Brain (LLM)** | **Gemini API (Free Tier) / Groq API** via Next.js Server Route | Evaluates spoken transcripts, detects grammar/Indian-English mistakes, gives encouraging bilingual tips, and drives roleplay conversations. |
| **Media Hosting** | **YouTube Unlisted/Embeds + Supabase Storage / Static JSON** | Avoids expensive video bandwidth bills on free tier; audio/lesson JSON stays fast and lightweight. |
| **Hosting & Deployment** | **Vercel (Hobby Free Tier)** | Zero-config CI/CD, edge caching, serverless API routes. |

---

## 4. Frontend & Backend Workflow (Step-by-Step Data Flow)

### Workflow A: Onboarding, Auth & Level Placement
1. **User lands on `/`** → clicks **"Take 3-Min Level Test"** (or signs up via `/auth`).
2. **Frontend (`/level-test`)** renders 10–12 adaptive questions (vocabulary, listening clip, sentence correction).
3. **Result Calculation:** Frontend/API calculates score and assigns `beginner`, `intermediate`, or `advanced`.
4. **Persistence:** If logged in, Next.js sends `POST /api/profile/level` → **Supabase DB (`profiles`)** saves `assigned_level` and unlocks that track's Day 1 roadmap. If guest, stores temporarily in `localStorage` and prompts free signup to save progress.

### Workflow B: Daily Lesson, Shadowing & Vocabulary Flashcards
1. **User opens `/courses/[level]`** → Next.js fetches structured curriculum & user's `lesson_progress` from **Supabase**.
2. **Lesson Experience:** User watches/listens to the lesson, toggles **Hindi Meaning ON/OFF**, practices **Listen & Repeat** with slow/normal playback speed, and completes a 5-question quiz.
3. **Completion:** On quiz submit, frontend posts to `/api/progress` → **Supabase** updates `lesson_progress`, increments `daily_streak` (if new day), and awards XP/badges shown in `/dashboard`.

### Workflow C: AI Speaking Partner (Voice & Chat Practice Lab)
1. **User opens `/practice-lab`** and picks a mode (e.g., *Job Interview Roleplay*, *Daily Conversation*, *30-Sec JAM*, or *Free Talk*) and level (`Beginner` / `Intermediate` / `Advanced`).
2. **Speaking Input:** User clicks **Hold/Tap to Speak** → Browser **Web Speech API (`SpeechRecognition`)** captures voice locally, also optionally records audio blob in browser memory for **Self-Playback** (`URL.createObjectURL`).
3. **API Request:** Transcript + selected scenario + user level + recent conversation turns are sent to **`POST /api/ai-speak`** (Next.js Serverless API Route).
4. **AI Processing:** Server route injects a strict pedagogical system prompt (friendly coach, concise reply, gentle grammar fix + optional Hindi hint for Beginners) and calls the **LLM API** (`Gemini` / `Groq`).
5. **Response & Voice Output:** API returns JSON `{ reply, grammarCorrection, betterPhrasing, hindiTip, fluencyScore }` → Frontend displays the feedback card, speaks `reply` aloud using **Web Speech API (`speechSynthesis`)**, and logs practice minutes to **Supabase (`practice_sessions`)** to update the student's daily goal.

---

## 5. Visual Diagrams (Mermaid.js)

### 5.1 System Architecture Diagram
```mermaid
flowchart TD
    User["Student Browser (Mobile / Desktop)"]

    subgraph Client["Frontend Layer (Next.js + Tailwind CSS)"]
        UI["Pages: Home, Level Test, Courses, Practice Lab, Dashboard"]
        WebSpeech["Browser Web Speech API (Mic STT + Voice TTS + Audio Playback)"]
        LocalState["Guest Cache (localStorage)"]
    end

    subgraph Server["Vercel Serverless Layer (Next.js App Router)"]
        AuthGuard["Session & Rate-Limit Middleware"]
        SpeakAPI["API: /api/ai-speak (Prompt Builder & Feedback Parser)"]
        ProgressAPI["API: /api/progress & /api/level-test"]
    end

    subgraph Data["Backend & AI Services"]
        SupabaseAuth["Supabase Auth (Email / Google OAuth)"]
        SupabaseDB["Supabase PostgreSQL (profiles, progress, flashcards, sessions)"]
        LLM["External LLM API (Gemini / Groq Free Tier)"]
    end

    User --> UI
    UI <--> WebSpeech
    UI <--> LocalState
    UI -->|"HTTPS JSON"| AuthGuard
    AuthGuard --> SpeakAPI
    AuthGuard --> ProgressAPI
    UI <-->|"Auth Session / JWT"| SupabaseAuth
    SpeakAPI -->|"Conversation + Level Prompt"| LLM
    LLM -->|"Reply + Grammar & Fluency JSON"| SpeakAPI
    SpeakAPI -->|"Log Practice Minutes"| SupabaseDB
    ProgressAPI <-->|"Read/Write Progress, Streaks, Saved Phrases"| SupabaseDB
```

### 5.2 User Journey Flowchart
```mermaid
flowchart TD
    Start["Visit Home Page"] --> Choice{"Know Your Level?"}
    Choice -->|"Not Sure"| Test["Take 3-Min Level Assessment Test"]
    Choice -->|"Already Know"| PickLevel["Select Beginner / Intermediate / Advanced"]
    Test --> Assign["Auto-Assigned Level + Recommended Daily Path"]
    PickLevel --> Assign

    Assign --> AuthCheck{"Logged In?"}
    AuthCheck -->|"No"| Guest["Try Free Lesson / AI Demo (Guest Mode)"]
    Guest -->|"Save Progress Prompt"| Signup["Free Signup / Login"]
    AuthCheck -->|"Yes"| Dashboard["Student Dashboard (Daily 15-Min Goal & Streak)"]
    Signup --> Dashboard

    Dashboard --> Loop["Daily Learning Loop"]
    Loop --> Lesson["1. Bite-Sized Lesson + Hindi Bridge + Shadowing"]
    Loop --> Vocab["2. Daily 5-10 Flashcards & Mistake Fixer"]
    Loop --> AILab["3. AI Speaking Lab (Mic Roleplay / JAM / Playback)"]

    Lesson --> Quiz["Complete Quick Quiz"]
    Vocab --> Mastery["Mark Phrases Learned"]
    AILab --> Feedback["Get Instant Grammar & Fluency Tips"]

    Quiz --> Update["Update Streak, XP & Level Progress in Dashboard"]
    Mastery --> Update
    Feedback --> Update
```

---

## 6. UI/UX Design System

### 6.1 Color Palette (`#07553B` Deep Emerald & `#CED46A` Lime-Gold — Light & Dark)
| Token Role | Light Mode Hex | Dark Mode Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Background (Canvas)** | `#EDF2EE` | `#04140E` | Main page canvas with subtle emerald/lime ambient glow |
| **Surface (Cards / Modals)** | `#FFFFFF` | `#0B261C` → `#071C14` | Primary cards with crisp borders & layered elevation shadows |
| **Nested Box / Inner Tile** | `#F4F7F4` | `#0E2F23` | Chat bubbles, checklist items, quiz options inside cards |
| **Card Border** | `#B7C7BC` | `#1D4D3A` | Clear high-contrast box outlines in both themes |
| **Primary Brand (Deep Emerald)** | `#07553B` | `#07553B` | Primary CTAs (Light), brand header, active surfaces |
| **Signature Accent (Lime-Gold)** | `#CED46A` | `#CED46A` | Primary CTAs (Dark), highlights, featured borders, badges (paired with `#06291D` dark text) |
| **Text Primary** | `#0B221A` | `#F2F7F4` | Headings and main English sentences |
| **Text Secondary** | `#3E564D` | `#9EB5AB` | Descriptions and Hindi translations |
| **Level Tag — Beginner** | `#07553B` (bg `#D1FAE5`) | `#34D399` | Beginner track badges |
| **Level Tag — Intermediate** | `#6B7012` (bg `#F4F6CE`) | `#CED46A` | Intermediate track badges |
| **Level Tag — Advanced** | `#0F766E` (bg `#CCFBF1`) | `#5EEAD4` | Advanced track badges |
| **Error / Correction** | `#E11D48` | `#FB7185` | Mistake fixer highlights ("Avoid" vs "Say Instead") |

### 6.2 Typography (Google Fonts Pairing)
- **Headings & UI Labels:** `Plus Jakarta Sans` (Weights: `600, 700, 800`) — friendly, modern, high-clarity geometric sans.
- **Body & Transcripts:** `Inter` (Weights: `400, 500, 600`) — ultra-legible for long reading & lesson transcripts.
- **Hindi / Bilingual Support:** `Noto Sans Devanagari` (Weights: `400, 500, 600`) — crisp Devanagari rendering alongside English.
- **Phonetics / Pronunciation Hints:** `JetBrains Mono` (Weight: `500`) — e.g., `/prəˌnʌnsiˈeɪʃən/` or syllable stress `[pro-NUN-ci-A-tion]`.

### 6.3 Spacing, Layout & Responsiveness Rules
- **Container Max-Width:** `1200px` centered (`px-4 sm:px-6 lg:px-8`).
- **Grid System:** 12-column desktop grid; collapses cleanly to 1-column mobile cards (many Indian learners use mobile phones).
- **Border Radius:** `16px` (`rounded-2xl`) for major cards, `12px` (`rounded-xl`) for buttons/inputs, `9999px` (`rounded-full`) for level pills & mic button.
- **Touch Targets:** Minimum `44x44px` for all audio play, mic record, and flashcard flip buttons.

---

## 7. Component Breakdown (Reusable Frontend Building Blocks)

1. **`Navbar` & `MobileBottomNav`** — Logo, Level selector, Practice Lab link, Theme toggle (Light/Dark), Bilingual toggle (`EN` / `EN + HI`), Auth/Profile avatar.
2. **`LevelBadge`** — Color-coded pill (`Beginner`, `Intermediate`, `Advanced`) used across courses, flashcards, and dashboard.
3. **`LevelTestWizard`** — Multi-step progress bar quiz with listening clip, MCQ, and instant level recommendation card.
4. **`DailyRoadmapCard`** — "Day X" lesson card showing duration (`15 min`), topic, completion checkmark, and locked/unlocked state.
5. **`BilingualSentenceCard`** — Displays English sentence, optional Hindi meaning, pronunciation breakdown, and audio play button.
6. **`ShadowingAudioPlayer`** — Custom audio/TTS bar with `0.75x (Slow)` / `1.0x (Normal)` speed toggle and line-by-line highlight.
7. **`MicPracticeWidget`** — Animated pulsing microphone button, live speech-to-text preview, timer (for 30–60s JAM), and self-recording playback bar.
8. **`AICoachFeedbackCard`** — Displays AI reply + collapsible **"Better Way to Say This"** grammar fix + optional **Hindi Tip**.
9. **`FlashcardDeck`** — Tap-to-flip card (Front: English Phrase + Audio; Back: Hindi Meaning + Real-life Example + "Got It / Review Later").
10. **`MistakeFixerCard`** — Side-by-side comparison (`❌ Wrong: I am having a doubt` → `✅ Natural: I have a question`).
11. **`StreakAndStatsWidget`** — Streak counter, weekly practice minutes chart, XP bar, and earned badges.

---

## 8. ASCII Wireframes

### 8.1 Home Page (`/`)
```text
+-------------------------------------------------------------------------+
| [Logo] BolEnglish AI   Courses   AI Practice Lab   Vocab   [HI/EN] [D/L]|
|                                                        [Login] [Start]  |
+-------------------------------------------------------------------------+
|  HERO SECTION                                                           |
|  "Speak English Confidently — From Zero to Fluent"                      |
|  Free AI Speaking Partner + Daily 15-Min Path (Hindi Support Included)  |
|  [ Take 3-Min Level Test (Free) ]   [ Try AI Speaking Mic Demo -> ]     |
+-------------------------------------------------------------------------+
|  CHOOSE YOUR LEVEL (3-Card Grid)                                        |
|  +--------------------+  +--------------------+  +--------------------+ |
|  | [GREEN] BEGINNER   |  | [AMBER] INTERMED.  |  | [PURPLE] ADVANCED  | |
|  | Survival phrases,  |  | Roleplays, fluency |  | Business English,  | |
|  | basic tenses,      |  | phrasal verbs,     |  | JAM, debates,      | |
|  | Hindi bridge       |  | mistake fixer      |  | executive polish   | |
|  | [Start Day 1 ->]   |  | [Start Day 1 ->]   |  | [Start Day 1 ->]   | |
|  +--------------------+  +--------------------+  +--------------------+ |
+-------------------------------------------------------------------------+
|  WHY STUDENTS LOVE THIS (4 Feature Tiles)                               |
|  [AI Voice Partner]  [Listen & Shadow]  [Daily Flashcards]  [Streaks]   |
+-------------------------------------------------------------------------+
```

### 8.2 AI Speaking Partner & Practice Lab (`/practice-lab`)
```text
+-------------------------------------------------------------------------+
| Mode: [Roleplay: Job Interview v]  Level: [Intermediate v]  [HI Tip: ON]|
+------------------------------------+------------------------------------+
| CONVERSATION STREAM                | LIVE FEEDBACK & PHRASE HELPER      |
|                                    |                                    |
| [AI Avatar]: "Tell me about a      | Suggested Connectors:              |
|  challenge you solved at work."    |  - "In my previous project..."     |
|  [Play Audio 0.75x | 1.0x]         |  - "As a result..."                |
|                                    |                                    |
| [You]: "Yesterday I am facing one  | Instant Grammar Fix:               |
|  problem in my team..."            |  [!] Avoid: "I am facing problem"  |
|  [Play My Recording]               |  [+] Say:   "I faced a challenge"  |
|                                    |  Hindi Tip: Past event ke liye     |
| [AI Coach]: "Great start! Try      |  'faced' (V2) use karein.          |
|  using past tense 'I faced'..."    |                                    |
+------------------------------------+------------------------------------+
|     [ (MIC) Tap to Speak ]   |   Timer: 00:24 / 01:00   | [Type Instead]|
+-------------------------------------------------------------------------+
```

### 8.3 Student Dashboard (`/dashboard`)
```text
+-------------------------------------------------------------------------+
| Welcome back, Rahul!   Level: [Intermediate]   Streak: [7 Days]  140 XP |
+-------------------------------------------------------------------------+
| TODAY'S 15-MIN PLAN (Progress: 2/3 Done)                                |
| [x] Lesson 08: Polite Disagreeing in Office Meetings (6 min)            |
| [x] Vocabulary: 5 Phrasal Verbs Reviewed (4 min)                        |
| [ ] AI Speaking: 5-Min Office Roleplay Practice (5 min)  [Start Now ->] |
+-------------------------------------------------------------------------+
| MY SAVED PHRASES (Review)          | EARNED BADGES                      |
| - "Could you clarify that?" [Play] | [First Mic Session] [7-Day Streak] |
| - "I'm looking forward to..."      | [Beginner Track Completed]         |
+-------------------------------------------------------------------------+
```

---

## 9. Database Schema Overview (Supabase PostgreSQL)
- **`profiles`** (`id`, `full_name`, `assigned_level`, `preferred_support_lang`, `daily_goal_minutes`, `streak_count`, `last_active_date`, `xp_points`)
- **`courses_lessons`** (`id`, `level`, `day_number`, `title`, `hindi_summary`, `video_or_audio_url`, `transcript_json`, `quiz_json`)
- **`lesson_progress`** (`id`, `user_id`, `lesson_id`, `status`, `quiz_score`, `completed_at`)
- **`vocabulary_cards`** (`id`, `level`, `phrase`, `phonetics`, `hindi_meaning`, `example_sentence`, `category`)
- **`user_vocab_progress`** (`id`, `user_id`, `card_id`, `mastered`, `next_review_at`)
- **`practice_sessions`** (`id`, `user_id`, `mode`, `level`, `duration_seconds`, `ai_feedback_summary`, `created_at`)

---

> **Next Step (Waiting for Your Approval):**  
> Agar aapko yeh architecture, pages, colors, aur user flow pasand aaya — ya agar aap Brand Name, Colors, ya kisi feature mein koi change chahte hain — toh batayein.  
> Jaise hi aap **"PHASE 2 APPROVED"** bolenge, main **Phase 3** mein sirf ek temporary `prototype-preview.html` file banaunga taaki aap browser mein iska actual visual design aur mobile responsiveness dekh sakein!
