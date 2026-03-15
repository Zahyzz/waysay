import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const elevenLabsKey = process.env.ELEVENLABS_API_KEY;

if (!supabaseUrl || !supabaseKey || !elevenLabsKey) {
  console.error(
    "Missing env vars: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, ELEVENLABS_API_KEY"
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// ElevenLabs "Mama" voice — warm Caribbean tone
// Replace with your preferred voice ID from ElevenLabs
const VOICE_ID = "EXAVITQu4vr4xnSDxMaL"; // "Bella" default, replace with Mama if available

const ELEVEN_LABS_URL = "https://api.elevenlabs.io/v1/text-to-speech";

interface Challenge {
  id: string;
  date: string;
  phrase: string;
  audio_url: string | null;
}

async function generateAudio(
  text: string,
  voiceId: string
): Promise<Buffer> {
  const response = await fetch(`${ELEVEN_LABS_URL}/${voiceId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "xi-api-key": elevenLabsKey!,
    },
    body: JSON.stringify({
      text,
      model_id: "eleven_monolingual_v1",
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
        style: 0.3,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`ElevenLabs API error (${response.status}): ${errorText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

async function uploadAudio(
  challengeId: string,
  audioBuffer: Buffer
): Promise<string> {
  const fileName = `${challengeId}.mp3`;

  const { error: uploadError } = await supabase.storage
    .from("audio")
    .upload(fileName, audioBuffer, {
      contentType: "audio/mpeg",
      upsert: true,
    });

  if (uploadError) {
    throw new Error(`Upload error: ${uploadError.message}`);
  }

  const { data } = supabase.storage.from("audio").getPublicUrl(fileName);
  return data.publicUrl;
}

async function processBatch(challenges: Challenge[]): Promise<void> {
  for (const challenge of challenges) {
    try {
      console.log(`Processing: "${challenge.phrase}" (${challenge.date})`);

      const audioBuffer = await generateAudio(challenge.phrase, VOICE_ID);
      const publicUrl = await uploadAudio(challenge.id, audioBuffer);

      const { error } = await supabase
        .from("challenges")
        .update({ audio_url: publicUrl })
        .eq("id", challenge.id);

      if (error) {
        console.error(`DB update error for ${challenge.id}:`, error.message);
      } else {
        console.log(`  Done: ${publicUrl}`);
      }

      // Small delay between requests to be polite to the API
      await new Promise((resolve) => setTimeout(resolve, 500));
    } catch (err) {
      console.error(
        `  Error for "${challenge.phrase}":`,
        err instanceof Error ? err.message : err
      );
    }
  }
}

async function main() {
  console.log("Fetching challenges without audio...");

  const { data, error } = await supabase
    .from("challenges")
    .select("id, date, phrase, audio_url")
    .is("audio_url", null)
    .order("date", { ascending: true });

  if (error) {
    console.error("Fetch error:", error.message);
    process.exit(1);
  }

  const challenges = (data ?? []) as Challenge[];
  console.log(`Found ${challenges.length} challenges without audio.`);

  if (challenges.length === 0) {
    console.log("Nothing to process!");
    return;
  }

  // Process in batches of 10
  const BATCH_SIZE = 10;
  for (let i = 0; i < challenges.length; i += BATCH_SIZE) {
    const batch = challenges.slice(i, i + BATCH_SIZE);
    console.log(
      `\nBatch ${Math.floor(i / BATCH_SIZE) + 1} of ${Math.ceil(challenges.length / BATCH_SIZE)}`
    );
    await processBatch(batch);

    // Pause between batches to avoid rate limits
    if (i + BATCH_SIZE < challenges.length) {
      console.log("Waiting 5 seconds before next batch...");
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }

  console.log("\nAll done!");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
