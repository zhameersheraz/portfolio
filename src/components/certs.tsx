import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CERTS } from "@/lib/config";
import { Reveal } from "@/components/reveal";

/**
 * The certifications grid.
 *
 * It is a page of its own rather than a section inside About. Anchoring to a
 * section meant that clicking Certifications scrolled through the whole
 * biography and the How I work block before it reached anything that looked
 * like a certificate, so the two read as one long page and the nav had two
 * items lit at once.
 *
 * Every card links to the issuer's verification page where there is one, and
 * to the certificate image where there is not.
 */
export function Certs() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {CERTS.map((cert, i) => (
        <Reveal key={cert.id} className="h-full" delay={Math.min(i, 5) * 40}>
          <a
            href={cert.link ?? cert.image}
            target="_blank"
            rel="noreferrer"
            className="panel panel-hover group block h-full bracket-corner"
          >
          <div
            className="relative w-full overflow-hidden rounded-t-lg bg-foreground/5"
            style={{ aspectRatio: cert.aspect ?? 4 / 3 }}
          >
            <Image
              src={cert.image}
              alt={`${cert.title} - ${cert.issuer}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              unoptimized={cert.image.startsWith("http") || cert.image.endsWith(".svg")}
            />
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-semibold leading-tight">{cert.title}</h4>
              {/* Every cert already links to its issuer's verification page. The
                  anchor alone gave no hint of it, so the card now says so
                  rather than relying on the cursor. */}
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                aria-hidden
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>{cert.issuer}</span>
              <span className="font-mono">{cert.issued}</span>
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-accent transition-colors group-hover:text-foreground">
              {cert.link ? "Verify ↗" : "Certificate ↗"}
            </p>
          </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
}
