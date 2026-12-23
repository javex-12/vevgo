import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { partnerTabs, ROLE_EVENT, type Role } from "../data/content";
import { PressButton } from "./Pressable";

const partnerImages: Record<Role, { src: string; badge: string }> = {
  user: { src: "/illustrations/wallet.jpg", badge: "1 wallet for all 8" },
  driver: { src: "/illustrations/ride.jpg", badge: "Fast payouts" },
  vendor: { src: "/illustrations/food.jpg", badge: "Grow your orders" },
};

export function Partners() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Role>("user");
  const active = partnerTabs.find((item) => item.id === tab) ?? partnerTabs[0];
  const img = partnerImages[active.id];

  function join(role: Role) {
    window.dispatchEvent(new CustomEvent(ROLE_EVENT, { detail: role }));
    document.getElementById("waitlist")?.scrollIntoView();
  }

  return (
    <section id="partners" className="overflow-x-clip px-4 py-14 md:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              Built for customers, riders &amp; stores.
            </h2>
          </div>
          <div
            role="tablist"
            aria-label="Who Vevgo is for"
            className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border-2 border-ink bg-white p-1 shadow-[4px_4px_0_#141414]"
          >
            {partnerTabs.map((item) => {
              const selected = item.id === tab;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setTab(item.id)}
                  className="relative shrink-0 rounded-full px-3.5 py-2 font-display text-xs font-extrabold tracking-[-0.02em] sm:px-4 sm:text-sm"
                >
                  {selected ? (
                    <motion.span
                      layoutId="partner-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 460, damping: 34 }}
                    />
                  ) : null}
                  <span className={`relative z-10 whitespace-nowrap ${selected ? "text-cream" : "text-ink"}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className={`mt-6 grid gap-6 rounded-[2rem] border-2 border-ink p-4 shadow-[4px_4px_0_#141414] sm:p-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center ${active.surface}`}
          >
            <div className="flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                  {active.headline}
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed sm:text-lg">{active.lede}</p>
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {active.points.map((point) => (
                    <li key={point.stat} className="rounded-2xl border-2 border-ink bg-white p-3.5 shadow-[2px_2px_0_#141414]">
                      <p className="font-display text-base font-extrabold tracking-[-0.02em] sm:text-lg">
                        {point.stat}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink/75 sm:text-sm">
                        {point.label}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <PressButton className="w-full sm:w-fit" onClick={() => join(active.id)}>
                {active.cta}
              </PressButton>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <motion.img
                src={img.src}
                alt={`${active.label} illustration`}
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="h-56 w-full rounded-3xl border-2 border-ink object-contain bg-white/40 p-2 shadow-[4px_4px_0_#141414] sm:h-72"
              />
              <motion.span
                aria-hidden="true"
                animate={reduce ? undefined : { y: [0, -5, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-3 right-3 rounded-full border-2 border-ink bg-cream px-3 py-1 font-display text-xs font-extrabold shadow-[2px_2px_0_#141414]"
              >
                {img.badge}
              </motion.span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
