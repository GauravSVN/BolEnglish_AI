"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Volume2,
  LogOut,
  Trash2,
  UserPen,
  Target,
  Camera,
  Trophy,
  History,
  ChevronDown,
  ChevronUp,
  Play,
  ExternalLink,
  Award,
  Download,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  getLocalDateKey,
  loadDynamicVocab,
  mergeVocabPool,
} from "@/data/vocabulary";
import { LevelBadge } from "@/components/LevelBadge";
import { speakEnglish } from "@/lib/speech";
import { FlashcardItem, UserProfileDetails } from "@/types/learning";

const ROLE_OPTIONS = [
  "School / College Student",
  "Job Seeker / Fresher",
  "Working Professional",
  "Homemaker",
  "Business Owner / Freelancer",
];

const MOTIVE_OPTIONS = [
  "Job Interviews & Career Growth",
  "Office Meetings & Client Communication",
  "Daily Confidence & Travel",
  "College Exams, GD & Presentations",
  "Helping Kids & Everyday Conversations",
];

const CHALLENGE_OPTIONS = [
  "Hesitation & Fear of Making Mistakes",
  "Thinking of Words & Framing Sentences",
  "Grammar & Tense Confusion",
  "Fluency, Speed & Pronunciation",
];

/**
 * Center-crops any uploaded image to a crisp 512x512 square PNG
 * using high-quality bicubic smoothing so avatars never appear blurry.
 */
function cropSharpAvatarDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const size = 512;
        const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
        const sx = Math.max(0, Math.floor(((img.naturalWidth || img.width) - side) / 2));
        const sy = Math.max(0, Math.floor(((img.naturalHeight || img.height) - side) / 2));

        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error("Canvas unavailable"));
          return;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);

        // Use crisp PNG (lossless) so small avatars stay razor sharp; fallback to 0.94 JPEG only if oversized
        let dataUrl = canvas.toDataURL("image/png");
        if (dataUrl.length > 450_000) {
          dataUrl = canvas.toDataURL("image/jpeg", 0.94);
        }
        URL.revokeObjectURL(objectUrl);
        resolve(dataUrl);
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Invalid image file"));
    };
    img.src = objectUrl;
  });
}

