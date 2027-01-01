import { Link, createLink } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence, type HTMLMotionProps } from "motion/react";
import { X, ChevronDown, ChevronUp, MessageCircle } from "lucide-react";

/* ---------------- Reveal ---------------- */
const motionComponentCache = new Map<React.ElementType, React.ElementType>();

function getMotionComponent(as: React.ElementType = "div") {
  if (as === "div") return motion.div;
  if (as === "span") return motion.span;
  if (as === "p") return motion.p;
  if (as === "section") return motion.section;
  if (as === "article") return motion.article;
  if (!motionComponentCache.has(as)) {
    motionComponentCache.set(as, motion.create(as));
  }
  return motionComponentCache.get(as)!;
}

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  ...props
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: React.ElementType;
} & HTMLMotionProps<"div">) {
  const Component = getMotionComponent(as);
  return (
    <Component
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      {...props}
    >
      {children as ReactNode}
    </Component>
  );
}

/* ---------------- Eyebrow ---------------- */
export function Eyebrow({
  index,
  children,
  tone = "bone",
  className,
}: {
  index?: string;
  children: ReactNode;
  tone?: "bone" | "sage" | "warm";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3",
        tone === "bone" && "text-bone/70",
        tone === "sage" && "text-paper/80",
        tone === "warm" && "text-coral-text",
        className,
      )}
    >
      {index ? <span className="text-coral-text">{index}</span> : null}
      <span className="h-px w-8 bg-current opacity-40" />
      {children}
    </p>
  );
}

/* ---------------- Magnetic buttons ---------------- */
const pillBase =
  "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-4 text-sm font-medium transition-[transform,color] duration-300 ease-out";

const BasicPillLink = forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<"a"> & {
    variant?: "primary" | "ghost" | "ghost-light" | "coral" | "red";
    wrapperClassName?: string;
  }
>(({ children, variant = "primary", className, wrapperClassName, ...props }, ref) => {
  const isFull = className?.includes("w-full");
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn("inline-block", isFull && "w-full", wrapperClassName)}
    >
      <a
        ref={ref}
        data-cursor="hover"
        className={cn(
          pillBase,
          variant === "primary" && "bg-paper text-ink",
          variant === "ghost" && "hairline text-paper hover:text-ink",
          // For dark backgrounds: fills white and turns the label dark on hover
          variant === "ghost-light" &&
            "border border-white/30 bg-white/5 text-white backdrop-blur-md hover:text-paper",
          variant === "coral" && "bg-coral text-paper shadow-lg shadow-coral/25",
          variant === "red" && "bg-coral text-paper shadow-lg shadow-coral/25",
          className,
        )}
        {...props}
      >
        <span
          className={cn(
            "absolute inset-0 -z-0 translate-y-full transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0",
            variant === "primary" && "bg-bone",
            variant === "ghost" && "bg-paper",
            variant === "ghost-light" && "bg-white",
            variant === "coral" && "bg-coral-deep",
            variant === "red" && "bg-coral-deep",
          )}
        />
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children as ReactNode}
        </span>
      </a>
    </motion.div>
  );
});

export const PillLink = createLink(BasicPillLink);

export function PillButton({
  children,
  variant = "primary",
  className,
  ...props
}: HTMLMotionProps<"button"> & {
  variant?: "primary" | "ghost" | "ghost-light" | "coral" | "red";
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      data-cursor="hover"
      className={cn(
        pillBase,
        variant === "primary" && "bg-paper text-ink",
        variant === "ghost" && "hairline text-paper hover:text-ink",
        // For dark backgrounds: fills white and turns the label dark on hover
        variant === "ghost-light" &&
          "border border-white/30 bg-white/5 text-white backdrop-blur-md hover:text-paper",
        variant === "coral" && "bg-coral text-paper shadow-lg shadow-coral/25",
        variant === "red" && "bg-coral text-paper shadow-lg shadow-coral/25",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "absolute inset-0 -z-0 translate-y-full transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0",
          variant === "primary" && "bg-bone",
          variant === "ghost" && "bg-paper",
          variant === "ghost-light" && "bg-white",
          variant === "coral" && "bg-coral-deep",
          variant === "red" && "bg-coral-deep",
        )}
      />
      <span className="relative z-10 flex items-center gap-2">{children as ReactNode}</span>
    </motion.button>
  );
}

