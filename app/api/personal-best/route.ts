import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ personalBest: {} });
  }

  const { data, error } = await supabase
    .from("leaderboard")
    .select("topic, score")
    .eq("user_id", user.id)
    .order("score", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const personalBest: Record<string, number> = {};
  for (const { topic, score } of (data ?? []) as Array<{
    topic: string;
    score: number;
  }>) {
    if (personalBest[topic] === undefined) personalBest[topic] = score;
  }

  return NextResponse.json({ personalBest });
}
