"use client";

import { motion } from "framer-motion";
import { QuoteIcon, StarIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

const reviews = [
  {
    name: "Aarav Mehta",
    role: "Creative Director",
    quote:
      "The site feels like a luxury product launch. I knew exactly which laptop fit my workflow in under three minutes.",
    accent: "from-cyan/30 to-white/5"
  },
  {
    name: "Nina Brooks",
    role: "Competitive Gamer",
    quote:
      "The 3D viewer and premium specs presentation made the gaming lineup feel instantly credible and worth the price.",
    accent: "from-violet/30 to-white/5"
  },
  {
    name: "Daniel Chen",
    role: "Startup Founder",
    quote:
      "It communicates performance, trust, and polish without overwhelming you. That balance is rare in hardware commerce.",
    accent: "from-cyan/20 to-violet/20"
  }
];

export function ReviewsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-sm tracking-[0.28em] text-slate-500">Customer Reviews</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
              Social proof that feels curated, not generic
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-400">
            Reviews should reassure buyers without cheapening the brand. These cards keep the tone elevated while still
            signaling confidence and satisfaction.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <Reveal key={review.name} delay={index * 0.08}>
            <motion.article
              className="glass-panel relative overflow-hidden rounded-[34px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.065),rgba(255,255,255,0.028))] p-7"
              whileHover={{ y: -8, scale: 1.006 }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
            >
              <div className="absolute inset-x-8 top-0 h-16 bg-[radial-gradient(circle,rgba(255,255,255,0.09),transparent_70%)] opacity-70 blur-2xl" />
              <div className="absolute right-6 top-6 text-slate-500">
                <QuoteIcon className="h-8 w-8" />
              </div>
              <div className="flex gap-1 text-slate-300">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <StarIcon key={starIndex} className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-6 text-lg leading-8 text-white">{review.quote}</p>
              <div className="mt-8 h-px w-full bg-gradient-to-r from-white/18 via-white/8 to-transparent" />
              <div className="mt-5">
                <p className="text-base font-semibold text-white">{review.name}</p>
                <p className="mt-1 text-sm text-slate-400">{review.role}</p>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
