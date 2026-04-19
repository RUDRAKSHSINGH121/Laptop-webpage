"use client";

import { motion } from "framer-motion";
import { premiumEaseSoft } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.996 }}
      transition={{ duration: 0.72, ease: premiumEaseSoft }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
