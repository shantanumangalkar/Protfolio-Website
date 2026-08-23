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

async function streamInworldTts(cleanText: string, apiKey: string) {
  // Cap at 1800 chars for Inworld limit safety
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
    throw new Error(`Inworld streaming error (${inworldRes.status}): ${errorText}`);
  }

  // Create a transform stream to decode NDJSON lines into raw binary MP3 chunks on the fly
  const stream = new ReadableStream({
    async start(controller) {
      const reader = inworldRes.body?.getReader();
      if (!reader) {
        controller.close();
        return;
      }

      const decoder = new TextDecoder();
      let buffer = "";

      try {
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
                const chunkBuffer = Buffer.from(b64, "base64");
                controller.enqueue(chunkBuffer);
              }
            } catch {
              // Ignore partial chunk parse error
            }
          }
        }
      } catch (err) {
        controller.error(err);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Cache-Control": "public, max-age=3600",
      "Transfer-Encoding": "chunked",
    },
  });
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
      process.env.NEXT_PUBLIC_INWORLD_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "INWORLD_API_KEY not configured" }, { status: 503 });
    }

    return await streamInworldTts(cleanText, apiKey);
  } catch (error: unknown) {
    console.error("Error in GET /api/tts:", error);
    return NextResponse.json({ error: "TTS streaming failed" }, { status: 500 });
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
      process.env.NEXT_PUBLIC_INWORLD_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "INWORLD_API_KEY not configured" }, { status: 503 });
    }

    return await streamInworldTts(cleanText, apiKey);
  } catch (error: unknown) {
    console.error("Error in POST /api/tts:", error);
    return NextResponse.json({ error: "TTS synthesis failed" }, { status: 500 });
  }
}
