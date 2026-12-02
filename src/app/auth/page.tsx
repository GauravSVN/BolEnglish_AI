"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useApp } from "@/context/AppContext";

export default function AuthPage() {
  const router = useRouter();
  const { bilingual, applyAuthenticatedUser, refreshSession } = useApp();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string>("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");
    setIsError(false);
    setLoading(true);

    try {
      const supabase = createClient();
      if (supabase) {
        if (mode === "signup") {
          const { error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: fullName || "Learner" } },
          });
          if (error) throw error;
          await refreshSession();
          router.push("/dashboard");
          return;
        } else {
          const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;
          await refreshSession();
          router.push("/dashboard");
          return;
        }
      }

      const endpoint =
        mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }

      if (data.user?.email && data.studentState) {
        applyAuthenticatedUser(data.user.email, data.studentState);
      } else {
        await refreshSession();
      }
      router.push("/dashboard");
    } catch (err) {
      setIsError(true);
      setStatus(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="font-heading text-2xl sm:text-3xl font-bold">
          {mode === "login" ? "Welcome Back" : "Create Free Student Account"}
        </h1>
        <p className="text-sm text-[#3E564D] dark:text-[#9EB5AB]">
          {bilingual
            ? "Apni streak, saved phrases aur AI practice history apne account mein save karein."
            : "Save your learning streak, vocabulary phrases, and AI practice history to your account."}
        </p>
      </div>

      <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="nested-box p-1 rounded-xl grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setStatus("");
            }}
            className={`py-2 rounded-lg text-xs font-bold ${
              mode === "login"
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setStatus("");
            }}
            className={`py-2 rounded-lg text-xs font-bold ${
              mode === "signup"
                ? "bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E]"
                : "text-[#3E564D] dark:text-[#9EB5AB]"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div className="space-y-1">
              <label className="text-xs font-bold">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Rahul Sharma"
                className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rahul@example.com"
              className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="nested-box w-full px-3.5 py-2.5 rounded-xl text-sm focus:outline-none dark:[color-scheme:dark]"
            />
          </div>

          {status && (
            <p
              className={`text-xs font-semibold ${
                isError
                  ? "text-[#E11D48] dark:text-[#FB7185]"
                  : "text-[#07553B] dark:text-[#CED46A]"
              }`}
            >
              {status}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#07553B] dark:bg-[#CED46A] text-white dark:text-[#04140E] font-bold text-sm disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "Login to Dashboard"
              : "Create Free Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
