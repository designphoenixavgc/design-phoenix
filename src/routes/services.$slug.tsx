import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { SITE_URL, isLocked } from "@/lib/studio";
import { useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Layers,
  Award,
  Clock,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  BookOpen,
  Download,
  UserCheck,
} from "lucide-react";
import type { Course } from "@/lib/site-data";
import { Accent, Eyebrow, PillLink, Reveal, SectionHeading } from "@/components/site/primitives";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/services/$slug")({
  // Course content is loaded on demand so it stays out of the main bundle.
  loader: async ({ params }) => {
    const { courses, caseStudies } = await import("@/lib/site-data");
    const course = courses.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    const slugPrefix = course.slug.split("-")[0] ?? course.slug;
    const related = caseStudies.filter(
      (c) => c.courseSlug === course.slug || (slugPrefix && c.courseSlug.includes(slugPrefix)),
    );
    return { course: course as Course, related };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Program not found" }, { name: "robots", content: "noindex" }] };
    }
    const { course } = loaderData;
    const url = `${SITE_URL}/services/${params.slug}`;
    return {
      meta: [
        { title: `${course.name} 1:1 Course — Duration: ${course.duration} | DesignPhoenix` },
        { name: "description", content: course.promise },
        { property: "og:title", content: `${course.name} 1:1 Mentorship — ${course.duration}` },
        { property: "og:description", content: course.promise },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CoursePage,
});

