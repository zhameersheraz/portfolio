"use client";

import { useEffect, useRef, useState } from "react";
import { CERTS, SITE, STATS, WRITEUPS, WRITEUP_TOTAL } from "@/lib/config";
import { cn } from "@/lib/utils";

/**
 * Intro overlay.
 *
 * A terminal, typing itself to life. A command is typed out character by
 * character, the answer arrives at once the way real shell output does, and
 * the next command follows. The transcript is the portfolio's own data, read
 * from the config, so nothing on the screen is a claim that is not already
 * true somewhere on the site.
 *
 * The overlay is part of the server HTML. It used to mount on hydration
 * instead, which meant the browser painted the page first and the loader
 * second, so opening the site showed the site, then the loader, then the
 * site again. The head script in the document decides whether the intro
 * plays, before the first paint, and the component only animates what is
 * already on screen.
 *
 * The page underneath is rendering while this sits on top of it, so nothing
 * here is on the critical path for the hero image or the LCP. The counter at
 * the bottom tracks real load signals rather than a fixed timer, so a slow
 * connection shows a slow count and a warm cache finishes quickly.
 *
 * A hard ceiling means it can never trap the page. An intro that can get
 * stuck is worse than no intro, and a visitor who has already seen it twice
 * gets a skip control in the corner.
 */

/* The cooldown and the skip decision live in the head script in the document,
   which runs before the first paint. Nothing here decides whether the intro
   plays, only how it plays once it is on the screen. */

/* The transcript runs about three seconds. The ceiling sits far above it so a
   cold load can never cut the typing short, and it exists only as a backstop
   for a device that cannot paint the animation at all. */
const HARD_MS = 15000;
/* After the last line, the overlay waits this long for the page's own load
   event before it gives up waiting and reveals the site anyway. */
const READY_WAIT_MS = 6000;
/* The beat on the last line, so "SYSTEM ONLINE" registers before the fade. */
const HOLD_MS = 420;
/* Milliseconds per character. Slow enough to read as typing, fast enough that
   the whole transcript still lands well inside the ceiling. */
const CHAR_MS = 12;
/* The beat between one line and the next. */
const GAP_MS = 70;
const SEGMENTS = 24;

const PROMPT = "zham@portfolio:~";

type Tone = "cmd" | "out" | "ok";

type Step =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string; tone?: Tone };

type Line = { text: string; tone: Tone };

/**
 * The transcript.
 *
 * Every count in it comes out of the config, so the loader and the site can
 * never disagree about how many write-ups there are.
 */
const SCRIPT: Step[] = [
  { kind: "cmd", text: `${PROMPT}# whoami` },
  { kind: "out", text: STATS.githubHandle, tone: "ok" },
  { kind: "cmd", text: `${PROMPT}# cat profile.txt` },
  { kind: "out", text: `${SITE.role} · ${SITE.location}` },
  { kind: "out", text: `"${SITE.tagline}"` },
  { kind: "cmd", text: `${PROMPT}# ls` },
  { kind: "out", text: "projects  writeups  certifications  awards  contact" },
  { kind: "cmd", text: `${PROMPT}# ./load_manifest.sh` },
  {
    kind: "out",
    text: `[+] Loading ${STATS.repos} public repositories...`,
    tone: "ok",
  },
  {
    kind: "out",
    text: `[+] Loading ${WRITEUP_TOTAL} write-ups from ${WRITEUPS.length} sources...`,
    tone: "ok",
  },
  {
    kind: "out",
    text: `[+] Loading ${CERTS.length} certifications...`,
    tone: "ok",
  },
  { kind: "cmd", text: `${PROMPT}# ./scan_sources.sh` },
  {
    kind: "out",
    text: `[+] Checking ${WRITEUPS.length} sources...`,
    tone: "ok",
  },
  { kind: "out", text: "[+] Indexing write-up folders...", tone: "ok" },
  { kind: "out", text: "[OK] Manifest complete", tone: "ok" },
  { kind: "cmd", text: `${PROMPT}# ./boot.sh` },
  { kind: "out", text: "> CONNECTION ESTABLISHED", tone: "ok" },
  { kind: "cmd", text: `${PROMPT}# ./handshake.sh` },
  { kind: "out", text: "> SYSTEM ONLINE", tone: "ok" },
];

const TONE_CLASS: Record<Tone, string> = {
  cmd: "text-foreground",
  out: "text-muted-foreground",
  ok: "text-[hsl(var(--term))]",
};

type Phase = "playing" | "leaving" | "gone";

