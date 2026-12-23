import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { badges, cities } from "../data/content";
import { Dropdown } from "./Dropdown";

export function Trust() {
  const reduce = useReducedMotion();
  const [cityId, setCityId] = useState(cities[0].id);
  const city = cities.find((item) => item.id === cityId) ?? cities[0];
  const loop = [...badges, ...badges];

  const cityOptions = cities.map((item) => ({
    value: item.id,
    label: item.name,
    hint: item.area,
    badge: item.eta,
    dotColor: item.id === cityId ? "#00A859" : "#FFD43B",
  }));

  return (
    <section id="trust" className="overflow-x-clip py-14 md:py-20">
      <div className="px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            First stops on the map.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/80 sm:mt-4 sm:text-lg">
            We are opening street by street across Lagos and Abuja so every delivery arrives quick and warm. Pick a neighbourhood for estimated arrival windows.
          </p>
        </div>
      </div>

      <div className="marquee mt-8 border-y-2 border-ink bg-emerald py-3.5 text-cream sm:py-4">
        <div className="marquee-track flex w-max gap-3 px-3">
          {loop.map((badge, index) => (
            <span
              key={`${badge}-${index}`}
              className="inline-flex items-center rounded-full border-2 border-cream bg-emerald px-4 py-1.5 font-display text-xs font-extrabold tracking-[-0.02em] whitespace-nowrap sm:py-2 sm:text-sm"
              aria-hidden={index >= badges.length}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-6xl gap-4 px-4 md:mt-10 md:px-6 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Mobile/tablet dropdown selector for effortless tapping */}
        <div className="lg:hidden">
          <Dropdown
            id="trust-city-dropdown"
            label="Pick your neighborhood"
            value={cityId}
            options={cityOptions}
            onChange={setCityId}
          />
        </div>

        <div className="relative hidden min-h-[420px] overflow-hidden rounded-[2rem] border-2 border-ink bg-sky shadow-[4px_4px_0_#141414] sm:block">
          <svg viewBox="0 0 640 460" className="h-full w-full" role="img" aria-label="Stylized Lagos and Abuja launch map">
            <rect width="640" height="460" fill="#DCF0FF" />
            <path
              d="M40 300c40-20 70-80 120-90 40-8 70 20 120 10 50-10 60-70 110-80 70-14 90 40 150 30 40-8 70 20 70 50 0 40-40 50-30 90-20 50-80 40-120 70-40 28-90 10-140 20-60 12-90-20-140-10-40 8-90 20-140-10-20-14-30-40-30-80Z"
              fill="#9FD7C6"
            />
            <path d="M180 210c30 10 40 40 20 70-30 10-70-10-80-40 0-20 30-36 60-30Z" fill="#7EC8E3" />
            <path d="M300 180c50 8 80 30 70 70-20 20-70 10-100-10-10-30 0-64 30-60Z" fill="#7EC8E3" />
          </svg>
          <div className="absolute inset-0" role="radiogroup" aria-label="Launch neighborhoods">
            {cities.map((item) => {
              const selected = item.id === cityId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setCityId(item.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-105"
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                >
                  <span
                    className={`block rounded-full border-2 border-ink px-3 py-1 font-display text-xs font-extrabold tracking-[-0.02em] whitespace-nowrap shadow-[2px_2px_0_#141414] ${
                      selected ? "bg-ink text-cream" : "bg-cream text-ink hover:bg-sun"
                    }`}
                  >
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.article
          key={city.id}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="flex flex-col justify-between rounded-[2rem] border-2 border-ink bg-sun p-5 shadow-[4px_4px_0_#141414] sm:p-6"
          aria-live="polite"
        >
          <div>
            <p className="font-display text-xs font-extrabold tracking-[-0.02em] text-emerald sm:text-sm">
              Target arrival
            </p>
            <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              {city.name}
            </h3>
            <p className="mt-1 text-sm text-ink/75 sm:text-base">{city.area}</p>
            <p className="mt-5 font-display text-4xl font-extrabold tracking-[-0.03em] sm:mt-6 sm:text-5xl">
              {city.eta}
            </p>
            <p className="mt-1 text-xs text-ink/70 sm:text-sm">
              Typical window once your neighbourhood opens.
            </p>
          </div>
          <p className="mt-5 rounded-2xl border-2 border-ink bg-white p-4 text-sm leading-relaxed sm:mt-6 sm:text-base">
            {city.perk}
          </p>
        </motion.article>
      </div>
    </section>
  );
}
