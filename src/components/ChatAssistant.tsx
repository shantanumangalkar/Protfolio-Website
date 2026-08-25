"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  Copy,
  Check,
  FolderGit2,
  Bot,
  User,
  Loader2,
  MessageSquare,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { QUICK_SUGGESTIONS } from "@/data/shantanu-knowledge";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome-1",
    role: "assistant",
    content:
      "I'm his AI buddy, basically the one who knows all about his code, projects, hackathon adventures, research, and developer journey. 😄\n\nWant to know what he builds, how he thinks, or why you should hire him?\n\nAsk away or hit the mic 🎙️!",
    timestamp: "Just now",
  },
];

const MASCOT_QUOTES = [
  "Hey there! 👋 Welcome to my portfolio!",
  "Ask me anything about Shantanu's backend projects! 🚀",
  "Fun fact: 3x National Hackathon Winner & IEEE researcher! 🏆",
  "🎙️ Voice chat is enabled! Tap the mic to talk with me!",
];

// Helper to format simple markdown elements (bold, links, bullet points, inline code)
function formatMessageContent(content: string) {
  const lines = content.split("\n");

  return lines.map((line, lineIdx) => {
    // Empty lines
    if (!line.trim()) {
      return <div key={lineIdx} className="h-2" />;
    }

    // Bullet points
    const isBullet = line.trim().startsWith("- ") || line.trim().startsWith("• ") || line.trim().startsWith("* ");
    const cleanLine = isBullet ? line.trim().substring(2) : line;

    // Parse inline formatting: **bold**, `code`, and markdown links [text](url)
    const formattedParts = parseInlineFormatting(cleanLine, lineIdx);

    if (isBullet) {
      return (
        <div key={lineIdx} className="flex items-start gap-2 my-0.5 ml-1">
          <span className="text-amber-500 font-bold leading-relaxed">•</span>
          <span className="flex-1 leading-relaxed">{formattedParts}</span>
        </div>
      );
    }

    return (
      <p key={lineIdx} className="my-1 leading-relaxed">
        {formattedParts}
      </p>
    );
  });
}

