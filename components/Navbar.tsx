"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import ProfileDropdown from "@/components/ProfileDropdown";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <header className="border-b border-zinc-800 bg-black">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
            href="/"
            className="text-white text-xl font-semibold tracking-tight hover:opacity-90 transition"
          >
            DAILYEE
          </Link>

        {!user ? (
          <Button
            asChild
            variant="ghost"
            className="border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800"
          >
            <Link href="/login">Log in</Link>
          </Button>

        ) : (
          <ProfileDropdown user={user} />
        )}
      </div>
    </header>
  );
}
