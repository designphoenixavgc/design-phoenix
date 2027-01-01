import { createFileRoute } from "@tanstack/react-router";
import { STUDIO, values, timeline, stats } from "@/lib/site-data";
import { SectionHeading, Eyebrow, Accent, Reveal, StatCard } from "@/components/site/primitives";
import { Shield, Users, Sparkles, Briefcase, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — DesignPhoenix Creative Arts Academy" },
      {
        name: "description",
        content:
          "India's Leading Creative Arts & AVGC Academy. Building creative careers since 2020.",
      },
      { property: "og:title", content: "About Us — DesignPhoenix Academy" },
      {
        property: "og:description",
        content: "India's Leading Creative Arts Academy. Building creative careers since 2020.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="pt-24 md:pt-28">
      {/* Hero */}
      <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-8 md:px-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <Reveal>
              <Eyebrow tone="warm" className="mb-4">
                About Us
              </Eyebrow>
              <SectionHeading as="h1" className="max-w-2xl">
                Building Creative <Accent>Careers Since 2020</Accent>
              </SectionHeading>
              <p className="mt-6 max-w-2xl text-lg text-bone/65 font-light leading-relaxed">
                {STUDIO.tagline}. We teach in the same rooms we ship client work from — critique
                happens over the shoulder, not over a forum thread. Eighteen creative disciplines,
                fifty mentors, and a relentless focus on portfolio-ready output.
              </p>
            </Reveal>
          </div>

          <Reveal delay={150} className="shrink-0 flex items-center justify-center">
            <div className="relative size-32 md:size-44 rounded-full p-4 border border-line bg-white shadow-xl shadow-black/5 flex items-center justify-center">
              <img src={STUDIO.logo} alt={STUDIO.name} className="size-full object-contain" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-ink-2 py-12">
        <div className="mx-auto max-w-[1400px] grid grid-cols-2 md:grid-cols-4 gap-8 px-5 md:px-10">
          {stats.map((s, i) => (
            <StatCard
              key={s.label}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              delay={i * 80}
            />
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10">
        <Reveal>
          <Eyebrow tone="warm" className="mb-4">
            What Sets Us Apart
          </Eyebrow>
          <SectionHeading className="mb-12">
            Our <Accent>Core Values</Accent>
          </SectionHeading>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {values.map((v, i) => {
            const icons = [Briefcase, Users, GraduationCap, Sparkles, Shield];
            const Icon = icons[i] || Briefcase;
            return (
              <Reveal key={v.title} delay={i * 80}>
                <div className="flex gap-5 rounded-2xl border border-line bg-white p-6 shadow-sm hover:shadow-lg hover:border-coral/20 transition-all duration-300">
                  <div className="flex items-center justify-center size-12 rounded-xl bg-coral/8 text-coral-text shrink-0">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-paper">{v.title}</h4>
                    <p className="mt-2 text-sm text-bone/55 leading-relaxed">{v.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-[800px] px-5 pb-24 md:px-10">
        <Reveal>
          <Eyebrow tone="warm" className="mb-4">
            Our Journey
          </Eyebrow>
          <SectionHeading className="mb-12">
            The <Accent>DesignPhoenix</Accent> Story
          </SectionHeading>
        </Reveal>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-coral via-coral/30 to-transparent" />

          <ol className="space-y-8">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 80}>
                <li className="relative flex gap-6 pl-4">
                  <div className="relative z-10 flex items-center justify-center size-5 rounded-full bg-coral shrink-0 mt-1">
                    <div className="size-2 rounded-full bg-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-coral-text">{t.year}</p>
                    <p className="mt-1 text-sm text-bone/65 leading-relaxed">{t.event}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
