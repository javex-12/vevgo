import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cities, perks, ROLE_EVENT, type Role } from "../data/content";
import { isValidContact, saveWaitlist } from "../lib/waitlist";
import { Dropdown } from "./Dropdown";
import { PressButton } from "./Pressable";

const roles: { id: Role; label: string }[] = [
  { id: "user", label: "Customer" },
  { id: "driver", label: "Rider / Driver" },
  { id: "vendor", label: "Food / Store" },
];

const confettiColors = ["#FFF2C6", "#D9F7E6", "#FFE2D1", "#DCF0FF", "#00A859", "#FFFFFF"];

type Errors = Partial<Record<"name" | "contact", string>>;

export function Waitlist() {
  const reduce = useReducedMotion();
  const [role, setRole] = useState<Role>("user");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [city, setCity] = useState(cities[0].id);
  const [dirty, setDirty] = useState<{ name: boolean; contact: boolean }>({ name: false, contact: false });
  const [done, setDone] = useState<{ name: string; role: Role } | null>(null);
  const [pending, setPending] = useState(false);

  const cityOptions = useMemo(
    () =>
      cities.map((item) => ({
        value: item.id,
        label: item.name,
        hint: item.area,
        badge: item.eta,
        dotColor: item.id === city ? "#00A859" : "#FFD43B",
      })),
    [city],
  );

  useEffect(() => {
    const onRole = (event: Event) => {
      const detail = (event as CustomEvent<Role>).detail;
      if (detail === "user" || detail === "driver" || detail === "vendor") {
        setRole(detail);
        setDone(null);
      }
    };
    window.addEventListener(ROLE_EVENT, onRole);
    return () => window.removeEventListener(ROLE_EVENT, onRole);
  }, []);

  const liveErrors = useMemo(() => validate(name, contact), [name, contact]);

  function show(field: keyof Errors) {
    return dirty[field] ? liveErrors[field] : undefined;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDirty({ name: true, contact: true });
    const next = validate(name, contact);
    if (next.name || next.contact) {
      const id = next.name ? "waitlist-name" : "waitlist-contact";
      document.getElementById(id)?.focus();
      return;
    }

    const form = event.currentTarget;
    const honeypot = new FormData(form).get("company");
    if (typeof honeypot === "string" && honeypot.trim()) {
      setDone({ name: name.trim(), role });
      return;
    }

    setPending(true);
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    saveWaitlist({ role, name: name.trim(), contact: contact.trim(), city });
    setPending(false);
    setDone({ name: name.trim(), role });
  }

  return (
    <section id="waitlist" className="relative z-20 overflow-x-clip px-4 py-14 md:px-6 md:py-20">
      <div className="relative mx-auto grid max-w-6xl rounded-[2rem] border-2 border-ink bg-emerald text-cream shadow-[6px_6px_0_#141414] lg:grid-cols-[0.9fr_1.1fr]">
        {done && !reduce ? <Confetti /> : null}
        <div className="rounded-t-[calc(2rem-2px)] p-6 sm:p-10 lg:rounded-l-[calc(2rem-2px)] lg:rounded-tr-none">
          <p className="inline-flex rounded-full border-2 border-cream px-3 py-1 font-display text-xs font-extrabold tracking-[-0.02em] sm:text-sm">
            First 5,000 invites
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-5xl">
            Save your spot before launch day.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-cream/85 sm:text-lg">
            We open in Lekki, VI, Ikeja, Yaba, Surulere, and Abuja first. Early names get first access plus launch credit on day one.
          </p>
          <ul className="mt-6 grid gap-3">
            {perks.map((perk) => (
              <li key={perk.title} className="rounded-2xl border-2 border-cream/35 bg-emerald px-4 py-3">
                <p className="font-display text-base font-extrabold tracking-[-0.02em] sm:text-lg">{perk.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-cream/80 sm:text-sm">{perk.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rounded-b-[calc(2rem-2px)] bg-cream p-6 text-ink sm:p-10 lg:rounded-r-[calc(2rem-2px)] lg:rounded-bl-none">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="success"
                initial={reduce ? false : { opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
                role="status"
                className="flex h-full min-h-[340px] flex-col justify-center"
              >
                <p className="font-display text-sm font-extrabold tracking-[-0.02em] text-emerald">
                  Spot saved.
                </p>
                <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                  Good to have you, {done.name.split(" ")[0]}.
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed sm:text-lg">
                  {done.role === "driver"
                    ? "Our rider team will drop you a note as soon as onboarding opens in your area."
                    : done.role === "vendor"
                      ? "Our partner team will reach out next to get your menu or store ready for day one."
                      : "You will hear from us first the moment Vevgo goes live on your street."}
                </p>
                <PressButton
                  className="mt-6 w-fit"
                  tone="ink"
                  onClick={() => {
                    setDone(null);
                    setName("");
                    setContact("");
                    setDirty({ name: false, contact: false });
                  }}
                >
                  Add another person
                </PressButton>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} noValidate className="grid gap-4">
                <fieldset>
                  <legend className="font-display text-sm font-extrabold tracking-[-0.02em]">
                    I am joining as a
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Role">
                    {roles.map((item) => {
                      const selected = role === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setRole(item.id)}
                          className={`relative rounded-full border-2 border-ink px-4 py-2 font-display text-xs font-extrabold tracking-[-0.02em] sm:text-sm ${
                            selected ? "text-cream" : "bg-white text-ink hover:bg-sun"
                          }`}
                        >
                          {selected ? (
                            <motion.span
                              layoutId="waitlist-role-pill"
                              className="absolute inset-0 rounded-full bg-ink"
                              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 460, damping: 32 }}
                            />
                          ) : null}
                          <span className="relative z-10">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="grid gap-1.5 text-sm" htmlFor="waitlist-name">
                  <span className="font-display font-extrabold tracking-[-0.02em]">Full name</span>
                  <input
                    id="waitlist-name"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    onBlur={() => setDirty((state) => ({ ...state, name: true }))}
                    aria-invalid={Boolean(show("name"))}
                    aria-describedby={show("name") ? "waitlist-name-error" : undefined}
                    className="rounded-2xl border-2 border-ink bg-white px-4 py-3 text-base shadow-[3px_3px_0_#141414] outline-none focus:bg-sun/30"
                    placeholder="Adaeze Okonkwo"
                  />
                  {show("name") ? (
                    <span id="waitlist-name-error" className="text-sm font-medium text-red-800">
                      {show("name")}
                    </span>
                  ) : null}
                </label>

                <label className="grid gap-1.5 text-sm" htmlFor="waitlist-contact">
                  <span className="font-display font-extrabold tracking-[-0.02em]">Email or WhatsApp number</span>
                  <input
                    id="waitlist-contact"
                    name="contact"
                    autoComplete="email"
                    inputMode="email"
                    value={contact}
                    onChange={(event) => setContact(event.target.value)}
                    onBlur={() => setDirty((state) => ({ ...state, contact: true }))}
                    aria-invalid={Boolean(show("contact"))}
                    aria-describedby={show("contact") ? "waitlist-contact-error" : undefined}
                    className="rounded-2xl border-2 border-ink bg-white px-4 py-3 text-base shadow-[3px_3px_0_#141414] outline-none focus:bg-sun/30"
                    placeholder="0803 000 0000"
                  />
                  {show("contact") ? (
                    <span id="waitlist-contact-error" className="text-sm font-medium text-red-800">
                      {show("contact")}
                    </span>
                  ) : null}
                </label>

                {/* Custom Neo-Brutalist Dropdown */}
                <Dropdown
                  id="waitlist-city"
                  label="Your neighborhood"
                  value={city}
                  options={cityOptions}
                  onChange={setCity}
                />

                <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                  Company
                  <input name="company" tabIndex={-1} autoComplete="off" />
                </label>

                <PressButton type="submit" disabled={pending} className="mt-2 w-full disabled:opacity-70">
                  {pending ? "Saving your spot..." : "Save my spot"}
                </PressButton>
                <p className="text-xs leading-relaxed text-ink/70 sm:text-sm">
                  One message when your neighbourhood opens. Zero spam, promise.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function validate(name: string, contact: string): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name.";
  if (!isValidContact(contact)) errors.contact = "Please enter a valid email or 11-digit Nigerian phone number.";
  return errors;
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 42 }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 0.25,
        rotate: Math.random() * 180,
        color: confettiColors[index % confettiColors.length],
        size: 8 + (index % 5) * 2,
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[calc(2rem-2px)]" aria-hidden="true">
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          className="absolute top-0 block"
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.size * 0.55,
            background: piece.color,
          }}
          initial={{ y: -20, rotate: 0, opacity: 1 }}
          animate={{ y: 720, rotate: piece.rotate + 240, opacity: 0.85 }}
          transition={{ duration: 1.7, delay: piece.delay, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}
