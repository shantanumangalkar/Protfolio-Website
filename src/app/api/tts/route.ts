import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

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

function pcmToWav(
  pcmBuffer: Buffer,
  sampleRate = 24000,
  numChannels = 1,
  bitsPerSample = 16
): Buffer {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmBuffer.length;
  const buffer = Buffer.alloc(44 + dataSize);

  // RIFF header
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);

  // fmt subchunk
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16); // subchunk1 size
  buffer.writeUInt16LE(1, 20); // audio format 1 = PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);

  // data subchunk
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);
  pcmBuffer.copy(buffer, 44);

  return buffer;
}

const GEMINI_TTS_MODELS = [
  "gemini-2.5-flash-preview-tts",
  "gemini-3.1-flash-tts-preview",
  "gemini-2.5-pro-preview-tts",
];

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`TTS request timed out after ${ms}ms`)), ms)
    ),
  ]);
}

async function generateGeminiAudio(
  cleanText: string,
  apiKey: string,
  voiceName: string = "Puck"
): Promise<{ buffer: Buffer; contentType: string }> {
  const ai = new GoogleGenAI({ apiKey });
  const safeText = cleanText.length > 800 ? cleanText.slice(0, 800) + "..." : cleanText;

  // Prompt engineered specifically for fluent, natural Indian accent and pronunciation across English, Hindi, Marathi, and Hinglish
  const spokenPrompt = `Read the following text out loud in a natural, friendly, and authentic Indian accent. Pronounce all English, Hindi, Marathi, and Hinglish words clearly, accurately, and fluently with native Indian cadence and articulation. Do not add any extra intro, prefixes, or commentary—read only the text exactly as provided:\n\n${safeText}`;

  let lastErr: unknown = null;
  for (const model of GEMINI_TTS_MODELS) {
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model,
          contents: [
            {
              role: "user",
              parts: [{ text: spokenPrompt }],
            },
          ],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName,
                },
              },
            },
          },
        }),
        3500
      );

      const part = response.candidates?.[0]?.content?.parts?.find(
        (p) => p.inlineData?.data
      );
      if (part && part.inlineData?.data) {
        const rawPcm = Buffer.from(part.inlineData.data, "base64");
        const wavBuffer = pcmToWav(rawPcm, 24000, 1, 16);
        return { buffer: wavBuffer, contentType: "audio/wav" };
      }
    } catch (err: unknown) {
      lastErr = err;
      // If quota exhausted or rate-limited (429), break immediately to fallback
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED") || msg.includes("quota")) {
        console.warn("Gemini TTS quota reached, switching immediately to secondary TTS engine.");
        break;
      }
      console.warn(`Gemini TTS model ${model} failed, trying next candidate...`);
    }
  }

  throw lastErr || new Error("Failed to generate audio from Gemini TTS models");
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
    const voice = searchParams.get("voice") || "Puck";

    if (!text || !text.trim()) {
      return NextResponse.json({ error: "Text parameter is required" }, { status: 400 });
    }

    const cleanText = cleanForSpeech(text);
    if (!cleanText) {
      return NextResponse.json({ error: "Cleaned text is empty" }, { status: 400 });
    }

    const geminiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    // 1. Try Gemini Voice TTS first
    if (geminiKey) {
      try {
        const { buffer, contentType } = await generateGeminiAudio(cleanText, geminiKey, voice);
        return new Response(new Uint8Array(buffer), {
          status: 200,
          headers: {
            "Content-Type": contentType,
            "Content-Length": buffer.length.toString(),
            "Accept-Ranges": "bytes",
            "Cache-Control": "public, max-age=86400",
          },
        });
      } catch (geminiErr) {
        console.warn("Gemini Voice TTS failed, falling back to secondary TTS engine:", geminiErr);
      }
    }

    // 2. Secondary fallback: Inworld TTS
    const inworldKey =
      process.env.INWORLD_API_KEY ||
      process.env.NEXT_PUBLIC_INWORLD_API_KEY ||
      DEFAULT_INWORLD_KEY;

    const audioBuffer = await generateInworldAudio(cleanText, inworldKey);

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
    const { text, voice = "Puck" } = body as { text: string; voice?: string };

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

    const geminiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    // 1. Try Gemini Voice TTS first
    if (geminiKey) {
      try {
        const { buffer, contentType } = await generateGeminiAudio(cleanText, geminiKey, voice);
        return new Response(new Uint8Array(buffer), {
          status: 200,
          headers: {
            "Content-Type": contentType,
            "Content-Length": buffer.length.toString(),
            "Accept-Ranges": "bytes",
            "Cache-Control": "public, max-age=86400",
          },
        });
      } catch (geminiErr) {
        console.warn("Gemini Voice TTS failed, falling back to secondary TTS engine:", geminiErr);
      }
    }

    // 2. Secondary fallback: Inworld TTS
    const inworldKey =
      process.env.INWORLD_API_KEY ||
      process.env.NEXT_PUBLIC_INWORLD_API_KEY ||
      DEFAULT_INWORLD_KEY;

    const audioBuffer = await generateInworldAudio(cleanText, inworldKey);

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
