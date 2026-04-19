"use client";

import { MagneticButton } from "@/components/ui/magnetic-button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

export function CtaBannerSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[40px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] px-6 py-10 shadow-panel sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.1),transparent_25%),radial-gradient(circle_at_85%_15%,rgba(142,172,221,0.12),transparent_22%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="font-display text-sm tracking-[0.28em] text-slate-400">Upgrade Your Setup</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Step into a machine that looks elite, feels instant, and performs without excuses.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                Explore premium laptops for gaming, study, and professional work with a storefront built to make the
                decision feel easy and high-conviction.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <MagneticButton href="/#collections">
                Shop the Collection
                <ArrowRightIcon className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="/laptops/nebula-x16" variant="secondary">
                Open 3D Product Viewer
              </MagneticButton>
              <p className="text-sm text-slate-500">Flagship systems. Trusted support. Fast premium delivery.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
