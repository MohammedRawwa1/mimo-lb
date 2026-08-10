"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface MagneticButtonProps extends Omit<ComponentPropsWithoutRef<typeof motion.a>, "children"> {
  children: ReactNode;
  showArrow?: boolean;
}

export function MagneticButton({
  children,
  className = "",
  showArrow = true,
  onPointerMove,
  onPointerLeave,
  ...props
}: MagneticButtonProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.a
      {...props}
      className={`button button-primary ${className}`}
      whileHover={reducedMotion ? undefined : { y: -3 }}
      whileTap={{ scale: 0.98 }}
      onPointerMove={(event: React.PointerEvent<HTMLAnchorElement>) => {
        if (!reducedMotion) {
          const rect = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
          const y = (event.clientY - rect.top - rect.height / 2) * 0.12;

          event.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
        }

        onPointerMove?.(event);
      }}
      onPointerLeave={(event: React.PointerEvent<HTMLAnchorElement>) => {
        event.currentTarget.style.transform = "";
        onPointerLeave?.(event);
      }}
    >
      <span>{children}</span>
      {showArrow && <ArrowUpRight size={17} />}
    </motion.a>
  );
}
