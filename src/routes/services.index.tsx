import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/studio";
import { useState } from "react";
import { ArrowUpRight, Clock, UserCheck } from "lucide-react";
import { courses, tracks, tools, type Track } from "@/lib/site-data";
import { Accent, Eyebrow, Marquee, Reveal, SectionHeading } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Courses & 1:1 Creative Programs — DesignPhoenix Academy" },
      {
        name: "description",
        content:
          "Professional creative programs: animation, VFX, jewellery CAD, UI/UX, motion graphics, game development, and more. 3 to 12 months, depending on the course, with 1:1 dedicated mentorship and placement support.",
      },
      { property: "og:title", content: "Courses & 1:1 Creative Programs — DesignPhoenix Academy" },
      {
        property: "og:description",
        content: "Professional creative programs taught 1:1 by working studio professionals.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/services` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services` }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [active, setActive] = useState<"All" | Track>("All");
  const list = active === "All" ? courses : courses.filter((c) => c.track === active);

  return (
    <main className="pt-24 md:pt-28 bg-ink">
      <section className="mx-auto max-w-[1400px] px-5 py-8 md:px-10">
        <Reveal>
          <Eyebrow index="01" tone="warm">
            All Programs
          </Eyebrow>
          <SectionHeading as="h1" className="mt-4 max-w-2xl text-4xl sm:text-5xl">
            18 creative disciplines. <Accent>1:1 studio mentorship.</Accent>
          </SectionHeading>
          <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-bone/70 font-light">
            Every program is structured with flexible 3, 6, or 12-month tracks, designed around
            real-world studio briefs and verified industry outcomes with 1:1 dedicated mentor
            sessions.
          </p>
        </Reveal>

        {/* Track Filter Pills */}
        <div className="no-scrollbar mt-10 flex gap-2.5 overflow-x-auto pb-2">
          {tracks.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              data-cursor="hover"
              className={cn(
                "shrink-0 rounded-full border px-5 py-2 text-xs font-semibold transition-all duration-300",
                active === t
                  ? "border-coral bg-coral text-paper shadow-md shadow-coral/20"
                  : "border-line bg-white/70 text-bone/70 hover:border-coral/40 hover:text-paper",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* Course Cards Grid */}
      <section className="mx-auto mt-6 max-w-[1400px] px-5 pb-20 md:px-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => (
            <Reveal as="div" key={c.slug} delay={(i % 3) * 60}>
              <Link
                to="/services/$slug"
                params={{ slug: c.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm hover:shadow-xl hover:border-coral/40 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ink-2">
                  <img
                    src={c.image}
                    alt={`${c.name} program banner`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-paper/60 via-transparent to-transparent opacity-40" />
                  <span className="absolute left-3 top-3 rounded-full bg-paper/85 backdrop-blur-md px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink border border-line/40">
                    {c.track}
                  </span>
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-coral/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                    <Clock className="size-3" />
                    {c.duration}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="display text-xl font-bold text-paper group-hover:text-coral-text transition-colors">
                        {c.name}
                      </h2>
                      <ArrowUpRight className="size-5 shrink-0 text-bone/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-coral-text" />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-bone/65 line-clamp-2">
                      {c.hook}
                    </p>

                    {/* Software tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {c.tools.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-ink-2 px-2 py-0.5 text-[11px] text-bone/70 border border-line/60"
                        >
                          {t}
                        </span>
                      ))}
                      {c.tools.length > 3 && (
                        <span className="rounded-md bg-ink-2 px-2 py-0.5 text-[11px] text-bone/50 border border-line/60">
                          +{c.tools.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-line/60 pt-4 text-xs">
                    <div className="flex items-center gap-1.5 text-bone/60">
                      <UserCheck className="size-3.5 text-coral-text" />
                      <span>1:1 Mentorship</span>
                    </div>
                    <span className="font-bold text-paper">{c.price}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line py-8 bg-ink-2/30">
        <Marquee items={tools} />
      </section>
    </main>
  );
}
