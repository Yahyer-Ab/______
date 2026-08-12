/* STYLE: Bubblegum Sass (Y2K bimbocore)
   Full prank quiz flow, replicating the viral reel:
   0. "Do you really think I'm reading all of this?" → Next
   1. Same question, Yes/No — "Yes" dodges, forcing "No"
   2. "You're right! You're just wasting your time." → Next
   3. Rigged care slider → DING DING DING!
   4. "Can you please stop texting me?" — "No" dodges, forcing "Yes"
   5. "THANK GOD 💅💅💅" — confetti + share button
*/
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import DodgingButton from "@/components/DodgingButton";
import CareSlider from "@/components/CareSlider";
import {
  CandyButton,
  ProgressDots,
  ScreenShell,
  Sparkle,
  Sticker,
} from "@/components/PrankStage";

const TOTAL_SCREENS = 6;
const LOGO_URL = "/manus-storage/idc-logo_174c61e8.png";

export default function Home() {
  const [screen, setScreen] = useState(0);
  const [sliderRigged, setSliderRigged] = useState(false);
  const confettiFired = useRef(false);

  const next = () => setScreen((s) => Math.min(s + 1, TOTAL_SCREENS - 1));

  // Confetti celebration on the final screen
  useEffect(() => {
    if (screen !== 5 || confettiFired.current) return;
    confettiFired.current = true;
    const colors = ["#FF4D9D", "#FFD447", "#FF8FC2", "#FFFFFF", "#B15DFF"];
    const burst = (particleRatio: number, opts: confetti.Options) =>
      confetti({
        particleCount: Math.floor(200 * particleRatio),
        spread: 90,
        origin: { y: 0.6 },
        colors,
        ...opts,
      });
    burst(0.25, { startVelocity: 55 });
    burst(0.2, { spread: 60 });
    burst(0.35, { decay: 0.91, scalar: 0.9 });
    burst(0.1, { startVelocity: 25, decay: 0.92, scalar: 1.3 });
    burst(0.1, { startVelocity: 45 });
    // a second wave for drama
    const t = setTimeout(() => {
      confetti({
        particleCount: 120,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 120,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.7 },
        colors,
      });
    }, 500);
    return () => clearTimeout(t);
  }, [screen]);

  const share = async () => {
    const url = window.location.href;
    const shareData = {
      title: "Boyfriend Doesn't Care Quiz 💅",
      text: "Someone has a very important message for you…",
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        /* fall through to clipboard */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied! Send it to someone who deserves it 💅");
    } catch {
      toast.error("Couldn't copy — long-press the URL to copy it manually.");
    }
  };

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background">
      {/* soft radial glow backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 38%, oklch(0.9 0.09 350 / 0.55), transparent 70%)",
        }}
      />

      {/* floating stickers — asymmetric, off-grid */}
      <Sticker emoji="💅" className="left-[6%] top-[14%]" tilt={-12} size="text-6xl" />
      <Sticker emoji="🙄" className="right-[8%] top-[10%]" tilt={10} size="text-5xl" delay={1.2} />
      <Sticker emoji="💀" className="left-[10%] bottom-[16%]" tilt={8} size="text-4xl" delay={0.6} />
      <Sticker emoji="🫶" className="right-[7%] bottom-[22%]" tilt={-10} size="text-5xl" delay={2} />
      <Sparkle className="left-[22%] top-[26%]" />
      <Sparkle className="right-[24%] top-[34%]" delay={0.8} />
      <Sparkle className="left-[30%] bottom-[24%]" delay={1.4} />

      {/* header: logo + progress */}
      <header className="absolute top-0 z-20 flex w-full items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2">
          <img src={LOGO_URL} alt="Boyfriend Doesn't Care Quiz" className="h-12 w-12 md:h-14 md:w-14" />
          <span className="font-display text-lg md:text-2xl font-semibold tracking-tight text-foreground">
            boyfriend doesn't care <span className="text-primary">quiz</span>
          </span>
        </div>
        <ProgressDots total={TOTAL_SCREENS} current={screen} />
      </header>

      <main className="relative z-10 flex w-full flex-1 items-center justify-center pt-20 pb-10">
        {/* ============ SCREEN 0 ============ */}
        {screen === 0 && (
          <ScreenShell screenKey={0}>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              Do you really think I'm reading all of that? 🤨
            </h1>
            <p className="text-lg font-bold text-muted-foreground md:text-xl">
              This is an automated response. Your boyfriend doesn't care. 🙄
            </p>
            <CandyButton onClick={next}>Next</CandyButton>
          </ScreenShell>
        )}

        {/* ============ SCREEN 1: dodging Yes ============ */}
        {screen === 1 && (
          <ScreenShell screenKey={1}>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              Seriously… did you expect me to read every word? 📜
            </h1>
            <p className="text-lg font-bold text-muted-foreground md:text-xl">
              Be honest.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <DodgingButton>Yes</DodgingButton>
              <CandyButton onClick={next} variant="primary">
                No
              </CandyButton>
            </div>
            <p className="text-sm font-semibold text-muted-foreground/70">
              (the Yes button is a little shy today)
            </p>
          </ScreenShell>
        )}

        {/* ============ SCREEN 2 ============ */}
        {screen === 2 && (
          <ScreenShell screenKey={2}>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              You're right! 🎉
            </h1>
            <p className="text-xl font-bold text-muted-foreground md:text-2xl">
              You're just wasting your time.
            </p>
            <CandyButton onClick={next}>Next</CandyButton>
          </ScreenShell>
        )}

        {/* ============ SCREEN 3: rigged slider ============ */}
        {screen === 3 && (
          <ScreenShell screenKey={3}>
            <h1 className="font-display text-3xl font-semibold leading-tight md:text-5xl">
              How much do you think I care about all this? 🤔
            </h1>
            <p className="text-base font-bold text-muted-foreground md:text-lg">
              Go ahead — drag the slider. Take your best guess.
            </p>
            <CareSlider onRigged={() => setSliderRigged(true)} />
            {sliderRigged && (
              <CandyButton onClick={next} className="bg-accent text-accent-foreground">
                DING DING DING! 🔔
              </CandyButton>
            )}
          </ScreenShell>
        )}

        {/* ============ SCREEN 4: dodging No ============ */}
        {screen === 4 && (
          <ScreenShell screenKey={4}>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              Can you please stop texting me? 🥹
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <CandyButton onClick={next} variant="primary">
                Yes
              </CandyButton>
              <DodgingButton>No</DodgingButton>
            </div>
            <p className="text-sm font-semibold text-muted-foreground/70">
              (there is only one right answer)
            </p>
          </ScreenShell>
        )}

        {/* ============ SCREEN 5: finale ============ */}
        {screen === 5 && (
          <ScreenShell screenKey={5}>
            <h1 className="font-display text-5xl font-semibold leading-tight md:text-7xl">
              THANK GOD
            </h1>
            <div className="text-6xl md:text-7xl" aria-hidden>
              💅💅💅
            </div>
            <p className="text-lg font-bold text-muted-foreground md:text-xl">
              Glad we could clear that up. Have the day you deserve! ✨
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <CandyButton onClick={share}>Share with a friend 💌</CandyButton>
              <CandyButton
                variant="light"
                onClick={() => {
                  confettiFired.current = false;
                  setSliderRigged(false);
                  setScreen(0);
                }}
              >
                Replay 🔁
              </CandyButton>
            </div>
            <p className="max-w-md text-sm font-semibold text-muted-foreground/70">
              Send this link to anyone whose essay-length texts you simply will not be reading.
            </p>
          </ScreenShell>
        )}
      </main>

      <footer className="absolute bottom-3 z-20 text-xs font-semibold text-muted-foreground/60">
        boyfriend doesn't care quiz · made with 0 remorse
      </footer>
    </div>
  );
}
