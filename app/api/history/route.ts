import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/server";

export async function GET() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json([], { status: 200 });
  }

  const today = new Date().toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("problems")
    .select(`
      id,
      title,
      publish_date,
      submissions!inner (
        id
      )
    `)
    .eq("submissions.user_id", user.id)
    .lt("publish_date", today)
    .order("publish_date", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "Failed to fetch history" },
      { status: 500 }
    );
  }

  return NextResponse.json(data);
}