/* ---------------- Marquee ---------------- */
export function Marquee({
  items,
  reverse,
  className,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("group overflow-hidden py-4", className)}>
      <div
        className={cn(
          reverse ? "marquee-track-rev" : "marquee-track",
          "group-hover:[animation-play-state:paused]",
        )}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-6 px-6 text-sm text-bone/60"
          >
            <span className="size-1 rounded-full bg-coral" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- CountUp ---------------- */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const decimals = value % 1 !== 0 ? 1 : 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1200);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(value * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ---------------- Custom cursor ---------------- */
export function StudioCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);
    let rx = 0;
    let ry = 0;
    let mx = 0;
    let my = 0;
    let raf = 0;
    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0)`;
      const target = e.target as HTMLElement | null;
      const hovering = !!target?.closest("a, button, [data-cursor='hover']");
      ring.current?.toggleAttribute("data-active", hovering);
    };
    // The ring eases toward the pointer; the loop only runs while it is still catching up,
    // so an idle mouse costs nothing.
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ring.current) ring.current.style.translate = `${rx}px ${ry}px`;
      raf = Math.abs(mx - rx) + Math.abs(my - ry) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const moveAndAnimate = (e: MouseEvent) => {
      move(e);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", moveAndAnimate, { passive: true });
    return () => {
      window.removeEventListener("mousemove", moveAndAnimate);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  // Each piece blends on its own; a full-screen blended layer would force the browser to
  // re-composite the whole viewport (including the hero video) on every frame.
  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden size-2 rounded-full bg-white mix-blend-difference md:block"
      />
      {/* Stays an outline over links and buttons, so it never covers their labels */}
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-4 -mt-4 hidden size-8 rounded-full border border-white mix-blend-difference transition-[width,height,margin] duration-300 ease-out data-[active]:-ml-[22px] data-[active]:-mt-[22px] data-[active]:size-11 md:block"
      />
    </>
  );
}

/* ---------------- Section heading ---------------- */
/** Section title. Pass `as="h1"` for the one heading that titles the page. */
export function SectionHeading({
  children,
  className,
  as = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  const Heading = as === "h1" ? motion.h1 : motion.h2;
  return (
    <Heading
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn("display text-[clamp(2.4rem,6vw,5rem)] font-normal text-paper", className)}
    >
      {children}
    </Heading>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-normal italic text-coral-text">{children}</em>;
}

/* ---------------- Announcement Bar ---------------- */
export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visible && barRef.current) {
      const h = barRef.current.offsetHeight;
      document.documentElement.style.setProperty("--announcement-h", `${h}px`);
    } else {
      document.documentElement.style.setProperty("--announcement-h", "0px");
    }
    return () => {
      document.documentElement.style.setProperty("--announcement-h", "0px");
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <motion.div
      ref={barRef}
      initial={{ y: -40 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-[60] flex items-center justify-center gap-3 bg-gradient-to-r from-coral to-coral-deep px-10 py-2.5 text-center text-xs sm:text-sm text-paper"
    >
      <span>🎉</span>
      <span className="font-medium">
        1:1 Mentorship Admissions are Open — Start Anytime!{" "}
        <Link
          to="/contact"
          className="underline underline-offset-2 hover:no-underline font-semibold"
        >
          Book a free demo →
        </Link>
      </span>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-paper/70 hover:text-paper hover:bg-black/10 transition-colors"
        aria-label="Close announcement"
      >
        <X className="size-3.5" />
      </button>
    </motion.div>
  );
}

/* ---------------- Floating WhatsApp Button ---------------- */
export function FloatingWhatsApp({ href }: { href: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DesignPhoenix admissions on WhatsApp +91 8220779312"
      title="Chat on WhatsApp: +91 8220779312"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.4, ease: "easeOut" }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-3.5 text-white shadow-xl shadow-[#25D366]/30 wa-pulse hover:shadow-2xl hover:shadow-[#25D366]/40 transition-shadow duration-300"
      data-cursor="hover"
    >
      <MessageCircle className="size-5" />
      <span className="text-sm font-medium hidden sm:inline">Chat with us</span>
    </motion.a>
  );
}

/* ---------------- Stat Card (for stats bar) ---------------- */
export function StatCard({
  value,
  suffix,
  label,
  delay = 0,
}: {
  value: number;
  suffix: string;
  label: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="flex flex-col items-center text-center px-4">
      <p className="display text-4xl md:text-5xl text-coral-text font-medium">
        <CountUp value={value} suffix={suffix} />
      </p>
      <p className="mt-2 text-xs sm:text-sm text-bone/60 font-medium tracking-wide">{label}</p>
    </Reveal>
  );
}

/* ---------------- FAQ Accordion ---------------- */
export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white overflow-hidden shadow-sm">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
            aria-controls={`faq-panel-${i}`}
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-medium text-paper hover:bg-ink-2/50 transition-colors"
            data-cursor="hover"
          >
            <span>{item.q}</span>
            {openIndex === i ? (
              <ChevronUp className="size-4 text-coral-text shrink-0" />
            ) : (
              <ChevronDown className="size-4 text-bone/40 shrink-0" />
            )}
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                id={`faq-panel-${i}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-5 text-sm leading-relaxed text-bone/60">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
