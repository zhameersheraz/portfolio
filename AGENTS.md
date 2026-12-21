# AGENTS.md

A brief for any agent working on this repository. Read it before touching
anything, it contains the things that are expensive to rediscover.

## What this is

The personal portfolio of Zhameer Sheraz U. Tampugao, handle `zham`. Live at
<https://zhameer.tampugao.workers.dev>. Repository
`zhameersheraz/portfolio`.

Next.js 15 App Router on Cloudflare Workers through the OpenNext adapter, with
Tailwind v3, a light and a dark theme, a custom cursor, an intro overlay and
five content sections: about, projects, write-ups, certifications, contact.

## The stack, in one place

| Thing | Where |
| --- | --- |
| Content, the single source of truth | `src/lib/config.ts` |
| Design tokens, base styles | `src/app/globals.css` |
| Routes | `src/app/*/page.tsx`, plus four API routes under `src/app/api` |
| Components | `src/components/*` |
| Fonts | `next/font/google`, Inter for body, JetBrains Mono for display, Montserrat for the masthead |
| Worker config, bindings | `wrangler.jsonc` |
| Deploy pipeline | `.github/workflows/deploy.yml` |
| Deploy notes | `DEPLOY.md` |

## The rule that matters most

**All content lives in `src/lib/config.ts`.** SITE, NAV, PROJECTS, CERTS,
COMPETITIONS, WRITEUPS, WRITEUP_TOTAL, WRITEUP_PLATFORMS, WRITEUP_EVENTS,
STATS, SKILLS, VALUE. A component never hardcodes a count, a name, a link or
a date. If you are adding a project, a certificate, a write-up set or a
statistic, you are editing that file.

Copy rules that apply to it:

- A team size is a floor, never an exact number: "18th of 100+ teams".
- Never claim a terminal session in a write-up that does not have one.
- Do not describe a solo entry in a way that reads as a boast.

## The design language

Technical instrument, not a template. Near-black paper in dark mode, warm
paper in light mode, one accent (cyan in dark, near-black in light). The
display face is monospace with tight tracking. Corner brackets, rules, small
caps labels and instrument numbers are the furniture. Panels are flat with a
soft shadow, never a hard border.

When in doubt, read `src/app/globals.css` before inventing a style. The
existing classes `.panel`, `.text-display`, `.text-section`, `.text-display-sm`,
`.eyebrow`, `.bracket-corner` already cover most cases.

## House rules, learned the hard way

- **Never `git add -A` in this repo.** `.storage/views.json` and `server.log`
  are local state and must stay untracked. Stage explicit paths.
- **Commit messages go in a file outside the repo**, written with LF endings,
  and are committed with `git commit -F <file>`. A message typed into a
  PowerShell command comes out with a byte order mark.
- **Never print a secret.** The Cloudflare token, the GitHub PAT, the
  Formspree id and the admin password never appear in a reply, a commit or a
  log.
- **Free tiers only.** No paid service, no domain purchase.
- **Comments explain why, not what.** Lowercase, plain, no em dashes.
- **Claim nothing you have not verified.** A fix is not done until the build
  passed and the live site was checked.

## Build, deploy, verify

```powershell
npm --prefix C:\Users\ASUS\Downloads\portfolio run typecheck
npm --prefix C:\Users\ASUS\Downloads\portfolio run build
git -C C:\Users\ASUS\Downloads\portfolio push origin main
gh run list --repo zhameersheraz/portfolio --limit 1 --json databaseId,status
gh run watch <databaseId> --repo zhameersheraz/portfolio --exit-status
```

A push to `main` is the deploy. Nothing else is needed.

**Known flake:** the workflow sometimes fails inside `next/font/google` with
"Cannot read properties of null (reading '1')". That is the font fetch, not
the code. Rerunning the failed job fixes it. The durable fix, when there is
time, is to self-host the fonts and drop the network fetch from the build.

`gh` is already authenticated as `zhameersheraz` with `repo`, `workflow` and
`user` scopes, so commits, pushes and reruns work without a login.

## Current state

Live and healthy as of the last commit. The write-ups section carries nine
sources: five platforms and four CTF event sets (BSides Algiers 2026,
BackdoorCTF 2026, ASEAN StarQuest 2026 and Raijin CTF 2026), 719 write-ups in
total. The BSides Algiers, BackdoorCTF and ASEAN StarQuest sets each live on
their own static Cloudflare Pages site (bsides-algiers-2026-writeups.pages.dev,
backdoorctf-2026-writeups.pages.dev and asean-starquest-2026-writeups.pages.dev;
repos zhameersheraz/BSides-Algiers-2026-Writeups,
zhameersheraz/BackdoorCTF-2026-Writeups and
zhameersheraz/ASEAN-StarQuest-2026-Writeups), linked from their cards.
The intro overlay is a typing terminal that plays in full and hands
over only when the page is ready. The custom cursor has no blend mode, so it
does not smear on scroll.

## If you are picking up work

Good next pieces, in order of value:

1. Self-host the fonts, so the build stops flaking.
2. A write-up or a certificate that is missing from `config.ts`.
3. The `VALUE` section, which carries the economics of each project and is
   the thinnest part of the site.
4. The `SKILLS` block, which is a flat list and could be grouped by kind.

## For an agent that cannot open this repository

Paste this instead:

> The portfolio is a Next.js 15 App Router site for Zhameer Sheraz U.
> Tampugao, at `C:\Users\ASUS\Downloads\portfolio`, repo
> `zhameersheraz/portfolio`, live at `zhameer.tampugao.workers.dev`. It runs
> on Cloudflare Workers through OpenNext, deployed by GitHub Actions on every
> push to `main`. All content lives in `src/lib/config.ts`, never in a
> component. Design tokens are in `src/app/globals.css`: near-black paper in
> dark mode, warm paper in light mode, cyan accent in dark, monospace
> display type, corner brackets and instrument labels. Write comments that
> explain why, in lowercase, no em dashes. Team sizes are floors, "100+
> teams", never exact. Never `git add -A`, `.storage/views.json` and
> `server.log` must stay untracked. Never print a secret. Push to `main` to
> deploy, and verify the live site afterwards. `gh` is already logged in as
> `zhameersheraz`.
