import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE_URL, isLocked } from "@/lib/studio";
import {
  ArrowUpRight,
  Sparkles,
  Star,
  UserCheck,
  Check,
  Repeat,
  Layers,
  Compass,
  Cpu,
  TrendingUp,
  Award,
  Clock,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

import {
  courses,
  partners,
  stats,
  testimonials,
  curriculumHighlights,
  faqs,
  tracks,
  painPoints,
  audienceFit,
  learningComparison,
  STUDIO,
  type Track,
} from "@/lib/site-data";
import { CountUp, PillLink, FAQAccordion } from "@/components/site/primitives";
import { cn } from "@/lib/utils";
import { HeroBackgroundVideo } from "@/components/site/hero-background-video";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `DesignPhoenix — India's Leading 1:1 Creative Arts & AVGC Academy` },
      {
        name: "description",
        content:
          "India's #1 1:1 Creative Arts Academy. 3000+ Alumni. Animation, VFX, UI/UX, Game Dev, CAD & more, with placement support.",
      },
      {
        property: "og:title",
        content: "DesignPhoenix — India's Leading 1:1 Creative Arts & AVGC Academy",
      },
      {
        property: "og:description",
        content: "India's #1 1:1 Creative Arts Academy with 3000+ Alumni and placement support.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      {
        name: "keywords",
        content:
          "1:1 animation mentor, 1 on 1 VFX training, UI/UX design course, game development, creative arts academy, AVGC, design school India",
      },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      // First hero frame, shown instantly while the background video loads
      { rel: "preload", as: "image", href: "/videos/hero/vfx.webp", fetchPriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "DesignPhoenix",
          logo: `${SITE_URL}/logo.png`,
          image: `${SITE_URL}/logo.png`,
          url: `${SITE_URL}/`,
          description: "India's Leading 1:1 Creative Arts & AVGC Academy",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Hosur",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

// Pain point icon helper
const painPointIcons: Record<string, React.ElementType> = {
  Repeat,
  Layers,
  Compass,
  UserCheck,
  Cpu,
  TrendingUp,
};

const lineIn = {
  hidden: { y: "105%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

function Index() {
  const [activeTrack, setActiveTrack] = useState<"All" | Track>("All");

  const filteredCourses =
    activeTrack === "All" ? courses : courses.filter((c) => c.track === activeTrack);

  return (
    <main className="overflow-x-hidden bg-ink text-paper">
      {/* =========================================================================
          HERO — 1:1 Creative Arts & AVGC Academy
         ========================================================================= */}
      <section className="relative isolate flex min-h-[calc(100svh-var(--announcement-h,0px))] flex-col justify-between overflow-hidden bg-gradient-to-b from-[#141211] via-[#0E0D0C] to-[#0A0908] text-white">
        {/* Background reel: VFX, animation, editing and designing clips, crossfading */}
        <HeroBackgroundVideo />
        {/* Darken the left side so the copy stays readable over any frame */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/50 lg:via-black/60 lg:to-black/25" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />

        {/* Ambient atmospheric studio lighting */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(72,202,228,0.14),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(91,110,99,0.1),transparent_50%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-cinema to-transparent" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-5 pb-14 pt-24 sm:pt-28 md:px-10 lg:pb-20 lg:pt-[6.5rem]">
          {/* Top row: live indicator */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 py-1 pl-2.5 pr-3.5 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-tally/70" />
                <span className="relative size-2 rounded-full bg-tally" />
              </span>
              <span>1:1 Live Studio • 2027 Admissions Open</span>
            </span>
          </div>

          <div className="my-auto grid gap-10 py-6 lg:py-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Heading, Copy, Metrics, CTAs, Rating snippet */}
            <div className="lg:col-span-6 xl:col-span-5 max-w-2xl">
              <h1 className="font-cine text-[clamp(2.4rem,5.2vw,5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.01em]">
                <span className="block overflow-hidden pb-[0.04em]">
                  <motion.span
                    className="block"
                    variants={lineIn}
                    initial="hidden"
                    animate="show"
                    custom={0}
                  >
                    India's Leading
                  </motion.span>
                </span>{" "}
                <span className="block overflow-hidden pb-[0.04em]">
                  <motion.span
                    className="block text-coral-text"
                    variants={lineIn}
                    initial="hidden"
                    animate="show"
                    custom={1}
                  >
                    1:1 Creative Arts
                  </motion.span>
                </span>{" "}
                <span className="block overflow-hidden pb-[0.04em]">
                  <motion.span
                    className="block"
                    variants={lineIn}
                    initial="hidden"
                    animate="show"
                    custom={2}
                  >
                    &amp; AVGC Academy
                  </motion.span>
                </span>
              </h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-white/75 sm:text-lg">
                  Eighteen specialized creative disciplines, taught 1:1 by working studio
                  professionals. Personalized 1-on-1 feedback, tailored pacing, and real-world
                  client portfolios. Join 3000+ alumni who transformed their careers.
                </p>

                <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-l-2 border-coral pl-4 text-xs sm:text-sm">
                  <div className="flex items-center gap-1.5">
                    <Clock className="size-4 text-white/50" />
                    <dt className="text-white/55">Duration:</dt>
                    <dd className="font-semibold text-white">
                      3 to 12 months, depending on the course
                    </dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <UserCheck className="size-4 text-white/50" />
                    <dt className="text-white/55">Mentorship:</dt>
                    <dd className="font-semibold text-white">1:1 Dedicated Live</dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award className="size-4 text-white/50" />
                    <dt className="text-white/55">Outcome:</dt>
                    <dd className="font-semibold text-white">Placement support</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <PillLink
                    to="/contact"
                    variant="coral"
                    className="justify-center text-center px-7 py-3.5 text-sm font-semibold shadow-xl shadow-coral/30"
                  >
                    Book a free demo <ArrowUpRight className="size-4" />
                  </PillLink>
                  <PillLink
                    to="/services"
                    variant="ghost-light"
                    className="justify-center text-center px-6 py-3.5 text-sm"
                  >
                    Explore 18 Disciplines
                  </PillLink>
                </div>

                {/* Social proof & Mentor slate under CTAs */}
                <div className="mt-6 flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="grid size-7 place-items-center rounded-full bg-coral text-[9px] font-bold text-paper ring-2 ring-black">
                        AK
                      </div>
                      <div className="grid size-7 place-items-center rounded-full bg-emerald-600 text-[9px] font-bold text-white ring-2 ring-black">
                        RV
                      </div>
                      <div className="grid size-7 place-items-center rounded-full bg-violet-600 text-[9px] font-bold text-white ring-2 ring-black">
                        PS
                      </div>
                    </div>
                    <p className="text-xs text-white/70">3,000+ students mentored</p>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 border-l border-white/10 pl-4 text-xs text-white/70">
                    <UserCheck className="size-3.5 text-coral-text shrink-0" />
                    <span>Critiques from DNEG, Prana &amp; Swiggy leads</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          STATS + PARTNERS — the end-credits strip
         ========================================================================= */}
      <section className="bg-cinema text-white">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 border-y border-white/10 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "flex flex-col gap-1 px-5 py-8 md:px-8",
                i % 2 === 1 && "border-l border-white/10 md:border-l",
                i > 0 && "md:border-l md:border-white/10",
                i >= 2 && "border-t border-white/10 md:border-t-0",
              )}
            >
              <span className="font-cine text-5xl font-extrabold tracking-tight sm:text-6xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </span>
              <span className="text-sm text-white/55">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="py-10">
          <p className="mx-auto max-w-[1400px] px-5 text-[11px] font-semibold tracking-[0.2em] text-white/40 md:px-10">
            ALUMNI WORKING AT LEADING STUDIOS &amp; GLOBAL AGENCIES
          </p>
          <div className="group mt-6 overflow-hidden">
            <div className="marquee-track group-hover:[animation-play-state:paused]">
              {[...partners, ...partners].map((p, i) => (
                <span
                  key={`${p}-${i}`}
                  aria-hidden={i >= partners.length ? true : undefined}
                  className="shrink-0 px-7 font-cine text-4xl font-bold uppercase text-white/25 transition-colors duration-300 hover:text-white sm:text-5xl"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PAIN POINTS — "Sound familiar?"
         ========================================================================= */}
      <section className="bg-ink-2 px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm font-semibold text-coral-text">
              <span>✦ Sound familiar?</span>
            </p>
            <h2 className="mt-3 font-cine text-5xl font-extrabold leading-[0.95] text-paper sm:text-6xl">
              Struggling to understand where to start or how to grow?
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-steel">
              Most creative learners get stuck between generic YouTube tutorials and crowded
              classroom batches. Here is why standard training fails:
            </p>
          </div>

          <ul className="border-t border-paper/15">
            {painPoints.map((item) => {
              const IconComponent = painPointIcons[item.icon] || Repeat;
              return (
                <li
                  key={item.title}
                  className="group grid grid-cols-[auto_1fr] gap-5 border-b border-paper/15 py-7 sm:gap-7"
                >
                  <span className="grid size-12 place-items-center rounded-lg bg-white text-paper ring-1 ring-paper/10 transition-colors duration-300 group-hover:bg-coral group-hover:text-paper group-hover:ring-coral">
                    <IconComponent className="size-5 stroke-[1.75]" />
                  </span>
                  <div>
                    <h3 className="font-cine text-2xl font-bold text-paper sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-steel sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* =========================================================================
          PROGRAMS — filterable catalogue on the dark stage
         ========================================================================= */}
      <section className="bg-night px-5 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold text-coral-text">1:1 Studio Programs</p>
              <h2 className="mt-3 font-cine text-5xl font-extrabold leading-[0.95] sm:text-7xl">
                Industry-Ready 1:1 Programs
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">
                Choose from 18 specialized creative disciplines. Every program is built backwards
                from a signature portfolio piece with personalized 1-on-1 critique every week.
              </p>
            </div>
          </div>

          {/* Track filter */}
          <div
            role="tablist"
            aria-label="Filter programs by track"
            className="no-scrollbar mt-10 flex gap-2 overflow-x-auto border-b border-white/10"
          >
            {tracks.map((t) => (
              <button
                key={t}
                role="tab"
                type="button"
                aria-selected={activeTrack === t}
                onClick={() => setActiveTrack(t as "All" | Track)}
                className={cn(
                  "relative shrink-0 px-3 pb-4 pt-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-coral",
                  activeTrack === t ? "text-white" : "text-white/45 hover:text-white/80",
                )}
              >
                {t}
                {activeTrack === t && (
                  <motion.span
                    layoutId="track-underline"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-coral"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.slice(0, 6).map((c) => (
              <article key={c.slug} className="group relative flex flex-col">
                <Link
                  to="/services/$slug"
                  params={{ slug: c.slug }}
                  aria-label={c.name}
                  className="absolute inset-0 z-10 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-black">
                  <img
                    src={c.image}
                    alt={`${c.name} course banner`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                      {c.track}
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full bg-coral px-2.5 py-1 text-xs font-semibold text-paper">
                      <UserCheck className="size-3" />
                      <span>1:1 Live</span>
                    </span>
                  </div>
                  <div className="absolute inset-x-5 bottom-5">
                    <h3 className="font-cine text-4xl font-extrabold leading-[0.95] text-white">
                      {c.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-white/70">{c.hook}</p>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
                  {[
                    `${c.duration} Program`,
                    `1:1 Live Mentorship`,
                    `${c.tools.length}+ Industry Tools`,
                    `Portfolio & Certificate`,
                  ].map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs leading-snug text-white/55"
                    >
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-coral" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-cine text-2xl font-bold">{c.price}</span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-coral-text transition-transform duration-300 group-hover:translate-x-1">
                    View Syllabus
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <PillLink
              to="/services"
              variant="coral"
              className="px-8 py-4 text-sm font-semibold shadow-lg shadow-coral/25"
            >
              Explore All 18 Disciplines &amp; Syllabus <ArrowUpRight className="size-4" />
            </PillLink>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY CHOOSE US & AUDIENCE FIT — two takes, side by side
         ========================================================================= */}
      <section className="bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-coral-text">
              Why Choose Us · Complete Transparency
            </p>
            <h2 className="mt-3 font-cine text-5xl font-extrabold leading-[0.95] text-paper sm:text-7xl">
              The DesignPhoenix Advantage
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-steel">
              Our 1:1 studio mentorship is intensive, personalized, and built for dedicated creators
              who want real client portfolios and placement support.
            </p>
          </div>

          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[3fr_2fr]">
            <div className="rounded-2xl bg-ink-2 p-4 sm:p-8">
              <table className="w-full table-fixed text-left text-sm">
                <caption className="sr-only">
                  DesignPhoenix compared with typical colleges and video courses
                </caption>
                <thead>
                  <tr className="align-bottom">
                    <th scope="col" className="w-[24%] pb-4 pr-2">
                      <span className="sr-only">What you get</span>
                    </th>
                    <th scope="col" className="px-2 pb-4 font-medium text-steel sm:px-4">
                      Typical colleges &amp; video courses
                    </th>
                    <th scope="col" className="px-2 pb-4 font-semibold text-paper sm:px-4">
                      DesignPhoenix
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {learningComparison.map((row) => (
                    <tr key={row.aspect} className="border-t border-paper/10 align-top">
                      <th scope="row" className="py-4 pr-2 font-semibold text-paper">
                        {row.aspect}
                      </th>
                      <td className="px-2 py-4 leading-relaxed text-steel sm:px-4">
                        {row.typical}
                      </td>
                      <td className="bg-coral/10 px-2 py-4 font-medium leading-relaxed text-paper sm:px-4">
                        {row.ours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="relative flex flex-col overflow-hidden rounded-2xl bg-night p-7 text-white sm:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-coral/25 blur-[90px]" />
              <h3 className="relative font-cine text-4xl font-bold">This is for you if you are</h3>
              <ul className="relative mt-6 divide-y divide-white/10 border-y border-white/10">
                {audienceFit.forYou.map((item) => (
                  <li key={item} className="flex items-start gap-4 py-4">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-300">
                      <Check className="size-3 stroke-[3]" />
                    </span>
                    <span className="text-sm leading-relaxed text-white/85">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          STUDIO ROADMAP — four phases laid out like a timeline track
         ========================================================================= */}
      <section className="bg-ink-2 px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-coral-text">Studio Production Roadmap</p>
            <h2 className="mt-3 font-cine text-5xl font-extrabold leading-[0.95] text-paper sm:text-7xl">
              How you learn, build, and ship to industry
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-steel">
              Example: our 6-month track. A structured 24-week progression from creative foundations
              to an elite portfolio showreel under direct 1:1 studio art direction.
            </p>
          </div>

          <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {/* the track */}
            <span
              aria-hidden
              className="absolute left-0 right-0 top-[7px] hidden h-px bg-paper/15 lg:block"
            />
            {curriculumHighlights.map((step, idx) => (
              <li key={step.title} className="relative flex flex-col">
                <span className="relative z-10 block size-[15px] rounded-full border-[3px] border-ink-2 bg-coral ring-1 ring-coral" />
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="font-cine text-2xl font-bold text-coral-text">
                    Phase 0{idx + 1}
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 text-xs text-steel ring-1 ring-paper/10">
                    {(step.module.split(":")[0] ?? "").trim()}
                  </span>
                </div>
                <h3 className="mt-3 font-cine text-3xl font-bold leading-tight text-paper">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{step.description}</p>
                <div className="mt-5 border-t border-paper/10 pt-4">
                  <span className="mb-2 block text-xs font-semibold text-paper">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1.5">
                    {step.topics.slice(0, 3).map((topic) => (
                      <li key={topic} className="flex items-start gap-2 text-sm text-steel">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-coral" />
                        <span className="leading-snug">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-paper/10 pt-8 text-sm text-paper/80">
            <span className="flex items-center gap-2 font-medium">
              <Sparkles className="size-4 text-coral-text" />
              50+ Direct Studio Hiring Partners
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          TESTIMONIALS — tall reel-style cards
         ========================================================================= */}
      <section className="bg-night px-5 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-coral-text">Testimonials</p>
              <h2 className="mt-3 font-cine text-5xl font-extrabold leading-[0.95] sm:text-7xl">
                What our students say
              </h2>
            </div>
            {!isLocked("/success-stories") && (
              <PillLink
                to="/success-stories"
                variant="coral"
                className="self-start px-7 py-3.5 text-sm font-semibold md:self-auto"
              >
                Read Full Success Stories &amp; Salary Jumps <ArrowUpRight className="size-4" />
              </PillLink>
            )}
          </div>

          <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className={cn(
                  "relative flex w-[82%] shrink-0 snap-start flex-col justify-between rounded-2xl p-7 ring-1 ring-white/10 sm:w-[60%] md:w-auto",
                  i % 3 === 1 ? "bg-coral text-paper ring-0" : "bg-white/[0.04]",
                )}
              >
                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={cn(
                          "size-4",
                          i % 3 === 1 ? "fill-paper text-paper" : "fill-amber-400 text-amber-400",
                        )}
                      />
                    ))}
                  </div>
                  <blockquote className="mt-6 text-lg leading-relaxed">"{t.quote}"</blockquote>
                </div>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-current/15 pt-5">
                  <div
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-full font-cine text-lg font-bold",
                      i % 3 === 1 ? "bg-white text-coral-deep" : "bg-coral text-paper",
                    )}
                  >
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{t.name}</p>
                    <p
                      className={cn(
                        "truncate text-xs",
                        i % 3 === 1 ? "text-paper/75" : "text-white/50",
                      )}
                    >
                      {t.course} → {t.outcome}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FAQ
         ========================================================================= */}
      <section className="bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-sm font-semibold text-coral-text">FAQs</p>
            <h2 className="mt-3 font-cine text-6xl font-extrabold leading-[0.95] text-paper sm:text-7xl">
              Got questions?
            </h2>
          </div>
          <FAQAccordion items={faqs.flatMap((cat) => cat.items)} />
        </div>
      </section>

      {/* =========================================================================
          FINAL CTA — back to the screen
         ========================================================================= */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#141211] via-[#0E0D0C] to-[#0A0908] px-5 py-28 text-white md:px-10 md:py-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(72,202,228,0.12),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(91,110,99,0.1),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />

        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-cine text-[clamp(3.4rem,10vw,9rem)] font-extrabold uppercase leading-[0.86]">
            Ready to start your
            <br />
            creative journey?
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
            Join 3000+ students who transformed their careers with our 1:1 mentorship programs.
            Start anytime with personalized scheduling.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <PillLink
              to="/contact"
              variant="coral"
              className="px-8 py-4 text-sm font-semibold shadow-xl shadow-coral/30"
            >
              Book a free demo
            </PillLink>
            <a
              href={STUDIO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="size-4" />
              Chat on WhatsApp (+91 8220779312)
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
