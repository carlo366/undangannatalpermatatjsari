import { motion, useReducedMotion } from "framer-motion";
import { useReveal } from "../lib/useReveal";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 22, filter: "blur(4px)" }}
      animate={reduceMotion || visible ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: reduceMotion ? 0 : 0.72, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <span className="font-script text-xl text-crimson">{children}</span>;
}
