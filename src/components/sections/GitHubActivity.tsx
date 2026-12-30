import React from "react";
import Image from "next/image";
import { ArrowUpRight, GitFork, Star, BookMarked } from "lucide-react";
import { portfolioData } from "../../data/portfolio";
import { GithubIcon } from "../ui/SocialIcons";

interface GitHubUser {
  avatar_url: string;
  name: string | null;
  public_repos: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

async function fetchGitHubData(): Promise<{
  user: GitHubUser | null;
  repos: GitHubRepo[];
}> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/darkvex-x", {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(
        "https://api.github.com/users/darkvex-x/repos?sort=updated&per_page=4&type=owner",
        {
          next: { revalidate: 3600 },
          headers: { Accept: "application/vnd.github+json" },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return { user: null, repos: [] };
    }

    const user: GitHubUser = await userRes.json();
    const repos: GitHubRepo[] = await reposRes.json();
    return { user, repos: Array.isArray(repos) ? repos : [] };
  } catch {
    return { user: null, repos: [] };
  }
}

export const GitHubActivity = async () => {
  const { user, repos } = await fetchGitHubData();
  const avatarUrl = user?.avatar_url || "https://github.com/darkvex-x.png";

  return (
    <section
      id="github"
      aria-label="GitHub Activity"
      className="py-20 md:py-24 max-w-7xl mx-auto px-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <GithubIcon className="w-5 h-5 text-accent" />
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              Open Source &amp; Code
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Live GitHub Activity
          </h2>
        </div>

        <a
          href={portfolioData.personal.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-mono text-neutral-400 hover:text-accent transition-colors"
        >
          @darkvex-x
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Profile avatar + Public Repos row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <a
          href={portfolioData.personal.github}
          target="_blank"
          rel="noreferrer"
          className="group sm:col-span-2 p-4 sm:p-5 rounded-2xl bg-neutral-900/30 border border-neutral-800/80 hover:border-accent/40 hover:bg-neutral-900/50 transition-all flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-accent/40 shrink-0 bg-neutral-950 shadow-[0_0_20px_rgba(0,255,204,0.12)]">
              <Image
                src={avatarUrl}
                alt={`${portfolioData.personal.name} GitHub profile`}
                fill
                unoptimized
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-xl font-bold text-white group-hover:text-accent transition-colors truncate">
                {user?.name || portfolioData.personal.name}
              </div>
              <div className="text-xs sm:text-sm font-mono text-neutral-400 truncate">
                @darkvex-x
              </div>
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-accent shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <div className="p-4 sm:p-5 rounded-2xl bg-neutral-900/30 border border-neutral-800/80 flex items-center gap-3">
          <div className="flex w-10 h-10 rounded-xl bg-accent-surface border border-accent-border items-center justify-center text-accent shrink-0">
            <BookMarked className="w-4 h-4" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white tabular-nums">
              {user ? user.public_repos : "—"}
            </div>
            <div className="text-xs text-neutral-400">Public Repos</div>
          </div>
        </div>
      </div>

      {/* Repo cards or graceful fallback */}
      {repos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group p-5 rounded-2xl bg-neutral-900/25 border border-neutral-800/80 hover:border-accent/40 hover:bg-neutral-900/50 transition-all flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-semibold text-white group-hover:text-accent transition-colors truncate">
                    {repo.name}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-accent shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="text-sm text-neutral-400 line-clamp-2">
                  {repo.description || "Personal software project on GitHub."}
                </p>
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-neutral-500 pt-2 border-t border-neutral-800/60">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5 text-neutral-300">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" />
                    {repo.forks_count}
                  </span>
                </div>
                <span>
                  {new Date(repo.updated_at).toLocaleDateString("en-IN", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="p-8 rounded-2xl bg-neutral-900/25 border border-neutral-800 text-center">
          <p className="text-neutral-400 text-sm mb-3">
            Live GitHub stats are temporarily unavailable. Visit my profile
            directly to explore all repositories and commits.
          </p>
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono text-accent hover:underline"
          >
            View github.com/darkvex-x
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </section>
  );
};
