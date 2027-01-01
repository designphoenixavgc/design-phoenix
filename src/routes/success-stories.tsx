import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/studio";
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Star,
  Sparkles,
  TrendingUp,
  Clock,
  GraduationCap,
  Building2,
  MessageCircle,
} from "lucide-react";
import {
  successStories,
  partners,
  alumniAchievements,
  STUDIO,
  type SuccessStory,
} from "@/lib/site-data";
import {
  Accent,
  CountUp,
  Eyebrow,
  Marquee,
  PillLink,
  Reveal,
  SectionHeading,
} from "@/components/site/primitives";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Success Stories & Student Placements — DesignPhoenix Academy" },
      {
        name: "description",
        content:
          "Real stories from real students who achieved extraordinary career success. Alumni work at studios like Ubisoft, Infosys, Red Chillies VFX, Flipkart & Green Gold Animation.",
      },
      {
        property: "og:title",
        content: "Success Stories & Student Placements — DesignPhoenix Academy",
      },
      {
        property: "og:description",
        content: "Discover our student career journeys and salary jumps.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/success-stories` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/success-stories` }],
  }),
  component: SuccessStoriesPage,
});

function SuccessStoriesPage() {
  const [selectedId, setSelectedId] = useState<string>(successStories[0]?.id ?? "priya-sharma");
  const activeStory: SuccessStory =
    successStories.find((s) => s.id === selectedId) || successStories[0]!;

  return (
    <main className="pt-24 md:pt-28 bg-ink min-h-screen">
      {/* ---------- Hero & Section Header ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 pt-8 pb-12 md:px-10 text-center flex flex-col items-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-coral/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-coral-text mb-4 shadow-sm">
            <Sparkles className="size-3.5" />
            <span>Student Success Stories</span>
          </div>

          <h1 className="display text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] text-paper tracking-tight leading-[1.08] max-w-3xl">
            Student <Accent>Success Stories</Accent>
          </h1>

          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-bone/70 font-light mx-auto">
            Real stories from real students who built their careers and achieved extraordinary
            success through our 1:1 dedicated studio mentorship.
          </p>
        </Reveal>
      </section>

      {/* ---------- Interactive Two-Column Testimonials Layout ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 pb-20 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[400px_1fr] items-start">
          {/* Left Column: Selectable Student Cards Stack */}
          <div className="flex min-w-0 flex-col gap-3.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-bone/50 px-1 mb-1">
              Select a Student Profile ({successStories.length})
            </p>

            {successStories.map((s) => {
              const isSelected = s.id === selectedId;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedId(s.id)}
                  className={cn(
                    "group relative flex flex-col rounded-2xl border p-4 text-left transition-all duration-300 w-full",
                    isSelected
                      ? "border-coral bg-white shadow-xl shadow-coral/10 ring-1 ring-coral/30"
                      : "border-line bg-white/70 hover:bg-white hover:border-coral/40 hover:shadow-md",
                  )}
                >
                  <div className="flex items-center justify-between gap-3 w-full">
                    {/* Avatar & Details */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative size-12 rounded-xl bg-gradient-to-br from-coral to-coral-deep flex items-center justify-center text-paper font-bold text-sm shrink-0 shadow-sm">
                        {s.initials}
                        {/* Verified Badge */}
                        <div className="absolute -bottom-1 -right-1 flex items-center justify-center size-4 rounded-full bg-emerald-500 text-white ring-2 ring-white">
                          <CheckCircle2 className="size-3 fill-white text-emerald-500" />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <h4
                          className={cn(
                            "display text-base font-bold text-paper truncate transition-colors",
                            isSelected && "text-coral-text",
                          )}
                        >
                          {s.name}
                        </h4>
                        <p className="text-xs text-bone/60 truncate">
                          {s.role}{" "}
                          <span className="font-semibold text-coral-text">@{s.company}</span>
                        </p>
                      </div>
                    </div>

                    {/* Salary Jump Indicator */}
                    <div className="shrink-0 text-right">
                      <span className="block text-sm font-bold text-emerald-600">
                        {s.currentSalary}
                      </span>
                      <span className="block text-[10px] text-bone/45 line-through">
                        {s.prevSalary}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Skills Badges for Active Card */}
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-3 pt-3 border-t border-line/60 flex flex-wrap gap-1.5"
                    >
                      {s.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-coral/8 border border-coral/15 px-2 py-0.5 text-[10px] font-semibold text-coral-text"
                        >
                          {skill}
                        </span>
                      ))}
                      {s.skills.length > 4 && (
                        <span className="rounded-md bg-ink-2 px-1.5 py-0.5 text-[10px] text-bone/50">
                          +{s.skills.length - 4} more
                        </span>
                      )}
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Active Showcase Card */}
          <div className="w-full min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-line bg-white p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/5"
              >
                {/* Top Profile Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 border-b border-line/70">
                  <div className="flex items-start gap-4 sm:gap-5">
                    {/* Large Avatar Badge */}
                    <div className="size-16 sm:size-20 rounded-2xl bg-gradient-to-br from-coral to-coral-deep flex items-center justify-center text-paper font-bold text-2xl shrink-0 shadow-lg shadow-coral/20">
                      {activeStory.initials}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="display text-2xl sm:text-3xl font-bold text-paper">
                          {activeStory.name}
                        </h2>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="size-3 text-emerald-600" />
                          Verified
                        </span>
                      </div>

                      <p className="text-base text-bone/75 font-medium mt-1">
                        {activeStory.role}{" "}
                        <span className="font-bold text-coral-text">@{activeStory.company}</span>
                      </p>

                      <p className="flex items-center gap-1.5 text-xs text-bone/50 mt-1.5">
                        <MapPin className="size-3.5 text-coral-text" />
                        {activeStory.location}
                      </p>
                    </div>
                  </div>

                  {/* Rating & Action */}
                  <div className="flex flex-col sm:items-end gap-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: activeStory.rating }).map((_, i) => (
                        <Star key={i} className="size-4 text-amber-400 fill-amber-400" />
                      ))}
                      <span className="text-xs font-bold text-paper ml-1">5.0 Perfect Rating</span>
                    </div>
                    <span className="text-[11px] text-bone/45 font-medium">
                      Alumni Class of 2024
                    </span>
                  </div>
                </div>

                {/* Testimonial Quote Section */}
                <div className="py-8 border-b border-line/70 relative">
                  <span className="display absolute -top-2 left-0 text-7xl text-coral/10 leading-none select-none">
                    “
                  </span>
                  <p className="text-lg sm:text-xl leading-relaxed text-paper/90 font-light italic pl-6">
                    "{activeStory.quote}"
                  </p>
                </div>

                {/* 2-Column Meta Grid: Journey & Duration */}
                <div className="grid sm:grid-cols-2 gap-4 py-6 border-b border-line/70">
                  <div className="rounded-2xl border border-line bg-ink-2/40 p-4">
                    <span className="flex items-center gap-2 text-[11px] uppercase font-bold tracking-wider text-bone/50 mb-1">
                      <TrendingUp className="size-3.5 text-coral-text" />
                      Career Journey
                    </span>
                    <span className="display text-base sm:text-lg font-bold text-paper block">
                      {activeStory.journey}
                    </span>
                  </div>

                  <div className="rounded-2xl border border-line bg-ink-2/40 p-4">
                    <span className="flex items-center gap-2 text-[11px] uppercase font-bold tracking-wider text-bone/50 mb-1">
                      <Clock className="size-3.5 text-coral-text" />
                      Program Duration
                    </span>
                    <span className="display text-base sm:text-lg font-bold text-paper block">
                      {activeStory.courseDuration} (1:1 Mentorship)
                    </span>
                  </div>
                </div>

                {/* Skills Mastered Row */}
                <div className="py-6 border-b border-line/70">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-bone/50 mb-3">
                    Tools &amp; Skills Mastered
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeStory.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-paper shadow-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Before / After Salary Growth Cards */}
                <div className="py-8 border-b border-line/70">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-bone/50 mb-4 text-center">
                    Compensation Growth
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
                    {/* Before Box */}
                    <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5 text-center">
                      <span className="text-xs font-bold uppercase tracking-wider text-rose-600 block mb-1">
                        Before DesignPhoenix
                      </span>
                      <span className="display text-3xl font-extrabold text-paper block">
                        {activeStory.prevSalary}
                      </span>
                      <span className="text-xs text-bone/50 mt-1 block">Starting Compensation</span>
                    </div>

                    {/* Middle Transition Indicator */}
                    <div className="flex justify-center">
                      <div className="size-12 rounded-full bg-gradient-to-r from-coral to-coral-deep text-paper flex items-center justify-center shadow-lg shadow-coral/25">
                        <ArrowRight className="size-5" />
                      </div>
                    </div>

                    {/* After Box */}
                    <div className="rounded-2xl border border-emerald-300 bg-emerald-50/60 p-5 text-center shadow-sm">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
                        After DesignPhoenix
                      </span>
                      <span className="display text-3xl font-extrabold text-emerald-600 block">
                        {activeStory.currentSalary}
                      </span>
                      <span className="text-xs font-bold text-emerald-700 mt-1 inline-flex items-center gap-1">
                        <Sparkles className="size-3" />
                        {activeStory.salaryHike}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Key Outcomes Grid */}
                <div className="pt-6 grid sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[11px] uppercase font-bold tracking-wider text-bone/50 block">
                      Course Completed
                    </span>
                    <span className="display text-base font-bold text-paper mt-1 block">
                      {activeStory.course}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] uppercase font-bold tracking-wider text-bone/50 block">
                      Key Milestone / Achievement
                    </span>
                    <span className="display text-base font-bold text-coral-text mt-1 block">
                      {activeStory.achievement}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ---------- Impact Metrics Bar ---------- */}
      <section className="border-y border-line bg-white py-12 md:py-16">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-coral-text mb-2 block">
              Proven Track Record
            </span>
            <h3 className="display text-3xl sm:text-4xl font-bold text-paper">
              Numbers that define our impact
            </h3>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-ink-2/30 border border-line">
              <div className="flex items-center justify-center size-12 rounded-xl bg-coral/10 text-coral-text mb-3">
                <GraduationCap className="size-6" />
              </div>
              <span className="display text-3xl sm:text-4xl font-extrabold text-paper">
                <CountUp value={3000} suffix="+" />
              </span>
              <span className="text-xs font-semibold text-bone/60 mt-1">Students Mentored</span>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-ink-2/30 border border-line">
              <div className="flex items-center justify-center size-12 rounded-xl bg-coral/10 text-coral-deep mb-3">
                <TrendingUp className="size-6" />
              </div>
              <span className="display text-3xl sm:text-4xl font-extrabold text-paper">
                <CountUp value={350} suffix="%" />
              </span>
              <span className="text-xs font-semibold text-bone/60 mt-1">Avg Salary Increase</span>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-ink-2/30 border border-line">
              <div className="flex items-center justify-center size-12 rounded-xl bg-blue-50 text-blue-600 mb-3">
                <Building2 className="size-6" />
              </div>
              <span className="display text-3xl sm:text-4xl font-extrabold text-paper">
                <CountUp value={50} suffix="+" />
              </span>
              <span className="text-xs font-semibold text-bone/60 mt-1">Partner Studios</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Partner Studios Marquee ---------- */}
      <section className="py-10 bg-ink-2/40 border-b border-line">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 mb-4 text-center">
          <p className="eyebrow text-bone/50 tracking-widest text-[11px] font-semibold">
            WHERE OUR GRADUATES WORK
          </p>
        </div>
        <Marquee items={partners} />
      </section>

      {/* ---------- More Alumni Placements Grid ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="text-center mb-14">
          <Reveal>
            <Eyebrow tone="warm" className="justify-center mb-3">
              Alumni Hall of Fame
            </Eyebrow>
            <SectionHeading className="mx-auto max-w-xl">
              Placements Across <Accent>Leading Studios</Accent>
            </SectionHeading>
            <p className="mt-4 mx-auto max-w-lg text-base text-bone/65 font-light">
              From fresh graduates to seasoned designers switching tracks, explore how our students
              excelled in industry roles.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {alumniAchievements.map((a, i) => (
            <Reveal key={a.name} delay={i * 60}>
              <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-sm hover:shadow-lg hover:border-coral/30 transition-all duration-300 h-full">
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-line/60 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-gradient-to-br from-coral to-coral-deep text-paper font-bold text-xs flex items-center justify-center">
                        {a.photo}
                      </div>
                      <div>
                        <h4 className="display text-base font-bold text-paper">{a.name}</h4>
                        <p className="text-[11px] text-bone/50">{a.course}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                      {a.package}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between text-bone/60">
                      <span>Previous Role:</span>
                      <span className="font-medium text-paper">{a.prevRole}</span>
                    </div>
                    <div className="flex items-center justify-between text-bone/60">
                      <span>Placed Role:</span>
                      <span className="font-bold text-coral-text">{a.currentRole}</span>
                    </div>
                    <div className="flex items-center justify-between text-bone/60">
                      <span>Hiring Studio:</span>
                      <span className="font-semibold text-paper">@{a.company}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-line/50 flex items-center gap-1.5 text-[11px] text-emerald-600 font-medium">
                  <CheckCircle2 className="size-3.5" />
                  <span>1:1 Mentorship Graduate</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CTA Banner ---------- */}
      <section className="relative px-5 py-24 md:py-32 text-center md:px-10 bg-gradient-to-br from-coral to-coral-deep overflow-hidden">
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal>
            <h2 className="display text-4xl sm:text-5xl md:text-6xl text-paper font-bold leading-[1.05] tracking-tight">
              Start Your Creative
              <br />
              Journey Today
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base sm:text-lg text-paper/80 font-light">
              Join 3000+ students who accelerated their creative careers. Book your free 1:1 demo
              and portfolio evaluation with a studio mentor.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <PillLink
                to="/contact"
                variant="primary"
                className="!bg-white !text-coral-deep hover:!bg-white/90 font-semibold px-8 py-3.5 shadow-xl"
              >
                Book a free demo <ArrowUpRight className="size-4 ml-1" />
              </PillLink>
              <a
                href={STUDIO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-paper/40 px-7 py-3.5 text-sm font-medium text-paper hover:bg-black/10 transition-colors"
              >
                <MessageCircle className="size-4" />
                Chat on WhatsApp (+91 8220779312)
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
