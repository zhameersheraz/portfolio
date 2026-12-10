import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/about";
import { Reveal } from "@/components/reveal";
import { WRITEUPS, WRITEUP_TOTAL, WRITEUP_PLATFORMS, WRITEUP_EVENTS } from "@/lib/config";

/**
 * The write-ups.
 *
 * Every claim on this site is backed by a solve somebody can read. These are
 * the repositories, not the projects, and they are the part a security
 * person reads first, so they get their own section rather than being
 * buried inside the project grid.
 *
 * The counts are the number of write-ups in each repository.
 */
export function Writeups({ bare = false }: { bare?: boolean }) {
  return (
    <section
      id="writeups"
      className={
        bare
          ? "pb-8"
          : "container-wide pt-24 pb-16 md:pt-32 md:pb-20"
      }
    >
      {!bare && (
        <SectionHeader
          index="05"
          label="Write-ups"
          title="The solves, written up"
          description={`${WRITEUP_TOTAL.toLocaleString("en-US")} CTF write-ups from ${WRITEUP_PLATFORMS} platforms and ${WRITEUP_EVENTS} CTF event${WRITEUP_EVENTS === 1 ? "" : "s"}. Each one has the background you need, the solve step by step, and what went wrong on the way. Some carry the terminal session from the machine it was solved on.`}
        />
      )}

      <div
        className={
          bare
            ? "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            : "mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        }
      >
        {WRITEUPS.map((w, i) => (
          <Reveal key={w.slug} className="h-full" delay={Math.min(i, 4) * 60}>
            <a
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
              className="panel panel-hover group flex h-full flex-col gap-3 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} · {w.ctf}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
                  aria-hidden
                />
              </div>

              {/* The competition's own mark. It sits on a light chip because
                  two of the four logos are drawn for a white background and
                  would vanish on the dark one. */}
              <div className="-mt-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={w.logo}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  className="h-10 w-10 rounded-md bg-white/95 object-contain p-1"
                />
              </div>

              {/* Small display heading, so it gets the small display
                  tracking. The tight tracking belongs to the big headings;
                  at sixteen pixels it closes the letterforms and the names
                  stop reading cleanly. */}
              <h3 className="text-display-sm text-base font-bold leading-snug text-foreground">
                {w.name}
              </h3>

              <p className="text-xs leading-relaxed text-muted-foreground text-pretty">
                {w.note}
              </p>

              {/* The category list is the bottom anchor and the count goes
                  last, so every card in the row puts its number on the same
                  line. The list length varies from card to card, so with the
                  count above it the number moved up or down with it. */}
              <p className="mt-auto pt-2 font-mono text-[10px] leading-relaxed text-muted-foreground">
                {w.categories}
              </p>

              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl leading-none text-foreground">
                  {w.writeups}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  write-ups
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
