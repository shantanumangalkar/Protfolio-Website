import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { SHANTANU_SYSTEM_PROMPT } from "@/data/shantanu-knowledge";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const CANDIDATE_MODELS = [
  "gemini-3.7-flash",
  "gemini-3.5-flash",
  "gemini-3.6-flash",
];

// Intelligent local fallback when cloud LLMs hit temporary free-tier rate limits (429/503)
function getLocalKnowledgeReply(query: string): string {
  const q = query.toLowerCase();

  const isHindi =
    /[\u0900-\u097F]/.test(query) ||
    q.includes("kya") ||
    q.includes("kaise") ||
    q.includes("batao") ||
    q.includes("bataiye") ||
    q.includes("bare mein") ||
    q.includes("kaun");

  const isMarathi =
    q.includes("सांगा") ||
    q.includes("माहिती") ||
    q.includes("आहे") ||
    q.includes("बद्दल") ||
    q.includes("का") ||
    q.includes("काय");

  if (isMarathi) {
    if (q.includes("प्रोजेक्ट") || q.includes("project") || q.includes("काम")) {
      return "शांतनूने **Kisan Bandhu** (कॉन्ट्रॅक्ट फार्मिंग प्लॅटफॉर्म), **ChitChat** (एन्ड-टू-एन्ड एन्क्रिप्टेड रिअल-टाइम चॅट) आणि **KisanBandhu RAG** (Spring AI व pgvector वर आधारित फार्मिंग बॉट) यांसारखे उत्कृष्ट प्रोजेक्ट्स बनवले आहेत! 🚀";
    }
    return "नमस्कार! 😄 शांतनू मांगळकर हा नागपूरचा एक उत्साही सॉफ्टवेअर डेव्हलपर आहे. त्याची मुख्य ताकद **Java, Spring Boot, REST APIs आणि PostgreSQL** मध्ये आहे. तो **3× नॅशनल हॅकॅथॉन विजेता** आहे आणि त्याचे 2 रिसर्च पेपर्स (IEEE सह) प्रकाशित झाले आहेत!";
  }

  if (isHindi) {
    if (q.includes("project") || q.includes("kisan") || q.includes("chitchat") || q.includes("kaam")) {
      return "Shantanu ne kayi solid projects banaye hain! 😄\n\n1. **Kisan Bandhu**: AI-powered contract farming platform.\n2. **ChitChat**: End-to-End Encrypted real-time chat app jisme auto-destruct rooms hain.\n3. **KisanBandhu RAG**: Multilingual farmer AI advisor using Spring AI & pgvector.\n4. **Camera Mapping System**: Police investigation ke liye geospatial mapping system (Northern Lights Analytics internship ke dauran).";
    }
    if (q.includes("hackathon") || q.includes("jeet") || q.includes("winner")) {
      return "Haan bilkul! 🏆 Shantanu **3× National-Level Hackathon Winner** hain (Rising India Hackathon, Hackathonix, aur Technex Hackathon)!";
    }
    if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("hire")) {
      return "Aap Shantanu se directly email par connect kar sakte hain: **mangalkarshantanu@gmail.com** ya unki [LinkedIn Profile](https://www.linkedin.com/in/shantanu-mangalkar-3825b42a7/) par!";
    }
    return "Bilkul! 😄 Shantanu Mangalkar Nagpur ke ek Software Developer hain jo **Java, Spring Boot, PostgreSQL, REST APIs aur React** par kaam karte hain. Wo **3× National Hackathon Winner** hain, CSI Student Chapter ke President hain, aur unke 2 research papers bhi publish ho chuke hain!";
  }

  // English fallback
  if (q.includes("project") || q.includes("kisan") || q.includes("chitchat") || q.includes("build")) {
    return "Shantanu loves building practical systems! 🚀 Here are his flagship projects:\n\n- **Kisan Bandhu**: AI-powered contract farming platform connecting farmers and buyers with AI disease diagnosis.\n- **ChitChat**: End-to-End Encrypted real-time chat with ECDH key exchange & room self-destruction.\n- **KisanBandhu RAG**: Multilingual AI advisory bot using Java, Spring AI, and Supabase pgvector.\n- **Police Camera Mapping System**: Geospatial mapping platform developed during his internship at Northern Lights Analytics.";
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("java")) {
    return "Shantanu's strongest language is **Java** ☕. His core stack includes **Spring Boot, Spring MVC, REST APIs, Spring Security, JWT, PostgreSQL, PostGIS, MySQL, MongoDB, React, WebSockets, and STOMP**.";
  }
  if (q.includes("hackathon") || q.includes("award") || q.includes("win")) {
    return "Hackathons are a huge part of Shantanu's journey! 🏆 He is a **3× National-Level Hackathon Winner** across **Rising India Hackathon**, **Hackathonix**, and **Technex Hackathon**.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach")) {
    return "You can reach out to Shantanu directly via email at **mangalkarshantanu@gmail.com** or connect with him on [LinkedIn](https://www.linkedin.com/in/shantanu-mangalkar-3825b42a7/)!";
  }

  return "Shantanu Mangalkar is a Software Developer from Nagpur (B.Tech IT, CGPA 8.4/10) specializing in **Java, Spring Boot, and PostgreSQL**. He is a **3× National Hackathon Winner**, has published 2 research papers (IEEE), and serves as President of the CSI Student Chapter! 😄 What would you like to know more about?";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history } = body as {
      message: string;
      history?: ChatMessage[];
    };

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const apiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        reply: getLocalKnowledgeReply(message),
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    // Format conversation history for Gemini API
    const formattedContents: Array<{
      role: "user" | "model";
      parts: Array<{ text: string }>;
    }> = [];

    if (Array.isArray(history)) {
      const recentHistory = history.slice(-10);
      for (const msg of recentHistory) {
        if (msg.content && msg.content.trim()) {
          formattedContents.push({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.content }],
          });
        }
      }
    }

    formattedContents.push({
      role: "user",
      parts: [{ text: message.trim() }],
    });

    let replyText = "";
    let lastError: unknown = null;

    // Try candidate models in resilient fallback sequence
    for (const model of CANDIDATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: formattedContents,
          config: {
            systemInstruction: SHANTANU_SYSTEM_PROMPT,
            temperature: 0.6,
            maxOutputTokens: 4096,
          },
        });

        if (response.text && response.text.trim()) {
          replyText = response.text.trim();
          break;
        }
      } catch (modelErr: unknown) {
        lastError = modelErr;
        console.warn(`Model ${model} failed, attempting next fallback model...`);
      }
    }

    // If cloud models encountered temporary rate limits (429/503), use smart local knowledge base
    if (!replyText) {
      console.warn("All cloud Gemini models exhausted/rate-limited. Serving local knowledge response.", lastError);
      replyText = getLocalKnowledgeReply(message);
    }

    return NextResponse.json({ reply: replyText });
  } catch (error: unknown) {
    console.error("Error in /api/chat route:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Internal server error";

    return NextResponse.json({
      reply:
        "Shantanu Mangalkar is a Software Developer specializing in Java, Spring Boot, and PostgreSQL. Feel free to ask about his projects, hackathon achievements, research, or email him at mangalkarshantanu@gmail.com!",
      details: errorMessage,
    });
  }
}
