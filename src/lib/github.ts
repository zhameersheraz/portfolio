/**
 * Tiny GitHub API client with ISR-friendly caching.
 * Uses GITHUB_TOKEN if set (60 → 5000 req/hr); unauth is fine for low traffic.
 */

const API = "https://api.github.com";

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  // GitHub's API policy requires a User-Agent on every request and rejects
  // the ones without it. Node's fetch sends one by accident, Workers' fetch
  // sends "Cloudflare-Workers", and GitHub turns that into a hard failure, so
  // every call from the Worker was returning nothing and the project cards
  // rendered as zero. Stated explicitly so it does not depend on the host.
  "User-Agent": "zham-portfolio",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

export type RepoInfo = {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  watchers_count: number;
  language: string | null;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  size: number;
  default_branch: string;
  archived: boolean;
  fork: boolean;
};

export type UserInfo = {
  login: string;
  name: string | null;
  bio: string | null;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
  created_at: string;
};

/**
 * How long a GitHub answer is good for.
 *
 * Thirty minutes is right for a portfolio: the star and fork counts on a card
 * do not need to be live to the second. The card shows the month the repo
 * was created, which never moves, rather than the last push, which would
 * turn every card into the month it was last edited.
 */
const CACHE_SECONDS = 1800;

/**
 * The Workers Cache API, when it exists.
 *
 * Cloudflare does not honour a Cache-Control header on a Worker response the
 * way Vercel honours one on a route, so without this every project card on
 * the page was a separate call to GitHub. Eight cards meant eight calls per
 * visitor, against an unauthenticated limit of sixty an hour shared across
 * every Worker on Cloudflare's address range. The site throttled itself.
 *
 * On Vercel the Cache-Control header on the route response already does this
 * job, so caches is simply absent and nothing changes.
 */
function edgeCache(): Cache | undefined {
  const c = (globalThis as { caches?: { default?: Cache } }).caches;
  return c?.default;
}

/**
 * Throws on a non-ok response rather than returning null. A null return
 * made every caller treat "rate limited" and "repo missing" as the same
 * thing, which is how a shared quota exhaustion looked like a broken link.
 */
async function ghFetch<T>(path: string, revalidate = 3600): Promise<T> {
  const url = `${API}${path}`;
  const cache = edgeCache();

  if (cache) {
    try {
      const hit = await cache.match(new Request(url));
      if (hit) return (await hit.json()) as T;
    } catch {
      /* fall through to a live fetch */
    }
  }

  let res: Response;
  try {
    res = await fetch(url, {
      headers,
      next: { revalidate },
    });
  } catch (err) {
    console.warn(`[github] ${path} failed:`, err);
    throw err;
  }

  if (!res.ok) {
    // The status is worth keeping. "Not found" and "rate limited" are very
    // different problems and the old message hid which one it was.
    console.warn(`[github] ${path} → ${res.status} ${res.statusText}`);
    const err = new Error(`GitHub API ${res.status} for ${path}`);
    (err as { upstreamStatus?: number }).upstreamStatus = res.status;
    throw err;
  }

  const body = await res.json();

  if (cache) {
    try {
      await cache.put(
        new Request(url),
        new Response(JSON.stringify(body), {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": `public, max-age=${CACHE_SECONDS}`,
          },
        }),
      );
    } catch {
      /* a cache miss next time is not worth failing the request over */
    }
  }

  return body as T;
}

export function getRepo(owner: string, repo: string) {
  return ghFetch<RepoInfo>(`/repos/${owner}/${repo}`, 1800);
}

export function getUser(username: string): Promise<UserInfo> {
  return ghFetch<UserInfo>(`/users/${username}`, 3600);
}

export function getRepos(username: string): Promise<RepoInfo[]> {
  return ghFetch<RepoInfo[]>(`/users/${username}/repos?per_page=100&sort=updated`, 1800);
}

/**
 * Approximate repo size. GitHub exposes `size` in KB.
 * Converts to commits-ish proxy by combining size + recent activity.
 */
export async function getRepoStats(owner: string, repo: string) {
  const info = await getRepo(owner, repo);
  return {
    stars: info.stargazers_count,
    forks: info.forks_count,
    size_kb: info.size,
    language: info.language,
    created_at: info.created_at,
    updated_at: info.updated_at,
    pushed_at: info.pushed_at,
    topics: info.topics ?? [],
    description: info.description,
  };
}