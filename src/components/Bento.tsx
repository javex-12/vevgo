import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services } from "../data/content";
import groceryImg from "../assets/images/vevgo_svc_grocery_1798015016770.jpg";
import parcelImg from "../assets/images/vevgo_svc_parcel_1798015017471.jpg";
import billsImg from "../assets/images/vevgo_svc_bills_1798015018828.jpg";
import homeImg from "../assets/images/vevgo_svc_home_1798015016136.jpg";
import rewardsImg from "../assets/images/vevgo_svc_rewards_1798015016071.jpg";

// Every single one of the 8 services now uses crisp high-craft flat vector editorial art
const serviceArtMap: Record<string, string> = {
  ride: "/illustrations/ride.jpg",
  food: "/illustrations/food.jpg",
  grocery: groceryImg,
  parcel: parcelImg,
  bills: billsImg,
  wallet: "/illustrations/wallet.jpg",
  home: homeImg,
  rewards: rewardsImg,
};

const cardBgHex: Record<string, string> = {
  ride: "#FFF2C6",
  food: "#FFE2D1",
  grocery: "#D9F7E6",
  parcel: "#DCF0FF",
  bills: "#FFFFFF",
  wallet: "#FFF2C6",
  home: "#FFE2D1",
  rewards: "#D9F7E6",
};

const shortLabels: Record<string, string> = {
  ride: "Rides",
  food: "Food",
  grocery: "Groceries",
  parcel: "Parcel",
  bills: "Bills",
  wallet: "Wallet",
  home: "Home",
  rewards: "Rewards",
};

