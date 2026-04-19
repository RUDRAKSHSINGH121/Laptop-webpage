"use client";

import { motion } from "framer-motion";
import { ChipIcon, HeadsetIcon, RocketIcon, ShieldIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

const pillars = [
  {
    title: "Curated Flagships",
    copy: "Every machine is selected for design quality, thermal engineering, and real-world performance.",
    icon: ChipIcon
  },
  {
    title: "Fast White-Glove Delivery",
    copy: "Premium packaging, protected transit, and high-touch delivery updates from order to arrival.",
    icon: RocketIcon
  },
  {
    title: "Protection Built In",
    copy: "Extended coverage, verified sourcing, and zero-compromise authenticity for every laptop we ship.",
    icon: ShieldIcon
  },
  {
    title: "Human Expert Support",
    copy: "Talk to specialists who understand creators, gamers, and professional workflows before and after purchase.",
    icon: HeadsetIcon
  }
];

export function WhyChooseUsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-sm tracking-[0.28em] text-slate-500">Why Choose Us</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
              Premium buying confidence, designed into every step
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-400">
            Luxury-grade presentation matters, but conversion comes from trust, speed, and clarity. This section
            anchors the page with the signals serious buyers look for.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {pillars.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <Reveal key={pillar.title} delay={index * 0.07}>
              <motion.article
                className="glass-panel group relative overflow-hidden rounded-[32px] border border-white/8 p-7"
                whileHover={{ y: -6, scale: 1.006 }}
                transition={{ type: "spring", stiffness: 150, damping: 18 }}
              >
                <div className="absolute inset-x-8 top-0 h-20 bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_72%)] opacity-70 blur-2xl" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-slate-100">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{pillar.copy}</p>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-white/18 via-white/8 to-transparent" />
                <p className="mt-4 text-xs uppercase tracking-[0.24em] text-slate-500 transition group-hover:text-slate-300">
                  Built for confident purchase decisions
                </p>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