function parseInlineFormatting(text: string, keyPrefix: number) {
  // Regex to split by bold (**text**), inline code (`code`), or links [text](url)
  const regex = /(\*\*.*?\*\*|`.*?`|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-bold text-neutral-900 dark:text-neutral-100">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={key}
          className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-900 dark:text-amber-300 font-mono text-[11px] border border-amber-500/20"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      return (
        <a
          key={key}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-600 dark:text-amber-400 hover:underline font-semibold inline-flex items-center gap-0.5"
        >
          {linkMatch[1]}
          <ExternalLink className="h-2.5 w-2.5 inline" />
        </a>
      );
    }

    return part;
  });
}

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Mascot bubble preview states
  const [isBubbleVisible, setIsBubbleVisible] = useState(true);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [displayedQuote, setDisplayedQuote] = useState("");
  const [isQuoteTyping, setIsQuoteTyping] = useState(true);

  // Voice features state
  const [isListening, setIsListening] = useState(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const [isTtsEnabled, setIsTtsEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<any>(null);
  const latestTranscriptRef = useRef<string>("");
  const speechSilenceTimerRef = useRef<any>(null);
  const handleSendMessageRef = useRef<((textToSend?: string) => Promise<void>) | null>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // Auto-scroll messages to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      inputRef.current?.focus();
    }
  }, [messages, isOpen, scrollToBottom]);

  // Mascot typing effect when closed
  useEffect(() => {
    if (isOpen || !isBubbleVisible) return;
    const currentQuote = MASCOT_QUOTES[quoteIndex];
    let i = 0;
    setDisplayedQuote("");
    setIsQuoteTyping(true);

    const timer = setInterval(() => {
      if (i < currentQuote.length) {
        setDisplayedQuote(currentQuote.substring(0, i + 1));
        i++;
      } else {
        setIsQuoteTyping(false);
        clearInterval(timer);
      }
    }, 35);

    return () => clearInterval(timer);
  }, [quoteIndex, isOpen, isBubbleVisible]);

  // Setup Web Speech API (SpeechRecognition & SpeechSynthesis)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        setIsSpeechSupported(true);
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        recognition.onstart = () => {
          setIsListening(true);
          setVoiceError(null);
          latestTranscriptRef.current = "";
        };

        recognition.onresult = (event: any) => {
          let transcript = "";
          for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          setInputValue(transcript);
          latestTranscriptRef.current = transcript;

          // Reset silence timer on new voice input
          if (speechSilenceTimerRef.current) {
            clearTimeout(speechSilenceTimerRef.current);
          }

          // Auto-stop recognition after 600ms of silence for instant snappy voice response
          speechSilenceTimerRef.current = setTimeout(() => {
            if (latestTranscriptRef.current.trim()) {
              try {
                recognition.stop();
              } catch {
                // ignore
              }
            }
          }, 600);
        };

        recognition.onerror = (event: any) => {
          console.warn("Speech recognition error:", event.error);
          setIsListening(false);
          if (speechSilenceTimerRef.current) {
            clearTimeout(speechSilenceTimerRef.current);
          }
          if (event.error === "not-allowed") {
            setVoiceError("Microphone permission denied. Please allow mic access in your browser.");
          } else if (event.error !== "no-speech") {
            setVoiceError(`Voice error: ${event.error}`);
          }
        };

        recognition.onend = () => {
          setIsListening(false);
          if (speechSilenceTimerRef.current) {
            clearTimeout(speechSilenceTimerRef.current);
          }

          // Automatically send the voice message to the bot
          const finalQuery = latestTranscriptRef.current.trim();
          if (finalQuery) {
            latestTranscriptRef.current = "";
            setInputValue("");
            handleSendMessageRef.current?.(finalQuery);
          }
        };

        recognitionRef.current = recognition;
      }

      if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => {
          window.speechSynthesis.getVoices();
        };
      }
    }

    return () => {
      if (speechSilenceTimerRef.current) {
        clearTimeout(speechSilenceTimerRef.current);
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore cleanup abort
        }
      }
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
        audioPlayerRef.current = null;
      }
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Strict male-only browser speech synthesis with Indian accent & multilingual support
  const speakWithBrowserTts = useCallback((rawSpeech: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setIsSpeaking(false);
      return;
    }

    // Comprehensive speech text cleaning for natural human pronunciation
    const cleanSpeech = rawSpeech
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/`(.*?)`/g, "$1")
      .replace(/\[(.*?)\]\((.*?)\)/g, "$1")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/3[x×]/gi, "3 times ")
      .replace(/2[x×]/gi, "2 times ")
      .replace(/\bE2EE\b/gi, "End to End Encrypted")
      .replace(/\bRAG\b/gi, "Rag")
      .replace(/\bAI\b/gi, "A I")
      .replace(/\bICAR\b/gi, "I C A R")
      .replace(/\bLLM\b/gi, "L L M")
      .replace(/\bLLMs\b/gi, "L L Ms")
      .replace(/[•*#_~—–|]/g, " ")
      .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanSpeech) return;

    const isDevanagari = /[\u0900-\u097F]/.test(cleanSpeech);
    const textLower = cleanSpeech.toLowerCase();
    const isMarathi =
      textLower.includes("शांतनू") ||
      textLower.includes("आहे") ||
      textLower.includes("नाही") ||
      textLower.includes("बद्दल") ||
      textLower.includes("करा") ||
      textLower.includes("सांगा") ||
      textLower.includes("शक्य") ||
      textLower.includes("होय");

    const voices = window.speechSynthesis.getVoices();

    // 100% Strict Female Voice Filter - Exclude ALL female voices
    const isFemaleVoice = (v: SpeechSynthesisVoice) => {
      const name = (v.name || "").toLowerCase();
      const lang = (v.lang || "").toLowerCase();
      const femaleKeywords = [
        "female", "woman", "girl", "neerja", "heera", "swara", "aditi", 
        "priya", "zira", "samantha", "victoria", "karen", "moira", "tessa", 
        "fiona", "veena", "leena", "ananya", "kavya", "maya", "hazel", 
        "susan", "catherina", "irina", "ayumi", "yuna", "helena", "eva", 
        "sabina", "elsa", "hermione", "cortana", "siri", "kalpana", "shruti",
        "pallavi", "geeta", "pooja", "sunita", "rekha", "sangeeta", "manisha",
        "google us english", "google uk english female", "google हिन्दी"
      ];
      return femaleKeywords.some((k) => name.includes(k) || lang.includes(k));
    };

    const isMaleIndianVoice = (v: SpeechSynthesisVoice) => {
      if (isFemaleVoice(v)) return false;
      const name = (v.name || "").toLowerCase();
      const lang = (v.lang || "").toLowerCase();
      const isIndianLang =
        lang.includes("en-in") ||
        lang.includes("en_in") ||
        lang.includes("hi-in") ||
        lang.includes("hi_in") ||
        lang.includes("mr-in") ||
        lang.includes("mr_in") ||
        name.includes("india") ||
        name.includes("hindi") ||
        name.includes("marathi");
      const maleKeywords = [
        "ravi", "madhav", "hemant", "prabhat", "mohan", "amit", "rishi", "male", "guy", "david", "george"
      ];
      return isIndianLang && maleKeywords.some((k) => name.includes(k));
    };

    let selectedVoice: SpeechSynthesisVoice | undefined;

    if (isDevanagari) {
      if (isMarathi) {
        selectedVoice = voices.find(
          (v) =>
            !isFemaleVoice(v) &&
            ((v.lang || "").toLowerCase().includes("mr") ||
              (v.name || "").toLowerCase().includes("marathi"))
        );
      }
      if (!selectedVoice) {
        selectedVoice = voices.find(
          (v) =>
            !isFemaleVoice(v) &&
            ((v.lang || "").toLowerCase().includes("hi") ||
              (v.name || "").toLowerCase().includes("hindi") ||
              isMaleIndianVoice(v))
        );
      }
    } else {
      // Prioritize Indian English male accent for natural authentic pronunciation
      selectedVoice = voices.find((v) => isMaleIndianVoice(v));
      if (!selectedVoice) {
        selectedVoice = voices.find(
          (v) =>
            !isFemaleVoice(v) &&
            ((v.name || "").toLowerCase().includes("ravi") ||
              (v.name || "").toLowerCase().includes("david") ||
              (v.name || "").toLowerCase().includes("mark") ||
              (v.name || "").toLowerCase().includes("george") ||
              (v.name || "").toLowerCase().includes("daniel"))
        );
      }
      if (!selectedVoice) {
        selectedVoice = voices.find(
          (v) => !isFemaleVoice(v) && (v.lang || "").toLowerCase().startsWith("en")
        );
      }
    }

    // Fallback if none matched: any voice that is strictly NOT female
    if (!selectedVoice) {
      selectedVoice = voices.find((v) => !isFemaleVoice(v));
    }

    const utterance = new SpeechSynthesisUtterance(cleanSpeech);

    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    } else {
      utterance.lang = isDevanagari ? (isMarathi ? "mr-IN" : "hi-IN") : "en-IN";
    }

    if (isDevanagari) {
      utterance.rate = 0.96;
      utterance.pitch = 0.85; // Deep masculine tone
    } else {
      utterance.rate = 1.0;
      utterance.pitch = 0.85; // Deep masculine tone
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, []);

  // High-fidelity speech playback with authentic Indian male neural voice & fallback
  const speakText = useCallback(
    async (text: string) => {
      if (!isTtsEnabled) return;

      // Cancel any ongoing audio immediately
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
        audioPlayerRef.current.src = "";
        audioPlayerRef.current = null;
      }
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }

      if (!text || !text.trim()) return;

      // 1. High-fidelity Neural Indian Male TTS (/api/tts) for clear Hindi, Marathi & English
      try {
        setIsSpeaking(true);

        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: text.slice(0, 600), voice: "Puck" }),
        });

        if (res.ok) {
          const blob = await res.blob();
          if (blob.size > 500) {
            const audioUrl = URL.createObjectURL(blob);
            const audio = new Audio(audioUrl);
            audioPlayerRef.current = audio;

            audio.onended = () => {
              setIsSpeaking(false);
              URL.revokeObjectURL(audioUrl);
              audioPlayerRef.current = null;
            };

            audio.onerror = () => {
              setIsSpeaking(false);
              URL.revokeObjectURL(audioUrl);
              audioPlayerRef.current = null;
              // Fallback to browser synthesis
              speakWithBrowserTts(text);
            };

            await audio.play();
            return;
          }
        }
      } catch (cloudErr) {
        console.warn("Neural TTS playback failed, trying local browser speech synthesis:", cloudErr);
      }

      // 2. Fallback to browser speech synthesis if offline or network failure
      speakWithBrowserTts(text);
    },
    [isTtsEnabled, speakWithBrowserTts]
  );

  const toggleListening = () => {
    if (!isSpeechSupported) {
      setVoiceError("Speech recognition is not supported in this browser. Try Chrome or Edge!");
      return;
    }

    if (isListening) {
      if (speechSilenceTimerRef.current) {
        clearTimeout(speechSilenceTimerRef.current);
      }
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
    } else {
      setVoiceError(null);
      latestTranscriptRef.current = "";
      try {
        // Cancel ongoing TTS / audio when starting to speak
        if (audioPlayerRef.current) {
          audioPlayerRef.current.pause();
          audioPlayerRef.current.currentTime = 0;
          audioPlayerRef.current = null;
        }
        if (typeof window !== "undefined" && window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
        setIsSpeaking(false);
        recognitionRef.current?.start();
      } catch (err) {
        console.error("Failed to start speech recognition:", err);
      }
    }
  };

  const toggleTts = () => {
    if (isTtsEnabled) {
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
        audioPlayerRef.current.currentTime = 0;
        audioPlayerRef.current = null;
      }
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      setIsTtsEnabled(false);
    } else {
      setIsTtsEnabled(true);
      // Read the last assistant message if exists
      const lastMsg = [...messages].reverse().find((m) => m.role === "assistant");
      if (lastMsg) {
        speakText(lastMsg.content);
      }
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query || isLoading) return;

    // Stop ongoing audio / speech
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current.currentTime = 0;
      audioPlayerRef.current = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);

    // Stop voice recognition if active
    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
    }

    // Clear input
    setInputValue("");
    setVoiceError(null);

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Build conversation history payload
      const historyPayload = messages
        .filter((m) => m.id !== "welcome-1")
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: historyPayload,
        }),
      });

      const data = await res.json();
      const assistantReply =
        data.reply ||
        "I'm Shantanu's Assistant! Feel free to ask about his backend projects, skills, or research.";

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: assistantReply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, assistantMessage]);

      // Speak response if voice output is enabled
      if (isTtsEnabled) {
        speakText(assistantReply);
      }
    } catch (err) {
      console.error("Chat error:", err);
      const errorMessage: Message = {
        id: `err-${Date.now()}`,
        role: "assistant",
        content:
          "⚠️ Sorry, I encountered a temporary connection issue. Please check your network or try asking again.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleClearChat = () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current.currentTime = 0;
      audioPlayerRef.current = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setMessages(INITIAL_MESSAGES);
  };

  useEffect(() => {
    handleSendMessageRef.current = handleSendMessage;
  });

  return (
    <aside
      aria-label="Shantanu AI Portfolio Assistant"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5 pointer-events-none select-none"
    >
      {/* 1. Closed State: Speech Bubble Greeting Preview */}
      {!isOpen && isBubbleVisible && (
        <div className="pointer-events-auto max-w-[280px] sm:max-w-xs glass-card rounded-2xl p-4 shadow-xl border border-amber-500/30 dark:border-amber-500/25 animate-scale-in relative group/bubble">
          {/* Subtle Accent Glow */}
          <div className="absolute -top-6 -right-6 w-20 h-20 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />

          {/* Header Row */}
          <div className="flex items-center justify-between pb-2 border-b border-neutral-200/60 dark:border-neutral-800/60">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-spin-slow" />
              <span className="text-[11px] font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                Assistant • Shantanu
              </span>
            </div>

            <button
              onClick={() => setIsBubbleVisible(false)}
              className="p-1 text-neutral-400 hover:text-black dark:hover:text-white transition-colors rounded-lg cursor-pointer"
              title="Dismiss greeting"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Typing Quote Content */}
          <div
            onClick={() => {
              setIsOpen(true);
              setIsBubbleVisible(false);
            }}
            className="py-2.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 leading-relaxed cursor-pointer hover:text-amber-600 dark:hover:text-amber-400 transition-colors min-h-[44px]"
            title="Click to open full AI Assistant"
          >
            {displayedQuote}
            {isQuoteTyping && (
              <span className="inline-block w-1.5 h-3.5 bg-amber-500 ml-1 animate-pulse align-middle" />
            )}
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between pt-2 border-t border-neutral-200/60 dark:border-neutral-800/60">
            <button
              onClick={() => {
                setIsOpen(true);
                setIsBubbleVisible(false);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
            >
              <MessageSquare className="h-3 w-3" />
              Chat / Voice with AI 💬
            </button>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 hover:underline cursor-pointer"
            >
              <FolderGit2 className="h-3 w-3" />
              Projects
            </Link>
          </div>

          {/* Bubble Pointer Arrow */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white/90 dark:bg-neutral-950/90 border-r border-b border-neutral-200/80 dark:border-neutral-800 rotate-45 pointer-events-none" />
        </div>
      )}

      {/* 2. Open State: Full Interactive Voice & Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="AI Chat Assistant"
          className="pointer-events-auto w-[calc(100vw-32px)] sm:w-[380px] h-[520px] max-h-[85vh] glass-card rounded-3xl shadow-2xl border border-amber-500/35 dark:border-amber-500/25 flex flex-col overflow-hidden animate-scale-in relative backdrop-blur-xl"
        >
          {/* Top Decorative Ambient Glow */}
          <div className="absolute -top-12 -left-12 w-36 h-36 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />

          {/* Modal Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-neutral-200/60 dark:border-neutral-800/60 bg-white/60 dark:bg-neutral-950/60 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="h-9 w-9 rounded-full overflow-hidden border-2 border-amber-500/40 shrink-0 relative bg-neutral-100 dark:bg-neutral-800">
                  <Image
                    src="/shantanu-avatar.png"
                    alt="Shantanu Avatar"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-neutral-950" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h2 className="text-xs font-bold text-neutral-900 dark:text-neutral-50">
                    Assistant • Shantanu
                  </h2>
                </div>
                <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium">
                  {isSpeaking
                    ? "🔊 Speaking response..."
                    : isListening
                    ? "🎙️ Listening... speak now"
                    : "Voice & Chat Enabled"}
                </p>
              </div>
            </div>

            {/* Header Controls */}
            <div className="flex items-center gap-1">
              {/* Voice Output (TTS) Toggle */}
              <button
                onClick={toggleTts}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  isTtsEnabled
                    ? "bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/40"
                    : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                }`}
                title={isTtsEnabled ? "Disable Voice Output" : "Enable Voice Output (Read Aloud)"}
                aria-label="Toggle voice output"
              >
                {isTtsEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>

              {/* Reset / Clear Chat */}
              <button
                onClick={handleClearChat}
                className="p-1.5 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                title="Clear conversation"
                aria-label="Clear chat"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              {/* Close / Minimize */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                title="Minimize assistant"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Voice Error Notification */}
          {voiceError && (
            <div className="px-3 py-1.5 bg-rose-500/10 border-b border-rose-500/20 text-rose-600 dark:text-rose-400 text-[11px] flex items-center gap-1.5">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span className="flex-1 leading-tight">{voiceError}</span>
              <button onClick={() => setVoiceError(null)} className="hover:opacity-75 cursor-pointer">
                <X className="h-3 w-3" />
              </button>
            </div>
          )}

          {/* Chat Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scroll-smooth">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"} gap-1`}
                >
                  <div
                    className={`flex items-start gap-2 max-w-[88%] sm:max-w-[85%] ${
                      isUser ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    {/* Role Avatar */}
                    <div
                      className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 text-xs mt-1 ${
                        isUser
                          ? "bg-amber-500 text-white shadow-sm"
                          : "bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700"
                      }`}
                    >
                      {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5 text-amber-500" />}
                    </div>

                    {/* Message Bubble */}
                    <div
                      className={`relative group rounded-2xl px-3.5 py-2.5 text-xs font-normal leading-relaxed ${
                        isUser
                          ? "bg-amber-500 text-white rounded-tr-xs shadow-md"
                          : "glass-card text-neutral-800 dark:text-neutral-100 rounded-tl-xs border border-neutral-200/80 dark:border-neutral-800/80 shadow-sm"
                      }`}
                    >
                      <div className="break-words">{formatMessageContent(msg.content)}</div>

                      {/* Copy Action Button on Hover */}
                      <button
                        onClick={() => handleCopyMessage(msg.id, msg.content)}
                        className={`absolute -bottom-2 ${
                          isUser ? "-left-2" : "-right-2"
                        } p-1 rounded-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-400 hover:text-black dark:hover:text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-xs cursor-pointer`}
                        title="Copy text"
                      >
                        {copiedId === msg.id ? (
                          <Check className="h-2.5 w-2.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-2.5 w-2.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Timestamp */}
                  <span className="text-[9px] text-neutral-400 font-mono px-8">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Live Typing / Loading Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 max-w-[85%]">
                <div className="h-6 w-6 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center shrink-0 border border-neutral-300 dark:border-neutral-700">
                  <Bot className="h-3.5 w-3.5 text-amber-500" />
                </div>
                <div className="glass-card rounded-2xl rounded-tl-xs px-3.5 py-2.5 border border-neutral-200/80 dark:border-neutral-800/80 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {/* Quick Suggestions Chips (Visible when only 1-2 messages exist) */}
            {messages.length <= 2 && !isLoading && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 px-1">
                  Suggested Questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_SUGGESTIONS.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(suggestion)}
                      className="text-left text-[11px] font-medium px-2.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-neutral-800 dark:text-neutral-200 border border-amber-500/20 hover:border-amber-500/40 transition-all cursor-pointer"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Active Voice Listening Wave Banner */}
          {isListening && (
            <div className="px-4 py-2 bg-amber-500/15 border-t border-amber-500/30 flex items-center justify-between animate-pulse">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 h-3">
                  <span className="w-0.5 h-full bg-amber-500 animate-pulse" />
                  <span className="w-0.5 h-2 bg-amber-500 animate-pulse" style={{ animationDelay: "100ms" }} />
                  <span className="w-0.5 h-3.5 bg-amber-500 animate-pulse" style={{ animationDelay: "200ms" }} />
                  <span className="w-0.5 h-1.5 bg-amber-500 animate-pulse" style={{ animationDelay: "300ms" }} />
                </div>
                <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  Listening... speak your question
                </span>
              </div>
              <button
                onClick={toggleListening}
                className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500 text-white cursor-pointer hover:bg-amber-600"
              >
                Stop
              </button>
            </div>
          )}

          {/* Bottom Chat Input Bar */}
          <div className="p-3 border-t border-neutral-200/60 dark:border-neutral-800/60 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-1.5">
              {/* Voice Input (Speech-to-Text) Button */}
              <button
                onClick={toggleListening}
                type="button"
                className={`p-2.5 rounded-2xl transition-all duration-200 cursor-pointer ${
                  isListening
                    ? "bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/30"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-500/10 border border-neutral-200 dark:border-neutral-700"
                }`}
                title={isListening ? "Stop listening" : "Speak with Voice (STT)"}
                aria-label="Voice input"
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </button>

              {/* Text Input Field */}
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={isListening ? "Listening..." : "Ask about Shantanu..."}
                  disabled={isLoading}
                  className="w-full bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 rounded-2xl px-3.5 py-2.5 text-xs text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-hidden focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition-all font-sans"
                />
              </div>

              {/* Send Button */}
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isLoading}
                type="button"
                className="p-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-md transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
                title="Send message"
                aria-label="Send message"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Sub-footer label */}
            <div className="flex items-center justify-between mt-2 px-1 text-[9px] text-neutral-400 dark:text-neutral-500 font-medium">
              <span>Voice & Text enabled</span>
              <span className="flex items-center gap-1">
                <Sparkles className="h-2.5 w-2.5 text-amber-500" />
                AI Assistant Online
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 3. Floating Animated Mascot Trigger Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) {
            setIsBubbleVisible(false);
          }
        }}
        className={`pointer-events-auto relative flex items-center gap-2 rounded-full p-1.5 sm:p-2 bg-white/90 dark:bg-neutral-950/90 border-2 shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer ${
          isOpen
            ? "border-amber-500 ring-4 ring-amber-500/20"
            : "border-amber-500/50 hover:border-amber-500"
        }`}
        aria-label="Open Shantanu AI Assistant"
      >
        {/* Animated Ripple Pulse */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500 border-2 border-white dark:border-neutral-950" />
        </span>

        {/* Character Avatar Photo */}
        <div className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border border-neutral-200 dark:border-neutral-800 shrink-0">
          <Image
            src="/shantanu-avatar.png"
            alt="Shantanu Assistant Mascot"
            fill
            sizes="40px"
            className="object-cover group-hover:rotate-12 transition-transform duration-300"
          />
        </div>

        {/* Minimized Greeting Badge */}
        {!isOpen && (
          <span className="pr-2 text-xs font-bold text-neutral-900 dark:text-neutral-100 hidden sm:inline flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-amber-500 animate-spin-slow" />
            Chat with AI
          </span>
        )}
      </button>
    </aside>
  );
}