function ServicePosterCard({
  service,
  index,
  desktop,
  reduce,
}: {
  service: (typeof services)[number];
  index: number;
  desktop?: boolean;
  reduce: boolean | null;
}) {
  const num = String(index + 1).padStart(2, "0");
  const art = serviceArtMap[service.id] ?? service.image;
  const imgBg = cardBgHex[service.id] ?? "#FFF9EB";

  return (
    <motion.article
      id={desktop ? `service-card-${service.id}` : `service-card-mobile-${service.id}`}
      whileHover={reduce ? undefined : { y: -8, rotate: index % 2 === 0 ? -1 : 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className={`${service.surface} relative flex shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] border-[3px] border-ink p-5 shadow-[7px_7px_0_#141414] sm:rounded-[2.35rem] sm:p-6 ${
        desktop
          ? "h-[min(64vh,500px)] w-[min(78vw,430px)] lg:w-[460px]"
          : "w-full"
      }`}
    >
      {/* Clean unboxed editorial header */}
      <div>
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-ink/75 sm:text-sm">
          <span className="font-display font-extrabold tabular-nums text-emerald">
            {num} / 08
          </span>
          <span aria-hidden="true" className="h-[2px] flex-1 bg-ink/15" />
          <span className="font-display font-extrabold tracking-[-0.02em] text-ink">
            {service.kicker}
          </span>
        </div>

        <h3
          className="mt-3 font-display text-2xl font-extrabold leading-[1.04] tracking-[-0.03em] text-ink sm:text-[1.95rem]"
          style={{ textWrap: "balance" }}
        >
          {service.title}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/80">
          {service.body}
        </p>
      </div>

      {/* Crisp flat vector art stage */}
      <div
        style={{ backgroundColor: imgBg }}
        className="relative mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-[1.4rem] border-2 border-ink"
      >
        <img
          src={art}
          alt={`${service.kicker} illustration`}
          referrerPolicy="no-referrer"
          className={`w-full object-contain ${
            desktop ? "h-full max-h-[250px]" : "h-52 sm:h-60"
          }`}
        />
      </div>

      {/* Bottom single-line detail footer */}
      <div className="mt-3 flex items-center justify-between gap-2 text-xs font-bold text-ink sm:text-sm">
        <span className="font-display font-extrabold tracking-[-0.02em]">
          {service.accent}
        </span>
        <a
          href="#waitlist"
          className="inline-flex items-center gap-1 font-display font-extrabold text-emerald transition-transform hover:translate-x-0.5"
        >
          <span>Get in early</span>
          <ArrowRight size={14} strokeWidth={2.8} />
        </a>
      </div>
    </motion.article>
  );
}

export function Bento() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0005,
  });

  // Scroll vertical -> glides all 8 giant poster cards horizontally across the viewport
  const xShift = useTransform(smooth, [0, 1], ["0%", "-69%"]);
  const progressFill = useTransform(smooth, [0, 1], [0.06, 1]);

  useMotionValueEvent(smooth, "change", (v) => {
    const idx = Math.min(services.length - 1, Math.max(0, Math.round(v * (services.length - 1))));
    setActiveIdx(idx);
  });

  const jumpToService = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const fraction = index / (services.length - 1);
    const targetY = sectionTop + Math.max(0, scrollable) * fraction;
    window.scrollTo({ top: targetY, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="services" aria-label="8 services" className="relative bg-cream">
      {/* DESKTOP: Out-of-the-box Horizontal Scroll-Scrubbed Billboard Showcase */}
      <div
        ref={trackRef}
        className="relative hidden lg:block lg:h-[360vh]"
      >
        <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden px-6 pb-8 pt-24">
          {/* Header Row with Live Counter */}
          <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.035em] text-ink xl:text-5xl">
                Eight daily runs. One app.
              </h2>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-ink/75">
                Everything you book, buy, or send between sunrise and midnight, priced clearly before you pay.
              </p>
            </div>

            <div className="shrink-0 text-right">
              <p className="font-display text-4xl font-extrabold leading-none tracking-[-0.04em] tabular-nums text-emerald">
                {String(activeIdx + 1).padStart(2, "0")}
                <span className="text-ink/30"> / 08</span>
              </p>
              <p className="mt-1 font-display text-xs font-extrabold text-ink/65">
                {services[activeIdx].kicker}
              </p>
            </div>
          </div>

          {/* Horizontal Kinetic Poster Track */}
          <div className="relative my-auto flex w-full items-center py-4 pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
            <motion.div
              style={reduce ? undefined : { x: xShift, willChange: "transform" }}
              className={`flex items-stretch gap-6 pr-24 ${reduce ? "overflow-x-auto no-scrollbar" : ""}`}
            >
              {services.map((service, index) => (
                <ServicePosterCard
                  key={service.id}
                  service={service}
                  index={index}
                  desktop
                  reduce={reduce}
                />
              ))}
            </motion.div>
          </div>

          {/* Quick-Jump Service Rail + Progress Track */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
            <nav aria-label="Jump to service" className="flex flex-wrap items-center gap-1.5">
              {services.map((service, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => jumpToService(idx)}
                    aria-current={active ? "step" : undefined}
                    className={`rounded-full border-2 border-ink px-3 py-1 font-display text-xs font-extrabold whitespace-nowrap transition-transform hover:-translate-y-0.5 ${
                      active
                        ? "bg-ink text-cream shadow-[2px_2px_0_#00A859]"
                        : "bg-white text-ink hover:bg-sun"
                    }`}
                  >
                    {shortLabels[service.id]}
                  </button>
                );
              })}
            </nav>

            <div className="h-3 w-48 shrink-0 overflow-hidden rounded-full border-2 border-ink bg-white">
              <motion.div
                aria-hidden="true"
                className="h-full w-full origin-left bg-emerald"
                style={
                  reduce
                    ? { scaleX: (activeIdx + 1) / services.length }
                    : { scaleX: progressFill }
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET: Tactile Sticky-Stacked Card Deck */}
      <div className="px-4 py-14 sm:px-6 lg:hidden">
        <div className="mx-auto max-w-xl">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-5xl">
              Eight daily runs. One app.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/80">
              Every daily errand, clearly priced before you pay.
            </p>
          </div>

          <div className="flex flex-col gap-6 pb-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="sticky"
                style={{ top: `${5.5 + Math.min(index, 4) * 0.45}rem`, zIndex: index + 1 }}
              >
                <ServicePosterCard service={service} index={index} reduce={reduce} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
