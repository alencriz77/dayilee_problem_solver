"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push("/login");
        return;
      }

      setUser(data.user);
      setName(data.user.user_metadata?.full_name || "");
    });
  }, [router]);

  async function saveProfile() {
    setSaving(true);

    await supabase.auth.updateUser({
      data: { full_name: name },
    });

    const { data } = await supabase.auth.getUser();
    setUser(data.user);

    setSaving(false);
    alert("Profile updated");
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-500">Loading profile…</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

        <h1 className="text-2xl font-semibold text-white mb-1">
          Profile
        </h1>
        <p className="text-sm text-zinc-400 mb-6">
          Manage your account
        </p>

        {/* EMAIL */}
        <div className="mb-4">
          <label className="text-xs text-zinc-400 block mb-1">
            Email
          </label>
          <div className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm">
            {user.email}
          </div>
        </div>

        {/* PROVIDER */}
        <div className="mb-4">
          <label className="text-xs text-zinc-400 block mb-1">
            Signed in with
          </label>
          <div className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm capitalize">
            {user.app_metadata?.provider}
          </div>
        </div>

        {/* NAME */}
        <div className="mb-6">
          <label className="text-xs text-zinc-400 block mb-1">
            Display name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-600"
          />
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          <button
            onClick={saveProfile}
            disabled={saving}
            className="flex-1 bg-white text-black py-2 rounded-lg font-medium hover:bg-gray-200 transition disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save"}
          </button>

          <button
            onClick={logout}
            className="flex-1 border border-zinc-600 text-white py-2 rounded-lg hover:bg-zinc-800 transition"
          >
            Log out
          </button>
        </div>
      </div>
    </main>
  );
}
