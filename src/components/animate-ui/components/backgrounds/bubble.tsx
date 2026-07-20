"use client";

import { useEffect, useRef } from "react";

type Bubble = {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
  originalOpacity: number;
  targetX: number;
  targetY: number;
};

type BubbleBackgroundProps = {
  interactive?: boolean;
  className?: string;
};

export const BubbleBackground = ({
  interactive = true,
  className = "",
}: BubbleBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const bubbles: Bubble[] = [];
    const maxBubbles = 45;

    const resizeCanvas = () => {
      if (!canvas) return;
      const rect = canvas.parentElement?.getBoundingClientRect();
      canvas.width = rect?.width || window.innerWidth;
      canvas.height = rect?.height || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Color definitions for light vs dark mode
    const getColors = (isDark: boolean) => {
      return isDark
        ? [
            "rgba(245, 158, 11, 0.12)", // Champagne Gold
            "rgba(251, 191, 36, 0.10)", // Radiant Amber
            "rgba(139, 92, 246, 0.08)", // Cyber Violet Accent
            "rgba(217, 119, 6, 0.09)", // Warm Bronze
          ]
        : [
            "rgba(245, 158, 11, 0.09)", // Amber Gold
            "rgba(139, 92, 246, 0.07)", // Subtle Violet Accent
            "rgba(217, 119, 6, 0.07)", // Warm Gold
            "rgba(202, 138, 4, 0.06)", // Deep Gold
          ];
    };

    const createBubble = (initY = false): Bubble => {
      const isDark = document.documentElement.classList.contains("dark");
      const colors = getColors(isDark);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const radius = Math.random() * 12 + 4;
      const opacity = Math.random() * 0.8 + 0.2;

      return {
        x: Math.random() * canvas.width,
        y: initY ? Math.random() * canvas.height : canvas.height + radius + 10,
        radius,
        speedY: -(Math.random() * 0.4 + 0.1),
        speedX: Math.random() * 0.2 - 0.1,
        opacity,
        originalOpacity: opacity,
        color,
        targetX: 0,
        targetY: 0,
      };
    };

    // Initialize bubbles
    for (let i = 0; i < maxBubbles; i++) {
      bubbles.push(createBubble(true));
    }

    const animate = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);


      bubbles.forEach((bubble, index) => {
        // Drift upwards
        bubble.y += bubble.speedY;
        bubble.x += bubble.speedX;

        // Mouse interaction (repulsion)
        if (interactive && mouseRef.current.active) {
          const dx = bubble.x - mouseRef.current.x;
          const dy = bubble.y - mouseRef.current.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const maxDistance = 150;

          if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance;
            const angle = Math.atan2(dy, dx);
            const pushX = Math.cos(angle) * force * 1.5;
            const pushY = Math.sin(angle) * force * 1.5;

            bubble.x += pushX;
            bubble.y += pushY;
          }
        }

        // Keep bounds or reset bubble if off screen
        if (bubble.y < -bubble.radius) {
          bubbles[index] = createBubble(false);
        }
        if (bubble.x < -bubble.radius) bubble.x = canvas.width + bubble.radius;
        if (bubble.x > canvas.width + bubble.radius) bubble.x = -bubble.radius;

        // Draw bubble
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fillStyle = bubble.color;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener("mousemove", handleMouseMove);
      parent.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
        parent.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none select-none transition-opacity duration-500 ${className}`}
    />
  );
};
