/* STYLE: Bubblegum Sass — full-viewport story-frame stage with floating
   sticker emojis, sparkle accents, and story-style progress dots. */
import { motion, AnimatePresence } from "framer-motion";

export function Sticker({
  emoji,
  className = "",
  tilt = -8,
  size = "text-5xl",
  delay = 0,
}: {
  emoji: string;
  className?: string;
  tilt?: number;
  size?: string;
  delay?: number;
}) {
  return (
    <span
      className={`sticker-float absolute ${size} ${className}`}
      style={{ ["--tilt" as string]: `${tilt}deg`, animationDelay: `${delay}s` }}
      aria-hidden
    >
      {emoji}
    </span>
  );
}

export function Sparkle({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <span
      className={`sparkle absolute text-2xl text-primary ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden
    >
      ✦
    </span>
  );
}

export function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <motion.span
          key={i}
          className={`h-2.5 rounded-full border-2 border-foreground ${
            i <= current ? "bg-primary" : "bg-card"
          }`}
          animate={{ width: i === current ? 28 : 10 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      ))}
    </div>
  );
}

export function CandyButton({
  children,
  onClick,
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "light";
  className?: string;
}) {
  const palette =
    variant === "primary"
      ? "bg-primary text-primary-foreground"
      : "bg-card text-foreground";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`candy-btn ${palette} text-xl md:text-2xl font-semibold px-12 py-4 ${className}`}
    >
      {children}
    </button>
  );
}

export function ScreenShell({
  screenKey,
  children,
}: {
  screenKey: string | number;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={screenKey}
        className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-8 px-6 text-center"
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -28, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
