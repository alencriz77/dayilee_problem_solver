"use client";

import { supabase } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  async function googleLogin() {
    await supabase.auth.signInWithOAuth({ provider: "google" });
  }

  async function emailLogin() {
    if (!email) return;
    await supabase.auth.signInWithOtp({ email });
    setSent(true);
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-full max-w-sm border border-zinc-800 rounded-xl p-6 bg-zinc-900">
        <h1 className="text-xl font-semibold text-white mb-2">
          Welcome to DAILYEE
        </h1>

        <p className="text-sm text-zinc-400 mb-6">
          Sign in to save your streak
        </p>

        <Button className="w-full mb-4 bg-black" onClick={googleLogin}>
          Continue with Google
        </Button>

        <div className="text-center text-xs text-zinc-500 mb-4">OR</div>

        {!sent ? (
          <>
            <Input
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button
              variant="outline"
              className="w-full mt-3 bg-black"
              onClick={emailLogin}
            >
              Send magic link
            </Button>
          </>
        ) : (
          <p className="text-green-400 text-sm text-center">
            Check your email ✉️
          </p>
        )}
      </div>
    </main>
  );
}
