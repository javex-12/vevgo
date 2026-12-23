import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { services } from "../data/content";
import { NavMenu } from "./Dropdown";
import { PressButton } from "./Pressable";
import groceryImg from "../assets/images/vevgo_svc_grocery_1798015016770.jpg";
import parcelImg from "../assets/images/vevgo_svc_parcel_1798015017471.jpg";
import billsImg from "../assets/images/vevgo_svc_bills_1798015018828.jpg";
import homeImg from "../assets/images/vevgo_svc_home_1798015016136.jpg";
import rewardsImg from "../assets/images/vevgo_svc_rewards_1798015016071.jpg";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#partners", label: "Partners" },
  { href: "#trust", label: "Locations" },
];

const serviceThumbs: Record<string, string> = {
  grocery: groceryImg,
  parcel: parcelImg,
  bills: billsImg,
  home: homeImg,
  rewards: rewardsImg,
};

function ServiceThumb({ id, image }: { id: string; image: string }) {
  return (
    <img
      src={serviceThumbs[id] ?? image}
      alt=""
      referrerPolicy="no-referrer"
      className="h-9 w-9 shrink-0 rounded-xl border border-ink object-cover"
    />
  );
}

export function Navbar() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-4 md:top-5 md:px-6">
      <nav
        aria-label="Primary"
        className={`mx-auto w-full max-w-6xl border-2 border-ink bg-cream/92 shadow-[4px_4px_0_#141414] backdrop-blur-md transition-all ${
          open ? "rounded-3xl" : "rounded-full"
        } ${scrolled ? "bg-cream" : ""}`}
      >
        <div className="flex items-center justify-between gap-2 px-2.5 py-2 sm:px-3.5 md:px-4">
          {/* Official Vevgo Logo inside dark pill */}
          <a
            href="#top"
            className="flex shrink-0 items-center rounded-full border-2 border-ink bg-ink px-3.5 py-1.5 shadow-[2px_2px_0_#00A859] transition-transform hover:-translate-y-0.5"
            aria-label="Vevgo home"
          >
            <img
              src="/vevgo-logo-dark.png"
              alt="Vevgo"
              className="h-6 w-auto object-contain sm:h-7"
            />
          </a>

          <div className="hidden items-center gap-1 md:flex">
            <NavMenu label="Services">
              <div className="grid grid-cols-2 gap-1.5">
                {services.map((service) => (
                  <a
                    key={service.id}
                    href={`#service-card-${service.id}`}
                    role="menuitem"
                    className={`flex items-center gap-2.5 rounded-2xl border-2 border-ink p-2.5 transition-transform hover:-translate-y-0.5 ${service.surface}`}
                  >
                    <ServiceThumb id={service.id} image={service.image} />
                    <span className="min-w-0">
                      <span className="block truncate font-display text-xs font-extrabold tracking-[-0.02em] text-ink">
                        {service.kicker}
                      </span>
                      <span className="block truncate text-[11px] font-medium text-ink/70">
                        {service.accent}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </NavMenu>

            <ul className="flex items-center gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-full px-3 py-2 font-display text-[15px] font-extrabold tracking-[-0.02em] whitespace-nowrap hover:bg-sun"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <PressButton
              className="hidden px-4 py-2 text-sm sm:inline-flex md:px-5 md:py-2.5"
              onClick={() => {
                setOpen(false);
                document.getElementById("waitlist")?.scrollIntoView();
              }}
            >
              Save my spot
            </PressButton>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-nav"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t-2 border-ink md:hidden"
            >
              <div className="max-h-[75vh] overflow-y-auto px-3 py-3">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-2xl px-3 py-3 font-display text-lg font-extrabold tracking-[-0.02em] hover:bg-sun"
                >
                  <span>Services (8)</span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {mobileServicesOpen ? (
                  <div className="mb-2 grid grid-cols-1 gap-2 px-1 sm:grid-cols-2">
                    {services.map((service) => (
                      <a
                        key={service.id}
                        href={`#service-card-${service.id}`}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-2.5 rounded-2xl border-2 border-ink p-2.5 ${service.surface}`}
                      >
                        <ServiceThumb id={service.id} image={service.image} />
                        <span className="min-w-0">
                          <span className="block truncate font-display text-xs font-extrabold">
                            {service.kicker}
                          </span>
                          <span className="block truncate text-[11px] text-ink/70">
                            {service.accent}
                          </span>
                        </span>
                      </a>
                    ))}
                  </div>
                ) : null}

                <ul className="grid gap-1">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="block rounded-2xl px-3 py-3 font-display text-lg font-extrabold tracking-[-0.02em] hover:bg-sun"
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <PressButton
                  className="mt-3 w-full"
                  onClick={() => {
                    setOpen(false);
                    document.getElementById("waitlist")?.scrollIntoView();
                  }}
                >
                  Save my spot
                </PressButton>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </header>
  );
}