function CoursePage() {
  const { course, related } = Route.useLoaderData();

  const [activeSplit, setActiveSplit] = useState<"split1" | "split2">("split1");
  const currentSplit = course.splits ? course.splits[activeSplit] : null;

  return (
    <main className="pt-24 md:pt-28 bg-ink">
      {/* ---------- Course Overview / Hero ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 py-8 md:px-10">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-bone/50 mb-6">
          <Link to="/" className="hover:text-paper transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/services" className="hover:text-paper transition-colors">
            Courses
          </Link>
          <span>/</span>
          <span className="text-coral-text font-medium">{course.name}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start">
          {/* Left Column: Details */}
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="rounded-full bg-coral/10 border border-coral/20 px-3 py-1 text-xs font-semibold text-coral-text uppercase tracking-wider">
                  {course.track}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-2 border border-line px-3 py-1 text-xs text-bone/70">
                  <Clock className="size-3 text-coral-text" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-2 border border-line px-3 py-1 text-xs text-bone/70">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  1:1 Mentorship • Start Anytime
                </span>
              </div>

              <h1 className="display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-paper tracking-tight leading-[1.05]">
                {course.name}
              </h1>

              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-bone/70 font-light">
                {course.promise}
              </p>
            </Reveal>

            {/* Key Metrics Bar */}
            <Reveal delay={100}>
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl border border-line bg-white/60 p-4 shadow-sm">
                <div>
                  <span className="block text-[10px] uppercase font-semibold tracking-wider text-bone/45">
                    Duration
                  </span>
                  <span className="text-sm font-bold text-paper mt-0.5 block">
                    {course.duration}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-semibold tracking-wider text-bone/45">
                    Format
                  </span>
                  <span className="text-sm font-bold text-paper mt-0.5 block">{course.format}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-semibold tracking-wider text-bone/45">
                    Mentorship
                  </span>
                  <span className="text-sm font-bold text-coral-text mt-0.5 block">
                    1:1 Dedicated
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-semibold tracking-wider text-bone/45">
                    Course Fee
                  </span>
                  <span className="text-sm font-bold text-paper mt-0.5 block">{course.price}</span>
                </div>
              </div>
            </Reveal>

            {/* Tools Taught */}
            <Reveal delay={150}>
              <div className="mt-6">
                <span className="block text-xs font-semibold uppercase tracking-wider text-bone/50 mb-3">
                  Software &amp; Tools Mastered
                </span>
                <div className="flex flex-wrap gap-2">
                  {course.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-line bg-ink-2/50 px-3 py-1.5 text-xs font-medium text-paper"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Action Buttons */}
            <Reveal delay={200} className="mt-8 flex flex-wrap items-center gap-4">
              <PillLink to="/contact" variant="coral" className="px-7 py-3 text-sm font-semibold">
                Book a free demo <ArrowUpRight className="size-4 ml-1" />
              </PillLink>
              <PillLink to="/contact" variant="ghost" className="px-6 py-3 text-sm">
                Talk to a Mentor
              </PillLink>
            </Reveal>
          </div>

          {/* Right Column: Hero Visual Image */}
          <Reveal delay={120} className="w-full">
            <div className="relative aspect-[16/11] sm:aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-white shadow-xl">
              <img
                src={course.image}
                alt={`${course.name} course banner`}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-paper/80 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/90 backdrop-blur-md p-3.5 border border-line/60 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-paper block">{course.name}</span>
                  <span className="text-[11px] text-bone/60 block">{course.hook}</span>
                </div>
                <span className="rounded-md bg-coral/10 text-coral-text font-bold text-xs px-2.5 py-1 shrink-0">
                  {course.duration}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Curriculum Breakdown: Two Splits by Duration ---------- */}
      {course.splits ? (
        <section className="border-t border-line bg-ink-2/50 px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="text-center mb-10 flex flex-col items-center">
              <Reveal>
                <Eyebrow index="01" tone="warm" className="justify-center mb-3">
                  Curriculum by Duration
                </Eyebrow>
                <SectionHeading className="mx-auto max-w-2xl">
                  Structured by week. <Accent>Built for mastery.</Accent>
                </SectionHeading>
                <p className="mt-3 max-w-xl text-base text-bone/60 font-light">
                  Choose your duration track based on your career goals — from fast-track
                  foundations to studio-level advanced production with 1:1 weekly mentor reviews.
                </p>
              </Reveal>

              {/* Dual Track Switcher Tabs */}
              <Reveal delay={100} className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setActiveSplit("split1")}
                  className={cn(
                    "flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 shadow-sm",
                    activeSplit === "split1"
                      ? "bg-coral text-paper shadow-coral/25 shadow-md scale-105"
                      : "bg-white border border-line text-paper hover:border-coral/40",
                  )}
                >
                  <BookOpen className="size-4" />
                  {course.splits.split1.label}
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      activeSplit === "split1" ? "bg-black/10 text-paper" : "bg-ink-2 text-bone/60",
                    )}
                  >
                    {course.splits.split1.duration}
                  </span>
                </button>

                <button
                  onClick={() => setActiveSplit("split2")}
                  className={cn(
                    "flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 shadow-sm",
                    activeSplit === "split2"
                      ? "bg-coral text-paper shadow-coral/25 shadow-md scale-105"
                      : "bg-white border border-line text-paper hover:border-coral/40",
                  )}
                >
                  <Sparkles className="size-4" />
                  {course.splits.split2.label}
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      activeSplit === "split2" ? "bg-black/10 text-paper" : "bg-ink-2 text-bone/60",
                    )}
                  >
                    {course.splits.split2.duration}
                  </span>
                </button>
              </Reveal>
            </div>

            {/* Split Content Description Card */}
            {currentSplit && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSplit}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Track Summary Banner */}
                  <div className="rounded-2xl border border-line bg-white p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="size-2 rounded-full bg-coral animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-wider text-coral-text">
                          Active Syllabus View
                        </span>
                      </div>
                      <h3 className="display text-2xl text-paper font-bold mt-1">
                        {currentSplit.label} ({currentSplit.duration})
                      </h3>
                      <p className="text-sm text-bone/65 mt-1 font-light">
                        {currentSplit.description}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <a
                        href={`/downloads/syllabus/${course.slug}.pdf`}
                        download={`DesignPhoenix-${course.slug}-syllabus.pdf`}
                        className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium text-paper transition-colors hover:bg-paper hover:text-ink"
                      >
                        Download Syllabus PDF <Download className="size-3.5 ml-1" />
                      </a>
                    </div>
                  </div>

                  {/* Modules Week-by-Week Grid */}
                  <div className="grid gap-6 md:grid-cols-2">
                    {currentSplit.modules.map((m, i) => (
                      <div
                        key={m.week}
                        className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-sm hover:shadow-lg hover:border-coral/30 transition-all duration-300"
                      >
                        <div>
                          {/* Module Header */}
                          <div className="flex items-center justify-between gap-3 mb-3">
                            <span className="rounded-lg bg-coral/10 text-coral-text font-bold text-xs px-2.5 py-1">
                              {m.week}
                            </span>
                            <span className="text-[11px] font-medium text-bone/45">
                              Module 0{i + 1}
                            </span>
                          </div>

                          <h4 className="display text-xl text-paper font-bold group-hover:text-coral-text transition-colors mb-2">
                            {m.title}
                          </h4>

                          <p className="text-sm leading-relaxed text-bone/65 mb-4">{m.body}</p>

                          {/* Topics List Tags */}
                          {m.topics && m.topics.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-line/60">
                              <span className="block text-[11px] font-semibold uppercase tracking-wider text-bone/50 mb-2">
                                Topics &amp; Concepts Covered:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {m.topics.map((topic) => (
                                  <span
                                    key={topic}
                                    className="rounded-md bg-ink-2 border border-line/70 px-2.5 py-1 text-xs text-bone/80 font-medium"
                                  >
                                    {topic}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Practical milestone */}
                        <div className="mt-5 pt-3 border-t border-line/40 flex items-center gap-2 text-xs text-bone/60">
                          <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                          <span>
                            Includes 1:1 practical assignment &amp; mentor code/art review
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </section>
      ) : null}

      {/* ---------- What Outcomes You Graduate With ---------- */}
      {course.outcomes && (
        <section className="border-t border-line bg-white px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="text-center mb-14">
              <Reveal>
                <Eyebrow index="02" tone="warm" className="justify-center mb-3">
                  Career Outcomes
                </Eyebrow>
                <SectionHeading className="mx-auto max-w-2xl">
                  What you graduate with. <Accent>Real work to show.</Accent>
                </SectionHeading>
                <p className="mt-3 max-w-xl mx-auto text-base text-bone/60 font-light">
                  Our graduates don't leave with just theory — they leave with real shipped client
                  pieces, a course certificate, and placement support.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Card 1: Eligible Career Roles */}
              <Reveal delay={0}>
                <div className="flex flex-col justify-between h-full rounded-2xl border border-line bg-ink-2/30 p-7 shadow-sm hover:shadow-md hover:border-coral/30 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-center size-12 rounded-xl bg-coral/10 text-coral-text mb-5">
                      <Briefcase className="size-6" />
                    </div>
                    <h4 className="display text-2xl text-paper font-bold mb-2">
                      Eligible Career Roles
                    </h4>
                    <p className="text-xs text-bone/60 mb-5 leading-relaxed">
                      Industry job profiles you are qualified for immediately upon graduation:
                    </p>
                    <ul className="space-y-2.5">
                      {course.outcomes.roles.map((role) => (
                        <li
                          key={role}
                          className="flex items-center gap-2.5 text-sm font-semibold text-paper"
                        >
                          <span className="size-1.5 rounded-full bg-coral shrink-0" />
                          {role}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line/60 text-xs text-bone/50">
                    Direct studio referrals &amp; 12-month placement assistance.
                  </div>
                </div>
              </Reveal>

              {/* Card 2: Shipped Portfolio Pieces */}
              <Reveal delay={100}>
                <div className="flex flex-col justify-between h-full rounded-2xl border border-line bg-ink-2/30 p-7 shadow-sm hover:shadow-md hover:border-coral/30 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-center size-12 rounded-xl bg-coral/10 text-coral-text mb-5">
                      <Layers className="size-6" />
                    </div>
                    <h4 className="display text-2xl text-paper font-bold mb-2">
                      Shipped Portfolio Pieces
                    </h4>
                    <p className="text-xs text-bone/60 mb-5 leading-relaxed">
                      Tangible, production-grade assets you build and ship to your public reel:
                    </p>
                    <ul className="space-y-2.5">
                      {course.outcomes.builds.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-paper">
                          <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line/60 text-xs text-bone/50">
                    Critiqued 1:1 and polished until recruiter-ready.
                  </div>
                </div>
              </Reveal>

              {/* Card 3: Certification & Career Support */}
              <Reveal delay={200}>
                <div className="flex flex-col justify-between h-full rounded-2xl border border-line bg-ink-2/30 p-7 shadow-sm hover:shadow-md hover:border-coral/30 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-center size-12 rounded-xl bg-coral/10 text-coral-text mb-5">
                      <Award className="size-6" />
                    </div>
                    <h4 className="display text-2xl text-paper font-bold mb-2">
                      Certificate &amp; Career Support
                    </h4>
                    <p className="text-xs text-bone/60 mb-5 leading-relaxed">
                      What you receive alongside your portfolio:
                    </p>
                    <div className="space-y-3">
                      <div className="rounded-xl border border-line bg-white p-3.5">
                        <span className="text-xs font-bold text-paper block">
                          Course Completion Certificate
                        </span>
                        <span className="text-[11px] text-bone/60 block mt-0.5">
                          Awarded when you finish your course.
                        </span>
                      </div>
                      <div className="rounded-xl border border-line bg-white p-3.5">
                        <span className="text-xs font-bold text-coral-text block">
                          12-Month Placement Support
                        </span>
                        <span className="text-[11px] text-bone/60 block mt-0.5">
                          Mock technical interviews, portfolio reviews, and hiring partner intros.
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-line/60 text-xs text-bone/50">
                    Placement support with introductions to 50+ partner studios.
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Related Student Work from this Discipline ---------- */}
      {related.length > 0 && !isLocked("/portfolio") && (
        <section className="border-t border-line bg-ink-2/30 px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <Eyebrow index="03" tone="warm">
                  Student Portfolios
                </Eyebrow>
                <h3 className="display text-3xl text-paper font-bold mt-2">
                  Works created by students in this domain
                </h3>
              </div>
              <PillLink to="/portfolio" variant="ghost" className="!px-4 !py-2 text-xs">
                View all domain portfolios <ArrowUpRight className="size-3.5 ml-1" />
              </PillLink>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {related.slice(0, 3).map((cs) => (
                <Link
                  key={cs.slug}
                  to="/portfolio/$slug"
                  params={{ slug: cs.slug }}
                  className="group block overflow-hidden rounded-2xl border border-line bg-white shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-coral-text">
                      {cs.discipline}
                    </span>
                    <h5 className="display text-lg text-paper font-bold mt-1 group-hover:text-coral-text transition-colors">
                      {cs.title}
                    </h5>
                    <p className="text-xs text-bone/55 mt-2 line-clamp-2">{cs.brief}</p>
                    <div className="mt-4 pt-3 border-t border-line/60 flex items-center justify-between text-xs text-bone/50">
                      <span>Featured: {cs.student}</span>
                      <span className="font-semibold text-coral-text group-hover:underline transition-colors flex items-center gap-1">
                        View student works <ChevronRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Enrollment & 1:1 CTA ---------- */}
      <section className="border-t border-line bg-white px-5 py-20 text-center md:px-10">
        <div className="mx-auto max-w-[800px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/10 border border-coral/20 px-3.5 py-1 text-xs font-semibold text-coral-text mb-4">
            <UserCheck className="size-3.5" />
            1:1 Mentorship Admissions Open — Start Anytime
          </span>
          <SectionHeading className="mx-auto max-w-xl text-3xl sm:text-4xl md:text-5xl">
            Start your 1:1 mentorship in <Accent>{course.name}</Accent>
          </SectionHeading>
          <p className="mt-4 text-base text-bone/65 font-light leading-relaxed max-w-lg mx-auto">
            Direct 1-on-1 studio critique, customized schedule, and tailored portfolio mentorship
            from working industry professionals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PillLink to="/contact" variant="coral" className="px-8 py-3.5 text-sm font-semibold">
              Book a free demo <ArrowUpRight className="size-4 ml-1" />
            </PillLink>
            <PillLink to="/services" variant="ghost" className="px-6 py-3.5 text-sm">
              Explore All Courses
            </PillLink>
          </div>
        </div>
      </section>
    </main>
  );
}
