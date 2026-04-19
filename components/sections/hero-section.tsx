"use client";

import dynamic from "next/dynamic";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ArrowRightIcon, SparkIcon } from "@/components/ui/icons";
import { premiumEase, premiumEaseSoft, revealTransition } from "@/lib/motion";

const LaptopCanvas = dynamic(
  () => import("@/components/three/laptop-canvas").then((module) => module.LaptopCanvas),
  {
    ssr: false,
    loading: () => <div className="h-[380px] rounded-[36px] bg-white/5" />
  }
);

export function HeroSection() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), {
    stiffness: 95,
    damping: 20,
    mass: 1.05
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), {
    stiffness: 95,
    damping: 20,
    mass: 1.05
  });
  const glowX = useTransform(mx, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(my, [-0.5, 0.5], ["20%", "80%"]);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(83,183,255,0.22), transparent 25%)`;

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(147,178,228,0.14),transparent_24%),linear-gradient(180deg,rgba(8,10,17,0.92),rgba(5,7,13,1))]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="space-y-9">
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={revealTransition()}
            className="glass-panel inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-slate-300"
          >
            <SparkIcon className="h-4 w-4" />
            Designed for serious performance
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={revealTransition(0.08)}
          >
            <p className="font-display text-sm tracking-[0.28em] text-slate-500">Laptops Reimagined</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.02] text-white sm:text-6xl xl:text-[5.2rem]">
              Power meets performance
              <span className="mt-2 block text-slate-400">with the restraint of luxury hardware.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-[1.05rem] leading-8 text-slate-300">
              Discover sculpted aluminum builds, quiet power, and immersive 3D product exploration in a storefront
              designed with the discipline of a flagship tech brand.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={revealTransition(0.16)}
          >
            <MagneticButton href="#collections">
              Explore Laptops
              <ArrowRightIcon className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="/laptops/nebula-x16" variant="secondary">
              Open 3D Viewer
            </MagneticButton>
          </motion.div>

          <motion.div
            className="grid gap-4 sm:grid-cols-3"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: premiumEaseSoft, delay: 0.24 }}
          >
            {[
              { label: "Performance", value: "Creator to gaming class" },
              { label: "Design", value: "Refined metal hardware" },
              { label: "Experience", value: "Immersive 3D product view" }
            ].map((item) => (
              <div key={item.label} className="glass-panel rounded-[28px] border border-white/8 p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
                <p className="mt-3 text-sm text-slate-200">{item.value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative"
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          onMouseMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            mx.set((event.clientX - rect.left) / rect.width - 0.5);
            my.set((event.clientY - rect.top) / rect.height - 0.5);
          }}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.08, delay: 0.12, ease: premiumEase }}
        >
          <motion.div
            className="absolute inset-0 rounded-[42px] blur-3xl"
            style={{ backgroundImage: glow }}
            animate={{ opacity: [0.34, 0.52, 0.38] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="glass-panel relative h-[440px] overflow-hidden rounded-[42px] border border-white/8 bg-[rgba(7,10,17,0.78)] shadow-panel sm:h-[560px]">
            <div className="absolute inset-x-6 top-6 flex items-center justify-between rounded-full border border-white/8 bg-white/[0.04] px-4 py-3 text-[11px] uppercase tracking-[0.22em] text-slate-300">
              <span>Interactive 3D</span>
              <span className="text-slate-400">Flagship preview</span>
            </div>
            <div className="absolute inset-0">
              <LaptopCanvas interactive={false} color="space gray" lidOpen gaming />
            </div>
            <div className="absolute inset-x-6 bottom-6 rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 backdrop-blur-xl">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-lg tracking-[0.16em] text-white">Nebula X16</p>
                  <p className="mt-2 text-sm text-slate-400">RTX 5080, 32GB DDR5, 240Hz Mini LED</p>
                </div>
                <p className="text-xl font-semibold text-white">$2,499</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
