# portfolio

My personal site. Open-source security tools, hardware research, and small things
I build while figuring out how computers actually work.

Live: [portfolio.enjeanearz.workers.dev](https://portfolio.enjeanearz.workers.dev)

## What's on it

- Home page with a typing role animation and a small 3D scene
- About section with my photo and what I'm focused on right now
- Project cards that pull live star, fork, and last-push stats from the GitHub API
- A certifications grid (Cisco, IBM, HackerRank, Coursera, freeCodeCamp)
- Contact form that sends to my email when an API key is configured, and logs to stdout otherwise
- A small social bar with chips for GitHub, LinkedIn, esp32sec, and the CV

## Stack

Next.js 15 (App Router) and TypeScript. Tailwind for styling. React Three Fiber
for the 3D scene. The contact form, GitHub stats, and view counter all live in
Next.js Route Handlers, so the backend is in the same project.

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in any keys you want to use
npm run dev
```

Open http://localhost:3000.

## Environment variables

The site works without any of them, except the contact form, which needs at least
one provider key to deliver anything.

| Variable | What it does |
| --- | --- |
| `FORMSPREE_FORM_ID` | **Required.** Default provider. Free, no domain of your own, no card |
| `RESEND_API_KEY` | Optional upgrade. Only works for real senders once you own a domain verified in Resend |
| `CONTACT_FROM_EMAIL` | Resend only. The verified sender, e.g. `onboarding@yourdomain.com` |
| `CONTACT_TO_EMAIL` | Resend only. Where messages land (usually your inbox) |
| `GITHUB_TOKEN` | Bumps GitHub API rate limit from 60 to 5000 req/hr |
| `NEXT_PUBLIC_SITE_URL` | Used for OG image and sitemap absolute URLs |

If none are set the endpoint returns `502` and tells the visitor the form is not
configured, rather than reporting a send that never happened.

## API routes

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/api/contact` | Validate + forward contact form to email |
| GET  | `/api/github?repo=` | Repo stats (stars, forks, language, pushed_at) |
| GET  | `/api/github?user=` | List public repos for a user |
| GET  | `/api/stats` | Aggregated GitHub stats for the owner |
| GET  | `/api/views?slug=` | Read view counter for a project slug |
| POST | `/api/views` | Increment view counter for a project slug |

All routes are rate-limited per IP.

## Deploy

Live at [portfolio.zhameertampugao.workers.dev](https://portfolio.zhameertampugao.workers.dev).

The site runs on **Cloudflare Workers**, not Pages. Pages only serves static
assets and this app has four API routes, including a contact form that needs a
Node runtime. The [OpenNext](https://opennext.js.org/cloudflare) adapter runs
the Next.js app on Workers unchanged, so the route handlers, the shared
`@/lib` imports and the whole build stay exactly as they are.

```bash
npm install
npx wrangler login          # once
npm run deploy              # build the worker and upload it
npm run preview             # run it locally in wrangler before deploying
```

Secrets live on the Worker, not in a file:

```bash
npx wrangler secret put FORMSPREE_FORM_ID
npx wrangler secret put GITHUB_TOKEN
```

The view counter uses a **KV namespace** named in `wrangler.jsonc`. It used to
write to a file on disk, which survives neither a Vercel redeploy nor a Worker
cold start, so the numbers reset on every deploy. KV persists.

GitHub answers are cached in the Workers Cache API for thirty minutes. Without
it every project card was a separate call to GitHub, eight calls per visitor,
against a sixty an hour limit shared across Cloudflare's address range. The
site throttled itself.

`npm run build` still produces a normal `next build` output, so the app still
runs on any Node host if you ever want to move off Workers.

Deploys from GitHub are automated. Pushing to `main` runs
`.github/workflows/deploy.yml`, which builds the worker and uploads it. The
workflow needs two repository secrets:

| Secret | What it is |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | A Cloudflare API token with Workers Scripts Edit and Workers KV Storage Edit for the account |
| `CLOUDFLARE_ACCOUNT_ID` | The Cloudflare account id, `wrangler whoami` prints it |

The workflow runs on Node 22. Wrangler refuses to start on anything below
22.12, so the runner image's default Node 20 does not work.

## License

MIT. See [LICENSE](./LICENSE).
