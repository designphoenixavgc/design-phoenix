import { Link } from "@tanstack/react-router";
import {
  Instagram,
  Linkedin,
  Youtube,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { useState } from "react";
import { courseCatalog as courses, STUDIO, isLocked } from "@/lib/studio";
import { checkEmail } from "@/lib/validation";

const socialLinks = [
  { href: STUDIO.socials.instagram, label: "Instagram", Icon: Instagram },
  { href: STUDIO.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: STUDIO.socials.youtube, label: "YouTube", Icon: Youtube },
].filter((s) => s.href);

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper text-ink px-5 pb-8 pt-16 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        {/* Main footer grid */}
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_0.8fr_0.8fr_1.2fr]">
          {/* Brand & Contact */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 group mb-4">
              <img
                src={STUDIO.logo}
                alt={STUDIO.name}
                className="size-9 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="display text-2xl tracking-tight text-white font-bold">
                {STUDIO.name}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/50">
              India's Leading Creative Arts & AVGC Academy. 18 creative disciplines, taught by
              industry professionals on a working studio floor.
            </p>

            {/* Contact info */}
            <div className="mt-6 space-y-2.5">
              <a
                href={`tel:+${STUDIO.whatsappNumber}`}
                className="flex items-center gap-2 text-sm text-white/60 hover:text-coral-text transition-colors"
              >
                <Phone className="size-3.5" />
                {STUDIO.phone}
              </a>
              <a
                href={STUDIO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-[#25D366] transition-colors"
              >
                <MessageCircle className="size-3.5 text-[#25D366]" />
                WhatsApp: {STUDIO.phone}
              </a>
              <a
                href={`mailto:${STUDIO.email}`}
                className="flex items-center gap-2 text-sm text-white/60 hover:text-coral-text transition-colors"
              >
                <Mail className="size-3.5" />
                {STUDIO.email}
              </a>
              <ul className="space-y-2.5">
                {STUDIO.locations.map((place) => (
                  <li key={place} className="flex items-center gap-2 text-sm text-white/60">
                    <MapPin className="size-3.5 shrink-0" aria-hidden />
                    {place}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Programs column 1 */}
          <div>
            <h6 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-4">
              Programs
            </h6>
            <ul className="space-y-2">
              {courses.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: c.slug }}
                    className="text-sm text-white/50 hover:text-coral-text transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs column 2 */}
          <div>
            <h6 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-4">
              More Programs
            </h6>
            <ul className="space-y-2">
              {courses.slice(5).map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: c.slug }}
                    className="text-sm text-white/50 hover:text-coral-text transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h6 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-4">
              Company
            </h6>
            <ul className="space-y-2">
              {[
                { to: "/about", label: "About Us" },
                { to: "/portfolio", label: "Student Work" },
                { to: "/success-stories", label: "Success Stories" },
                { to: "/services", label: "All Programs" },
                { to: "/contact", label: "Contact Us" },
              ].map((l) => (
                <li key={l.to}>
                  {isLocked(l.to) ? (
                    <span className="inline-flex cursor-not-allowed items-center gap-1.5 text-sm text-white/50">
                      {l.label}
                      <Lock className="size-3" aria-hidden />
                      <span className="sr-only">(locked)</span>
                    </span>
                  ) : (
                    <Link
                      to={l.to}
                      className="text-sm text-white/50 hover:text-coral-text transition-colors"
                    >
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h6 className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-4">
              Stay Updated
            </h6>
            <p className="text-sm text-white/50 mb-4">
              Get notified about new courses, student work spotlights, and 1:1 mentor openings.
            </p>
            <NewsletterForm />

            {/* Social */}
            {socialLinks.length > 0 && (
              <div className="mt-6 flex gap-3">
                {socialLinks.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center size-9 rounded-full bg-white/10 text-white/60 hover:bg-coral hover:text-paper transition-all duration-300"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/30 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STUDIO.name}. All rights reserved.
            <span className="mt-1 block text-[10px] text-white/25">
              Hero animation clip: Big Buck Bunny © Blender Foundation (peach.blender.org), CC BY
              3.0. Stock footage via Pexels.
            </span>
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white/60 transition-colors">
              Terms of Use
            </Link>
            <Link to="/refunds" className="hover:text-white/60 transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Sign-up for course updates. The site has no backend, so — like the contact form —
   the request is sent to admissions as a pre-filled WhatsApp message. */
function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sentUrl, setSentUrl] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const problem = checkEmail(email);
    setError(problem);
    if (problem) return;
    const text = `Hi DesignPhoenix, please add me to course updates and 1:1 mentor openings.\nEmail: ${email.trim()}`;
    const url = `https://api.whatsapp.com/send?phone=${STUDIO.whatsappNumber}&text=${encodeURIComponent(text)}`;
    setSentUrl(url);
    window.open(url, "_blank", "noopener");
  };

  if (sentUrl) {
    return (
      <div
        role="status"
        className="flex items-start gap-2.5 rounded-xl bg-emerald-500/10 p-3.5 text-sm text-emerald-200 ring-1 ring-emerald-400/30"
      >
        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
        <p>
          Almost done — send the WhatsApp message that just opened to confirm your sign-up.{" "}
          <a
            href={sentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            Open WhatsApp again
          </a>
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit}>
      <div
        className={`flex items-center gap-2 rounded-full border bg-white/5 px-4 py-1.5 ${error ? "border-red-400" : "border-white/20"}`}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          placeholder="you@email.com"
          aria-label="Email address for course updates"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "newsletter-error" : undefined}
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="flex items-center justify-center size-8 rounded-full bg-coral text-paper hover:bg-coral-deep transition-colors shrink-0"
        >
          <ArrowRight className="size-3.5" />
        </button>
      </div>
      {error && (
        <p id="newsletter-error" role="alert" className="mt-2 px-1 text-xs text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}
