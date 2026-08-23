import { NextRequest, NextResponse } from "next/server";

function cleanForSpeech(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/`(.*?)`/g, "$1")
    .replace(/\[(.*?)\]\((.*?)\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[•*#_-]/g, " ")
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "")
    .replace(/\n+/g, ". ")
    .trim();
}

const DEFAULT_INWORLD_KEY =
  "Zk1Tek84aHVhRnlQaGNRa1luN2VOclVZdVU0UkF6NnE6a1RTLXhxdmlvTEdvX2xVT1ItMkdTWg==";

async function generateInworldAudio(cleanText: string, apiKey: string): Promise<Buffer> {
  const safeText = cleanText.length > 1800 ? cleanText.slice(0, 1800) + "..." : cleanText;

  const inworldRes = await fetch("https://api.inworld.ai/tts/v1/voice:stream", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${apiKey}`,
    },
    body: JSON.stringify({
      text: safeText,
      voice_id: "Vikram",
      model_id: "inworld-tts-2",
      audio_config: {
        audio_encoding: "MP3",
        speaking_rate: 1.05,
      },
      delivery_mode: "BALANCED",
      language: "AUTO",
    }),
  });

  if (!inworldRes.ok) {
    const errorText = await inworldRes.text();
    throw new Error(`Inworld TTS streaming error (${inworldRes.status}): ${errorText}`);
  }

  const reader = inworldRes.body?.getReader();
  if (!reader) {
    throw new Error("No readable stream from Inworld");
  }

  const decoder = new TextDecoder();
  let buffer = "";
  const audioBuffers: Buffer[] = [];

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const parsed = JSON.parse(line);
        const b64 = parsed.result?.audioContent;
        if (b64) {
          audioBuffers.push(Buffer.from(b64, "base64"));
        }
      } catch {
        // Ignore partial chunk
      }
    }
  }

  if (audioBuffers.length === 0) {
    throw new Error("No audio content received from Inworld TTS");
  }

  return Buffer.concat(audioBuffers);
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const text = searchParams.get("text") || searchParams.get("q");

    if (!text || !text.trim()) {
      return NextResponse.json({ error: "Text parameter is required" }, { status: 400 });
    }

    const cleanText = cleanForSpeech(text);
    if (!cleanText) {
      return NextResponse.json({ error: "Cleaned text is empty" }, { status: 400 });
    }

    const apiKey =
      process.env.INWORLD_API_KEY ||
      process.env.NEXT_PUBLIC_INWORLD_API_KEY ||
      DEFAULT_INWORLD_KEY;

    const audioBuffer = await generateInworldAudio(cleanText, apiKey);

    return new Response(new Uint8Array(audioBuffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.length.toString(),
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch (error: unknown) {
    console.error("Error in GET /api/tts:", error);
    const errorMessage = error instanceof Error ? error.message : "TTS synthesis failed";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text } = body as { text: string };

    if (!text || typeof text !== "string" || !text.trim()) {
      return NextResponse.json(
        { error: "Text is required for TTS synthesis" },
        { status: 400 }
      );
    }

    const cleanText = cleanForSpeech(text);
    if (!cleanText) {
      return NextResponse.json({ error: "Cleaned text is empty" }, { status: 400 });
    }

    const apiKey =
      process.env.INWORLD_API_KEY ||
      process.env.NEXT_PUBLIC_INWORLD_API_KEY ||
      DEFAULT_INWORLD_KEY;

    const audioBuffer = await generateInworldAudio(cleanText, apiKey);

    return new Response(new Uint8Array(audioBuffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.length.toString(),
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch (error: unknown) {
    console.error("Error in POST /api/tts:", error);
    const errorMessage = error instanceof Error ? error.message : "TTS synthesis failed";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
