import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

// Played in this order, back to back, behind the hero copy: VFX, animation, editing, designing.
// Each clip has a 1080p file for desktops, a 720p file for phones/tablets and a poster frame.
const HERO_CLIPS = ["vfx", "animation", "editing", "designing"].map((name) => ({
  name,
  hd: `/videos/hero/${name}.mp4`,
  sd: `/videos/hero/${name}-720.mp4`,
  poster: `/videos/hero/${name}.webp`,
}));

export const HERO_FIRST_POSTER = HERO_CLIPS[0]!.poster;

// Each clip plays for at most this long before the crossfade to the next one starts.
const MAX_CLIP_SECONDS = 9;
const FADE_SECONDS = 1;
// The next clip starts downloading only once the current one has played this long,
// so the first clip gets the full bandwidth on page load.
const PREFETCH_AFTER_SECONDS = 2.5;

/**
 * Full-bleed background reel for the hero. Keeps at most three <video> elements mounted:
 * the one fading out, the one playing, and the next one buffering, so each cut is a
 * seamless crossfade with no loading gap. Playback pauses while the hero is off screen
 * or the tab is hidden, and visitors who prefer reduced motion or data saving get the
 * still poster instead of video. A pause button lets everyone else stop the motion.
 */
export function HeroBackgroundVideo({ className }: { className?: string }) {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [prefetchNext, setPrefetchNext] = useState(false);
  const [stillOnly, setStillOnly] = useState(false);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef(new Map<number, HTMLVideoElement>());
  const advancing = useRef(false);
  const visible = useRef(true);
  // Mirrors `paused` so the scroll and tab-visibility handlers never restart a paused video.
  const pausedRef = useRef(false);

  const count = HERO_CLIPS.length;
  const next = (current + 1) % count;

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    if (reduceMotion || saveData) setStillOnly(true);
  }, []);

  const playCurrent = useCallback(() => {
    const video = videoRefs.current.get(current);
    if (video && visible.current && !pausedRef.current && !document.hidden)
      video.play().catch(() => {});
  }, [current]);

  // Pause while the hero is scrolled out of view or the tab is in the background.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const pauseAll = () => videoRefs.current.forEach((v) => v.pause());
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = !!entry?.isIntersecting;
      if (visible.current) playCurrent();
      else pauseAll();
    });
    observer.observe(el);
    const onVisibility = () => (document.hidden ? pauseAll() : playCurrent());
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [playCurrent]);

  const togglePaused = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    if (pausedRef.current) videoRefs.current.forEach((v) => v.pause());
    else playCurrent();
  };

  const advance = useCallback(() => {
    if (advancing.current) return;
    advancing.current = true;
    setPrevious(current);
    setPrefetchNext(false);
    setCurrent((current + 1) % count);
  }, [current, count]);

  // Start the incoming clip from the top, then drop the outgoing one once the fade is done.
  useEffect(() => {
    advancing.current = false;
    const video = videoRefs.current.get(current);
    if (video) video.currentTime = 0;
    playCurrent();
    const timer = window.setTimeout(() => setPrevious(null), FADE_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [current, playCurrent]);

  const handleTimeUpdate = (index: number) => (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (index !== current) return;
    const { currentTime, duration } = e.currentTarget;
    if (!prefetchNext && currentTime >= PREFETCH_AFTER_SECONDS) setPrefetchNext(true);
    const end = Number.isFinite(duration) ? Math.min(duration, MAX_CLIP_SECONDS) : MAX_CLIP_SECONDS;
    if (currentTime >= end - FADE_SECONDS) advance();
  };

  const mounted = [
    ...new Set(
      [previous, current, prefetchNext ? next : null].filter((i): i is number => i !== null),
    ),
  ];

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        {stillOnly ? (
          <img
            src={HERO_FIRST_POSTER}
            alt=""
            className="absolute inset-0 size-full object-cover"
            fetchPriority="high"
          />
        ) : (
          mounted.map((index) => {
            const clip = HERO_CLIPS[index]!;
            return (
              <video
                key={clip.name}
                ref={(el) => {
                  if (el) videoRefs.current.set(index, el);
                  else videoRefs.current.delete(index);
                }}
                poster={clip.poster}
                muted
                playsInline
                autoPlay={index === current && !paused}
                preload="auto"
                onTimeUpdate={handleTimeUpdate(index)}
                onEnded={index === current ? advance : undefined}
                className={cn(
                  "absolute inset-0 size-full object-cover transition-opacity ease-in-out",
                  index === current ? "opacity-100" : "opacity-0",
                )}
                style={{ transitionDuration: `${FADE_SECONDS * 1000}ms` }}
              >
                <source src={clip.sd} type="video/mp4" media="(max-width: 1024px)" />
                <source src={clip.hd} type="video/mp4" />
              </video>
            );
          })
        )}
      </div>
      {!stillOnly && (
        <button
          type="button"
          onClick={togglePaused}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className="absolute bottom-3 left-5 z-20 grid size-9 place-items-center rounded-full border border-white/25 bg-black/40 text-white transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral md:left-10 lg:bottom-6"
        >
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
      )}
    </>
  );
}
