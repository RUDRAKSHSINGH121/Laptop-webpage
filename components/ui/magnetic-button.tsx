"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { type ReactNode } from "react";
import { hoverSpring } from "@/lib/motion";

type MagneticButtonProps = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = ""
}: MagneticButtonProps) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 180, damping: 22, mass: 0.6 });
  const y = useSpring(pointerY, { stiffness: 180, damping: 22, mass: 0.6 });
  const rotateX = useSpring(useTransform(pointerY, [-40, 40], [7, -7]), {
    stiffness: 150,
    damping: 18
  });
  const rotateY = useSpring(useTransform(pointerX, [-40, 40], [-7, 7]), {
    stiffness: 150,
    damping: 18
  });

  const baseClasses =
    variant === "primary"
      ? "bg-[linear-gradient(180deg,#ffffff,#dfe7f5)] text-slate-950 shadow-[0_12px_30px_rgba(0,0,0,0.22)]"
      : "border border-white/12 bg-white/[0.045] text-white backdrop-blur-xl";

  const content = (
    <motion.span
      className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-[0.16em] uppercase transition duration-500 ${baseClasses} ${className}`}
      style={{ x, y, rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        pointerX.set((event.clientX - rect.left - rect.width / 2) * 0.12);
        pointerY.set((event.clientY - rect.top - rect.height / 2) * 0.12);
      }}
      onMouseLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
      whileTap={{ scale: 0.985 }}
      whileHover={{
        scale: 1.018,
        y: -1.5,
        boxShadow:
          variant === "primary"
            ? "0 18px 40px rgba(0,0,0,0.24)"
            : "0 16px 34px rgba(8,12,28,0.2)"
      }}
      transition={hoverSpring}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return (
    <button type="button" onClick={onClick}>
      {content}
    </button>
  );
}
