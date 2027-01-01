import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/studio";
import { useState } from "react";
import { ArrowUpRight, Sparkles, FolderGit2, Film } from "lucide-react";
import { domainPortfolios, tracks } from "@/lib/site-data";
import { Accent, Eyebrow, Reveal, SectionHeading } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Student Projects & Portfolios — DesignPhoenix Academy" },
      {
        name: "description",
        content:
          "Browse real student projects in 3D animation, visual effects, UI/UX, game design, and all creative courses built with 1:1 mentor guidance.",
      },
      { property: "og:title", content: "Student Projects & Portfolios — DesignPhoenix Academy" },
      {
        property: "og:description",
        content:
          "Explore real student projects, 3D models, video edits, and designs across all courses.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/portfolio` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/portfolio` }],
  }),
  component: PortfolioPage,
});

const filterCategories = ["All Domains", ...tracks.filter((t) => t !== "All")];

function PortfolioPage() {
  const [active, setActive] = useState("All Domains");
  const list =
    active === "All Domains"
      ? domainPortfolios
      : domainPortfolios.filter((d) => d.track === active);

  return (
    <main className="pt-24 md:pt-28 bg-ink">
      <section className="mx-auto max-w-[1400px] px-5 py-8 md:px-10">
        <Reveal>
          <Eyebrow index="02" tone="warm">
            Student Showcase
          </Eyebrow>
          <SectionHeading as="h1" className="mt-4 max-w-3xl text-4xl sm:text-5xl">
            Real projects made by our <Accent>students.</Accent>
          </SectionHeading>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-bone/70 font-light">
            No fake exercises or theory-only lessons. Every project below was built from scratch by
            our students with personal 1-on-1 mentor guidance.
          </p>
        </Reveal>

        {/* Filter pills */}
        <div className="no-scrollbar mt-10 flex gap-2.5 overflow-x-auto pb-2">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              data-cursor="hover"
              className={cn(
                "shrink-0 rounded-full border px-5 py-2 text-xs font-semibold transition-all duration-300",
                active === cat
                  ? "border-coral bg-coral text-paper shadow-md shadow-coral/20"
                  : "border-line bg-white/70 text-bone/70 hover:border-coral/40 hover:text-paper",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Studio-Style Portfolio Cards Grid */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 pb-24">
          {list.map((item, i) => (
            <Reveal as="div" key={item.slug} delay={(i % 3) * 60} className="min-w-0">
              <Link
                to="/portfolio/$slug"
                params={{ slug: item.slug }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111116] shadow-xl hover:border-coral/60 hover:shadow-[0_20px_45px_rgba(72,202,228,0.16)] hover:-translate-y-1.5 transition-all duration-400 h-full"
              >
                {/* Artwork Media Frame */}
                <div className="relative aspect-[16/10] overflow-hidden bg-ink-2">
                  <img
                    src={item.coverImage}
                    alt={item.worksTitle}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-[#111116]/30 to-transparent opacity-85 group-hover:opacity-75 transition-opacity" />

                  {/* Top Bar on Image */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white border border-white/15">
                      <Film className="size-3 text-coral-text" />
                      {item.discipline}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-coral/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold text-white shadow-md">
                      <FolderGit2 className="size-3" />
                      {item.studentWorksCount} Projects
                    </span>
                  </div>

                  {/* Featured Student Tag on Image */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-md px-3 py-1 text-[11px] text-white/90 border border-white/10">
                      <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-white/60">Student:</span>
                      <strong className="font-semibold text-white">{item.featuredStudent}</strong>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex flex-1 flex-col p-6 justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="display text-xl sm:text-2xl font-bold text-white group-hover:text-coral-text transition-colors">
                        {item.worksTitle}
                      </h2>
                      <div className="size-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-coral group-hover:border-coral transition-colors shrink-0 mt-0.5">
                        <ArrowUpRight className="size-4 text-white/70 group-hover:text-paper transition-colors" />
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/65 line-clamp-2">
                      {item.tagline}
                    </p>

                    {/* Inside this Gallery - Mini Project Previews */}
                    <div className="mt-4 rounded-xl bg-white/[0.04] border border-white/10 p-3 space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-coral-text flex items-center gap-1">
                        <Sparkles className="size-3" /> Featured Projects:
                      </div>
                      {item.studentWorks.slice(0, 3).map((work) => (
                        <div
                          key={work.title}
                          className="text-[11px] text-white/80 flex items-center gap-1.5"
                        >
                          <span className="size-1 rounded-full bg-coral/80 shrink-0" />
                          <span className="truncate">
                            {(work.title.split("—")[0] ?? "").trim()}
                          </span>
                          <span className="text-[10px] text-white/40 ml-auto shrink-0">
                            by {work.student}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    {/* Software tags */}
                    <div className="flex flex-wrap gap-1.5 max-w-[65%]">
                      {item.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-medium text-white/70 border border-white/10"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <span className="font-semibold text-coral-text group-hover:underline flex items-center gap-1 shrink-0">
                      View Projects →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
