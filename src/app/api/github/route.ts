import { NextResponse } from "next/server";
import { getRepoStats, getRepos } from "@/lib/github";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const repo = url.searchParams.get("repo");
  const user = url.searchParams.get("user");

  /**
   * GitHub's own status, carried up from the client so the two very
   * different failures do not look identical from outside.
   *
   * A 404 means the repo is genuinely not there. A 403 or a 429 means the
   * shared address range ran out of unauthenticated quota, which is a rate
   * limit and nothing to do with the repo. Saying "rate limited" when the
   * real answer is "add a token" cost an afternoon.
   */
  const failure = (status: number, message: string) => {
    const rateLimited = status === 403 || status === 429;
    return NextResponse.json(
      {
        error: message,
        reason: rateLimited ? "rate-limited" : "not-found",
        upstream: status,
      },
      { status: rateLimited ? 503 : 404 },
    );
  };

  try {
    if (repo) {
      const [owner, name] = repo.split("/");
      if (!owner || !name) {
        return NextResponse.json(
          { error: "repo must be in owner/name form" },
          { status: 400 },
        );
      }
      try {
        const stats = await getRepoStats(owner, name);
        return NextResponse.json(stats, {
          headers: { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600" },
        });
      } catch (err) {
        const status = (err as { upstreamStatus?: number }).upstreamStatus ?? 0;
        return failure(status, "Repo not found or rate-limited");
      }
    }

    if (user) {
      let repos;
      try {
        repos = await getRepos(user);
      } catch (err) {
        const status = (err as { upstreamStatus?: number }).upstreamStatus ?? 0;
        return failure(status, "User not found or rate-limited");
      }
      const trimmed = repos
        .filter((r) => !r.fork)
        .map((r) => ({
          name: r.name,
          description: r.description,
          html_url: r.html_url,
          stars: r.stargazers_count,
          forks: r.forks_count,
          language: r.language,
          topics: r.topics ?? [],
          updated_at: r.updated_at,
        }));
      return NextResponse.json(
        { repos: trimmed },
        {
          headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=1800" },
        },
      );
    }

    return NextResponse.json(
      { error: "Pass ?repo=owner/name or ?user=username" },
      { status: 400 },
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 },
    );
  }
}