"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Sparkles, FolderGit2 } from "lucide-react";

const devQuotes = [
  "Hey there! 👋 Welcome to my portfolio!",
  "Obsessed with building scalable Java & Spring Boot backends! ☕",
  "Check out my projects or drop a message to connect! 🚀",
  "Fun fact: 3x National Hackathon Winner & IEEE researcher! 🏆",
];

export default function WelcomeMascot() {
  const [isOpen, setIsOpen] = useState(true);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [displayedText, setDisplayedText] = useState("");

  const currentQuote = devQuotes[quoteIndex];

  // Typing effect
  useEffect(() => {
    if (!isOpen) return;
    let i = 0;

    const timer = setInterval(() => {
      if (i < currentQuote.length) {
        setDisplayedText(currentQuote.substring(0, i + 1));
        setIsTyping(true);
        i++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 35);

    return () => {
      clearInterval(timer);
    };
  }, [quoteIndex, isOpen, currentQuote]);

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % devQuotes.length);
  };

  return (
    <aside
      aria-label="Welcome Assistant"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5 pointer-events-none select-none"
    >
      {/* Speech Bubble Popup */}
      {isOpen && (
        <div className="pointer-events-auto max-w-[280px] sm:max-w-xs glass-card rounded-2xl p-4 shadow-xl border border-amber-500/30 dark:border-amber-500/25 animate-scale-in relative group/bubble">
          {/* Subtle Accent Glow */}
          <div className="absolute -top-6 -right-6 w-20 h-20 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />

          {/* Header Row inside Speech Bubble */}
          <div className="flex items-center justify-between pb-2 border-b border-neutral-200/60 dark:border-neutral-800/60">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-spin-slow" />
              <span className="text-[11px] font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                Assistant • Shantanu
              </span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-neutral-400 hover:text-black dark:hover:text-white transition-colors rounded-lg cursor-pointer"
              title="Minimize greeting"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Typing Content */}
          <div
            onClick={handleNextQuote}
            className="py-2.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 leading-relaxed cursor-pointer hover:text-amber-600 dark:hover:text-amber-400 transition-colors min-h-[44px]"
            title="Click to cycle messages"
          >
            {displayedText}
            {isTyping && (
              <span className="inline-block w-1.5 h-3.5 bg-amber-500 ml-1 animate-pulse align-middle" />
            )}
          </div>

          {/* Action Link */}
          <div className="flex items-center justify-start pt-2 border-t border-neutral-200/60 dark:border-neutral-800/60">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
            >
              <FolderGit2 className="h-3 w-3" />
              View Projects 🚀
            </Link>
          </div>

          {/* Speech Bubble Pointer Arrow */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white/90 dark:bg-neutral-950/90 border-r border-b border-neutral-200/80 dark:border-neutral-800 rotate-45 pointer-events-none" />
        </div>
      )}

      {/* Floating Animated Character Avatar Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto relative flex items-center gap-2 rounded-full p-1.5 sm:p-2 bg-white/90 dark:bg-neutral-950/90 border-2 border-amber-500/40 shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
        aria-label="Welcome Character Greeting"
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
          <span className="pr-2 text-xs font-bold text-neutral-900 dark:text-neutral-100 hidden sm:inline">
            Welcome! 👋
          </span>
        )}
      </button>
    </aside>
  );
}
