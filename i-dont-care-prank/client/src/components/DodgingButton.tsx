/* STYLE: Bubblegum Sass — chunky candy pill button that trolls the user
   by dodging pointer approach; buzzes phone (haptic) on each dodge. */
import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface DodgingButtonProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * A button that runs away whenever the pointer gets close (desktop)
 * or when tapped (mobile). Impossible to click.
 */
export default function DodgingButton({ children, className = "" }: DodgingButtonProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dodgeCount = useRef(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const dodge = useCallback(() => {
    dodgeCount.current += 1;
    // haptic buzz on dodge (mobile)
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(40);
      } catch {
        /* ignore */
      }
    }
    const el = wrapperRef.current;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = el?.getBoundingClientRect();
    const bw = rect?.width ?? 120;
    const bh = rect?.height ?? 56;

    // Pick a random position within a comfortable range around the original spot,
    // clamped so the button stays fully on screen.
    const baseX = (rect?.left ?? vw / 2) - offset.x;
    const baseY = (rect?.top ?? vh / 2) - offset.y;

    const margin = 16;
    const minX = margin - baseX;
    const maxX = vw - bw - margin - baseX;
    const minY = Math.max(margin - baseY, -180);
    const maxY = Math.min(vh - bh - margin - baseY, 180);

    let nx = 0;
    let ny = 0;
    // ensure it actually moves a noticeable distance
    for (let i = 0; i < 12; i++) {
      nx = minX + Math.random() * Math.max(maxX - minX, 1);
      ny = minY + Math.random() * Math.max(maxY - minY, 1);
      const dist = Math.hypot(nx - offset.x, ny - offset.y);
      if (dist > 90) break;
    }
    setOffset({ x: nx, y: ny });
  }, [offset]);

  return (
    <motion.div
      ref={wrapperRef}
      className="inline-block"
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 700, damping: 30 }}
      style={{ touchAction: "none" }}
      onPointerEnter={dodge}
      onPointerDown={(e) => {
        e.preventDefault();
        dodge();
      }}
      onTouchStart={(e) => {
        e.preventDefault();
        dodge();
      }}
    >
      <button
        type="button"
        tabIndex={-1}
        onFocus={dodge}
        className={`candy-btn bg-card text-foreground text-xl md:text-2xl font-semibold px-10 py-4 ${className}`}
      >
        {children}
      </button>
    </motion.div>
  );
}
