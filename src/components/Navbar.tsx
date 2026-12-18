"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Flame, User, Menu, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AppGuideModal } from "@/components/AppGuideModal";

const NAV_ITEMS = [
  { href: "/", label: "Home", mobileIcon: "🏠", mobileLabel: "Home" },
  { href: "/level-test", label: "Level Test", mobileIcon: "🎯", mobileLabel: "Test" },
  { href: "/courses", label: "Courses", mobileIcon: "📚", mobileLabel: "Courses" },
  { href: "/mastery", label: "46 Topics", mobileIcon: "🧠", mobileLabel: "Topics" },
  { href: "/listening", label: "Listening", mobileIcon: "🎧", mobileLabel: "Listen" },
  { href: "/reading", label: "Reading", mobileIcon: "📖", mobileLabel: "Read" },
  { href: "/writing", label: "Writing", mobileIcon: "✍️", mobileLabel: "Write" },
  { href: "/gd-interview", label: "GD & PD", mobileIcon: "💼", mobileLabel: "GD & PD" },
  { href: "/practice-lab", label: "AI Lab", mobileIcon: "🎙️", mobileLabel: "AI Lab" },
  { href: "/vocabulary", label: "Vocabulary", mobileIcon: "🃏", mobileLabel: "Vocab" },
  { href: "/fun-tests", label: "Fun Tests", mobileIcon: "🎮", mobileLabel: "Games" },
];

const MOBILE_BOTTOM_ITEMS = [
  { href: "/", mobileIcon: "🏠", mobileLabel: "Home" },
  { href: "/courses", mobileIcon: "📚", mobileLabel: "Courses" },
  { href: "/mastery", mobileIcon: "🧠", mobileLabel: "Topics" },
  { href: "/practice-lab", mobileIcon: "🎙️", mobileLabel: "AI Lab" },
  { href: "/fun-tests", mobileIcon: "🎮", mobileLabel: "Games" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, bilingual, toggleBilingual, student, userEmail } =
    useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#061A12]/95 backdrop-blur-md border-b border-[#B7C7BC] dark:border-[#1D4D3A] shadow-sm dark:shadow-black/50">
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2 text-left shrink-0">
            <img
              src="/logo-mark.png"
              alt="BolEnglish AI Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover border border-[#07553B]/30 dark:border-[#CED46A]/60 shadow-md shrink-0"
            />
            <div>
              <span className="font-heading font-bold text-base sm:text-lg tracking-tight block leading-none text-[#0B221A] dark:text-[#F2F7F4]">
                BolEnglish{" "}
                <span className="text-[#07553B] dark:text-[#CED46A]">AI</span>
              </span>
              <span className="text-[11px] text-[#3E564D] dark:text-[#C5D8CF] hidden sm:block">
                Zero to Fluent Speaking
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex flex-wrap items-center gap-0.5 text-xs font-medium min-w-0">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive(item.href)
                    ? "px-2.5 py-1.5 rounded-xl whitespace-nowrap bg-[#CED46A]/45 border border-[#07553B]/25 dark:bg-[#CED46A]/20 dark:border-[#CED46A]/40 text-[#07553B] dark:text-[#CED46A] font-bold transition-colors"
                    : "px-2.5 py-1.5 rounded-xl whitespace-nowrap text-[#3E564D] dark:text-[#D5E3DC] hover:text-[#07553B] dark:hover:text-[#CED46A] transition-colors"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={toggleBilingual}
              title="Switch between English Only (EN) and English + Hindi (EN + हिंदी)"
              className="px-2 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border border-[#B7C7BC] dark:border-[#CED46A]/30 bg-[#F4F7F4] dark:bg-[#0B261C] hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors flex items-center gap-1 sm:gap-1.5 whitespace-nowrap"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  bilingual ? "bg-[#07553B] dark:bg-[#CED46A]" : "bg-slate-400"
                }`}
              />
              <span>{bilingual ? "EN + हिंदी" : "EN"}</span>
            </button>

            <button
              onClick={() => setGuideOpen(true)}
              title="How to use this app"
              aria-label="App Guide"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#B7C7BC] dark:border-[#CED46A]/30 bg-[#CED46A]/45 dark:bg-[#0B261C] text-[#07553B] dark:text-[#CED46A] font-heading font-extrabold text-sm flex items-center justify-center hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors shrink-0"
            >
              !
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Toggle Light or Dark Mode"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#B7C7BC] dark:border-[#CED46A]/30 bg-[#F4F7F4] dark:bg-[#0B261C] flex items-center justify-center hover:border-[#07553B] dark:hover:border-[#CED46A] transition-colors shrink-0"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#CED46A]" />
              ) : (
                <Moon className="w-4 h-4 text-[#07553B]" />
              )}
            </button>

            <Link
              href={userEmail ? "/dashboard" : "/auth"}
              title={userEmail ? "Open Your Profile Dashboard" : "Sign In to Open Dashboard"}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#07553B] hover:bg-[#05422E] dark:bg-[#CED46A] dark:hover:bg-[#DCE27E] text-[#CED46A] dark:text-[#04140E] text-xs font-bold shadow-sm transition-all whitespace-nowrap"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{student.streakDays}d</span>
              <span className="opacity-75">•</span>
              <User className="w-3.5 h-3.5" />
              <span>{userEmail ? student.name : "Sign In"}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Open Navigation Menu"
              className="lg:hidden w-9 h-9 rounded-xl border border-[#B7C7BC] dark:border-[#CED46A]/30 bg-[#F4F7F4] dark:bg-[#0B261C] flex items-center justify-center text-[#07553B] dark:text-[#CED46A] shrink-0"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Dropdown Menu (Zero overlap, reaches all 7 routes + Sign In) */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#B7C7BC] dark:border-[#1D4D3A] bg-white dark:bg-[#061A12] px-4 py-3 space-y-1.5">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
                    isActive(item.href)
                      ? "bg-[#CED46A]/45 border border-[#07553B]/25 dark:bg-[#CED46A]/20 dark:border-[#CED46A]/40 text-[#07553B] dark:text-[#CED46A]"
                      : "nested-box text-[#0B221A] dark:text-[#F2F7F4]"
                  }`}
                >
                  <span>{item.mobileIcon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
              <Link
                href={userEmail ? "/dashboard" : "/auth"}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
              >
                <User className="w-3.5 h-3.5" />
                <span>{userEmail ? student.name : "Login / Sign Up"}</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#061A12]/95 backdrop-blur border-t border-[#B7C7BC] dark:border-[#1D4D3A] grid grid-cols-5 text-[11px] font-medium pb-[env(safe-area-inset-bottom)]">
        {MOBILE_BOTTOM_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`py-2.5 flex flex-col items-center gap-0.5 ${
              isActive(item.href)
                ? "text-[#07553B] dark:text-[#CED46A] font-bold"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            <span>{item.mobileIcon}</span>
            <span>{item.mobileLabel}</span>
          </Link>
        ))}
      </nav>

      <AppGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </>
  );
}
