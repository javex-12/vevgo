import type { ReactNode } from "react";

type SvgSlotProps = {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
};

/** Drop a Recraft export inside this node. The id is the paste target. */
export function SvgSlot({ id, label, className, children }: SvgSlotProps) {
  return (
    <div id={`svg-slot-${id}`} role="img" aria-label={label} className={className}>
      {children}
    </div>
  );
}
