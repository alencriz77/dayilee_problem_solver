import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/server";

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

export async function GET() {
  const today = getTodayDate();

  const { data, error } = await supabase
    .from("problems")
    .select("*")
    .eq("publish_date", today)
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { error: "Failed to fetch problem" },
      { status: 500 }
    );
  }

  if (!data) {
    return NextResponse.json(
      {
        title: "No problem today",
        description:
          "A new problem will be available soon. Please check back later.",
        difficulty: "easy",
      },
      { status: 200 }
    );
  }

  return NextResponse.json(data);
}
