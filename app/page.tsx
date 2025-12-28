"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function Home() {
  const [problem, setProblem] = useState<any>(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [streak, setStreak] = useState(0);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    fetch("/api/problem")
      .then(res => res.json())
      .then(setProblem);

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    setIsPremium(localStorage.getItem("isPremium") === "true");
  }, []);

  useEffect(() => {
    if (user) {
      fetch("/api/streak")
        .then(res => res.json())
        .then(data => setStreak(data.streak));
    }
  }, [user]);

  async function submitAnswer() {
    if (!user) {
      window.location.href = "/login";
      return;
    }

    setLoading(true);
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        problemId: problem.id,
        userAnswer: answer,
      }),
    });

    const data = await res.json();
    setResult(data);

    fetch("/api/streak")
      .then(res => res.json())
      .then(data => setStreak(data.streak));

    setLoading(false);
  }

  if (!problem) {
    return <p className="text-center text-gray-500 mt-20">Loading…</p>;
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-zinc-900 max-w-xl w-full p-6 rounded-xl border border-zinc-800">

        {streak > 0 && (
          <div className="text-orange-400 mb-3">
            🔥 {streak}-day streak
          </div>
        )}

        <h1 className="text-2xl font-bold text-white opacity-60">
          {problem.title}
        </h1>

        <p className="text-gray-300 mb-4">{problem.description}</p>

        <textarea
          className="w-full bg-zinc-800 border border-zinc-700 p-3 rounded-lg text-white"
          rows={5}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <button
          onClick={submitAnswer}
          className="mt-4 w-full bg-white text-black py-2 rounded-lg"
        >
          Submit Answer
        </button>
      </div>
    </main>
  );
}
