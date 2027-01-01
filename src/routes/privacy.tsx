import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/policy-page";
import { STUDIO } from "@/lib/studio";

// DRAFT — written from how this website actually works. Have it reviewed before relying on it.
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — DesignPhoenix Academy" },
      {
        name: "description",
        content:
          "How DesignPhoenix handles the details you share through our website, WhatsApp, phone and email, and how to ask us to update or delete them.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      updated="17 October 2026"
      intro={
        <p>
          This page explains what information {STUDIO.name} receives when you use this website or
          contact us, what we use it for, and the choices you have.
        </p>
      }
      sections={[
        {
          heading: "What we receive",
          body: (
            <>
              <p>
                <strong>Demo and callback requests.</strong> The contact form asks for your name,
                phone number, email, the program you're interested in and an optional message. The
                website doesn't store these details. When you press Send, your device opens WhatsApp
                with the message filled in, and it only reaches us if you send it.
              </p>
              <p>
                <strong>Course updates.</strong> If you sign up for updates in the footer, your
                email address is sent to us the same way, through a WhatsApp message you choose to
                send.
              </p>
              <p>
                <strong>Messages you send us directly</strong> by WhatsApp, phone or email,
                including anything you tell us during a demo class or admission conversation.
              </p>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul>
              <li>To reply to your enquiry and schedule demo classes or callbacks.</li>
              <li>To guide you through admission into a program.</li>
              <li>To send course updates and mentor openings, if you asked for them.</li>
            </ul>
          ),
        },
        {
          heading: "Cookies and tracking",
          body: (
            <p>
              This website doesn't set cookies and doesn't use analytics or advertising trackers.
            </p>
          ),
        },
        {
          heading: "Services this website relies on",
          body: (
            <ul>
              <li>
                <strong>WhatsApp (Meta)</strong> carries the messages you send us. WhatsApp's own
                privacy policy applies to that service.
              </li>
              <li>
                <strong>Google Fonts</strong> supplies some of the website's typefaces, so your
                browser's IP address is visible to Google when the page loads.
              </li>
            </ul>
          ),
        },
        {
          heading: "Sharing",
          body: (
            <p>
              We don't sell your information. We share it only with the {STUDIO.name} staff and
              mentors who need it to help you, or when the law requires us to.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              We keep enquiry details for as long as we need them to respond to you and, if you
              enrol, for your admission and course records.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <p>
              You can ask us to show, correct or delete the information we hold about you, or to
              stop sending course updates, at any time. Use the contact details below.
            </p>
          ),
        },
        {
          heading: "Changes to this policy",
          body: (
            <p>
              If we change how we handle your information, we'll update this page and the date at
              the top.
            </p>
          ),
        },
      ]}
    />
  );
}