export function Preloader() {
  const [phase, setPhase] = useState<Phase>("playing");
  const [lines, setLines] = useState<Line[]>([]);
  const [partial, setPartial] = useState<Line | null>(null);
  const [pct, setPct] = useState(0);
  const skipRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The head script already decided. If it said skip, the overlay is hidden
    // by CSS and all that is left is to take it out of the document.
    const skipped = document.documentElement.classList.contains("intro-skip");
    if (skipped || reduce) {
      setPhase("gone");
      return;
    }

    let target = 0.12;
    const bump = (to: number) => {
      target = Math.max(target, to);
    };

    const onReady = () => bump(0.34);
    const onFonts = () => bump(0.58);
    const onLoad = () => bump(1);

    // The load event may already have fired by the time this effect runs.
    // React hydrates after the document has loaded often enough that
    // listening for "load" alone leaves the counter stuck below the exit
    // threshold and the overlay never goes away.
    if (document.readyState === "complete") {
      bump(1);
    } else {
      document.addEventListener("DOMContentLoaded", onReady);
      window.addEventListener("load", onLoad);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(onFonts).catch(() => {});
    } else {
      bump(0.58);
    }

    let raf = 0;
    let last = performance.now();
    let step = 0;
    let typed = 0;
    let gap = 0;
    let progress = 0;
    let shownPct = -1;
    let ended = false;
    let doneAt = 0;
    const transcript: Line[] = [];

    // Ending the intro means two things at once: the transcript is complete,
    // and the page underneath is ready to be looked at. Any line the sequence
    // did not reach is printed now, so the transcript never stops in the
    // middle of a sentence, whether the visitor skipped it or the ceiling
    // caught it.
    const finish = () => {
      if (ended) return;
      ended = true;
      cancelAnimationFrame(raf);
      for (let i = step; i < SCRIPT.length; i++) {
        const s = SCRIPT[i];
        transcript.push({
          text: s.text,
          tone: s.kind === "cmd" ? "cmd" : (s.tone ?? "out"),
        });
      }
      setLines([...transcript]);
      setPartial(null);
      setPct(100);
      setPhase("leaving");
      window.setTimeout(() => setPhase("gone"), 650);
    };

    // Skip prints the rest of the transcript at once and leaves. It does not
    // jump straight to the page, because a terminal that stops mid sentence
    // reads as a broken page rather than as a skipped animation.
    skipRef.current = () => {
      finish();
    };

    // The ceiling on a timer rather than on a frame. A browser tab that is
    // not on screen has its animation frames throttled to a crawl, so a
    // visitor who opened the site in a background tab would otherwise be
    // looking at a loader that never advances and never leaves.
    const ceiling = window.setTimeout(() => finish(), HARD_MS);

    const tick = (now: number) => {
      const dt = Math.min(now - last, 120);
      last = now;

      // The counter is the page's real progress, not the animation's. The
      // animation can finish early on a warm cache and the counter can lag on
      // a cold one, and the overlay leaves when both are done.
      progress += (target - progress) * 0.09;
      const rounded = Math.round(progress * 100);
      if (rounded !== shownPct) {
        shownPct = rounded;
        setPct(rounded);
      }

      if (step < SCRIPT.length) {
        const s = SCRIPT[step];
        if (gap > 0) {
          gap -= dt;
        } else if (s.kind === "cmd") {
          typed += dt / CHAR_MS;
          const n = Math.floor(typed);
          if (n >= s.text.length) {
            transcript.push({ text: s.text, tone: "cmd" });
            setLines([...transcript]);
            setPartial(null);
            typed = 0;
            step += 1;
            gap = GAP_MS;
          } else {
            setPartial({ text: s.text.slice(0, n), tone: "cmd" });
          }
        } else {
          transcript.push({ text: s.text, tone: s.tone ?? "out" });
          setLines([...transcript]);
          step += 1;
          gap = GAP_MS;
        }
      }

      // performance.now() is measured from the navigation start, not from when
      // this effect ran. The old ceiling was counted from hydration, which
      // meant the overlay could sit on the page for the whole hydration delay
      // on top of its own timeout, and it keeps pointer events the whole time
      // it is up.
      const elapsed = performance.now();

      // The sequence always plays out in full. A cold load used to cut it
      // short, because the ceiling was counted from the navigation start and
      // the page had not finished loading yet. Now the transcript runs to its
      // end, and the overlay then waits for the page to be genuinely ready
      // before it hands over, so a visitor never gets a half drawn page and
      // never gets a half typed terminal.
      if (step >= SCRIPT.length) {
        if (!doneAt) doneAt = elapsed;
        const settled = elapsed - doneAt;
        if (target >= 1 && settled >= HOLD_MS) {
          finish();
          return;
        }
        if (settled >= READY_WAIT_MS) {
          finish();
          return;
        }
      }

      // The backstop. Fifteen seconds is far longer than the sequence needs,
      // so this only fires on a device that cannot paint the animation at
      // all, and even then the transcript is completed rather than truncated.
      if (elapsed >= HARD_MS) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(ceiling);
      skipRef.current = null;
      window.removeEventListener("load", onLoad);
      document.removeEventListener("DOMContentLoaded", onReady);
    };
  }, []);

  if (phase === "gone") return null;

  const leaving = phase === "leaving";
  const lit = Math.round((pct / 100) * SEGMENTS);

  return (
    <div
      className={[
        "intro fixed inset-0 z-[100] overflow-hidden bg-background",
        "transition-opacity duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        leaving ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100",
      ].join(" ")}
    >
      {/* The screen itself. A faint grid, because a terminal on a blank page
          reads as a page with text on it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--foreground) / 0.045) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground) / 0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Scanlines. Two pixels on, two off. At this opacity it reads as a
          screen rather than as stripes. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, hsl(var(--foreground) / 0.045) 0px, hsl(var(--foreground) / 0.045) 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* The dot field. The transcript fills from the bottom, so most of the
          screen is empty until it does, and an empty black rectangle reads as
          a broken page. A sparse field of dots gives the emptiness a texture
          to sit on. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at center, hsl(var(--foreground) / 0.14) 0.9px, transparent 1.05px)",
          backgroundSize: "112px 112px",
          backgroundPosition: "28px 28px",
        }}
      />

      {/* The soft halo. Same idea as the one behind the portrait. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-3xl"
      />

      {/* Instrument corners. The four brackets from the rest of the site, so
          the loader belongs to the same object as the page it covers. */}
      {(
        [
          "left-4 top-4 border-l border-t",
          "right-4 top-4 border-r border-t",
          "bottom-4 left-4 border-b border-l",
          "bottom-4 right-4 border-b border-r",
        ] as const
      ).map((c) => (
        <span
          key={c}
          aria-hidden
          className={`pointer-events-none absolute h-7 w-7 border-border/70 ${c}`}
        />
      ))}

      <div className="relative mx-auto flex h-full w-full max-w-4xl flex-col px-6 py-8 sm:px-10 sm:py-10">
        {/* The window bar. Three squares and a title, the way a terminal
            looks before it has said anything. */}
        <div className="flex items-center gap-2 border-b border-border/60 pb-3">
          <span aria-hidden className="h-2 w-2 bg-[hsl(var(--term))]" />
          <span aria-hidden className="h-2 w-2 bg-foreground/45" />
          <span aria-hidden className="h-2 w-2 bg-foreground/20" />
          <span className="ml-2 font-mono text-[11px] tracking-[0.18em] text-muted-foreground">
            {PROMPT}
          </span>
        </div>

        {/* The transcript. It fills from the bottom and the oldest lines are
            pushed out of the top, the way a terminal scrolls. */}
        <div className="relative min-h-0 flex-1 overflow-hidden py-6">
          <div
            aria-hidden
            className="flex h-full flex-col justify-end gap-[7px] font-mono text-[12px] leading-relaxed sm:text-[13px]"
          >
            {lines.map((l, i) => (
              <span key={i} className={cn("block", TONE_CLASS[l.tone])}>
                {l.text}
              </span>
            ))}
            {partial && (
              <span className={cn("block", TONE_CLASS[partial.tone])}>
                {partial.text}
                <span className="animate-blink text-[hsl(var(--term))]">
                  &#9608;
                </span>
              </span>
            )}
          </div>
        </div>

        {/* The counter, in the language of the rest of the site: a bar, a
            label and a number, all in the instrument face. */}
        <div className="border-t border-border/60 pt-3">
          <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>{leaving ? "Online" : "Initializing"}</span>
            <span>{SITE.navName}</span>
          </div>
          <div className="mt-2 font-mono text-[12px]">
            <span className="text-[hsl(var(--term))]">{"\u2588".repeat(lit)}</span>
            <span className="text-foreground/25">
              {"\u2591".repeat(Math.max(0, SEGMENTS - lit))}
            </span>
            <span className="ml-3 tabular-nums text-muted-foreground">
              {String(pct).padStart(3, "0")}%
            </span>
          </div>
        </div>
      </div>

      {/* The skip. A visitor who has seen this once does not need to see it
          again, and the corner is the only part of the screen that belongs
          to the visitor rather than to the animation. */}
      <button
        type="button"
        onClick={() => skipRef.current?.()}
        className="absolute bottom-8 right-8 border border-border/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        [ skip ]
      </button>

      {/* The transcript itself is decoration. This is the part a screen
          reader says out loud. */}
      <p role="status" className="sr-only">
        {leaving ? "Portfolio ready." : "Loading the portfolio."}
      </p>
    </div>
  );
}
