import { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  Bike,
  ChevronDown,
  Coins,
  MapPin,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";
import topUpImg from "../assets/images/vevgo_step_topup_1798014038328.jpg";
import riderImg from "../assets/images/vevgo_step_rider_1798014039485.jpg";
import cashbackImg from "../assets/images/vevgo_step_cashback_1798014040088.jpg";
import spendImg from "../assets/images/vevgo_step_spend_1798014041279.jpg";

type Chapter = {
  id: string;
  index: string;
  label: string;
  headline: string;
  body: string;
  stat: string;
  statLabel: string;
  image: string;
  alt: string;
  surface: string;
  accentIcon: typeof Wallet;
  floatingTop: { text: string; tone: string };
  floatingBottom: { text: string; tone: string };
  // Focal coordinates where the circular portal blooms open on scroll
  portalOrigin: { x: string; y: string };
  // Scroll window [start, end] where this layer reveals over the previous one
  revealRange: [number, number] | null;
  // Scroll window [start, end] where this layer zooms out as the next one opens
  exitRange: [number, number] | null;
  // Scroll window [enterStart, enterEnd, exitStart, exitEnd] for scrubbed copy
  textRange: [number, number, number, number];
};

const chapters: Chapter[] = [
  {
    id: "top-up",
    index: "01",
    label: "Top up",
    headline: "Fund your wallet once.",
    body: "Move naira from any Nigerian bank or card in seconds. One balance covers your ride to work, lunch, and power bill.",
    stat: "₦25,000",
    statLabel: "Ready right away",
    image: topUpImg,
    alt: "Young Nigerian woman tapping a card as green naira notes and gold coins arc into her wallet",
    surface: "#FFE59E",
    accentIcon: Wallet,
    floatingTop: { text: "+₦25,000 in", tone: "bg-naira text-cream" },
    floatingBottom: { text: "Any Nigerian bank", tone: "bg-white text-ink" },
    portalOrigin: { x: "70%", y: "66%" },
    revealRange: null,
    exitRange: [0.16, 0.34],
    textRange: [-0.1, 0.0, 0.17, 0.27],
  },
  {
    id: "riders",
    index: "02",
    label: "Riders",
    headline: "A rider picks up fast.",
    body: "See the exact price before you tap confirm. Match with a verified rider nearby and watch the route live to your gate.",
    stat: "Fixed fare",
    statLabel: "What you see is what you pay",
    image: riderImg,
    alt: "Smiling Nigerian delivery rider on a yellow scooter speeding past a Lagos skyline and palm trees",
    surface: "#FCD7BC",
    accentIcon: MapPin,
    floatingTop: { text: "Lekki → Ikeja live", tone: "bg-sun text-ink" },
    floatingBottom: { text: "Verified riders", tone: "bg-white text-ink" },
    portalOrigin: { x: "70%", y: "66%" },
    revealRange: [0.16, 0.34],
    exitRange: [0.47, 0.65],
    textRange: [0.22, 0.32, 0.48, 0.58],
  },
  {
    id: "cashback",
    index: "03",
    label: "Cashback",
    headline: "Drop-off done. Coins land.",
    body: "No promo codes to remember. The second your trip or order wraps up, Vevgo Coins land right inside your wallet.",
    stat: "+250 Coins",
    statLabel: "Dropped automatically",
    image: cashbackImg,
    alt: "Smiling Nigerian man receiving a hot food bag and parcel at his doorstep while gold coins burst upward",
    surface: "#CCFDE0",
    accentIcon: Coins,
    floatingTop: { text: "Coins added", tone: "bg-[#FFD43B] text-ink" },
    floatingBottom: { text: "Photo proof", tone: "bg-white text-ink" },
    portalOrigin: { x: "30%", y: "48%" },
    revealRange: [0.47, 0.65],
    exitRange: [0.77, 0.94],
    textRange: [0.53, 0.63, 0.78, 0.87],
  },
  {
    id: "spend",
    index: "04",
    label: "Spend",
    headline: "Spend them like cash.",
    body: "Put your coins toward airtime, data bundles, electricity units, or a discount on Friday night jollof.",
    stat: "All 8 services",
    statLabel: "One shared wallet",
    image: spendImg,
    alt: "Stack of gold coins radiating energy arcs toward jollof rice, a taxi cab, electricity plug, and Wi-Fi wave",
    surface: "#D4EEFF",
    accentIcon: Zap,
    floatingTop: { text: "Instant bill token", tone: "bg-emerald text-cream" },
    floatingBottom: { text: "Food · Rides · Bills", tone: "bg-sun text-ink" },
    portalOrigin: { x: "78%", y: "42%" },
    revealRange: [0.77, 0.94],
    exitRange: null,
    textRange: [0.83, 0.92, 1.15, 1.25],
  },
];

const targetStopFractions = [0.04, 0.4, 0.71, 0.98];

/* Full-bleed expanding pastel circle behind the stage, linked directly to scroll */
function BackgroundPortalWave({
  chapter,
  progress,
  reduce,
}: {
  chapter: Chapter;
  progress: MotionValue<number>;
  reduce: boolean | null;
}) {
  const [start, end] = chapter.revealRange ?? [0, 0.01];
  const radius = useTransform(progress, [start, end], [0, 155]);
  const clipPath = useMotionTemplate`circle(${radius}% at ${chapter.portalOrigin.x} ${chapter.portalOrigin.y})`;

  if (reduce || !chapter.revealRange) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        backgroundColor: chapter.surface,
        clipPath,
        willChange: "clip-path",
      }}
      className="pointer-events-none absolute inset-0"
    />
  );
}

