import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin, Package, Utensils, Zap } from "lucide-react";
import { greetings, loopModes, type LoopMode } from "../data/content";
import { useAnimatedNumber } from "../lib/useAnimatedNumber";
import { PressButton } from "./Pressable";

const spring = { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.7 };

const faces = [
  { bg: "#8D5A3C", label: "Adaeze" },
  { bg: "#C48A62", label: "Tunde" },
  { bg: "#5C3A2E", label: "Hauwa" },
  { bg: "#E0B088", label: "Chinedu" },
  { bg: "#A56B45", label: "Fatima" },
];

const heroAssets: Record<LoopMode, { src: string; badge: string; bg: string; icon: "pin" | "food" | "pkg" | "zap" }> = {
  ride: { src: "/illustrations/scene-move.png", badge: "Lekki → VI", bg: "bg-[#B8F5CE]", icon: "pin" },
  chop: { src: "/illustrations/food.jpg", badge: "Fresh & Hot", bg: "bg-[#FFE2D1]", icon: "food" },
  shop: { src: "/illustrations/grocery.jpg", badge: "Same-day drop", bg: "bg-[#D9F7E6]", icon: "pkg" },
  send: { src: "/illustrations/parcel.jpg", badge: "Tracked live", bg: "bg-[#DCF0FF]", icon: "pkg" },
  pay: { src: "/illustrations/bills.jpg", badge: "Instant credit", bg: "bg-white", icon: "zap" },
};

export function Hero() {
  const reduce = useReducedMotion();
  const [greet, setGreet] = useState(0);
  const [mode, setMode] = useState<LoopMode>("ride");
  const count = useAnimatedNumber(2400);
  const active = loopModes.find((item) => item.id === mode) ?? loopModes[0];
  const minutes = useAnimatedNumber(active.minutes);
  const asset = heroAssets[active.id];

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setGreet((index) => (index + 1) % greetings.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    <section id="top" className="overflow-x-clip px-4 pb-14 pt-28 sm:pt-32 md:px-6 md:pb-20 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div className="min-w-0">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 font-display text-xs font-extrabold tracking-[-0.02em] shadow-[3px_3px_0_#141414] sm:text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-naira" aria-hidden="true" />
            Launching soon in Lagos &amp; Abuja
          </p>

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
                <span className="ml-2 font-sans text-xs font-medium text-ink/70 sm:text-sm">
                  {greetings[greet].note}
                </span>
              </motion.p>
            </AnimatePresence>
          </div>

          <h1 className="max-w-3xl font-display text-[2.3rem] font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-5xl lg:text-[4.25rem]">
            Rides, food, groceries &amp; bills.
            <span className="mt-2 block text-emerald">All in one app.</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80 sm:mt-5 sm:text-lg">
            Whether you need a ride across Lagos, hot jollof at midnight, market groceries, parcel delivery, or instant airtime — Vevgo handles it fast.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
            <PressButton
              className="w-full sm:w-auto"
              onClick={() => document.getElementById("waitlist")?.scrollIntoView()}
            >
              Join the waitlist
            </PressButton>
            <a
              href="#services"
              className="inline-flex w-full items-center justify-center rounded-full border-2 border-ink bg-white px-5 py-3 font-display text-[15px] font-extrabold tracking-[-0.02em] shadow-[4px_4px_0_#141414] transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              Explore 8 services
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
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
              <span className="tabular-nums">{count.toLocaleString("en-NG")}+</span> Nigerians already on the waitlist
            </p>
          </div>
        </div>

        <div
          className="relative min-w-0"
          role="region"
          aria-label="Live Vevgo Preview"
          onKeyDown={(event) => {
            const index = loopModes.findIndex((item) => item.id === mode);
            if (event.key === "ArrowRight") {
              setMode(loopModes[(index + 1) % loopModes.length].id);
            }
            if (event.key === "ArrowLeft") {
              setMode(loopModes[(index - 1 + loopModes.length) % loopModes.length].id);
            }
          }}
        >
          <motion.div
            aria-hidden="true"
            animate={reduce ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-3 -top-3 z-10 hidden rounded-2xl border-2 border-ink bg-naira px-3 py-1.5 font-display text-xs font-extrabold tracking-[-0.02em] shadow-[3px_3px_0_#141414] sm:block"
          >
            Live preview
          </motion.div>

          <div className="rounded-[1.75rem] border-2 border-ink bg-white p-3 shadow-[6px_6px_0_#141414] sm:rounded-[2rem] sm:p-4">
            {/* Switcher tabs */}
            <div
              className="no-scrollbar flex gap-1.5 overflow-x-auto pb-3"
              role="radiogroup"
              aria-label="Preview a Vevgo service"
            >
              {loopModes.map((item) => {
                const selected = item.id === mode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setMode(item.id)}
                    className={`relative shrink-0 rounded-full border-2 border-ink px-3.5 py-1.5 font-display text-xs font-extrabold tracking-[-0.02em] sm:px-4 sm:py-2 sm:text-sm ${
                      selected ? "text-cream" : "bg-cream text-ink hover:bg-sun"
                    }`}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="hero-mode-pill"
                        className="absolute inset-0 rounded-full bg-ink"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 460, damping: 32 }}
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className={`relative overflow-hidden rounded-[1.35rem] border-2 border-ink ${active.tone}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reduce ? false : { opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
                  transition={spring}
                  className="flex flex-col"
                >
                  <div className={`relative overflow-hidden ${asset.bg}`}>
                    <motion.img
                      src={asset.src}
                      alt={`${active.label} illustration`}
                      animate={reduce ? undefined : { y: [0, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      whileHover={reduce ? undefined : { scale: 1.04 }}
                      className="h-56 w-full object-contain p-2 sm:h-64"
                    />
                    <motion.div
                      aria-hidden="true"
                      animate={reduce ? undefined : { y: [0, -6, 0], rotate: [-2, 2, -2] }}
                      transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-[#FFD43B] px-2.5 py-1 font-display text-xs font-extrabold shadow-[2px_2px_0_#141414]"
                    >
                      {asset.icon === "pin" ? <MapPin size={12} strokeWidth={2.6} /> : null}
                      {asset.icon === "food" ? <Utensils size={12} strokeWidth={2.6} className="text-[#E25B2D]" /> : null}
                      {asset.icon === "pkg" ? <Package size={12} strokeWidth={2.6} className="text-emerald" /> : null}
                      {asset.icon === "zap" ? <Zap size={12} strokeWidth={2.6} className="text-emerald" /> : null}
                      {asset.badge}
                    </motion.div>
                  </div>

                  <div className="m-3 rounded-2xl border-2 border-ink bg-cream p-3.5 sm:p-4">
                    <p className="font-display text-xs font-extrabold tracking-[-0.02em] text-emerald sm:text-sm">
                      {active.detail}
                    </p>
                    <p className="mt-1 font-display text-lg font-extrabold tracking-[-0.02em] sm:text-xl">
                      {active.route}
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.03em] text-ink sm:text-3xl">
                      <span className="tabular-nums">{minutes}</span>
                      <span className="ml-1.5 text-base sm:text-lg">{active.unit}</span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
