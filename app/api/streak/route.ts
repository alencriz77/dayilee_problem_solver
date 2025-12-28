import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/server";

export async function GET() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ streak: 0 });
  }

  const { data, error } = await supabase
    .from("submissions")
    .select("created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return NextResponse.json({ streak: 0 });
  }

  // unique submission days
  const days = Array.from(
    new Set(data.map((s) => s.created_at.split("T")[0]))
  );

  let streak = 1;

  for (let i = 1; i < days.length; i++) {
    const prev = new Date(days[i - 1]);
    const curr = new Date(days[i]);
    prev.setDate(prev.getDate() - 1);

    if (
      prev.toISOString().split("T")[0] ===
      curr.toISOString().split("T")[0]
    ) {
      streak++;
    } else {
      break;
    }
  }

  return NextResponse.json({ streak });
}
