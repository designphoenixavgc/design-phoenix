import { createFileRoute, Link } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/policy-page";
import { STUDIO } from "@/lib/studio";

// DRAFT — general website terms. Have them reviewed before relying on them.
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — DesignPhoenix Academy" },
      {
        name: "description",
        content:
          "The terms for using the DesignPhoenix website, including course information, student work shown on the site and links to other services.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Use"
      updated="17 October 2026"
      intro={
        <p>
          These terms apply to your use of the {STUDIO.name} website. By using the site, you agree
          to them.
        </p>
      }
      sections={[
        {
          heading: "Course information",
          body: (
            <p>
              Program details on this website, including fees, durations, tools and syllabus
              content, are provided for information and may change. The details that apply to you
              are the ones confirmed in your written admission offer.
            </p>
          ),
        },
        {
          heading: "Placement support",
          body: (
            <p>
              What placement support includes for your program is set out in your admission
              documents. Ask our admissions team if anything is unclear before you enrol.
            </p>
          ),
        },
        {
          heading: "Content on this website",
          body: (
            <>
              <p>
                The {STUDIO.name} name, logo, text and design of this website belong to{" "}
                {STUDIO.name}. Please don't copy or reuse them without our written permission.
              </p>
              <p>
                Student projects shown on the site remain the work of the students who created them.
              </p>
            </>
          ),
        },
        {
          heading: "Using the site",
          body: (
            <p>
              Please don't misuse the website, for example by trying to disrupt it, access parts
              that aren't meant to be public, or submit someone else's details through our forms.
            </p>
          ),
        },
        {
          heading: "Other websites and services",
          body: (
            <p>
              Some buttons open services we don't run, such as WhatsApp. Those services have their
              own terms and privacy policies.
            </p>
          ),
        },
        {
          heading: "Privacy and refunds",
          body: (
            <p>
              How we handle your information is explained in our{" "}
              <Link to="/privacy">Privacy Policy</Link>. How course fee refunds work is explained in
              our <Link to="/refunds">Refund Policy</Link>.
            </p>
          ),
        },
        {
          heading: "Changes to these terms",
          body: (
            <p>
              We may update these terms from time to time. The date at the top shows when they last
              changed.
            </p>
          ),
        },
      ]}
    />
  );
}
