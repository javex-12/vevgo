import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export type DropdownOption = {
  value: string;
  label: string;
  hint?: string;
  badge?: string;
  dotColor?: string;
};

type DropdownProps = {
  id?: string;
  label?: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

const spring = { type: "spring" as const, stiffness: 460, damping: 32, mass: 0.7 };

export function Dropdown({
  id,
  label,
  value,
  options,
  onChange,
  placeholder = "Select an option",
  className = "",
}: DropdownProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();
  const selected = options.find((opt) => opt.value === value);

  const toggleOpen = () => {
    setOpen((prev) => {
      if (!prev && triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        setOpenUpward(spaceBelow < 260 && spaceAbove > spaceBelow);
      }
      return !prev;
    });
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {label ? (
        <label
          htmlFor={id}
          className="mb-1.5 block font-display text-sm font-extrabold tracking-[-0.02em] text-ink"
        >
          {label}
        </label>
      ) : null}

      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={toggleOpen}
        className={`flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-white px-4 py-3 text-left text-base font-medium text-ink shadow-[3px_3px_0_#141414] transition-colors hover:bg-sun/50 ${
          open ? "bg-sun/40" : ""
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5 truncate">
          {selected?.dotColor ? (
            <span
              className="h-3 w-3 shrink-0 rounded-full border border-ink"
              style={{ background: selected.dotColor }}
              aria-hidden="true"
            />
          ) : null}
          <span className="truncate font-display font-extrabold tracking-[-0.02em]">
            {selected ? selected.label : placeholder}
          </span>
          {selected?.hint ? (
            <span className="hidden truncate text-sm font-medium text-ink/60 sm:inline">
              · {selected.hint}
            </span>
          ) : null}
        </span>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : spring}
          className="shrink-0 text-ink"
        >
          <ChevronDown size={18} strokeWidth={2.5} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id={listboxId}
            role="listbox"
            initial={reduce ? false : { opacity: 0, y: openUpward ? 8 : -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: openUpward ? 6 : -6, scale: 0.98 }}
            transition={spring}
            className={`absolute left-0 right-0 z-50 max-h-[min(18rem,45vh)] w-full overflow-y-auto overscroll-contain rounded-2xl border-2 border-ink bg-cream p-1.5 shadow-[5px_5px_0_#141414] ${
              openUpward ? "bottom-full mb-2" : "top-full mt-2"
            }`}
          >
            {options.map((opt) => {
              const active = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      active
                        ? "bg-emerald text-cream"
                        : "text-ink hover:bg-sun"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {opt.dotColor ? (
                        <span
                          className="h-3 w-3 shrink-0 rounded-full border border-ink"
                          style={{ background: opt.dotColor }}
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="min-w-0">
                        <span className="block truncate font-display text-sm font-extrabold tracking-[-0.02em]">
                          {opt.label}
                        </span>
                        {opt.hint ? (
                          <span
                            className={`block truncate text-xs ${
                              active ? "text-cream/80" : "text-ink/65"
                            }`}
                          >
                            {opt.hint}
                          </span>
                        ) : null}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      {opt.badge ? (
                        <span
                          className={`rounded-full border px-2 py-0.5 font-display text-[11px] font-extrabold ${
                            active
                              ? "border-cream/60 bg-cream/15 text-cream"
                              : "border-ink bg-white text-ink"
                          }`}
                        >
                          {opt.badge}
                        </span>
                      ) : null}
                      {active ? <Check size={16} strokeWidth={3} /> : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

type NavMenuProps = {
  label: string;
  children: ReactNode;
};

export function NavMenu({ label, children }: NavMenuProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1 rounded-full px-3 py-2 font-display text-[15px] font-extrabold tracking-[-0.02em] transition-colors hover:bg-sun ${
          open ? "bg-sun" : ""
        }`}
      >
        <span>{label}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : spring}
        >
          <ChevronDown size={15} strokeWidth={2.6} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            initial={reduce ? false : { opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 6, scale: 0.97 }}
            transition={spring}
            onClick={() => setOpen(false)}
            className="absolute left-0 top-full z-50 mt-3 w-[min(90vw,420px)] rounded-3xl border-2 border-ink bg-cream p-3 shadow-[6px_6px_0_#141414]"
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
