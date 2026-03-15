import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Challenge } from "./types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder";

export const supabase = createSupabaseClient(supabaseUrl, supabaseAnonKey);

function getTodayDateString(): string {
  const now = new Date();
  return now.toISOString().split("T")[0];
}

export async function getTodaysChallenge(): Promise<Challenge | null> {
  const today = getTodayDateString();

  const { data, error } = await supabase
    .from("challenges")
    .select("*")
    .eq("date", today)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Challenge;
}

export async function getRecentChallenges(
  limit: number = 7
): Promise<Challenge[]> {
  const today = getTodayDateString();

  const { data, error } = await supabase
    .from("challenges")
    .select("*")
    .lt("date", today)
    .order("date", { ascending: false })
    .limit(limit);

  if (error || !data) {
    return [];
  }

  return data as Challenge[];
}

export async function getTopStreaks(
  limit: number = 20
): Promise<{ id: string; name: string; streak: number; created_at: string }[]> {
  const { data, error } = await supabase
    .from("leaderboard")
    .select("*")
    .order("streak", { ascending: false })
    .limit(limit);

  if (error || !data) {
    return [];
  }

  return data;
}

export async function submitStreak(
  name: string,
  streak: number
): Promise<boolean> {
  const { error } = await supabase
    .from("leaderboard")
    .insert({ name: name.slice(0, 20), streak });

  return !error;
}
