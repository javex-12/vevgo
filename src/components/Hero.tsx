import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { greetings } from "../data/content";
import { useAnimatedNumber } from "../lib/useAnimatedNumber";
import { PressButton } from "./Pressable";
import frame1Img from "../assets/images/vevgo_hero_lagos_world_1798014620971.jpg";
import frame2Img from "../assets/images/vevgo_hero_frame_2_1798015293751.jpg";
import frame3Img from "../assets/images/vevgo_hero_frame_3_1798015294311.jpg";

const spring = { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.7 };
const smoothEase = [0.22, 1, 0.36, 1] as const;

// Crisp ping-pong cel-animation sequence (all 3 frames share the exact locked cream sky & bridge)
const celFrames = [frame1Img, frame2Img, frame3Img];
const celSequence = [0, 1, 2, 1];

const faces = [
  { bg: "#8D5A3C", label: "Adaeze" },
  { bg: "#C48A62", label: "Tunde" },
  { bg: "#5C3A2E", label: "Hauwa" },
  { bg: "#E0B088", label: "Chinedu" },
  { bg: "#A56B45", label: "Fatima" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const [greet, setGreet] = useState(0);
  const [seqStep, setSeqStep] = useState(0);
  const count = useAnimatedNumber(2400);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setGreet((index) => (index + 1) % greetings.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduce]);

  // Fast crisp frame-by-frame 2D cel animation loop (~380ms per beat)
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setSeqStep((step) => (step + 1) % celSequence.length);
    }, 380);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const activeFrame = reduce ? 0 : celSequence[seqStep];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[92svh] items-center overflow-hidden border-b-2 border-ink bg-[#FFF7DC] px-4 pb-16 pt-28 sm:pt-32 md:px-6 md:pb-20 md:pt-36"
    >
      {/* FULL-BLEED 2D FRAME-TO-FRAME ANIMATED VECTOR BACKGROUND */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: bgY, willChange: "transform" }}
        className="pointer-events-none absolute -inset-y-6 inset-x-0 z-0"
      >
        <div className="relative h-full w-full">
          {celFrames.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt=""
              referrerPolicy="no-referrer"
              style={{
                opacity: idx === 0 || activeFrame === idx ? 1 : 0,
                transition: reduce ? "none" : "opacity 280ms ease-in-out",
              }}
              className="absolute inset-0 h-full w-full object-cover object-[74%_center] sm:object-[68%_center] lg:object-[78%_center]"
            />
          ))}
        </div>

        {/* Crisp 2D gliding speed lines across the lower vector scene */}
        {!reduce && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.span
              initial={{ x: "110%", opacity: 0 }}
              animate={{ x: "-120%", opacity: [0, 0.85, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear", repeatDelay: 0.7 }}
              className="absolute bottom-[18%] left-0 h-1.5 w-24 rounded-full bg-[#00A859]/80"
            />
            <motion.span
              initial={{ x: "110%", opacity: 0 }}
              animate={{ x: "-120%", opacity: [0, 0.75, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "linear", delay: 0.9, repeatDelay: 1.1 }}
              className="absolute bottom-[26%] left-0 h-1 w-16 rounded-full bg-[#FFFFFF]/90"
            />
          </div>
        )}
      </motion.div>

      {/* SOFT FLAT 2D SCRIM */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-cream/92 via-cream/78 to-cream/48 lg:bg-gradient-to-r lg:from-cream lg:via-cream/86 lg:to-cream/10"
      />

      {/* Bottom warm seam fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20 bg-gradient-to-t from-cream to-transparent"
      />

      {/* FOREGROUND HERO COPY */}
      <motion.div
        style={reduce ? undefined : { y: copyY }}
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <div className="max-w-xl lg:max-w-2xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: smoothEase }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white/95 px-3.5 py-1.5 font-display text-xs font-extrabold tracking-[-0.02em] shadow-[3px_3px_0_#141414] sm:text-sm"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-naira" aria-hidden="true" />
            Opening soon · Lagos &amp; Abuja
          </motion.p>

          <div className="h-8 overflow-hidden sm:h-9" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={greetings[greet].text}
                initial={reduce ? false : { y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={reduce ? undefined : { y: -18, opacity: 0 }}
                transition={spring}
                className="font-display text-base font-extrabold tracking-[-0.02em] text-emerald sm:text-lg"
              >
                {greetings[greet].text}
                <span className="ml-2 font-sans text-xs font-medium text-ink/75 sm:text-sm">
                  {greetings[greet].note}
                </span>
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: smoothEase }}
            className="max-w-2xl font-display text-[2.4rem] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[4.35rem]"
            style={{ textWrap: "balance" }}
          >
            Rides, meals, errands &amp; bills.
            <span className="mt-2 block text-emerald">Finally under one roof.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: smoothEase }}
            className="mt-4 max-w-lg text-base font-medium leading-relaxed text-ink/85 sm:mt-5 sm:text-lg"
          >
            Stop hopping between five apps just to get through a Tuesday in Lagos. Book a car, order hot jollof, send a parcel, and sort your power bill from one wallet.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: smoothEase }}
            className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <PressButton
              className="w-full sm:w-auto"
              onClick={() => document.getElementById("waitlist")?.scrollIntoView()}
            >
              Save my spot
            </PressButton>
            <a
              href="#how"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-white/95 px-5 py-3 font-display text-[15px] font-extrabold tracking-[-0.02em] shadow-[4px_4px_0_#141414] transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              <span>See how it works</span>
              <ArrowDownRight size={17} strokeWidth={2.6} />
            </a>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: smoothEase }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4"
          >
            <div className="flex -space-x-2.5" aria-hidden="true">
              {faces.map((face) => (
                <span
                  key={face.label}
                  title={face.label}
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink text-xs font-extrabold text-cream sm:h-11 sm:w-11 sm:text-sm"
                  style={{ background: face.bg }}
                >
                  {face.label.slice(0, 1)}
                </span>
              ))}
            </div>
            <p className="max-w-xs font-display text-sm font-extrabold leading-tight tracking-[-0.02em] sm:text-base">
              <span className="tabular-nums">{count.toLocaleString("en-NG")}+</span> Nigerians already waiting
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
