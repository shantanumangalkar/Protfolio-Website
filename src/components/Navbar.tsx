"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon, Home, User, FolderClosed } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "About", href: "/about", icon: User },
    { name: "Projects", href: "/projects", icon: FolderClosed },
  ];

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    const doc = document as unknown as {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];
      document.documentElement.animate(
        {
          clipPath: clipPath,
        },
        {
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 w-full px-2 sm:px-4 flex justify-center pointer-events-none">
      <div className="pointer-events-auto flex items-center justify-between w-full max-w-md sm:max-w-2xl h-12 rounded-full border border-neutral-200/80 bg-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:border-neutral-800/80 dark:bg-neutral-950/80 dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)] px-2.5 sm:px-3.5 transition-all duration-300">
        
        {/* Rounded Profile Avatar & Name */}
        <Link 
          href="/" 
          className="flex items-center gap-1.5 sm:gap-2.5 hover:scale-105 transition-transform duration-200"
          title="Shantanu Mangalkar"
        >
          <div className="relative h-7 w-7 sm:h-7.5 sm:w-7.5 overflow-hidden rounded-full border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 shrink-0">
            <Image
              src="/shantanu-avatar.png"
              alt={portfolioData.name}
              fill
              sizes="30px"
              className="object-cover"
            />
          </div>
          <span className="text-xs font-bold tracking-tight text-neutral-900 dark:text-neutral-100 hidden sm:inline">
            Shantanu
          </span>
        </Link>

        {/* Links Navigation */}
        <nav className="flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-white dark:text-neutral-950"
                    : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-neutral-900 dark:bg-neutral-100 shadow-sm -z-10"
                  />
                )}
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Action Button: Theme Toggle */}
        <div className="flex items-center">
          {mounted ? (
            <button
              onClick={toggleTheme}
              className="flex h-7.5 w-7.5 sm:h-8.5 sm:w-8.5 items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-neutral-50 transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer relative overflow-hidden"
              aria-label="Toggle Theme"
            >
              <div className="transition-transform duration-500 rotate-0 dark:rotate-[360deg]">
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-amber-400 animate-scale-in" />
                ) : (
                  <Moon className="h-4 w-4 sm:h-4.5 sm:w-4.5 animate-scale-in" />
                )}
              </div>
            </button>
          ) : (
            <div className="h-8 w-8 rounded-full bg-neutral-100 dark:bg-neutral-900 animate-pulse" />
          )}
        </div>

      </div>
    </header>
  );
}
