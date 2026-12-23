import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, CheckCircle2, MapPin } from "lucide-react";
import { loopSteps } from "../data/content";

const stages = [
  {
    stop: "Lekki Phase 1",
    title: "Wallet funded",
    line: "₦25,000 ready to use across all 8 services.",
    chip: "Step 1 · Lekki",
    bg: "bg-sun",
    img: "/illustrations/wallet.jpg",
  },
  {
    stop: "Yaba",
    title: "Order picked up",
    line: "Your jollof rice is hot, packed, and flying past Yaba.",
    chip: "Step 2 · Yaba",
    bg: "bg-peach",
    img: "/illustrations/food.jpg",
  },
  {
    stop: "Ikeja",
    title: "Arrived & coins earned",
    line: "Delivery complete in Ikeja. Cashback coins drop instantly.",
    chip: "Step 3 · Ikeja",
    bg: "bg-mint",
    img: "/illustrations/parcel.jpg",
  },
  {
    stop: "All of Lagos",
    title: "Ready for your street",
    line: "Use your coins on airtime, data, or your very next ride.",
    chip: "Step 4 · Complete",
    bg: "bg-sky",
    img: "/illustrations/bills.jpg",
  },
];

export function Loop() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStop, setActiveStop] = useState(0);
  const [manualStep, setManualStep] = useState<number | null>(null);

  // Tall sticky runway: the track stays pinned in view from start to finish
  // so the user watches the rider go Lekki -> Yaba -> Ikeja -> arrival transition!
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Rider travels all the way across the road from 5% (Lekki) to 95% (Ikeja)
  // within the first 78% of the sticky scroll runway.
  const riderLeft = useTransform(smooth, [0, 0.78], ["5%", "95%"]);
  const routeFill = useTransform(smooth, [0, 0.78], [0, 1]);
  const riderTilt = useTransform(smooth, [0, 0.15, 0.72, 0.8], [0, -6, -6, 0]);
  const wheelSpin = useTransform(smooth, [0, 0.78], [0, 720]);

  // Smooth arrival transition banner sweeps in from 76% -> 96%
  const bannerOpacity = useTransform(smooth, [0.76, 0.9], [0, 1]);
  const bannerScale = useTransform(smooth, [0.76, 0.92], [0.92, 1]);
  const bannerY = useTransform(smooth, [0.76, 0.92], [28, 0]);
  const cardDim = useTransform(smooth, [0.8, 0.98], [1, 0.94]);

  useMotionValueEvent(smooth, "change", (v) => {
    const next = v < 0.28 ? 0 : v < 0.56 ? 1 : v < 0.78 ? 2 : 3;
    setActiveStop(next);
    if (v > 0.04 && v < 0.98) {
      setManualStep(null);
    }
  });

  const step = manualStep ?? activeStop;
  const stage = stages[step];
  const passedYaba = activeStop >= 1;
  const reachedIkeja = activeStop >= 2;

  return (
    <section
      ref={sectionRef}
      id="how"
      className="relative px-4 py-12 md:px-6 md:py-16"
    >
      {/* Tall scroll runway keeps the track pinned while the rider completes the full trip */}
      <div className="relative mx-auto max-w-6xl lg:h-[260vh]">
        <div className="lg:sticky lg:top-24">
          <motion.div style={reduce ? undefined : { scale: cardDim }}>
            {/* Header + Rider Track Card */}
            <div className="rounded-[1.75rem] border-2 border-ink bg-white p-4 shadow-[6px_6px_0_#141414] sm:rounded-[2rem] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-extrabold leading-none tracking-[-0.03em] sm:text-4xl">
                    How Vevgo works.
                  </h2>
                  <p className="mt-1.5 text-xs font-medium text-ink/75 sm:text-sm">
                    {reachedIkeja
                      ? "Rider arrived in Ikeja! Keep scrolling to see our launch zones."
                      : "Keep scrolling to ride from Lekki to Ikeja."}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3.5 py-1.5 font-display text-xs font-extrabold tracking-[-0.02em] transition-colors ${
                    reachedIkeja ? "bg-naira text-ink" : "bg-sun text-ink"
                  }`}
                >
                  {reachedIkeja ? (
                    <CheckCircle2 size={14} strokeWidth={2.6} />
                  ) : (
                    <MapPin size={14} strokeWidth={2.6} />
                  )}
                  {reachedIkeja ? "Arrived · Ikeja ✓" : `${stage.stop}`}
                </span>
              </div>

              {/* Sticky-visible Route Track */}
              <div className="relative mt-6 overflow-hidden rounded-2xl border-2 border-ink bg-cream px-4 pb-10 pt-12 sm:px-8 sm:pb-11 sm:pt-14">
                {/* Road bar */}
                <div className="relative h-4 w-full rounded-full border-2 border-ink bg-white">
                  <motion.div
                    aria-hidden="true"
                    className="h-full w-full origin-left rounded-full bg-naira"
                    style={reduce ? { scaleX: 1 } : { scaleX: routeFill }}
                  />
                </div>

                {/* Road stops: Lekki -> Yaba -> Ikeja */}
                {[
                  { name: "Lekki", left: "5%", active: true },
                  { name: "Yaba", left: "50%", active: passedYaba },
                  { name: "Ikeja", left: "95%", active: reachedIkeja },
                ].map((stop) => (
                  <div
                    key={stop.name}
                    className="absolute top-[2.65rem] flex -translate-x-1/2 flex-col items-center sm:top-[3.15rem]"
                    style={{ left: stop.left }}
                  >
                    <motion.span
                      animate={
                        stop.active && !reduce
                          ? { scale: [1, 1.25, 1] }
                          : { scale: 1 }
                      }
                      transition={{ duration: 0.4 }}
                      className={`h-6 w-6 rounded-full border-2 border-ink shadow-[2px_2px_0_#141414] transition-colors ${
                        stop.active ? "bg-emerald" : "bg-sun"
                      }`}
                    />
                    <span className="mt-2 font-display text-xs font-extrabold tracking-[-0.02em] sm:text-sm">
                      {stop.name}
                    </span>
                  </div>
                ))}

                {/* Animated flat-vector Vevgo delivery bike */}
                <motion.div
                  aria-hidden="true"
                  className="absolute top-2 z-10 -translate-x-1/2 sm:top-3"
                  style={{
                    left: reduce ? "95%" : riderLeft,
                    rotate: reduce ? 0 : riderTilt,
                  }}
                >
                  <svg
                    viewBox="0 0 72 48"
                    className="h-11 w-16 drop-shadow-[2px_2px_0_#141414] sm:h-12 sm:w-[4.5rem]"
                    fill="none"
                  >
                    {/* Speed lines */}
                    <motion.g
                      animate={reduce ? undefined : { opacity: [0.3, 1, 0.3], x: [-2, 0, -2] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                    >
                      <rect x="0" y="20" width="8" height="3" rx="1.5" fill="#E25B2D" />
                      <rect x="2" y="26" width="6" height="3" rx="1.5" fill="#00A859" />
                    </motion.g>
                    {/* Green delivery box */}
                    <rect x="10" y="13" width="18" height="15" rx="4" fill="#00A859" />
                    <rect x="15" y="17" width="8" height="4" rx="2" fill="#FFF2C6" />
                    {/* Rider */}
                    <circle cx="38" cy="9" r="6" fill="#7D4427" />
                    <path d="M30 27c2-9 6-13 10-13s6 4 8 13H30Z" fill="#0C513F" />
                    <path d="M32 8c0-4 3-7 6-7 4 0 7 3 7 7H32Z" fill="#FFD43B" />
                    {/* Bike body */}
                    <path d="M16 28h34c6 0 10 4 10 8H16v-8Z" fill="#FFD43B" />
                    <rect x="49" y="16" width="5" height="14" rx="2.5" fill="#141414" />
                    {/* Spinning wheels */}
                    <motion.g
                      style={{
                        rotate: reduce ? 0 : wheelSpin,
                        transformOrigin: "23px 37px",
                      }}
                    >
                      <circle cx="23" cy="37" r="7.5" fill="#141414" />
                      <circle cx="23" cy="37" r="3" fill="#FFF9EB" />
                      <rect x="22" y="30" width="2" height="5" fill="#FFD43B" />
                    </motion.g>
                    <motion.g
                      style={{
                        rotate: reduce ? 0 : wheelSpin,
                        transformOrigin: "54px 37px",
                      }}
                    >
                      <circle cx="54" cy="37" r="7.5" fill="#141414" />
                      <circle cx="54" cy="37" r="3" fill="#FFF9EB" />
                      <rect x="53" y="30" width="2" height="5" fill="#FFD43B" />
                    </motion.g>
                  </svg>
                </motion.div>
              </div>
            </div>

            {/* Interactive Steps + Live Stage synced to the bike */}
            <div className="mt-4 grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
              <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1" aria-label="How Vevgo connects">
                {loopSteps.map((item, index) => {
                  const selected = index === step;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setManualStep(index)}
                        aria-pressed={selected}
                        className={`grid w-full grid-cols-[2.1rem_1fr] items-start gap-3 rounded-2xl border-2 border-ink p-3.5 text-left shadow-[3px_3px_0_#141414] transition-all hover:-translate-y-0.5 ${
                          selected ? "bg-mint" : "bg-white"
                        }`}
                      >
                        <span
                          className={`grid h-8 w-8 place-items-center rounded-full border-2 border-ink font-display text-sm font-extrabold ${
                            selected ? "bg-emerald text-cream" : "bg-cream text-ink"
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-base font-extrabold tracking-[-0.02em] sm:text-lg">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-ink/75 sm:text-sm">
                            {item.body}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={reduce ? false : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className={`flex flex-col justify-between rounded-[2rem] border-2 border-ink p-5 shadow-[6px_6px_0_#141414] ${stage.bg}`}
                >
                  <div>
                    <p className="inline-flex rounded-full border-2 border-ink bg-white px-3 py-1 font-display text-xs font-extrabold tracking-[-0.02em]">
                      {stage.chip}
                    </p>
                    <p className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                      {stage.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed sm:text-base">
                      {stage.line}
                    </p>
                  </div>
                  <img
                    src={stage.img}
                    alt={stage.title}
                    className="mt-4 h-44 w-full rounded-2xl border-2 border-ink bg-white/70 object-contain p-2 sm:h-52"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Cool arrival transition banner into the next section (#trust) */}
          <motion.div
            style={
              reduce
                ? undefined
                : { opacity: bannerOpacity, scale: bannerScale, y: bannerY }
            }
            className="mt-5 flex justify-center"
          >
            <a
              href="#trust"
              className="group inline-flex w-full items-center justify-between gap-4 rounded-3xl border-2 border-ink bg-emerald px-5 py-4 text-cream shadow-[5px_5px_0_#141414] transition-transform hover:-translate-y-0.5 sm:w-auto sm:rounded-full sm:px-7"
            >
              <span className="font-display text-sm font-extrabold tracking-[-0.02em] sm:text-base">
                Ikeja reached — see where we&apos;re launching next
              </span>
              <motion.span
                animate={reduce ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun text-ink"
              >
                <ArrowDown size={16} strokeWidth={2.8} />
              </motion.span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
