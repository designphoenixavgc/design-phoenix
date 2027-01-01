import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { Menu, X, ArrowUpRight, ChevronDown, Lock } from "lucide-react";
import { STUDIO, courseCatalog as courses, isLocked } from "@/lib/studio";
import { PillLink } from "./primitives";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { to: "/", label: "Home" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/success-stories", label: "Success Stories" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

/** The marker that slides to the active or hovered link, like the playhead on an edit timeline. */
function Playhead() {
  return (
    <motion.span
      layoutId="nav-playhead"
      aria-hidden
      transition={{ type: "spring", stiffness: 420, damping: 36 }}
      className="absolute inset-0 rounded-full bg-gradient-to-b from-coral/25 to-coral/5 ring-1 ring-inset ring-coral/30"
    >
      <span className="absolute left-1/2 top-0 h-[5px] w-2.5 -translate-x-1/2 bg-coral [clip-path:polygon(0_0,100%_0,50%_100%)]" />
      <span className="absolute inset-x-4 bottom-0 h-px bg-coral shadow-[0_0_10px_2px_rgba(72,202,228,0.55)]" />
    </motion.span>
  );
}

// Group courses by track for dropdown
const coursesByTrack = courses.reduce(
  (acc, course) => {
    if (!acc[course.track]) acc[course.track] = [];
    acc[course.track]!.push(course);
    return acc;
  },
  {} as Record<string, typeof courses>,
);

export function SiteNav() {
  const [condensed, setCondensed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));
  const activeKey = isActive("/services") ? "courses" : links.find((l) => isActive(l.to))?.to;
  const playheadAt = coursesOpen ? "courses" : (hovered ?? activeKey);
  const linkClass = (key: string) =>
    cn(
      "relative flex items-center rounded-full px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-coral xl:px-4",
      playheadAt === key ? "text-white" : "text-white/70",
    );
  const dropdownRef = useRef<HTMLDivElement>(null);
  // Time the dropdown was opened by hover, so the click that follows doesn't close it again.
  const hoverOpenedAt = useRef(0);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCoursesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Escape closes any open menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setCoursesOpen(false);
      setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Desktop: floating studio bar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ top: "var(--announcement-h, 0px)" }}
        className="pointer-events-none fixed inset-x-0 z-50 hidden px-4 pt-3 lg:block"
      >
        <div
          className={cn(
            "pointer-events-auto relative mx-auto flex max-w-[1320px] items-center justify-between rounded-full bg-night pl-4 pr-2 text-white ring-1 ring-white/15 transition-[padding,box-shadow] duration-300",
            condensed
              ? "py-1.5 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.55)]"
              : "py-2.5 shadow-[0_10px_40px_-12px_rgba(72,202,228,0.4)]",
          )}
        >
          <Link to="/" className="group flex items-center gap-2.5 rounded-full">
            <img
              src={STUDIO.logo}
              alt=""
              className="size-9 object-contain transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110"
            />
            <span className="font-cine text-[1.65rem] font-extrabold leading-none tracking-wide">
              Design<span className="text-coral">Phoenix</span>
            </span>
          </Link>

          <nav className="flex items-center" onMouseLeave={() => setHovered(null)}>
            {links.map((l) =>
              isLocked(l.to) ? (
                <span
                  key={l.to}
                  title="Locked for now"
                  className="flex cursor-not-allowed items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-white/50 xl:px-4"
                >
                  {l.label}
                  <Lock className="size-3" aria-hidden />
                  <span className="sr-only">(locked)</span>
                </span>
              ) : (
                <Link
                  key={l.to}
                  to={l.to}
                  onMouseEnter={() => {
                    setHovered(l.to);
                    setCoursesOpen(false);
                  }}
                  className={linkClass(l.to)}
                >
                  {playheadAt === l.to && <Playhead />}
                  <span className="relative">{l.label}</span>
                </Link>
              ),
            )}
            {/* Courses dropdown (positioned against the whole bar, so it never runs off screen) */}
            <div ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={coursesOpen}
                aria-haspopup="true"
                onClick={() => {
                  if (Date.now() - hoverOpenedAt.current < 600) return;
                  setCoursesOpen((v) => !v);
                }}
                onMouseEnter={() => {
                  if (!coursesOpen) hoverOpenedAt.current = Date.now();
                  setHovered("courses");
                  setCoursesOpen(true);
                }}
                className={linkClass("courses")}
                data-cursor="hover"
              >
                {playheadAt === "courses" && <Playhead />}
                <span className="relative flex items-center gap-1">
                  Courses
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      coursesOpen && "rotate-180",
                    )}
                  />
                </span>
              </button>
              <AnimatePresence>
                {coursesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    onMouseLeave={() => setCoursesOpen(false)}
                    className="absolute right-0 top-full mt-3 max-h-[calc(100vh-9rem)] w-full max-w-[940px] overflow-y-auto rounded-2xl bg-night p-7 shadow-2xl shadow-black/50 ring-1 ring-white/15"
                  >
                    <div className="columns-3 gap-6">
                      {Object.entries(coursesByTrack).map(([track, trackCourses]) => (
                        <div key={track} className="mb-6 break-inside-avoid">
                          <p className="mb-2 px-3 font-cine text-xl font-bold text-coral">
                            {track}
                          </p>
                          <ul>
                            {trackCourses.map((c) => (
                              <li key={c.slug}>
                                <Link
                                  to="/services/$slug"
                                  params={{ slug: c.slug }}
                                  onClick={() => setCoursesOpen(false)}
                                  className="group block rounded-lg px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                  {c.name}
                                  <span className="block text-xs text-white/55 group-hover:text-coral">
                                    {c.duration}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-white/10 px-3 pt-4">
                      <Link
                        to="/services"
                        onClick={() => setCoursesOpen(false)}
                        className="text-sm font-medium text-coral transition-colors hover:text-white"
                      >
                        View all programs →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <PillLink
            to="/contact"
            variant="red"
            wrapperClassName="shrink-0"
            className="whitespace-nowrap !px-5 !py-3 text-xs font-semibold"
          >
            Book a free demo <ArrowUpRight className="size-4" />
          </PillLink>
        </div>
      </motion.header>

      {/* Mobile nav header */}
      <header
        style={{ top: "calc(var(--announcement-h, 0px) + 0.5rem)" }}
        className="fixed inset-x-3 z-50 flex h-14 items-center justify-between rounded-full bg-night pl-3 pr-2 text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/15 lg:hidden"
      >
        <Link to="/" className="flex items-center gap-2">
          <img src={STUDIO.logo} alt="" className="size-8 object-contain" />
          <span className="font-cine text-2xl font-extrabold leading-none tracking-wide">
            Design<span className="text-coral">Phoenix</span>
          </span>
        </Link>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </header>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{ top: "calc(var(--announcement-h, 0px) + 4.5rem)" }}
            className="fixed inset-x-3 z-40 max-h-[75vh] overflow-y-auto rounded-2xl bg-night px-4 pb-5 text-white shadow-2xl shadow-black/50 ring-1 ring-white/15 lg:hidden"
          >
            <nav className="flex flex-col gap-1 pt-4">
              {links.map((l) =>
                isLocked(l.to) ? (
                  <span
                    key={l.to}
                    className="flex items-center justify-between px-4 py-3 text-lg font-medium text-white/50"
                  >
                    {l.label}
                    <Lock className="size-4" aria-hidden />
                    <span className="sr-only">(locked)</span>
                  </span>
                ) : (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-lg font-medium transition-colors hover:bg-white/10",
                      activeKey === l.to ? "bg-coral/15 text-coral" : "text-white",
                    )}
                  >
                    {l.label}
                  </Link>
                ),
              )}

              {/* Mobile courses accordion */}
              <button
                type="button"
                aria-expanded={mobileCoursesOpen}
                onClick={() => setMobileCoursesOpen((v) => !v)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 text-lg font-medium transition-colors hover:bg-white/10",
                  activeKey === "courses" ? "bg-coral/15 text-coral" : "text-white",
                )}
              >
                Courses
                <ChevronDown
                  className={cn(
                    "size-5 transition-transform duration-200",
                    mobileCoursesOpen && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence>
                {mobileCoursesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pl-4 pb-2 space-y-3">
                      {Object.entries(coursesByTrack).map(([track, trackCourses]) => (
                        <div key={track}>
                          <p className="mb-1 mt-2 px-4 font-cine text-xl font-bold text-coral">
                            {track}
                          </p>
                          {trackCourses.map((c) => (
                            <Link
                              key={c.slug}
                              to="/services/$slug"
                              params={{ slug: c.slug }}
                              onClick={() => {
                                setMobileOpen(false);
                                setMobileCoursesOpen(false);
                              }}
                              className="block rounded-lg px-4 py-2.5 text-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                            >
                              {c.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                      <Link
                        to="/services"
                        onClick={() => {
                          setMobileOpen(false);
                          setMobileCoursesOpen(false);
                        }}
                        className="block rounded-lg px-4 py-2 text-sm font-medium text-coral"
                      >
                        View all programs →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>

            <div className="mt-4 border-t border-white/10 pt-4">
              <PillLink to="/contact" variant="red" className="!w-full !justify-center !py-3.5">
                Book a free demo <ArrowUpRight className="size-4" />
              </PillLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
