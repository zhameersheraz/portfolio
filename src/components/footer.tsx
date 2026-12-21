import Link from "next/link";
import { SITE } from "@/lib/config";
import { BrandMark } from "@/components/brand-mark";
import { SoundToggle } from "@/components/sound-toggle";
import { SocialChips } from "@/components/social-chips";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="container-wide py-12">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label={`${SITE.name} home`}
            >
              {/* Same mark as the nav. The footer used to carry its own </>
                  text run, which meant two different brands on one page. */}
              <BrandMark
                id="brandHexFooter"
                className="h-6 w-6 shrink-0 text-accent transition-colors group-hover:text-foreground"
              />
              <span className="h-4 w-px bg-border" aria-hidden />
              <span className="eyebrow">{SITE.navName}</span>
            </Link>
            <p className="mt-3 max-w-md text-sm text-muted-foreground text-pretty">
              {SITE.description}
            </p>
          </div>
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Find me
            </p>
            <SocialChips />
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p className="font-mono uppercase tracking-wider">
            © {year} {SITE.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="font-mono uppercase tracking-wider">
              Built with TypeScript + Next.js · Hosted on Cloudflare Workers
            </p>
            {/* The sound switch lives down here rather than in the nav. It was
                the one control most visitors would never press, sitting in the
                best space on the page next to four real links. */}
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Interface sounds
              </span>
              <SoundToggle />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}