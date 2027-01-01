import { ArrowUpRight, Lock } from "lucide-react";
import { PillLink } from "./primitives";

/** Shown in place of any page whose section is in LOCKED_SECTIONS (src/lib/studio.ts). */
export function LockedPage() {
  return (
    <section className="flex min-h-[80svh] flex-1 flex-col items-center justify-center bg-cinema px-5 pb-20 pt-36 text-center text-white">
      <span className="grid size-16 place-items-center rounded-full bg-coral/15 text-coral ring-1 ring-coral/40">
        <Lock className="size-7" aria-hidden />
      </span>
      <h1 className="mt-7 font-cine text-5xl font-extrabold leading-[0.95] sm:text-7xl">
        This page is locked for now
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
        We'll open it again soon. Until then, explore our courses or meet a mentor in a free demo.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <PillLink to="/contact" variant="coral" className="px-7 py-3.5 font-semibold">
          Book a free demo <ArrowUpRight className="size-4" />
        </PillLink>
        <PillLink to="/services" variant="ghost-light" className="px-6 py-3.5">
          Explore courses
        </PillLink>
      </div>
    </section>
  );
}
