import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { STUDIO } from "@/lib/studio";

/**
 * Printable syllabus for one course. This page is the source of the downloadable
 * PDFs in /public/downloads/syllabus/ — regenerate them with
 * `node scripts/build-syllabus-pdfs.mjs` whenever course content changes.
 */
export const Route = createFileRoute("/syllabus/$slug")({
  loader: async ({ params }) => {
    const { courses } = await import("@/lib/site-data");
    const course = courses.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.course.name} Syllabus — DesignPhoenix` : "Syllabus" },
      {
        name: "description",
        content: loaderData
          ? `Full week-by-week syllabus for the ${loaderData.course.name} program at DesignPhoenix.`
          : "Course syllabus",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SyllabusPage,
});

function SyllabusPage() {
  const { course } = Route.useLoaderData();
  const splits = [course.splits.split1, course.splits.split2];

  return (
    <main className="syllabus-doc bg-white pt-24 text-paper md:pt-28 print:pt-0">
      <article className="mx-auto max-w-[820px] px-5 pb-20 pt-8 md:px-10 print:max-w-none print:px-0 print:pb-0 print:pt-0">
        <header className="flex items-start justify-between gap-4 border-b-2 border-paper pb-6 sm:gap-6">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-coral-text">
              {STUDIO.name} · Program Syllabus
            </p>
            <h1 className="mt-1 display text-3xl font-bold tracking-tight break-words sm:text-4xl">
              {course.name}
            </h1>
            <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-bone/80">
              {course.promise}
            </p>
          </div>
          <img
            src={STUDIO.logo}
            alt={STUDIO.name}
            className="size-10 shrink-0 object-contain sm:size-14"
          />
        </header>

        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4 print:grid-cols-4">
          {[
            ["Track", course.track],
            ["Duration", course.duration],
            ["Format", course.format],
            ["Course fee", course.price],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-bone/60">{k}</dt>
              <dd className="mt-0.5 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm">
          <span className="text-bone/60">Tools: </span>
          <span className="font-medium">{course.tools.join(", ")}</span>
        </p>

        {splits.map((split) => (
          <section key={split.label} className="mt-10 print:mt-6">
            <h2 className="display text-2xl font-bold">{split.label}</h2>
            <p className="text-sm text-bone/70">
              {split.duration} — {split.description}
            </p>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {split.modules.map((m) => (
                <li
                  key={m.week}
                  className="grid gap-1 py-4 sm:grid-cols-[130px_1fr] break-inside-avoid print:grid-cols-[130px_1fr] print:py-3"
                >
                  <span className="text-sm font-semibold text-coral-text">{m.week}</span>
                  <div>
                    <h3 className="font-semibold">{m.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-bone/80">{m.body}</p>
                    <p className="mt-1.5 text-sm text-bone/70">{m.topics.join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section className="mt-10 grid gap-6 break-inside-avoid sm:grid-cols-3 print:mt-6 print:grid-cols-3">
          {[
            ["Career roles", course.outcomes.roles],
            ["What you'll build", course.outcomes.builds],
            ["Skills", course.outcomes.skills],
          ].map(([title, items]) => (
            <div key={title as string}>
              <h2 className="display text-lg font-bold">{title as string}</h2>
              <ul className="mt-2 space-y-1 text-sm text-bone/80">
                {(items as string[]).map((i) => (
                  <li key={i}>• {i}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <p className="mt-8 rounded-lg bg-ink-2 p-4 text-sm print:mt-5">
          <strong>Certification:</strong> {course.outcomes.certification}
        </p>

        <footer className="mt-10 break-inside-avoid border-t border-line pt-4 text-xs text-bone/70 print:mt-5">
          {STUDIO.name} · {STUDIO.address} · {STUDIO.phone} · {STUDIO.email}
          <br />
          Fees and syllabus details may change; your admission offer confirms what applies to you.
        </footer>

        <div className="mt-8 flex flex-wrap gap-3 print:hidden">
          <a
            href={`/downloads/syllabus/${course.slug}.pdf`}
            download
            className="rounded-full bg-coral px-6 py-3 text-sm font-semibold text-paper hover:bg-coral-deep"
          >
            Download PDF
          </a>
          <Link
            to="/services/$slug"
            params={{ slug: course.slug }}
            className="rounded-full border border-line px-6 py-3 text-sm font-medium hover:bg-ink-2"
          >
            Back to {course.name}
          </Link>
        </div>
      </article>
    </main>
  );
}
