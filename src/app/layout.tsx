import type { Metadata } from "next";
import { Geist_Mono, Outfit, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import ChatAssistant from "@/components/ChatAssistant";
import KeepAlive from "@/components/KeepAlive";
import Preloader from "@/components/Preloader";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Shantanu Mangalkar | Java Backend Developer Portfolio",
  description: "B.Tech IT student & Java Backend Developer specializing in Spring Boot, secure REST APIs, and database optimization. IEEE-published researcher.",
  authors: [{ name: "Shantanu Mangalkar" }],
  keywords: ["Java Backend Developer", "Spring Boot Developer", "Shantanu Mangalkar", "software engineer", "developer", "react", "nextjs", "typescript", "IEEE researcher"],
  icons: {
    icon: [
      { url: "/shantanu-avatar.png", sizes: "any" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/shantanu-avatar.png",
    apple: "/shantanu-avatar.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${instrumentSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black dark:bg-[#09090b] dark:text-neutral-50 transition-colors duration-300 relative bg-grid-pattern overflow-x-hidden">
        {/* Full Animated Background */}
        <AnimatedBackground />

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Preloader />
          <KeepAlive />
          <Navbar />
          <main className="flex-1 w-full max-w-2xl mx-auto px-6 pt-24 pb-10 md:pt-32 md:pb-16 flex flex-col gap-10 md:gap-12">
            {children}
          </main>
          <Footer />
          <ChatAssistant />
        </ThemeProvider>
      </body>
    </html>
  );
}

