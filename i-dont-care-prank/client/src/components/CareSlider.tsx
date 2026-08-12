/* STYLE: Bubblegum Sass — rigged vertical slider. Whenever the user drags
   it up toward "I CARE SOOO MUCH", it snaps back down to
   "I DON'T CARE AT ALL" with a heavy spring + haptic buzz. */
import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

interface CareSliderProps {
  onRigged: () => void; // called the first time the slider snaps back
}

const TRACK_HEIGHT = 280;
const THUMB_SIZE = 56;
const MAX_Y = TRACK_HEIGHT - THUMB_SIZE; // bottom position (don't care at all)

export default function CareSlider({ onRigged }: CareSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const y = useMotionValue(MAX_Y);
  const dragging = useRef(false);
  const [snapCount, setSnapCount] = useState(0);
  const riggedNotified = useRef(false);

  const buzz = () => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate([50, 30, 50]);
      } catch {
        /* ignore */
      }
    }
  };

  const snapBack = useCallback(() => {
    animate(y, MAX_Y, { type: "spring", stiffness: 320, damping: 14 });
    buzz();
    setSnapCount((c) => c + 1);
    if (!riggedNotified.current) {
      riggedNotified.current = true;
      onRigged();
    }
  }, [y, onRigged]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging.current || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const rel = e.clientY - rect.top - THUMB_SIZE / 2;
    const clamped = Math.min(Math.max(rel, 0), MAX_Y);
    y.set(clamped);
    // The moment they drag it up meaningfully… snap it back down.
    if (clamped < MAX_Y * 0.45) {
      dragging.current = false;
      snapBack();
    }
  };

  const handlePointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (y.get() < MAX_Y - 4) snapBack();
  };

  // subtle taunt wiggle when idle
  useEffect(() => {
    const id = setInterval(() => {
      if (!dragging.current && y.get() >= MAX_Y - 2) {
        animate(y, MAX_Y - 10, { duration: 0.12 }).then(() =>
          animate(y, MAX_Y, { type: "spring", stiffness: 500, damping: 12 }),
        );
      }
    }, 5000);
    return () => clearInterval(id);
  }, [y]);

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      <p className="font-display text-xs md:text-sm font-semibold tracking-widest uppercase text-primary">
        I care sooo much 🥺
      </p>
      <div
        ref={trackRef}
        className="relative rounded-full border-[3px] border-foreground bg-card"
        style={{ height: TRACK_HEIGHT, width: 44, boxShadow: "inset 0 3px 8px oklch(0.32 0.09 340 / 0.15)" }}
      >
        {/* fill from thumb to bottom */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 w-[26px] rounded-full bg-primary/30"
          style={{
            top: y,
            bottom: 6,
            marginTop: THUMB_SIZE / 2,
          }}
        />
        <motion.div
          className="absolute left-1/2 z-10 flex items-center justify-center rounded-full border-[3px] border-foreground bg-primary text-2xl"
          style={{
            y,
            x: "-50%",
            width: THUMB_SIZE,
            height: THUMB_SIZE,
            touchAction: "none",
            boxShadow: "0 4px 0 0 oklch(0.32 0.09 340)",
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          whileTap={{ scale: 1.12 }}
        >
          💅
        </motion.div>
      </div>
      <p className="font-display text-xs md:text-sm font-bold tracking-widest uppercase text-foreground">
        I don't care at all 😌
      </p>
      {snapCount >= 2 && (
        <motion.p
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-sm font-bold text-primary"
        >
          {snapCount >= 4 ? "Give up. It only goes one way. 💀" : "Oops… it keeps slipping down 🤭"}
        </motion.p>
      )}
    </div>
  );
}
