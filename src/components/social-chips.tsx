import { Github, Linkedin, Facebook, Mail } from "lucide-react";

type Chip = {
  label: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
};

// Each chip is a pill with a hairline border and the page's own foreground
// tone. They used to carry their brand colours, GitHub black, LinkedIn blue,
// Facebook blue and Gmail red, which broke the monochrome page on the one
// row that was not interactive. A row of four different brand blues is noise.
// Now they read as one set, and the only colour is the accent that shows up
// when the icon is hovered.
const CHIPS: Chip[] = [
  {
    label: "GitHub",
    href: "https://github.com/zhameersheraz",
    Icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/zhameersheraz",
    Icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/zhameersheraz",
    Icon: Facebook,
  },
  {
    label: "Email",
    href: "mailto:zhameersheraztampugao@gmail.com",
    Icon: Mail,
  },
];

export function SocialChips() {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      {CHIPS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-foreground/[0.04] px-3 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-0.5 hover:border-foreground/25 hover:text-foreground active:scale-[0.97]"
          >
            <Icon className="h-3.5 w-3.5 transition-colors group-hover:text-accent" />
            <span>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
