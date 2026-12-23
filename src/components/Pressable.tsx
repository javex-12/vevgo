import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

const spring = { type: "spring" as const, stiffness: 520, damping: 28, mass: 0.6 };

type PressProps = HTMLMotionProps<"button"> & { tone?: "emerald" | "naira" | "cream" | "ink" };

const tones = {
  emerald: "bg-emerald text-cream",
  naira: "bg-naira text-ink",
  cream: "bg-cream text-ink",
  ink: "bg-ink text-cream",
};

export function PressButton({ tone = "emerald", className = "", children, ...props }: PressProps) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      whileHover={reduce ? undefined : { y: -3 }}
      whileTap={reduce ? undefined : { x: 2, y: 2 }}
      transition={spring}
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-5 py-3 font-display text-[15px] font-extrabold tracking-[-0.03em] shadow-[4px_4px_0_#141414] ${tones[tone]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function PressLink({
  tone = "emerald",
  className = "",
  children,
  ...props
}: HTMLMotionProps<"a"> & { tone?: keyof typeof tones }) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      whileHover={reduce ? undefined : { y: -3 }}
      whileTap={reduce ? undefined : { x: 2, y: 2 }}
      transition={spring}
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-5 py-3 font-display text-[15px] font-extrabold tracking-[-0.03em] shadow-[4px_4px_0_#141414] ${tones[tone]} ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  );
}
