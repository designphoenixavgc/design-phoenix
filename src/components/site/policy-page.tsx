import type { ReactNode } from "react";
import { STUDIO } from "@/lib/studio";

export type PolicySection = { heading: string; body: ReactNode };

/** Shared, reading-focused layout for Privacy / Terms / Refund pages. */
export function PolicyPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: ReactNode;
  updated: string;
  sections: PolicySection[];
}) {
  return (
    <main className="pt-24 md:pt-28">
      <article className="mx-auto max-w-[760px] px-5 pb-24 pt-8 md:px-10">
        <p className="text-sm font-semibold text-coral-text">{STUDIO.name}</p>
        <h1 className="mt-2 display text-4xl font-bold tracking-tight text-paper sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-bone/55">Last updated: {updated}</p>
        <div className="mt-8 text-base leading-relaxed text-bone/80">{intro}</div>

        <div className="mt-10 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="display text-xl font-bold text-paper sm:text-2xl">{s.heading}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-bone/80 [&_a]:font-medium [&_a]:text-coral-text [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
                {s.body}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 rounded-2xl border border-line bg-ink-2 p-6">
          <h2 className="display text-xl font-bold text-paper">Contact us</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-bone/80">
            {STUDIO.name}, {STUDIO.address}
            <br />
            Email:{" "}
            <a className="font-medium text-coral-text underline" href={`mailto:${STUDIO.email}`}>
              {STUDIO.email}
            </a>
            <br />
            Phone:{" "}
            <a
              className="font-medium text-coral-text underline"
              href={`tel:+${STUDIO.whatsappNumber}`}
            >
              {STUDIO.phone}
            </a>
          </p>
        </section>
      </article>
    </main>
  );
}
