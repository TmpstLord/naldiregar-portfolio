import { GithubRepo } from "@/types/portfolio";

const EXCLUDED_REPOS = ["latihan-git"];

const LANGUAGE_OVERRIDES: Record<string, string> = {
  "rusdi-waste-bank": "Kodular • Apps Script",
};

export async function getTopGithubRepos(): Promise<GithubRepo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/TmpstLord/repos?sort=pushed&direction=desc&per_page=15",
      {
        headers: {
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 60 },
      },
    );

    if (!res.ok) {
      throw new Error("Gagal mengambil data dari GitHub");
    }

    const repos: (GithubRepo & { fork?: boolean })[] = await res.json();

    return repos
      .filter((repo) => !repo.fork && !EXCLUDED_REPOS.includes(repo.name))
      .slice(0, 6)
      .map((repo) => ({
        ...repo,
        language: LANGUAGE_OVERRIDES[repo.name] ?? repo.language,
      }));
  } catch (error) {
    console.error("GitHub API Error:", error);
    return [];
  }
}
