import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { STUDIO, courseCatalog as courses } from "@/lib/studio";
import { checkEmail, checkName, checkPhone } from "@/lib/validation";
import { SectionHeading, Eyebrow, PillButton, Accent, Reveal } from "@/components/site/primitives";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — DesignPhoenix Academy" },
      {
        name: "description",
        content:
          "Book a free demo class, visit our studio, or start your application. Contact DesignPhoenix Creative Arts Academy.",
      },
      { property: "og:title", content: "Contact Us — DesignPhoenix Academy" },
      { property: "og:description", content: "Book a free demo class or start your application." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    program: courses[0]?.name ?? "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");
  const [errors, setErrors] = useState<
    Partial<Record<"fullName" | "phone" | "email", string | undefined>>
  >({});

  const fieldClass = (bad?: string) =>
    `mt-2 w-full rounded-xl border bg-ink-2/50 px-4 py-3 text-sm text-paper outline-none focus:ring-1 transition-colors placeholder:text-bone/30 ${
      bad
        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
        : "border-line focus:border-coral focus:ring-coral/20"
    }`;

  const clearError = (key: "fullName" | "phone" | "email") =>
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const found = {
      fullName: checkName(formData.fullName) || undefined,
      phone: checkPhone(formData.phone) || undefined,
      email: checkEmail(formData.email) || undefined,
    };
    setErrors(found);
    const firstBad = (["fullName", "phone", "email"] as const).find((k) => found[k]);
    if (firstBad) {
      setIsSubmitted(false);
      document.getElementById(`contact-${firstBad}`)?.focus();
      return;
    }

    const messageLines = [
      `*DesignPhoenix — Demo Class / Admission Request*`,
      ``,
      `👤 *Full Name:* ${formData.fullName}`,
      `📞 *Phone Number:* ${formData.phone}`,
      `✉️ *Email:* ${formData.email}`,
      `🎯 *Interested Program:* ${formData.program}`,
      `💬 *Message:* ${formData.message.trim() || "I would like to schedule a free demo session and explore admission."}`,
      ``,
      `📍 *Sent via DesignPhoenix Website*`,
    ];

    const encodedText = encodeURIComponent(messageLines.join("\n"));
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${STUDIO.whatsappNumber}&text=${encodedText}`;

    setIsSubmitted(true);
    setLastWhatsappUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="pt-24 md:pt-28">
      <section className="mx-auto max-w-[1200px] px-5 pb-24 pt-8 md:px-10">
        <Reveal>
          <Eyebrow tone="warm" className="mb-4">
            Contact Us
          </Eyebrow>
          <SectionHeading as="h1">
            Book a <Accent>Free Demo</Accent> Class
          </SectionHeading>
          <p className="mt-4 max-w-lg text-base text-bone/60 font-light">
            Talk to our admissions team, visit our studio, or get all your questions answered. We'd
            love to hear from you.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Form */}
          <div className="min-w-0">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-8">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-paper">Request a Callback</h3>
                <p className="text-xs text-bone/60 mt-1">
                  Fill in your details below to schedule your demo class or consultation.
                </p>
              </div>

              {isSubmitted && (
                <div
                  role="status"
                  className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 flex items-start gap-3"
                >
                  <CheckCircle2 className="size-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <p className="font-semibold text-sm text-emerald-900">
                      Almost done — press send in WhatsApp
                    </p>
                    <p className="text-emerald-800">
                      Your details are filled in, but we only receive them once you send the
                      message. If WhatsApp didn't open,{" "}
                      <a
                        href={lastWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline text-emerald-950 hover:text-emerald-700"
                      >
                        click here to open chat
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              {Object.values(errors).some(Boolean) && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" />
                  <p>Please fix the highlighted fields, then press Send again.</p>
                </div>
              )}

              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-medium text-bone/60 uppercase tracking-wider">
                      Full Name
                    </span>
                    <input
                      id="contact-fullName"
                      required
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        clearError("fullName");
                      }}
                      placeholder="Your name"
                      aria-invalid={errors.fullName ? true : undefined}
                      aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
                      className={fieldClass(errors.fullName)}
                    />
                    {errors.fullName && (
                      <span
                        id="contact-fullName-error"
                        className="mt-1.5 block text-xs text-red-600"
                      >
                        {errors.fullName}
                      </span>
                    )}
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-bone/60 uppercase tracking-wider">
                      Phone Number
                    </span>
                    <input
                      id="contact-phone"
                      required
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        clearError("phone");
                      }}
                      placeholder="+91 XXXXX XXXXX"
                      aria-invalid={errors.phone ? true : undefined}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      className={fieldClass(errors.phone)}
                    />
                    {errors.phone && (
                      <span id="contact-phone-error" className="mt-1.5 block text-xs text-red-600">
                        {errors.phone}
                      </span>
                    )}
                  </label>
                </div>
                <label className="block">
                  <span className="text-xs font-medium text-bone/60 uppercase tracking-wider">
                    Email
                  </span>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      clearError("email");
                    }}
                    placeholder="you@email.com"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={fieldClass(errors.email)}
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="mt-1.5 block text-xs text-red-600">
                      {errors.email}
                    </span>
                  )}
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-bone/60 uppercase tracking-wider">
                    Interested Program
                  </span>
                  <select
                    className="mt-2 w-full rounded-xl border border-line bg-ink-2/50 px-4 py-3 text-sm text-paper outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 transition-colors"
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                  >
                    {courses.map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                    <option value="Not sure yet">Not sure yet — help me choose</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-bone/60 uppercase tracking-wider">
                    Message (Optional)
                  </span>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your background and goals..."
                    className="mt-2 w-full rounded-xl border border-line bg-ink-2/50 px-4 py-3 text-sm text-paper outline-none focus:border-coral focus:ring-1 focus:ring-coral/20 transition-colors placeholder:text-bone/30 resize-none"
                  />
                </label>
                <PillButton
                  type="submit"
                  variant="coral"
                  className="!w-full !justify-center !py-3.5 flex items-center gap-2 cursor-pointer"
                >
                  <Send className="size-4" />
                  Send
                </PillButton>
              </form>
            </div>
          </div>

          {/* Contact info sidebar */}
          <Reveal delay={200} className="min-w-0">
            <div className="space-y-6">
              {/* Studio Brand Header */}
              <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm">
                <img
                  src={STUDIO.logo}
                  alt={STUDIO.name}
                  className="size-12 object-contain shrink-0"
                />
                <div>
                  <h4 className="display text-lg font-bold text-paper">{STUDIO.name}</h4>
                  <p className="text-xs text-bone/60">{STUDIO.tagline}</p>
                </div>
              </div>

              {/* Contact cards */}
              {[
                {
                  Icon: Phone,
                  label: "Call Us",
                  value: STUDIO.phone,
                  href: `tel:+${STUDIO.whatsappNumber}`,
                  sub: "Mon–Sat, 9 AM – 7 PM",
                },
                {
                  Icon: Mail,
                  label: "Email Us",
                  value: STUDIO.email,
                  href: `mailto:${STUDIO.email}`,
                  sub: "We reply within 24 hours",
                },
                {
                  Icon: MapPin,
                  label: "Visit Us",
                  value: STUDIO.locations.join("\n"),
                  sub: "Walk-ins welcome during business hours",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm hover:shadow-md hover:border-coral/20 transition-all duration-300"
                >
                  <div className="flex items-center justify-center size-11 rounded-xl bg-coral/8 text-coral-text shrink-0">
                    <item.Icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-bone/50 uppercase tracking-wider">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm font-semibold text-paper hover:text-coral-text transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="whitespace-pre-line text-sm font-semibold text-paper">
                        {item.value}
                      </p>
                    )}
                    <p className="text-xs text-bone/45 mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}

              {/* Office hours */}
              <div className="rounded-2xl bg-gradient-to-br from-coral to-coral-deep p-6 text-paper">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="size-4" />
                  <p className="text-sm font-semibold">Office Hours</p>
                </div>
                <p className="text-sm text-paper/80">Monday – Saturday</p>
                <p className="text-lg font-bold">9:00 AM – 7:00 PM</p>
                <p className="text-xs text-paper/70 mt-2">Sunday: Closed</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
