import { createFileRoute, Link } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/policy-page";
import { STUDIO } from "@/lib/studio";

// DRAFT — deliberately sets no refund rules of its own. Add your actual refund terms
// (eligibility window, deductions, processing time) once they're approved.
export const Route = createFileRoute("/refunds")({
  head: () => ({
    meta: [
      { title: "Refund Policy — DesignPhoenix Academy" },
      {
        name: "description",
        content:
          "How course fee refunds work at DesignPhoenix: where your refund terms are confirmed and how to request a refund.",
      },
    ],
  }),
  component: RefundsPage,
});

function RefundsPage() {
  return (
    <PolicyPage
      title="Refund Policy"
      updated="17 October 2026"
      intro={<p>This page explains how refunds of {STUDIO.name} course fees are handled.</p>}
      sections={[
        {
          heading: "Free demo classes",
          body: <p>Demo classes are free, so there's nothing to pay or refund.</p>,
        },
        {
          heading: "Your refund terms",
          body: (
            <p>
              The fee for your program and the refund terms that apply to it are confirmed in
              writing in your admission offer, before you make any payment. If they're not clear,
              ask our admissions team before you pay.
            </p>
          ),
        },
        {
          heading: "How to request a refund",
          body: (
            <>
              <p>Email or WhatsApp us with:</p>
              <ul>
                <li>your full name and the phone number you enrolled with</li>
                <li>the program you enrolled in</li>
                <li>the date and amount of your payment</li>
                <li>the reason for your request</li>
              </ul>
              <p>We reply to emails within 24 hours.</p>
            </>
          ),
        },
        {
          heading: "Questions",
          body: (
            <p>
              For anything not covered here, contact us using the details below, or{" "}
              <Link to="/contact">book a call with our admissions team</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
