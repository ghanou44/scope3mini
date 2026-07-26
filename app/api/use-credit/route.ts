import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";

export async function POST() {
  const user = await currentUser();

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  // Get current credits
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("credits")
    .eq("user_id", user.id)
    .single();

  if (error || !profile) {
    return NextResponse.json(
      { error: "Profile not found" },
      { status: 404 }
    );
  }

  if (profile.credits <= 0) {
    return NextResponse.json(
      { error: "No credits remaining" },
      { status: 400 }
    );
  }

  // Deduct one credit
  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      credits: profile.credits - 1,
    })
    .eq("user_id", user.id);

  if (updateError) {
    return NextResponse.json(
      { error: "Failed to update credits" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    success: true,
    remainingCredits: profile.credits - 1,
  });
}