export default function DashboardPage() {
  const {
    bilingual,
    student,
    userEmail,
    toggleChecklistItem,
    toggleSavePhrase,
    updateProfile,
    signOutUser,
  } = useApp();

  const [editingProfile, setEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(student.name);
  const [role, setRole] = useState(student.profile?.role || ROLE_OPTIONS[0]);
  const [motive, setMotive] = useState(
    student.profile?.motive || MOTIVE_OPTIONS[0]
  );
  const [challenge, setChallenge] = useState(
    student.profile?.challenge || CHALLENGE_OPTIONS[0]
  );
  const [dailyGoal, setDailyGoal] = useState(
    student.profile?.dailyMinutesGoal || 15
  );
  const [bio, setBio] = useState(student.profile?.bio || "");
  const [avatarUrl, setAvatarUrl] = useState(student.profile?.avatarUrl || "");
  const [photoError, setPhotoError] = useState("");
  const [savedToast, setSavedToast] = useState<string>("");
  const [showAllHistory, setShowAllHistory] = useState(false);

  // Smart SRS revision + Completion Certificate
  const todayKey = getLocalDateKey();
  const [revisedTodayIds, setRevisedTodayIds] = useState<string[]>([]);
  const [certPreviewUrl, setCertPreviewUrl] = useState<string | null>(null);
  const [dynamicVocab, setDynamicVocab] = useState<FlashcardItem[]>([]);

  useEffect(() => {
    setDynamicVocab(loadDynamicVocab());
    try {
      const raw = localStorage.getItem(`bolenglish_srs_${todayKey}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRevisedTodayIds(parsed);
      }
    } catch {
      // ignore
    }
  }, [todayKey]);

  const markWordRevised = (cardId: string) => {
    setRevisedTodayIds((prev) => {
      const next = prev.includes(cardId)
        ? prev.filter((id) => id !== cardId)
        : [...prev, cardId];
      try {
        localStorage.setItem(`bolenglish_srs_${todayKey}`, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const generateCertificate = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background & double border
    ctx.fillStyle = "#04140E";
    ctx.fillRect(0, 0, 1200, 800);

    ctx.fillStyle = "#07553B";
    ctx.fillRect(28, 28, 1144, 744);

    ctx.strokeStyle = "#CED46A";
    ctx.lineWidth = 6;
    ctx.strokeRect(46, 46, 1108, 708);

    ctx.strokeStyle = "rgba(206, 212, 106, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(62, 62, 1076, 676);

    ctx.textAlign = "center";

    // Header
    ctx.fillStyle = "#CED46A";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("BOLENGLISH AI • SPOKEN ENGLISH ACADEMY", 600, 130);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 56px Georgia, serif";
    ctx.fillText("Certificate of Achievement", 600, 215);

    ctx.fillStyle = "#D4E0D9";
    ctx.font = "22px sans-serif";
    ctx.fillText("This certificate is proudly presented to", 600, 285);

    // Learner Name
    ctx.fillStyle = "#CED46A";
    ctx.font = "bold 54px Georgia, serif";
    ctx.fillText(student.name || "Dedicated Learner", 600, 365);

    // Line under name
    ctx.strokeStyle = "rgba(206, 212, 106, 0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(320, 390);
    ctx.lineTo(880, 390);
    ctx.stroke();

    // Achievement Summary
    const levelLabel = (student.assignedLevel || "beginner").toUpperCase();
    ctx.fillStyle = "#F2F7F4";
    ctx.font = "24px sans-serif";
    ctx.fillText(
      `For active Spoken English practice at the ${levelLabel} track`,
      600,
      455
    );
    ctx.fillStyle = "#D4E0D9";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(
      `${student.xpPoints || 0} XP Earned  •  ${student.streakDays || 1}-Day Streak  •  ${student.completedLessons.length} Lessons Completed`,
      600,
      505
    );

    // Footer signatures
    ctx.fillStyle = "#CED46A";
    ctx.font = "bold 22px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`Issued: ${new Date().toLocaleDateString()}`, 130, 645);

    ctx.textAlign = "right";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText("Gaurav Kumar", 1070, 625);
    ctx.fillStyle = "#CED46A";
    ctx.font = "18px sans-serif";
    ctx.fillText("Founder, BolEnglish AI", 1070, 655);

    setCertPreviewUrl(canvas.toDataURL("image/png"));
  };

  useEffect(() => {
    setNameInput(student.name);
    if (student.profile) {
      setRole(student.profile.role || ROLE_OPTIONS[0]);
      setMotive(student.profile.motive || MOTIVE_OPTIONS[0]);
      setChallenge(student.profile.challenge || CHALLENGE_OPTIONS[0]);
      setDailyGoal(student.profile.dailyMinutesGoal || 15);
      setBio(student.profile.bio || "");
      setAvatarUrl(student.profile.avatarUrl || "");
    }
  }, [student]);

  const showOnboardingForm =
    editingProfile || !student.profile?.completedOnboarding;

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setPhotoError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select a valid image file (PNG, JPG, or WebP).");
      return;
    }
    try {
      const dataUrl = await cropSharpAvatarDataUrl(file);
      setAvatarUrl(dataUrl);
      const updatedDetails: UserProfileDetails = {
        role: student.profile?.role || role,
        motive: student.profile?.motive || motive,
        challenge: student.profile?.challenge || challenge,
        bio: student.profile?.bio || bio.trim(),
        dailyMinutesGoal: student.profile?.dailyMinutesGoal || Number(dailyGoal) || 15,
        completedOnboarding: student.profile?.completedOnboarding ?? false,
        avatarUrl: dataUrl,
      };
      updateProfile(student.name, updatedDetails);
      setSavedToast("✓ Profile photo updated!");
      setTimeout(() => setSavedToast(""), 3000);
    } catch {
      setPhotoError("Could not process that image. Please try another photo.");
    } finally {
      e.target.value = "";
    }
  };

  const handleRemovePhoto = () => {
    setAvatarUrl("");
    setPhotoError("");
    const updatedDetails: UserProfileDetails = {
      role: student.profile?.role || role,
      motive: student.profile?.motive || motive,
      challenge: student.profile?.challenge || challenge,
      bio: student.profile?.bio || bio.trim(),
      dailyMinutesGoal: student.profile?.dailyMinutesGoal || Number(dailyGoal) || 15,
      completedOnboarding: student.profile?.completedOnboarding ?? false,
      avatarUrl: undefined,
    };
    updateProfile(student.name, updatedDetails);
    setSavedToast("✓ Profile photo removed.");
    setTimeout(() => setSavedToast(""), 3000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const details: UserProfileDetails = {
      role,
      motive,
      challenge,
      bio: bio.trim(),
      dailyMinutesGoal: Number(dailyGoal) || 15,
      completedOnboarding: true,
      avatarUrl: avatarUrl || undefined,
    };
    updateProfile(nameInput, details);
    setEditingProfile(false);
    setSavedToast("✓ Profile saved!");
    setTimeout(() => setSavedToast(""), 3000);
  };

  const allVocabPool = mergeVocabPool(dynamicVocab);
  const savedCards = allVocabPool.filter((c) =>
    student.savedPhrases.includes(c.id)
  );
  const dueTodayCards =
    savedCards.length <= 3
      ? savedCards
      : Array.from({ length: 3 }, (_, offset) => {
          const seed = todayKey
            .split("")
            .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
          return savedCards[(seed + offset) % savedCards.length];
        });
  const doneCount = Object.values(student.dailyChecklist).filter(Boolean).length;
  const targetMin = student.profile?.dailyMinutesGoal || 15;
  const displayAvatar = avatarUrl || student.profile?.avatarUrl;
  const gameHistory = student.gameHistory || [];
  const visibleHistory = showAllHistory ? gameHistory : gameHistory.slice(0, 3);

  if (!userEmail) {
    return (
      <div className="max-w-lg mx-auto my-8 surface-card rounded-2xl p-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#CED46A]/45 text-[#07553B] dark:bg-[#CED46A]/20 dark:text-[#CED46A]">
          🔒 Profile Dashboard
        </span>
        <h1 className="font-heading text-2xl font-bold">
          Login Required to Open Your Dashboard
        </h1>
        <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
          {bilingual
            ? "अपना पर्सनल डैशबोर्ड, डेली स्ट्रीक, सेव किए गए शब्द और सर्टिफिकेट देखने के लिए पहले लॉगिन करें — लॉगिन के बाद ऊपर दाईं ओर अपनी Profile पर क्लिक करके Dashboard खोलें।"
            : "Please sign in first. Once logged in, tap your Profile badge in the top bar anytime to open your personal Dashboard."}
        </p>
        <div className="pt-2">
          <Link
            href="/auth"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-sm font-bold shadow-sm"
          >
            Sign In / Create Account →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Summary */}
      <div className="surface-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          <div className="flex flex-col items-center gap-1.5 shrink-0">
            <label
              title="Click to upload or change profile photo"
              className="relative cursor-pointer group"
            >
              {displayAvatar ? (
                <img
                  src={displayAvatar}
                  alt={`${student.name} profile`}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[#07553B] dark:border-[#CED46A] shadow-sm"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-[#07553B] dark:bg-[#CED46A] text-[#CED46A] dark:text-[#04140E] font-heading font-extrabold text-2xl flex items-center justify-center shadow-sm">
                  {student.name.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-white dark:bg-[#061A12] border border-[#B7C7BC] dark:border-[#CED46A] flex items-center justify-center text-[#07553B] dark:text-[#CED46A] shadow-sm group-hover:scale-105 transition-transform">
                <Camera className="w-3 h-3" />
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </label>
            {displayAvatar && (
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="text-[11px] font-semibold text-[#E11D48] dark:text-[#FB7185] hover:underline"
              >
                Remove
              </button>
            )}
          </div>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-heading text-2xl font-bold break-words">
                Welcome back, {student.name}!
              </h1>
              <LevelBadge level={student.assignedLevel} />
              <button
                type="button"
                onClick={() => setEditingProfile((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg nested-box text-xs font-bold text-[#07553B] dark:text-[#CED46A]"
              >
                <UserPen className="w-3.5 h-3.5" />
                {editingProfile ? "Close Profile" : "Edit Profile"}
              </button>
              {userEmail ? (
                <button
                  onClick={signOutUser}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#3E564D] dark:text-[#9EB5AB] hover:underline"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              ) : (
                <Link
                  href="/auth"
                  className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] underline"
                >
                  Sign in to sync across devices
                </Link>
              )}
            </div>
            <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
              Today&apos;s practice: {student.practiceMinutesToday} /{" "}
              {targetMin} minutes • {student.completedLessons.length} lessons
              completed
            </p>
            {student.profile?.completedOnboarding && (
              <p className="text-xs font-semibold text-[#07553B] dark:text-[#CED46A] flex flex-wrap items-center gap-1.5">
                <Target className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {student.profile.role} • Goal: {student.profile.motive}
                </span>
              </p>
            )}
            {savedToast && (
              <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
                {savedToast}
              </p>
            )}
            {photoError && (
              <p className="text-xs font-semibold text-[#E11D48] dark:text-[#FB7185]">
                {photoError}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="px-4 py-2.5 rounded-xl bg-[#CED46A]/35 dark:bg-[#CED46A]/15 border border-[#07553B]/25 dark:border-[#CED46A]/40 text-center">
            <p className="font-heading text-xl font-extrabold text-[#07553B] dark:text-[#CED46A]">
              🔥 {student.streakDays} Days
            </p>
            <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">
              Current Streak
            </p>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#0E2F23] border border-[#07553B] dark:border-[#CED46A]/30 text-center">
            <p className="font-heading text-xl font-extrabold text-[#CED46A]">
              {student.xpPoints} XP
            </p>
            <p className="text-[11px] text-[#DCE6E1] dark:text-[#9EB5AB]">
              Total Earned
            </p>
          </div>
        </div>
      </div>

      {/* Profile & Learning Motive Card */}
      {showOnboardingForm && (
        <form
          onSubmit={handleSaveProfile}
          className="surface-card-featured rounded-2xl p-6 space-y-5"
        >
          <div className="space-y-1">
            <h2 className="font-heading text-lg sm:text-xl font-bold">
              Your Profile &amp; English Learning Motive{" "}
              {bilingual && (
                <span className="text-xs font-normal font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                  (आपकी प्रोफ़ाइल और अंग्रेज़ी सीखने का उद्देश्य)
                </span>
              )}
            </h2>
            <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
              Tell us about yourself and why you want to learn English{" "}
              {bilingual && (
                <span className="font-hindi">
                  (अपने बारे में और अंग्रेज़ी सीखने का कारण बताएं)
                </span>
              )}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold">
                1. Your Name{" "}
                {bilingual && (
                  <span className="font-normal font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                    (आपका नाम)
                  </span>
                )}
              </label>
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your name"
                className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold">
                2. What is your current role?{" "}
                {bilingual && (
                  <span className="font-normal font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                    (आप अभी क्या करते हैं?)
                  </span>
                )}
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold">
                3. Why do you want to learn English?{" "}
                {bilingual && (
                  <span className="font-normal font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                    (आप अंग्रेज़ी क्यों सीखना चाहते हैं?)
                  </span>
                )}
              </label>
              <select
                value={motive}
                onChange={(e) => setMotive(e.target.value)}
                className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
              >
                {MOTIVE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold">
                4. What is your biggest speaking challenge?{" "}
                {bilingual && (
                  <span className="font-normal font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                    (बोलने में सबसे बड़ी समस्या क्या है?)
                  </span>
                )}
              </label>
              <select
                value={challenge}
                onChange={(e) => setChallenge(e.target.value)}
                className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
              >
                {CHALLENGE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold">
                5. Daily Practice Goal{" "}
                {bilingual && (
                  <span className="font-normal font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                    (रोज़ कितने मिनट अभ्यास करेंगे?)
                  </span>
                )}
              </label>
              <select
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Number(e.target.value))}
                className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
              >
                <option value={10}>10 minutes / day</option>
                <option value={15}>15 minutes / day (Recommended)</option>
                <option value={20}>20 minutes / day</option>
                <option value={30}>30 minutes / day</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold">
                6. About Yourself{" "}
                {bilingual && (
                  <span className="font-normal font-hindi text-[#3E564D] dark:text-[#9EB5AB]">
                    (अपने बारे में थोड़ा लिखें)
                  </span>
                )}
              </label>
              <input
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="e.g., Preparing for software job interviews in Delhi"
                className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-sm font-bold"
            >
              Save Profile
            </button>
            {student.profile?.completedOnboarding && (
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="nested-box px-4 py-2.5 rounded-xl text-xs font-bold"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      <div className="grid md:grid-cols-12 gap-6">
        {/* Today's Plan + Game Score History */}
        <div className="md:col-span-7 surface-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg">
              Today&apos;s {targetMin}-Min Plan
            </h2>
            <span className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]">
              {doneCount} / 3 Completed
            </span>
          </div>

          <div className="space-y-3">
            <label className="nested-box flex items-center justify-between p-3.5 rounded-xl cursor-pointer gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={student.dailyChecklist.lesson}
                  onChange={() => toggleChecklistItem("lesson")}
                  className="w-4 h-4 accent-[#07553B] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold">
                    Daily Guided Lesson + Shadowing
                  </p>
                  <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                    6 min • {student.assignedLevel} track
                  </p>
                </div>
              </div>
              <Link
                href={`/courses/${student.assignedLevel}`}
                className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] shrink-0"
              >
                Open
              </Link>
            </label>

            <label className="nested-box flex items-center justify-between p-3.5 rounded-xl cursor-pointer gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={student.dailyChecklist.vocab}
                  onChange={() => toggleChecklistItem("vocab")}
                  className="w-4 h-4 accent-[#07553B] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold">
                    Vocabulary: Review 5 Daily Phrases
                  </p>
                  <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                    4 min • {student.masteredCards.length} mastered so far
                  </p>
                </div>
              </div>
              <Link
                href="/vocabulary"
                className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] shrink-0"
              >
                Review
              </Link>
            </label>

            <label className="nested-box flex items-center justify-between p-3.5 rounded-xl cursor-pointer gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={student.dailyChecklist.speaking}
                  onChange={() => toggleChecklistItem("speaking")}
                  className="w-4 h-4 accent-[#07553B] shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold">
                    AI Speaking: 5-Min Roleplay / Fun Test
                  </p>
                  <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                    5 min • Practice Lab &amp; Games
                  </p>
                </div>
              </div>
              <Link
                href="/practice-lab"
                className="px-3 py-1.5 rounded-lg bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold shrink-0"
              >
                Start →
              </Link>
            </label>
          </div>

          {/* Game Score History (Clickable log — opens Full Q&A Scorecard or replays that exact game!) */}
          <div className="pt-3 border-t border-[#B7C7BC]/60 dark:border-[#1D4D3A]/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading font-bold text-sm inline-flex items-center gap-1.5">
                <History className="w-4 h-4 text-[#07553B] dark:text-[#CED46A]" />
                Game Score History ({gameHistory.length})
              </h3>
              {gameHistory.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAllHistory((s) => !s)}
                  className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1"
                >
                  {showAllHistory ? (
                    <>
                      Show Recent <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      View Full History ({gameHistory.length}){" "}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              )}
            </div>

            {visibleHistory.length === 0 ? (
              <div className="nested-box p-3.5 rounded-xl text-xs flex flex-wrap items-center justify-between gap-2">
                <span className="text-[#3E564D] dark:text-[#9EB5AB]">
                  No games played yet — play any Fun Test to log your marks &amp; Q&amp;A history!
                </span>
                <Link
                  href="/fun-tests"
                  className="font-bold text-[#07553B] dark:text-[#CED46A]"
                >
                  Play Fun Tests →
                </Link>
              </div>
            ) : (
              <div className="space-y-2.5">
                {visibleHistory.map((entry) => (
                  <div
                    key={entry.id}
                    className="nested-box p-3.5 rounded-xl text-xs space-y-2 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={`/fun-tests?result=${entry.id}`}
                        className="font-bold text-[#07553B] dark:text-[#CED46A] hover:underline inline-flex items-center gap-1.5"
                      >
                        <Trophy className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {entry.gameTitle} ({entry.level})
                        </span>
                      </Link>
                      <span className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB]">
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold">
                        Marks: {entry.totalMarks}/{entry.maxMarks} ({entry.percentage}%) • {entry.grade}
                      </span>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/fun-tests?result=${entry.id}`}
                          className="sub-box px-2.5 py-1 rounded-lg font-bold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" /> Full Q&amp;A
                        </Link>
                        <Link
                          href={`/fun-tests?game=${entry.gameType}&level=${entry.level}`}
                          className="px-2.5 py-1 rounded-lg bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] font-bold inline-flex items-center gap-1"
                        >
                          <Play className="w-3 h-3" /> Play Game
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Recent AI Practice Lab Feedback */}
            {student.recentFeedback.length > 0 && (
              <div className="pt-2 space-y-2">
                <h4 className="font-heading font-bold text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                  Recent AI Practice Activity
                </h4>
                {student.recentFeedback.slice(0, 2).map((rf) => (
                  <Link
                    key={rf.id}
                    href={
                      rf.mode.startsWith("Fun Test")
                        ? `/fun-tests?result=${rf.id}`
                        : "/practice-lab"
                    }
                    className="block nested-box p-3 rounded-xl text-xs space-y-1 hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors"
                  >
                    <div className="flex justify-between font-bold text-[#07553B] dark:text-[#CED46A]">
                      <span>{rf.mode}</span>
                      <span>{rf.date}</span>
                    </div>
                    <p className="text-[#3E564D] dark:text-[#9EB5AB]">
                      {rf.summary}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Saved Phrases & Badges */}
        <div className="md:col-span-5 space-y-6">
          <div className="surface-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-heading font-bold text-base">Earned Badges</h2>
              <button
                type="button"
                onClick={generateCertificate}
                className="px-3 py-1.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Award className="w-3.5 h-3.5" /> Certificate
              </button>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="px-3 py-1.5 rounded-xl bg-[#07553B]/10 border border-[#07553B]/25 dark:bg-[#07553B] dark:border-[#CED46A]/30 text-[#07553B] dark:text-[#CED46A]">
                🎙️ First AI Session
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-[#CED46A]/45 border border-[#07553B]/25 dark:bg-[#CED46A]/20 dark:border-[#CED46A]/40 text-[#07553B] dark:text-[#CED46A]">
                🔥 {student.streakDays}-Day Streak
              </span>
              {student.completedLessons.length >= 2 && (
                <span className="px-3 py-1.5 rounded-xl bg-emerald-100 border border-emerald-300 dark:bg-emerald-500/15 dark:border-emerald-400/30 text-emerald-800 dark:text-[#34D399]">
                  ✅ Fast Starter
                </span>
              )}
              {gameHistory.length >= 1 && (
                <span className="px-3 py-1.5 rounded-xl bg-[#CED46A]/45 border border-[#07553B]/25 dark:bg-[#CED46A]/20 dark:border-[#CED46A]/40 text-[#07553B] dark:text-[#CED46A]">
                  🏆 {gameHistory.length} Game{gameHistory.length > 1 ? "s" : ""} Played
                </span>
              )}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-base">
                Saved Phrases for Review
              </h2>
              <Link
                href="/vocabulary"
                className="text-xs font-bold text-[#07553B] dark:text-[#CED46A]"
              >
                + Add More
              </Link>
            </div>
            {savedCards.length === 0 ? (
              <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB]">
                No saved phrases yet — tap &ldquo;Save&rdquo; on any flashcard!
              </p>
            ) : (
              <div className="space-y-4">
                {/* Smart Spaced Repetition: Due Today */}
                <div className="sub-box p-3.5 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#07553B] dark:text-[#CED46A] inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Today&apos;s Words to Revise ({dueTodayCards.filter((c) => revisedTodayIds.includes(c.id)).length}/{dueTodayCards.length})
                    </p>
                    <span className="text-[10px] font-semibold text-[#3E564D] dark:text-[#9EB5AB]">
                      Smart SRS
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {dueTodayCards.map((card) => {
                      const done = revisedTodayIds.includes(card.id);
                      return (
                        <div
                          key={`srs-${card.id}`}
                          className="nested-box px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <p className={`font-semibold truncate ${done ? "line-through opacity-60" : ""}`}>
                              {card.phrase}
                            </p>
                            <p className="text-[11px] text-[#3E564D] dark:text-[#9EB5AB] truncate">
                              {card.meaning}
                              {bilingual ? ` • ${card.hindiMeaning}` : ""}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakEnglish(card.phrase, 0.95)}
                              className="text-[#07553B] dark:text-[#CED46A] font-bold"
                              title="Listen"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => markWordRevised(card.id)}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-bold ${
                                done
                                  ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                                  : "sub-box text-[#07553B] dark:text-[#CED46A]"
                              }`}
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              {done ? "Revised" : "Revise"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <ul className="space-y-2 text-sm">
                {savedCards.map((card) => (
                  <li
                    key={card.id}
                    className="nested-box flex items-center justify-between p-3 rounded-xl gap-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="font-semibold break-words">
                        &ldquo;{card.phrase}&rdquo;
                      </p>
                      <p className="text-xs text-[#3E564D] dark:text-[#9EB5AB] truncate">
                        {card.meaning}
                      </p>
                      {bilingual && (
                        <p className="text-xs font-hindi text-[#07553B] dark:text-[#CED46A] truncate">
                          {card.hindiMeaning}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => speakEnglish(card.phrase, 0.95)}
                        className="inline-flex items-center gap-1 text-xs text-[#07553B] dark:text-[#CED46A] font-bold"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Play
                      </button>
                      <button
                        onClick={() => toggleSavePhrase(card.id)}
                        title="Remove saved word"
                        className="p-1 rounded-lg text-[#3E564D] dark:text-[#9EB5AB] hover:text-[#E11D48] dark:hover:text-[#FB7185]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Certificate Download Modal */}
      {certPreviewUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setCertPreviewUrl(null)}
        >
          <div
            className="surface-card rounded-2xl p-5 max-w-2xl w-full space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading font-bold text-base inline-flex items-center gap-2">
                <Award className="w-5 h-5 text-[#07553B] dark:text-[#CED46A]" />
                Your BolEnglish AI Certificate
              </h3>
              <button
                type="button"
                onClick={() => setCertPreviewUrl(null)}
                className="p-1.5 rounded-lg nested-box"
                aria-label="Close certificate preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={certPreviewUrl}
              alt="BolEnglish AI Completion Certificate"
              className="w-full rounded-xl border border-[#B7C7BC] dark:border-[#1D4D3A]"
            />
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setCertPreviewUrl(null)}
                className="nested-box px-4 py-2 rounded-xl text-xs font-bold"
              >
                Close
              </button>
              <a
                href={certPreviewUrl}
                download={`BolEnglish-Certificate-${(student.name || "learner").replace(/\s+/g, "-")}.png`}
                className="px-4 py-2 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download PNG Certificate
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
