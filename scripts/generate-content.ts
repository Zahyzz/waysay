import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const openaiKey = process.env.OPENAI_API_KEY;

if (!supabaseUrl || !supabaseKey || !openaiKey) {
  console.error(
    "Missing env vars: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, OPENAI_API_KEY"
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);
const openai = new OpenAI({ apiKey: openaiKey });

interface GeneratedChallenge {
  phrase: string;
  phonetic: string;
  difficulty: "easy" | "medium" | "hard";
  dialect: "jamaican" | "trinidadian" | "bajan" | "guyanese";
  correct_meaning: string;
  wrong_options: string[];
  cultural_context: string;
  example_sentence: string;
}

async function getNextAvailableDate(): Promise<string> {
  const { data } = await supabase
    .from("challenges")
    .select("date")
    .order("date", { ascending: false })
    .limit(1);

  if (data && data.length > 0) {
    const lastDate = new Date(data[0].date + "T12:00:00");
    lastDate.setDate(lastDate.getDate() + 1);
    return lastDate.toISOString().split("T")[0];
  }

  return new Date().toISOString().split("T")[0];
}

async function generateChallenges(): Promise<GeneratedChallenge[]> {
  const prompt = `Generate 30 Caribbean Patois/slang challenges for a daily quiz game. Mix dialects: mostly Jamaican Patois, some Trinidadian, Bajan, and Guyanese.

For each challenge provide:
- phrase: the Patois/Creole expression
- phonetic: pronunciation guide
- difficulty: "easy" (well-known), "medium" (somewhat known), or "hard" (regional/generational)
- dialect: "jamaican", "trinidadian", "bajan", or "guyanese"
- correct_meaning: 10-15 word explanation in conversational English
- wrong_options: exactly 3 plausible but incorrect meanings (each 8-15 words)
- cultural_context: 2-3 sentences about origin and usage
- example_sentence: a sentence using the phrase in context

Make the content authentic, educational, and fun. Cover: greetings, emotions, food, relationships, elder wisdom, youth slang, music terms, and everyday life.

Return ONLY valid JSON: an array of objects with the fields above. No markdown, no explanation.`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.8,
    max_tokens: 8000,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No content in OpenAI response");

  // Extract JSON from response (handle possible markdown wrapping)
  const jsonMatch = content.match(/\[[\s\S]*\]/);
  if (!jsonMatch) throw new Error("Could not parse JSON array from response");

  const challenges: GeneratedChallenge[] = JSON.parse(jsonMatch[0]);

  // Validate each challenge
  return challenges.filter((c) => {
    return (
      c.phrase &&
      c.correct_meaning &&
      Array.isArray(c.wrong_options) &&
      c.wrong_options.length === 3 &&
      c.cultural_context &&
      c.example_sentence &&
      ["easy", "medium", "hard"].includes(c.difficulty) &&
      ["jamaican", "trinidadian", "bajan", "guyanese"].includes(c.dialect)
    );
  });
}

async function main() {
  console.log("Generating 30 Caribbean Patois challenges...");

  const challenges = await generateChallenges();
  console.log(`Generated ${challenges.length} valid challenges.`);

  if (challenges.length === 0) {
    console.error("No valid challenges generated. Check the prompt.");
    process.exit(1);
  }

  let startDate = await getNextAvailableDate();
  console.log(`Starting from date: ${startDate}`);

  let inserted = 0;
  let skipped = 0;

  for (const challenge of challenges) {
    // Check if date already has a challenge
    const { data: existing } = await supabase
      .from("challenges")
      .select("id")
      .eq("date", startDate)
      .single();

    if (existing) {
      console.log(`Skipping ${startDate} — already has a challenge.`);
      skipped++;
    } else {
      const { error } = await supabase.from("challenges").insert({
        date: startDate,
        phrase: challenge.phrase,
        phonetic: challenge.phonetic || null,
        difficulty: challenge.difficulty,
        dialect: challenge.dialect,
        correct_meaning: challenge.correct_meaning,
        wrong_options: challenge.wrong_options,
        cultural_context: challenge.cultural_context,
        example_sentence: challenge.example_sentence,
      });

      if (error) {
        console.error(`Error inserting ${startDate}:`, error.message);
      } else {
        console.log(`Inserted: ${startDate} — "${challenge.phrase}"`);
        inserted++;
      }
    }

    // Move to next date
    const d = new Date(startDate + "T12:00:00");
    d.setDate(d.getDate() + 1);
    startDate = d.toISOString().split("T")[0];
  }

  console.log(`\nDone! Inserted: ${inserted}, Skipped: ${skipped}`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
