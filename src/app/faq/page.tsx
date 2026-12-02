"use client";

import { useState } from "react";
import { Phone, MessageCircle, Mail, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

const FAQS = [
  {
    qEn: "Is BolEnglish AI completely free?",
    aEn: "Yes! The Level Test, Beginner/Intermediate/Advanced courses, Flashcards, Fun Tests, and AI Practice Lab are 100% free for learners.",
    qHi: "Kya BolEnglish AI bilkul free hai?",
    aHi: "Haan! Level Test, Beginner/Intermediate/Advanced courses, Flashcards, Fun Tests aur AI Practice Lab students ke liye 100% free hain.",
  },
  {
    qEn: "What if the microphone doesn't work in AI Practice Lab?",
    aEn: "Please use Chrome or Edge and allow microphone permission. If a mic is unavailable, you can type your response directly in the text box to receive instant AI Coach feedback.",
    qHi: "AI Practice Lab mein mic kaam na kare toh kya karein?",
    aHi: "Chrome ya Edge browser use karein aur mic permission Allow karein. Agar mic available na ho toh aap niche text box mein type karke bhi AI Coach se feedback le sakte hain.",
  },
  {
    qEn: "How much daily practice time is recommended?",
    aEn: "Just 15 minutes a day — 1 guided lesson (6 min), 5 vocabulary flashcards (4 min), and 5 minutes of AI speaking practice.",
    qHi: "Mujhe roz kitna time practice karni chahiye?",
    aHi: "Sirf 15 minutes roz — 1 guided lesson (6 min), 5 flashcards (4 min), aur 5-minute AI speaking practice.",
  },
];

export default function FaqPage() {
  const { bilingual } = useApp();
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="font-heading text-2xl sm:text-3xl font-bold">
          Frequently Asked Questions &amp; Contact
        </h1>
        <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
          {bilingual
            ? "Microphone setup, Hindi support aur creator contact details."
            : "Microphone setup, bilingual mode help, and creator contact details."}
        </p>
      </div>

      {/* Creator, Copyright & Direct Contact Card */}
      <div className="surface-card-featured rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-[#07553B] dark:text-[#CED46A]">
          <ShieldCheck className="w-5 h-5 shrink-0" />
          <h2 className="font-heading font-bold text-lg">
            Creator &amp; Copyright Ownership
          </h2>
        </div>
        <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
          &copy; {new Date().getFullYear()}{" "}
          <strong className="text-[#0B221A] dark:text-[#F2F7F4]">
            Gaurav Kumar
          </strong>
          . All Rights Reserved. No feature, design, or content of this platform
          may be copied, reproduced, or distributed without prior permission from
          Gaurav Kumar.
        </p>
        <div className="grid sm:grid-cols-3 gap-3 text-xs font-bold">
          <a
            href="tel:+918400741446"
            className="nested-box p-3 rounded-xl flex items-center gap-2 text-[#07553B] dark:text-[#CED46A] hover:border-[#07553B] dark:hover:border-[#CED46A]"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call: 8400741446</span>
          </a>
          <a
            href="https://wa.me/918400741446"
            target="_blank"
            rel="noopener noreferrer"
            className="nested-box p-3 rounded-xl flex items-center gap-2 text-[#07553B] dark:text-[#CED46A] hover:border-[#07553B] dark:hover:border-[#CED46A]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp: 8400741446</span>
          </a>
          <a
            href="mailto:gauravraj17062000@gmail.com"
            className="nested-box p-3 rounded-xl flex items-center gap-2 text-[#07553B] dark:text-[#CED46A] hover:border-[#07553B] dark:hover:border-[#CED46A] min-w-0"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span className="truncate">gauravraj17062000@gmail.com</span>
          </a>
        </div>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => (
          <div key={idx} className="surface-card rounded-2xl p-5 space-y-1.5">
            <h2 className="font-heading font-bold text-base">
              {bilingual ? item.qHi : item.qEn}
            </h2>
            <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
              {bilingual ? item.aHi : item.aEn}
            </p>
          </div>
        ))}
      </div>

      <div className="surface-card rounded-2xl p-6 space-y-4">
        <h2 className="font-heading font-bold text-lg">Send Feedback</h2>
        {sent ? (
          <p className="text-sm font-bold text-[#07553B] dark:text-[#CED46A]">
            {bilingual
              ? "Thank you! Aapka feedback receive ho gaya hai."
              : "Thank you! Your feedback has been received."}
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-3"
          >
            <input
              type="text"
              required
              placeholder="Your Name"
              className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
            />
            <textarea
              required
              rows={3}
              placeholder="Write your question or feature suggestion..."
              className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] text-sm font-bold"
            >
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
