import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const { problemId, userAnswer } = await req.json();

  if (!problemId || !userAnswer) {
    return NextResponse.json(
      { error: "Missing problemId or userAnswer" },
      { status: 400 }
    );
  }

  // Fetch problem to get hint
  const { data: problem } = await supabase
    .from("problems")
    .select("free_feedback")
    .eq("id", problemId)
    .single();

  return NextResponse.json({
    result: "submitted",
    feedback: problem?.free_feedback || "Answer submitted.",
  });
}
