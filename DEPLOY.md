# Deploy

## Cloudflare Workers (the live setup)

The site runs on **Cloudflare Workers**, not Pages. Pages only serves static
assets and this app has four API routes, including a contact form that needs a
Node runtime. The [OpenNext](https://opennext.js.org/cloudflare) adapter runs
the Next.js app on Workers unchanged, so the route handlers, the shared
`@/lib` imports and the whole build stay exactly as they are.

Live at [portfolio.zhameertampugao.workers.dev](https://portfolio.zhameertampugao.workers.dev).

### Push to deploy (the normal path)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the
worker and uploads it. Nothing to click.

Two repository secrets are required, both under Settings → Secrets and
variables → Actions:

| Secret | What it is |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | A Cloudflare API token with Workers Scripts Edit and Workers KV Storage Edit for the account |
| `CLOUDFLARE_ACCOUNT_ID` | The Cloudflare account id, `npx wrangler whoami` prints it |

The token is created in the Cloudflare dashboard under My Profile → API Tokens.
Use the **Edit Cloudflare Workers** template, drop the zone policy if the
account has no domains, and set the account resource. Workers Builds and the
REST API both refuse to run on a token that only has a user policy.

### Deploy by hand

```bash
npm install
npx wrangler login          # once, opens the browser
npm run deploy              # build the worker and upload it
npm run preview             # run it locally in wrangler before deploying
```

`npm run deploy` runs `opennextjs-cloudflare build` and then
`opennextjs-cloudflare deploy --upload-source-maps=false`. Source maps off is
deliberate. With them on the bundle is about 39 MB and the upload times out.
Without them it is 5.8 MB.

### Secrets on the Worker

The Formspree id and the GitHub token live on the Worker, not in a file:

```bash
npx wrangler secret put FORMSPREE_FORM_ID
npx wrangler secret put GITHUB_TOKEN
```

PowerShell will insert a byte order mark if you pipe a string straight into
`wrangler secret put`, and the secret then arrives with a hidden U+FEFF in
front of it. Formspree answers "Form not found". Stage the value in a file
written without a BOM and pipe that instead:

```powershell
[System.IO.File]::WriteAllText("$env:TEMP\secret.txt", $value, (New-Object System.Text.UTF8Encoding($false)))
cmd /c "type %TEMP%\secret.txt | npx wrangler secret put FORMSPREE_FORM_ID"
```

### The view counter

It uses the **KV namespace** named in `wrangler.jsonc`. It used to write to a
file on disk, which survives neither a redeploy nor a Worker cold start, so
the numbers reset on every deploy. KV persists.

### GitHub rate limits

GitHub answers are cached in the Workers Cache API for thirty minutes. Without
it every project card was a separate call to GitHub, eight calls per visitor,
against a sixty an hour limit shared across Cloudflare's address range. The
site throttled itself.

## Custom domain

In Cloudflare → Workers & Pages → your Worker → Settings → Domains, add the
domain and follow the DNS instructions. Then set `NEXT_PUBLIC_SITE_URL` to the
production URL so OG images and the sitemap use it.

## Self-host with Docker (advanced)

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t portfolio .
docker run -p 3000:3000 --env-file .env.local portfolio
```

## GitHub Pages (static-only, does not work here)

The contact form, view counter and live GitHub stats all need a Node runtime,
so a pure static export cannot run this app. `next build` alone does not
produce one. If you ever want a static build you would need to add
`output: "export"` and `images: { unoptimized: true }` in `next.config.ts`,
and you would lose the four API routes.
