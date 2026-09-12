import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { SHANTANU_SYSTEM_PROMPT } from "@/data/shantanu-knowledge";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const CANDIDATE_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3.1-flash-lite-preview",
  "gemini-3.6-flash",
  "gemini-3.5-flash",
];

// Helper to timeout slow model requests
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Model request timed out after ${ms}ms`)), ms)
    ),
  ]);
}

// Intelligent local fallback when cloud LLMs hit temporary free-tier rate limits (429/503)
function getLocalKnowledgeReply(query: string): string {
  const q = query.toLowerCase().trim();

  const isGreeting =
    q === "hi" ||
    q === "hello" ||
    q === "hey" ||
    q === "hii" ||
    q === "hiii" ||
    q === "hlo" ||
    q === "hey there" ||
    q === "namaste" ||
    q === "namaskar" ||
    q.startsWith("hi ") ||
    q.startsWith("hello ") ||
    q.startsWith("hey ");

  const isMarathi =
    q.includes("marathi") ||
    q.includes("मराठी") ||
    q.includes("सांगा") ||
    q.includes("माहिती") ||
    q.includes("आहे") ||
    q.includes("नाही") ||
    q.includes("बद्दल") ||
    q.includes("काय") ||
    q.includes("कसा") ||
    q.includes("कशी") ||
    q.includes("का") ||
    q.includes("करा") ||
    q.includes("बोल") ||
    q.includes("येते") ||
    q.includes("येतो");

  const isHindi =
    /[\u0900-\u097F]/.test(query) ||
    q.includes("hindi") ||
    q.includes("हिंदी") ||
    q.includes("kya") ||
    q.includes("kaise") ||
    q.includes("batao") ||
    q.includes("bataiye") ||
    q.includes("bare mein") ||
    q.includes("kaun") ||
    q.includes("bolo") ||
    q.includes("aata");

  if (isGreeting) {
    if (isMarathi) {
      return "नमस्कार! 😄 मी शांतनूचा AI असिस्टंट आहे. तुम्ही शांतनूचे प्रोजेक्ट्स (जसे की KisanBandhu RAG, SurakshaNet, Kisan Bandhu, ChitChat), त्याचे Java & Spring Boot स्किल्स किंवा हॅकॅथॉनबद्दल काहीही विचारू शकता! मी तुम्हाला कशी मदत करू?";
    }
    if (isHindi) {
      return "नमस्ते! 😄 मैं शांतनु का AI असिस्टेंट हूँ। आप शांतनु के प्रोजेक्ट्स (जैसे KisanBandhu RAG Bot, SurakshaNet, Kisan Bandhu, ChitChat), उनकी Java & Spring Boot स्किल्स, या हैकथॉन के बारे में कुछ भी पूछ सकते हैं!";
    }
    return "Hey there! 👋 I'm Shantanu's AI assistant. Feel free to ask me anything about his projects (like **SurakshaNet**, **KisanBandhu RAG Bot**, **Kisan Bandhu**, or **ChitChat**), his **Java & Spring Boot** stack, hackathons, or research!";
  }

  if (isMarathi) {
    if (q.includes("speak") || q.includes("talk") || q.includes("बोल") || q.includes("येते") || q.includes("येतो") || q.includes("can u") || q.includes("can you")) {
      return "होय, नक्कीच! 😄 मी मराठीत अगदी अस्खलितपणे बोलू शकतो. शांतनू मांगळकर हा नागपूरचा आहे आणि मी त्याचा AI असिस्टंट आहे. तुम्हाला शांतनूच्या प्रोजेक्ट्स, स्किल्स, हॅकॅथॉन किंवा अनुभवाबद्दल काय जाणून घ्यायला आवडेल?";
    }
    if (q.includes("suraksha") || q.includes("cctv") || q.includes("कॅमेरा") || q.includes("camera")) {
      return "**SurakshaNet** हे शांतनूने पोलिसांसाठी विकसित केलेले एक स्मार्ट CCTV मॅपिंग प्लॅटफॉर्म आहे! 🛡️📹\n\n### 🔍 मुख्य वैशिष्ट्ये:\n1. **कॅमेरा नोंदणी व पडताळणी**: कॅमेऱ्यांची सुलभ नोंदणी व ॲडमिन पडताळणी.\n2. **लोकेशन-बेस्ड शोध**: पोलीस तपासासाठी परिसरातील व्हेरिफाइड CCTV कॅमेरे शोधण्याची सोय.\n3. **कॅमेरा कव्हरेज व मालक व्यवस्थापन**: कव्हरेज तपशील, मालकांची माहिती आणि देखरेख.\n4. **3D डिजिटल ट्विन**: प्रगत तपास व विश्लेषणासाठी भविष्यातील 3D डिजिटल ट्विन सुविधा.\n\n🔗 **Live Demo**: [cameramapping-web.onrender.com](https://cameramapping-web.onrender.com/)\n🛠️ **Tech Stack**: Java, Spring Boot, PostgreSQL, PostGIS, React, Geospatial REST APIs.";
    }
    if (q.includes("rag") || q.includes("शेती") || q.includes("farmer") || q.includes("icar") || q.includes("pgvector")) {
      return "**KisanBandhu RAG Bot** हा शांतनूने विकसित केलेला AI-आधारित, बहुभाषिक व्हॉइस आणि चॅट शेती सल्लागार बॉट आहे! 🌾\n\n### 🚜 मुख्य वैशिष्ट्ये व आर्किटेक्चर:\n1. **ICAR डेटासेट**: भारतीय कृषी संशोधन परिषदेच्या (ICAR) अधिकृत शेतीविषयक ज्ञानावर आधारित.\n2. **Spring AI & Supabase pgvector**: शेतकऱ्यांचे प्रश्न (आवाज किंवा मजकूर) वेक्टर एम्बेडिंग्समध्ये रूपांतरित करून Supabase pgvector मध्ये शोधले जातात.\n3. **अचूक उत्तरे**: पिकांची लागवड, कीड-रोग व्यवस्थापन, माती परीक्षण, खते व सिंचन यावर अचूक मार्गदर्शन मिळते.\n\n🔗 **Live Demo**: [kisanbandhu-rag-bot-1.onrender.com](https://kisanbandhu-rag-bot-1.onrender.com)\n🛠️ **Tech Stack**: Java, Spring Boot, Spring AI, Supabase PostgreSQL, pgvector, LLMs.";
    }
    if (q.includes("प्रोजेक्ट") || q.includes("project") || q.includes("काम") || q.includes("kisan") || q.includes("chitchat") || q.includes("suraksha")) {
      return "शांतनूने अनेक उत्कृष्ट प्रोजेक्ट्स बनवले आहेत! 🚀\n\n1. **SurakshaNet**: पोलिसांसाठी स्मार्ट CCTV मॅपिंग प्लॅटफॉर्म (कॅमेरा नोंदणी, व्हेरिफिकेशन, व 3D डिजिटल ट्विन).\n2. **KisanBandhu RAG Bot**: Spring AI, Supabase pgvector आणि ICAR डेटासेटवर आधारित बहुभाषिक शेती सल्लागार व्हॉइस व चॅट बॉट.\n3. **Kisan Bandhu**: AI आधारित कॉन्ट्रॅक्ट फार्मिंग प्लॅटफॉर्म.\n4. **ChitChat**: End-to-End Encrypted रिअल-टाइम सुरक्षित चॅट ॲप.";
    }
    if (q.includes("skill") || q.includes("stack") || q.includes("कौशल्य") || q.includes("java")) {
      return "शांतनूची मुख्य ताकद **Java** मध्ये आहे! ☕ त्याचे मुख्य कौशल्य: **Spring Boot, REST APIs, Spring Security, JWT, PostgreSQL, PostGIS, MySQL, React, WebSockets आणि Spring AI**.";
    }
    if (q.includes("hackathon") || q.includes("बक्षीस") || q.includes("जिंकले") || q.includes("award")) {
      return "हो नक्कीच! 🏆 शांतनू **3× राष्ट्रीय पातळीवरील हॅकॅथॉन विजेता** आहे (Rising India Hackathon, Hackathonix आणि Technex Hackathon)!";
    }
    if (q.includes("cert") || q.includes("microsoft") || q.includes("azure") || q.includes("प्रमाणपत्र")) {
      return "होय! 🎓 शांतनू **Microsoft Certified: Azure AI Cloud Developer Associate** प्रमाणित आहे! \n\nत्याच्याकडे Microsoft Azure AI Services, Generative AI, Azure OpenAI आणि क्लाउड ॲप्लिकेशन डेव्हलपमेंटचे अधिकृत प्रमाणपत्र आहे.\n\n🔗 **Verification Link**: [Microsoft Learn Credential](https://learn.microsoft.com/en-gb/users/ShantanuMangalkar-4803/credentials/54D26CF467BAAE54)";
    }
    if (q.includes("contact") || q.includes("email") || q.includes("संपर्क") || q.includes("hire")) {
      return "तुम्ही शांतनूशी थेट ईमेलवर संपर्क साधू शकता: **mangalkarshantanu@gmail.com** किंवा त्याच्या [LinkedIn प्रोफाइल](https://www.linkedin.com/in/shantanu-mangalkar-3825b42a7/) वर!";
    }
    return "नमस्कार! 😄 शांतनू मांगळकर हा नागपूरचा एक उत्साही सॉफ्टवेअर डेव्हलपर आहे (B.Tech IT, CGPA 8.4/10). त्याची मुख्य ताकद **Java, Spring Boot, REST APIs आणि PostgreSQL** मध्ये आहे. तो **3× नॅशनल हॅकॅथॉन विजेता** आहे आणि त्याचे 2 रिसर्च पेपर्स (IEEE सह) प्रकाशित झाले आहेत! तुम्हाला त्याच्याबद्दल आणखी काय जाणून घ्यायचे आहे?";
  }

  if (isHindi) {
    if (q.includes("speak") || q.includes("talk") || q.includes("bolo") || q.includes("aata") || q.includes("can u") || q.includes("can you")) {
      return "हाँ, बिल्कुल! 😄 मैं हिंदी में बहुत अच्छी तरह से बात कर सकता हूँ। मैं शांतनु का AI असिस्टेंट हूँ। आप शांतनु के प्रोजेक्ट्स, स्किल्स, हैकथॉन या करियर के बारे में कुछ भी पूछ सकते हैं!";
    }
    if (q.includes("suraksha") || q.includes("cctv") || q.includes("camera")) {
      return "**SurakshaNet** शांतनु द्वारा पुलिस के लिए बनाया गया एक स्मार्ट **CCTV मैपिंग और सर्विलांस प्लेटफॉर्म** है! 🛡️📹\n\n### 🔍 मुख्य फीचर्स:\n1. **कैमरा रजिस्ट्रेशन व एडमिन वेरिफिकेशन**: नए कैमरों का रजिस्ट्रेशन और पुलिस एडमिन द्वारा वेरिफिकेशन।\n2. **लोकेशन-बेस्ड डिस्कवरी**: जांच के दौरान नजदीकी वेरिफाइड कैमरों की त्वरित खोज।\n3. **कवरेज डिटेल्स और 3D डिजिटल ट्विन**: कैमरा कवरेज एरिया, ओनर मैनेजमेंट, और सर्विलांस एनालिसिस के लिए फ्यूचर-रेडी 3D डिजिटल ट्विन।\n\n🔗 **Live Demo**: [cameramapping-web.onrender.com](https://cameramapping-web.onrender.com/)\n🛠️ **Tech Stack**: Java, Spring Boot, PostgreSQL, PostGIS, React, Geospatial REST APIs.";
    }
    if (q.includes("rag") || q.includes("kisanbandhu rag") || q.includes("icar") || q.includes("kheti") || q.includes("kisan rag")) {
      return "**KisanBandhu RAG Bot** शांतनु द्वारा बनाया गया एक AI-पावर्ड, बहुभाषी **वॉइस और चैट एग्रीकल्चरल असिस्टेंट** है! 🌾\n\n### 🚜 यह कैसे काम करता है:\n1. **ICAR नॉलेज बेस**: भारतीय कृषि अनुसंधान परिषद (ICAR) के विश्वसनीय डेटासेट पर आधारित।\n2. **Spring AI & Supabase pgvector**: किसानों के सवाल वेक्टर एम्बेडिंग्स में बदलकर Supabase pgvector डेटाबेस में सिमेंटिक सर्च किए जाते हैं।\n3. **सटीक सलाह**: फसल बुवाई, कीट-रोग नियंत्रण, खाद, सिंचाई और मौसम से जुड़ी सटीक जानकारी मिलती है।\n\n🔗 **Live Demo**: [kisanbandhu-rag-bot-1.onrender.com](https://kisanbandhu-rag-bot-1.onrender.com)\n🛠️ **Tech Stack**: Java, Spring Boot, Spring AI, Supabase PostgreSQL, pgvector, LLMs.";
    }
    if (q.includes("project") || q.includes("kisan") || q.includes("chitchat") || q.includes("kaam") || q.includes("suraksha")) {
      return "Shantanu ne kayi solid projects banaye hain! 😄\n\n1. **SurakshaNet**: Police ke liye smart CCTV mapping platform (camera registration, admin verification, 3D digital twin).\n2. **KisanBandhu RAG Bot**: AI-powered multilingual voice and chat agricultural assistant (Java, Spring Boot, Spring AI, Supabase pgvector & ICAR datasets).\n3. **Kisan Bandhu**: Full-stack AI contract farming platform.\n4. **ChitChat**: End-to-End Encrypted real-time chat app jisme auto-destruct rooms hain.";
    }
    if (q.includes("cert") || q.includes("microsoft") || q.includes("azure")) {
      return "हाँ! 🎓 शांतनु **Microsoft Certified: Azure AI Cloud Developer Associate** सर्टिफाइड हैं! \n\nयह सर्टिफिकेशन Microsoft Azure AI Services, Generative AI, Azure OpenAI और क्लाउड आर्किटेक्चर में उनकी दक्षता को प्रमाणित करता है।\n\n🔗 **Verification Link**: [Microsoft Learn Credential](https://learn.microsoft.com/en-gb/users/ShantanuMangalkar-4803/credentials/54D26CF467BAAE54)";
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
  if (q.includes("suraksha") || q.includes("cctv") || q.includes("camera") || q.includes("surakshanet")) {
    return "**SurakshaNet** is a smart CCTV mapping platform designed for police departments to streamline surveillance and investigations! 🛡️📹\n\n### 🔍 Key Features:\n- **Camera Registration & Admin Verification**: Enables seamless camera registration and verified approval workflows for authorized personnel.\n- **Location-Based Discovery**: Interactive geospatial mapping to quickly locate verified CCTV cameras in specific search areas.\n- **Coverage & Owner Management**: Detailed camera coverage angles, owner contact records, and operational statuses.\n- **3D Digital Twin**: A future-ready 3D digital twin visualization for advanced urban surveillance analysis.\n\n🔗 **Live Demo**: [cameramapping-web.onrender.com](https://cameramapping-web.onrender.com/)\n🛠️ **Tech Stack**: Java, Spring Boot, PostgreSQL, PostGIS, React, Geospatial Queries, REST APIs.";
  }
  if (q.includes("rag") || q.includes("kisanbandhu rag") || q.includes("icar") || q.includes("farming assistant") || q.includes("agriculture")) {
    return "**KisanBandhu RAG Bot** is an AI-powered, multilingual **voice and chat agricultural assistant** designed to provide farmers with reliable and easy-to-understand farming guidance.\n\n### 🌾 Key Highlights & Architecture:\n- **ICAR Datasets**: Knowledge sourced directly from the Indian Council of Agricultural Research (ICAR) for grounded crop and disease guidance.\n- **Spring AI & pgvector**: Farmer queries (voice/text) are converted into vector embeddings and matched against a **Supabase PostgreSQL pgvector database** via semantic similarity.\n- **Context-Aware AI**: The retrieved context is passed to the LLM to deliver accurate, hallucination-free advice in Marathi, Hindi, and English.\n- **Topics Covered**: Crop cultivation cycles, pest/disease management, soil prep, irrigation, and fertilizers.\n\n🔗 **Live Demo**: [kisanbandhu-rag-bot-1.onrender.com](https://kisanbandhu-rag-bot-1.onrender.com)\n🛠️ **Tech Stack**: Java, Spring Boot, Spring AI, Supabase PostgreSQL, pgvector, LLM & Embedding Models.";
  }
  if (q.includes("project") || q.includes("kisan") || q.includes("chitchat") || q.includes("build") || q.includes("suraksha")) {
    return "Shantanu loves building practical systems! 🚀 Here are his flagship projects:\n\n- **SurakshaNet**: Smart CCTV mapping platform for police enabling camera registration, admin verification, interactive mapping, owner management, and a future-ready 3D digital twin.\n- **KisanBandhu RAG Bot**: AI-powered, multilingual voice & chat agricultural assistant with ICAR-based RAG using Java, Spring Boot, Spring AI, and Supabase pgvector.\n- **Kisan Bandhu**: Contract farming platform connecting farmers and buyers with AI crop disease diagnosis and smart matching.\n- **ChitChat**: End-to-End Encrypted real-time messaging with ECDH key exchange & room self-destruction.";
  }
  if (q.includes("cert") || q.includes("microsoft") || q.includes("azure") || q.includes("credential")) {
    return "Yes! 🎓 Shantanu is a **Microsoft Certified: Azure AI Cloud Developer Associate**!\n\nThis credential validates his expertise in building AI solutions using **Microsoft Azure AI Services**, **Generative AI**, **Azure OpenAI**, cognitive search, and cloud-native application architectures.\n\n🔗 **Official Verification Link**: [Microsoft Learn Credential](https://learn.microsoft.com/en-gb/users/ShantanuMangalkar-4803/credentials/54D26CF467BAAE54)\n🆔 **Credential ID**: `54D26CF467BAAE54`";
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
  let userMessage = "";
  try {
    const body = await req.json();
    const { message, history } = body as {
      message: string;
      history?: ChatMessage[];
    };

    userMessage = typeof message === "string" ? message : "";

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

    // Sequential fallback with active high-quota models
    for (const model of CANDIDATE_MODELS) {
      try {
        const response = await withTimeout(
          ai.models.generateContent({
            model,
            contents: formattedContents,
            config: {
              systemInstruction: SHANTANU_SYSTEM_PROMPT,
              temperature: 0.6,
              maxOutputTokens: 800,
            },
          }),
          4000
        );

        if (response.text && response.text.trim()) {
          replyText = response.text.trim();
          break;
        }
      } catch (modelErr: unknown) {
        console.warn(`Model ${model} failed, trying next candidate...`);
      }
    }

    if (!replyText) {
      replyText = getLocalKnowledgeReply(message);
    }

    return NextResponse.json({ reply: replyText });
  } catch (error: unknown) {
    console.error("Error in /api/chat route:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Internal server error";

    return NextResponse.json({
      reply: getLocalKnowledgeReply(userMessage),
      details: errorMessage,
    });
  }
}
