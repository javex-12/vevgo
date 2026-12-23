import { motion, useReducedMotion } from "framer-motion";
import { services } from "../data/content";
import { HomeArt, RewardsArt } from "./illustrations";

const spring = { type: "spring" as const, stiffness: 360, damping: 24, mass: 0.7 };

const hasNanoBanana = new Set(["ride", "food", "grocery", "parcel", "bills", "wallet"]);

export function Bento() {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="overflow-x-clip px-4 py-14 md:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            8 services. One super app.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/80 sm:mt-4 sm:text-lg">
            Everything you order, pay for, or send in a day — right here, clearly priced, and delivered fast.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-6">
          {services.map((service) => {
            const isRewards = service.id === "rewards";
            return (
              <motion.article
                id={`service-card-${service.id}`}
                key={service.id}
                initial="rest"
                whileHover={reduce ? undefined : "hover"}
                animate="rest"
                variants={{
                  rest: { y: 0 },
                  hover: { y: -5 },
                }}
                transition={spring}
                className={`${service.surface} ${service.span} relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-ink p-5 shadow-[4px_4px_0_#141414] ${
                  isRewards ? "lg:flex-row lg:items-center lg:gap-8" : ""
                }`}
              >
                <div className={isRewards ? "max-w-lg" : ""}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="rounded-full border-2 border-ink bg-cream px-3 py-1 font-display text-xs font-extrabold tracking-[-0.02em]">
                      {service.kicker}
                    </p>
                    <span className="rotate-2 rounded-full border-2 border-ink bg-white px-3 py-1 font-display text-xs font-extrabold tracking-[-0.02em] shadow-[2px_2px_0_#141414]">
                      {service.accent}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] sm:text-[1.75rem]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ink/80 sm:text-base">
                    {service.body}
                  </p>
                </div>

                <motion.div
                  variants={{
                    rest: { rotate: 0, scale: 1 },
                    hover: { rotate: -1.5, scale: 1.05 },
                  }}
                  transition={spring}
                  className={`mt-5 flex items-center justify-center ${
                    isRewards ? "w-full shrink-0 lg:mt-0 lg:w-72" : "w-full"
                  }`}
                >
                  {hasNanoBanana.has(service.id) ? (
                    <motion.img
                      src={service.image}
                      alt={`${service.kicker} illustration`}
                      animate={reduce ? undefined : { y: [0, -5, 0] }}
                      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                      className={`w-full rounded-2xl object-contain ${
                        service.id === "ride"
                          ? "h-56 sm:h-64 lg:h-72"
                          : "h-48 sm:h-52"
                      }`}
                    />
                  ) : service.id === "home" ? (
                    <HomeArt className="h-44 w-full max-w-xs sm:h-48" />
                  ) : (
                    <RewardsArt className="h-44 w-full max-w-xs sm:h-48" />
                  )}
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