/* Depth-stacked artwork layer with continuous circular portal bloom + counter-scale zoom */
function PortalArtworkLayer({
  chapter,
  index,
  progress,
  reduce,
  activeIndex,
}: {
  chapter: Chapter;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
  activeIndex: number;
}) {
  const [revStart, revEnd] = chapter.revealRange ?? [-1, -0.5];
  const [exStart, exEnd] = chapter.exitRange ?? [2, 2.5];

  // Continuous portal iris opening from the focal object of the previous illustration
  const clipRadius = useTransform(progress, [revStart, revEnd], [0, 155]);
  const clipPath = useMotionTemplate`circle(${clipRadius}% at ${chapter.portalOrigin.x} ${chapter.portalOrigin.y})`;

  // Incoming settles from zoomed-in (1.16 -> 1.0) while outgoing pushes forward gently (1.0 -> 1.12)
  const incomingScale = useTransform(progress, [revStart, revEnd], [1.16, 1]);
  const outgoingScale = useTransform(progress, [exStart, exEnd], [1, 1.12]);
  const combinedScale = useTransform(() => {
    if (reduce) return 1;
    if (chapter.revealRange && progress.get() < revEnd) {
      return incomingScale.get();
    }
    return outgoingScale.get();
  });

  // Subtle counter-rotation settles cleanly as portal locks in
  const layerRotate = useTransform(progress, [revStart, revEnd], [index % 2 === 0 ? -3.5 : 3.5, 0]);

  // Brief glowing ring pulses along the opening edge right as this portal blooms
  const ringOpacity = useTransform(
    progress,
    [revStart, revStart + 0.03, revEnd - 0.02, revEnd],
    [0, 1, 1, 0],
  );
  const ringScale = useTransform(progress, [revStart, revEnd], [0.1, 2.3]);

  // Fallback instant switch for reduced motion users
  if (reduce) {
    return (
      <div
        style={{
          backgroundColor: chapter.surface,
          opacity: activeIndex === index ? 1 : 0,
        }}
        className="absolute inset-0 transition-opacity duration-200"
      >
        <img
          src={chapter.image}
          alt={chapter.alt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <motion.div
      style={{
        backgroundColor: chapter.surface,
        clipPath: chapter.revealRange ? clipPath : undefined,
        zIndex: index + 1,
        willChange: "clip-path",
      }}
      className="absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={{
          scale: combinedScale,
          rotate: chapter.revealRange ? layerRotate : 0,
          transformOrigin: `${chapter.portalOrigin.x} ${chapter.portalOrigin.y}`,
          willChange: "transform",
        }}
        className="relative h-full w-full"
      >
        <img
          src={chapter.image}
          alt={chapter.alt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />

        {/* Subtle alive ambient motion strictly inside the currently dominant scene */}
        {activeIndex === index && <SceneAmbientAccent step={index} />}
      </motion.div>

      {/* Expanding crisp ink/gold iris rim visible strictly during the portal bloom */}
      {chapter.revealRange && (
        <motion.span
          aria-hidden="true"
          style={{
            left: chapter.portalOrigin.x,
            top: chapter.portalOrigin.y,
            opacity: ringOpacity,
            scale: ringScale,
            borderColor: index === 1 ? "#0C513F" : index === 2 ? "#FFD43B" : "#00A859",
          }}
          className="pointer-events-none absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px]"
        />
      )}
    </motion.div>
  );
}

/* Lightweight ambient accents riding inside each illustration */
function SceneAmbientAccent({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[
          { left: "63%", top: "20%", delay: 0 },
          { left: "79%", top: "13%", delay: 0.5 },
        ].map((c, i) => (
          <motion.span
            key={i}
            style={{ left: c.left, top: c.top }}
            animate={{ y: [0, -14, 0], scale: [0.92, 1.12, 0.92] }}
            transition={{ duration: 2.3, delay: c.delay, repeat: Infinity, ease: "easeInOut" }}
            className="absolute grid h-7 w-7 place-items-center rounded-full border-2 border-ink bg-[#FFD43B] text-ink shadow-[2px_2px_0_#141414]"
          >
            <span className="font-display text-xs font-extrabold">₦</span>
          </motion.span>
        ))}
      </div>
    );
  }

  if (step === 1) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { top: "22%", w: "w-16", color: "bg-emerald", delay: 0 },
          { top: "68%", w: "w-14", color: "bg-[#FFD43B]", delay: 0.45 },
        ].map((line, i) => (
          <motion.span
            key={i}
            style={{ top: line.top }}
            initial={{ x: "110%", opacity: 0 }}
            animate={{ x: "-140%", opacity: [0, 0.85, 0] }}
            transition={{ duration: 1.45, delay: line.delay, repeat: Infinity, ease: "linear" }}
            className={`absolute left-0 h-1.5 rounded-full ${line.w} ${line.color}`}
          />
        ))}
      </div>
    );
  }

  if (step === 2) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[
          { left: "71%", bottom: "18%", delay: 0 },
          { left: "83%", bottom: "26%", delay: 0.4 },
          { left: "60%", bottom: "30%", delay: 0.8 },
        ].map((s, i) => (
          <motion.span
            key={i}
            style={{ left: s.left, bottom: s.bottom }}
            animate={{ y: [0, -64], opacity: [0, 1, 0], scale: [0.65, 1.15, 0.5] }}
            transition={{ duration: 1.9, delay: s.delay, repeat: Infinity, ease: "easeOut" }}
            className="absolute text-emerald"
          >
            <Sparkles size={18} strokeWidth={2.5} />
          </motion.span>
        ))}
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <motion.span
        animate={{ scale: [0.85, 1.28], opacity: [0.45, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        className="h-44 w-44 rounded-full border-4 border-emerald sm:h-52 sm:w-52"
      />
    </div>
  );
}

/* Scroll-scrubbed headline block — glides continuously on wheel movement */
function ScrubbedChapterCopy({
  chapter,
  index,
  progress,
  reduce,
  activeIndex,
}: {
  chapter: Chapter;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
  activeIndex: number;
}) {
  const [inS, inE, outS, outE] = chapter.textRange;
  const opacity = useTransform(progress, [inS, inE, outS, outE], [0, 1, 1, 0]);
  const y = useTransform(progress, [inS, inE, outS, outE], [46, 0, 0, -46]);
  const scale = useTransform(progress, [inS, inE, outS, outE], [0.96, 1, 1, 0.96]);

  if (reduce) {
    if (activeIndex !== index) return null;
    return (
      <div className="max-w-lg">
        <h2
          className="font-display text-[1.95rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.65rem]"
          style={{ textWrap: "balance" }}
        >
          {chapter.headline}
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-ink/80 sm:mt-4 sm:text-base lg:mx-0 lg:text-lg">
          {chapter.body}
        </p>
        <div className="mt-6 hidden items-center gap-4 border-t-2 border-ink/15 pt-5 lg:flex">
          <div>
            <p className="font-display text-3xl font-extrabold tracking-[-0.035em] tabular-nums text-ink">
              {chapter.stat}
            </p>
            <p className="text-xs font-medium text-ink/65">{chapter.statLabel}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden={activeIndex !== index}
      style={{
        opacity,
        y,
        scale,
        pointerEvents: activeIndex === index ? "auto" : "none",
      }}
      className="col-start-1 row-start-1 max-w-lg will-change-transform"
    >
      <h2
        className="font-display text-[1.95rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.65rem]"
        style={{ textWrap: "balance" }}
      >
        {chapter.headline}
      </h2>
      <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-ink/80 sm:mt-4 sm:text-base lg:mx-0 lg:text-lg">
        {chapter.body}
      </p>

      <div className="mt-6 hidden items-center gap-4 border-t-2 border-ink/15 pt-5 lg:flex">
        <div>
          <p className="font-display text-3xl font-extrabold tracking-[-0.035em] tabular-nums text-ink">
            {index === 0 ? <TopUpCounter active={activeIndex === 0} /> : chapter.stat}
          </p>
          <p className="text-xs font-medium text-ink/65">{chapter.statLabel}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* Scroll-scrubbed floating corner badges */
function ScrubbedCalloutBadge({
  chapter,
  slot,
  progress,
  reduce,
}: {
  chapter: Chapter;
  slot: "top" | "bottom";
  progress: MotionValue<number>;
  reduce: boolean | null;
}) {
  const [inS, inE, outS, outE] = chapter.textRange;
  const opacity = useTransform(progress, [inS, inE, outS, outE], [0, 1, 1, 0]);
  const y = useTransform(
    progress,
    [inS, inE, outS, outE],
    slot === "top" ? [24, 0, -8, -28] : [-20, 0, 8, 28],
  );
  const scale = useTransform(progress, [inS, inE, outS, outE], [0.84, 1, 1, 0.84]);
  if (reduce) return null;
  const Icon = chapter.accentIcon;
  const cfg = slot === "top" ? chapter.floatingTop : chapter.floatingBottom;

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity, y, scale }}
      className={`pointer-events-none absolute z-30 hidden items-center gap-2 rounded-2xl border-2 border-ink px-4 py-2 font-display text-xs font-extrabold shadow-[4px_4px_0_#141414] sm:flex lg:text-sm ${
        slot === "top"
          ? "-left-1 -top-3 lg:-left-6 lg:top-6"
          : "-bottom-3 -right-1 lg:-right-5 lg:bottom-8"
      } ${cfg.tone}`}
    >
      {slot === "top" && <Icon size={15} strokeWidth={2.6} />}
      <span className="whitespace-nowrap">{cfg.text}</span>
    </motion.div>
  );
}

function TopUpCounter({ active }: { active: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const duration = 950;
    let frame = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - p) ** 3;
      setVal(Math.round(eased * 25000));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return <>₦{val.toLocaleString("en-NG")}</>;
}

export function Loop() {
  const reduce = useReducedMotion();
  const runwayRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Silk-smooth spring scrubbing coupled tightly to user scroll wheel / touch
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0005,
  });

  // Subtle living frame depth tilt that breathes directly with scroll progression
  const stageRotate = useTransform(smooth, [0, 0.25, 0.5, 0.75, 1], [-1.2, 1.4, -1.2, 1.2, 0]);
  const stageY = useTransform(smooth, [0, 0.25, 0.5, 0.75, 1], [6, -6, 6, -6, 0]);

  // Bottom progress track, decorative rings & gliding rider marker
  const progressScale = useTransform(smooth, [0, 1], [0.02, 1]);
  const riderTrackLeft = useTransform(smooth, [0, 1], ["2%", "98%"]);
  const ringRotateA = useTransform(smooth, [0, 1], [0, 90]);
  const ringRotateB = useTransform(smooth, [0, 1], [0, -75]);

  useMotionValueEvent(smooth, "change", (v) => {
    const next = v < 0.25 ? 0 : v < 0.56 ? 1 : v < 0.85 ? 2 : 3;
    setActiveIndex(next);
  });

  const jumpToChapter = (index: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = sectionTop + Math.max(0, scrollable) * targetStopFractions[index];
    window.scrollTo({ top: targetY, behavior: reduce ? "auto" : "smooth" });
  };

  const current = chapters[activeIndex];

  return (
    <section
      ref={runwayRef}
      id="how"
      aria-label="How Vevgo works"
      className="relative h-[480vh] w-full scroll-mt-[-6.5rem] border-y-2 border-ink"
    >
      {/* Full-viewport pinned canvas with expanding background color portals */}
      <div
        style={{ backgroundColor: chapters[0].surface }}
        className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden px-4 pb-5 pt-20 sm:px-6 md:pb-8 md:pt-24 lg:px-10"
      >
        {/* Expanding Full-Viewport Pastel Portal Waves */}
        {chapters.slice(1).map((chapter) => (
          <BackgroundPortalWave
            key={`bg-${chapter.id}`}
            chapter={chapter}
            progress={smooth}
            reduce={reduce}
          />
        ))}

        {/* Soft geometric rings strictly in Vevgo's flat language */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={reduce ? undefined : { rotate: ringRotateA }}
            className="absolute -right-28 -top-28 h-80 w-80 rounded-full border-2 border-ink/10 bg-white/25 md:h-[30rem] md:w-[30rem]"
          />
          <motion.div
            style={reduce ? undefined : { rotate: ringRotateB }}
            className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full border-2 border-ink/10 bg-white/20 md:h-[28rem] md:w-[28rem]"
          />
        </div>

        {/* Center Hero Split: Scrubbed Editorial Copy + Continuous Portal Vector Canvas */}
        <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-5 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          {/* LEFT: Scrubbed Copy Stack (no abrupt swap — glides seamlessly on scroll) */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="flex items-center gap-2 text-xs font-semibold text-ink/75 sm:text-sm">
              <span className="font-display font-extrabold text-emerald">How Vevgo works</span>
              <span aria-hidden="true">·</span>
              <span className="font-display font-extrabold tabular-nums text-ink">
                {current.index} / 04
              </span>
            </div>

            <div className="mt-2.5 grid w-full sm:mt-4">
              {chapters.map((chapter, idx) => (
                <ScrubbedChapterCopy
                  key={chapter.id}
                  chapter={chapter}
                  index={idx}
                  progress={smooth}
                  reduce={reduce}
                  activeIndex={activeIndex}
                />
              ))}
            </div>

            {/* Primary Step Action (Desktop) */}
            <div className="mt-6 hidden lg:flex">
              {activeIndex < chapters.length - 1 ? (
                <button
                  type="button"
                  onClick={() => jumpToChapter(activeIndex + 1)}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-5 py-2.5 font-display text-sm font-extrabold tracking-[-0.02em] shadow-[4px_4px_0_#141414] transition-transform hover:-translate-y-0.5"
                >
                  <span>Next: {chapters[activeIndex + 1].label}</span>
                  <ChevronDown size={16} strokeWidth={2.8} />
                </button>
              ) : (
                <a
                  href="#trust"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-emerald px-5 py-2.5 font-display text-sm font-extrabold tracking-[-0.02em] text-cream shadow-[4px_4px_0_#141414] transition-transform hover:-translate-y-0.5"
                >
                  <span>Explore launch zones</span>
                  <ArrowDown size={16} strokeWidth={2.8} />
                </a>
              )}
            </div>
          </div>

          {/* RIGHT: Depth-Stacked Continuous Portal Illustration Stage */}
          <div className="relative flex w-full items-center justify-center">
            {chapters.map((chapter) => (
              <ScrubbedCalloutBadge
                key={`top-${chapter.id}`}
                chapter={chapter}
                slot="top"
                progress={smooth}
                reduce={reduce}
              />
            ))}
            {chapters.map((chapter) => (
              <ScrubbedCalloutBadge
                key={`bot-${chapter.id}`}
                chapter={chapter}
                slot="bottom"
                progress={smooth}
                reduce={reduce}
              />
            ))}

            <motion.div
              style={
                reduce
                  ? undefined
                  : { rotate: stageRotate, y: stageY, willChange: "transform" }
              }
              className="relative aspect-[4/3] w-full max-w-[520px] overflow-hidden rounded-[2rem] border-[3px] border-ink shadow-[8px_8px_0_#141414] sm:rounded-[2.5rem] sm:shadow-[11px_11px_0_#141414] lg:max-w-[640px]"
            >
              {chapters.map((chapter, idx) => (
                <PortalArtworkLayer
                  key={chapter.id}
                  chapter={chapter}
                  index={idx}
                  progress={smooth}
                  reduce={reduce}
                  activeIndex={activeIndex}
                />
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Journey Navigation Rail with Gliding Rider Indicator */}
        <div className="relative z-10 mx-auto w-full max-w-6xl pt-3">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <nav
              aria-label="How Vevgo works steps"
              className="flex w-full items-center justify-center gap-1.5 sm:w-auto sm:gap-2"
            >
              {chapters.map((chapter, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    aria-current={active ? "step" : undefined}
                    className={`relative flex shrink-0 items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1.5 font-display text-xs font-extrabold whitespace-nowrap transition-transform hover:-translate-y-0.5 sm:px-4 sm:py-2 ${
                      active
                        ? "bg-ink text-cream shadow-[2px_2px_0_#00A859]"
                        : "bg-cream/85 text-ink hover:bg-white"
                    }`}
                  >
                    <span className="tabular-nums opacity-75">{chapter.index}</span>
                    <span className={active ? "inline" : "hidden sm:inline"}>{chapter.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Progress Track with Gliding Mini Rider Badge */}
            <div className="flex w-full max-w-[260px] items-center gap-3 sm:w-64">
              <div className="relative h-3 flex-1 rounded-full border-2 border-ink bg-white">
                <motion.div
                  aria-hidden="true"
                  className="h-full w-full origin-left rounded-full bg-naira"
                  style={
                    reduce
                      ? { scaleX: (activeIndex + 1) / chapters.length }
                      : { scaleX: progressScale }
                  }
                />
                <motion.span
                  aria-hidden="true"
                  style={
                    reduce
                      ? { left: `${((activeIndex + 1) / chapters.length) * 100}%` }
                      : { left: riderTrackLeft }
                  }
                  className="absolute top-1/2 grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-[#FFD43B] text-ink shadow-[1px_1px_0_#141414]"
                >
                  <Bike size={12} strokeWidth={2.8} />
                </motion.span>
              </div>
              <span className="shrink-0 font-display text-[11px] font-extrabold tabular-nums text-ink/75 whitespace-nowrap">
                {current.index}/04
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
