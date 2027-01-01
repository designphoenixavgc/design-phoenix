import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/studio";
import { ArrowUpRight, UserCheck, CheckCircle2, ChevronLeft, Quote } from "lucide-react";
import { Accent, Eyebrow, PillLink, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/portfolio/$slug")({
  // Portfolio content is loaded on demand so it stays out of the main bundle.
  loader: async ({ params }) => {
    const { domainPortfolios, courses, legacySlugAliases } = await import("@/lib/site-data");
    // Resolve slug or legacy alias
    const targetSlug = legacySlugAliases[params.slug] || params.slug;
    const domain = domainPortfolios.find(
      (d) => d.slug === targetSlug || d.courseSlug === targetSlug,
    );

    if (!domain) throw notFound();
    const course = courses.find((c) => c.slug === domain.courseSlug) ?? null;
    return { domain, course };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Portfolio not found" }, { name: "robots", content: "noindex" }] };
    }
    const { domain } = loaderData;
    const url = `${SITE_URL}/portfolio/${params.slug}`;
    return {
      meta: [
        { title: `${domain.worksTitle} — Student Projects | DesignPhoenix Academy` },
        {
          name: "description",
          content: `Explore student projects, 3D models, reels, and production artwork in ${domain.worksTitle} developed with 1:1 industry mentorship.`,
        },
        {
          property: "og:title",
          content: `${domain.worksTitle} — Student Projects | DesignPhoenix Academy`,
        },
        {
          property: "og:description",
          content: domain.tagline,
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: DomainPortfolioPage,
});

function DomainPortfolioPage() {
  const { domain, course } = Route.useLoaderData();

  return (
    <main className="pt-24 md:pt-28 bg-ink">
      {/* Breadcrumbs & Domain Hero */}
      <section className="mx-auto max-w-[1400px] px-5 py-8 md:px-10">
        <div className="flex items-center gap-2 text-xs text-bone/50 mb-6">
          <Link to="/" className="hover:text-paper transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/portfolio" className="hover:text-paper transition-colors">
            Portfolio
          </Link>
          <span>/</span>
          <span className="text-coral-text font-medium">{domain.worksTitle}</span>
        </div>

        <Reveal>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="rounded-full bg-coral/10 border border-coral/20 px-3.5 py-1 text-xs font-semibold text-coral-text uppercase tracking-wider">
              {domain.discipline}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-2 border border-line px-3 py-1 text-xs text-bone/70">
              <UserCheck className="size-3 text-coral-text" />
              1:1 Mentor Guided Projects
            </span>
            <span className="rounded-full bg-white/70 border border-line px-3 py-1 text-xs text-bone/60">
              {domain.track}
            </span>
          </div>

          <h1 className="display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-paper tracking-tight leading-[1.08] max-w-4xl font-bold">
            <Accent>{domain.worksTitle}</Accent>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-bone/70 max-w-2xl font-light leading-relaxed">
            {domain.overview}
          </p>

          {/* Quick Domain Metrics */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            <div className="rounded-xl border border-line bg-white/80 p-4 shadow-sm">
              <div className="text-xs font-medium text-bone/50 uppercase tracking-wider">
                Student Projects
              </div>
              <div className="mt-1 text-2xl font-bold text-paper font-poppins">
                {domain.studentWorks.length} Featured
              </div>
            </div>
            <div className="rounded-xl border border-line bg-white/80 p-4 shadow-sm">
              <div className="text-xs font-medium text-bone/50 uppercase tracking-wider">
                Guidance
              </div>
              <div className="mt-1 text-2xl font-bold text-coral-text font-poppins">1:1 Mentor</div>
            </div>
            <div className="rounded-xl border border-line bg-white/80 p-4 shadow-sm">
              <div className="text-xs font-medium text-bone/50 uppercase tracking-wider">
                Software Tools
              </div>
              <div className="mt-1 text-2xl font-bold text-paper font-poppins">
                {domain.tools.length}+ Tools
              </div>
            </div>
            <div className="rounded-xl border border-line bg-white/80 p-4 shadow-sm">
              <div className="text-xs font-medium text-bone/50 uppercase tracking-wider">
                After the course
              </div>
              <div className="mt-1 text-2xl font-bold text-emerald-600 font-poppins">
                Placement support
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Student Works Showcase Gallery */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 border-t border-line/60">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <Eyebrow index="01" tone="warm">
                Featured Projects
              </Eyebrow>
              <h2 className="display text-3xl sm:text-4xl text-paper font-bold mt-2">
                Projects built by our <Accent>students</Accent>
              </h2>
              <p className="mt-2 text-sm text-bone/65 max-w-xl font-light">
                Here are the real projects created by students in {domain.domainName} with
                one-on-one help from their mentor.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-bone/50">Software Used:</span>
              <div className="flex flex-wrap gap-1.5">
                {domain.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-white border border-line px-2 py-0.5 text-xs font-medium text-paper"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Student Works Cards */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {domain.studentWorks.map((work, i) => (
            <Reveal as="article" key={work.title} delay={i * 80}>
              <div className="group flex flex-col h-full overflow-hidden rounded-2xl border border-line bg-white shadow-sm hover:shadow-xl hover:border-coral/40 transition-all duration-300">
                {/* Media Image */}
                <div className="relative aspect-[16/11] overflow-hidden bg-ink-2">
                  <img
                    src={work.image}
                    alt={work.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-paper/85 via-transparent to-transparent opacity-60" />

                  {/* Student Tag */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                    <span className="rounded-full bg-paper/90 backdrop-blur-md px-3 py-1 font-semibold text-ink border border-line/40">
                      By {work.student}
                    </span>
                    {work.placement ? (
                      <span className="rounded-full bg-coral px-2.5 py-0.5 text-[10px] font-semibold text-paper shadow-sm">
                        {work.placement}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6 justify-between">
                  <div>
                    <h3 className="display text-xl font-bold text-paper group-hover:text-coral-text transition-colors">
                      {work.title}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-bone/70 font-light">
                      {work.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-line/60">
                    <div className="flex items-start gap-2 text-xs text-bone/60">
                      <CheckCircle2 className="size-3.5 shrink-0 text-emerald-500 mt-0.5" />
                      <span className="font-medium text-paper/80">{work.highlight}</span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {work.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded bg-ink-2 px-2 py-0.5 text-[10px] font-medium text-bone/70 border border-line/40"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills Mastered in this Domain */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 border-t border-line/60">
        <Reveal>
          <Eyebrow index="02" tone="warm">
            Key Skills
          </Eyebrow>
          <h2 className="display text-3xl text-paper font-bold mt-2">
            Skills learned in <Accent>{domain.domainName}</Accent>
          </h2>
          <p className="mt-2 text-sm text-bone/65 max-w-xl font-light">
            Every student learns practical, hands-on skills that employers and freelance clients
            look for.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {domain.keySkills.map((skill, idx) => (
              <div
                key={skill}
                className="flex items-center gap-3.5 rounded-xl border border-line bg-white/90 p-4 shadow-sm"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-coral/10 text-xs font-bold text-coral-text">
                  0{idx + 1}
                </span>
                <span className="text-sm font-semibold text-paper">{skill}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Student Spotlight Quote */}
      {domain.featuredQuote ? (
        <section className="border-y border-line bg-white px-5 py-16 md:px-10">
          <div className="mx-auto max-w-[1000px] text-center">
            <Reveal>
              <Quote className="size-10 text-coral/30 mx-auto mb-4" />
              <blockquote className="display text-xl sm:text-2xl md:text-3xl text-paper font-light leading-relaxed">
                "{domain.featuredQuote}"
              </blockquote>
              <div className="mt-6 flex items-center justify-center gap-3">
                <div className="size-9 rounded-full bg-coral/15 flex items-center justify-center text-sm font-bold text-coral-text">
                  {domain.featuredStudent.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold text-paper">{domain.featuredStudent}</div>
                  <div className="text-xs text-bone/60">
                    DesignPhoenix Graduate • {domain.domainName}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Action / Course Bridge */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 text-center md:px-10">
        <Reveal>
          <SectionHeading className="mx-auto max-w-2xl text-3xl sm:text-4xl md:text-5xl">
            Want to build projects like these in <Accent>{domain.domainName}</Accent>?
          </SectionHeading>
          <p className="mt-4 text-base text-bone/65 max-w-lg mx-auto font-light">
            Learn how to make projects like these with friendly 1-on-1 guidance from experienced
            mentors.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {course ? (
              <PillLink
                to="/services/$slug"
                params={{ slug: course.slug }}
                variant="coral"
                className="px-8 py-3.5 text-sm font-semibold"
              >
                Explore {course.name} Course <ArrowUpRight className="size-4 ml-1" />
              </PillLink>
            ) : null}
            <PillLink to="/contact" variant="ghost" className="px-6 py-3.5 text-sm">
              Book a free demo
            </PillLink>
            <PillLink to="/portfolio" variant="ghost" className="px-6 py-3.5 text-sm">
              <ChevronLeft className="size-4 mr-1" /> View All Projects
            </PillLink>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
