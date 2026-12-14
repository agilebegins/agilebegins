import "server-only";

import {
  decryptGithubAccessToken,
  GithubTokenError,
} from "@/lib/github";

export interface GithubContributionDay {
  date: string;
  count: number;
}

export interface GithubActivity {
  login: string;
  profileUrl: string;
  followers: number;
  following: number;
  publicRepositories: number;
  privateRepositories: number;
  totalContributions: number;
  commits: number;
  pullRequests: number;
  issues: number;
  weeks: GithubContributionDay[][];
}

export type GithubActivityResult =
  | { kind: "ready"; activity: GithubActivity }
  | { kind: "unavailable"; message: string; reconnect: boolean };

const ACTIVITY_QUERY = `
  query ProfileActivity($from: DateTime!, $to: DateTime!) {
    viewer {
      login
      url
      followers(first: 1) { totalCount }
      following(first: 1) { totalCount }
      publicRepositories: repositories(
        first: 1
        ownerAffiliations: OWNER
        privacy: PUBLIC
      ) { totalCount }
      privateRepositories: repositories(
        first: 1
        ownerAffiliations: OWNER
        privacy: PRIVATE
      ) { totalCount }
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function connectionCount(value: unknown): number | null {
  if (
    !isRecord(value) ||
    typeof value.totalCount !== "number" ||
    !Number.isSafeInteger(value.totalCount) ||
    value.totalCount < 0
  ) {
    return null;
  }
  return value.totalCount;
}

function parseActivity(payload: unknown): GithubActivity | null {
  if (!isRecord(payload) || !isRecord(payload.data)) return null;
  const viewer = payload.data.viewer;
  if (!isRecord(viewer)) return null;

  const contributions = viewer.contributionsCollection;
  if (!isRecord(contributions)) return null;
  const calendar = contributions.contributionCalendar;
  if (!isRecord(calendar) || !Array.isArray(calendar.weeks)) return null;

  const followers = connectionCount(viewer.followers);
  const following = connectionCount(viewer.following);
  const publicRepositories = connectionCount(viewer.publicRepositories);
  const privateRepositories = connectionCount(viewer.privateRepositories);
  const totalContributions = calendar.totalContributions;
  const commits = contributions.totalCommitContributions;
  const pullRequests = contributions.totalPullRequestContributions;
  const issues = contributions.totalIssueContributions;
  if (
    typeof viewer.login !== "string" ||
    typeof viewer.url !== "string" ||
    followers === null ||
    following === null ||
    publicRepositories === null ||
    privateRepositories === null ||
    typeof totalContributions !== "number" ||
    typeof commits !== "number" ||
    typeof pullRequests !== "number" ||
    typeof issues !== "number"
  ) {
    return null;
  }

  const parsedWeeks: GithubContributionDay[][] = [];
  for (const week of calendar.weeks) {
    if (!isRecord(week) || !Array.isArray(week.contributionDays)) return null;
    const parsedWeek: GithubContributionDay[] = [];
    for (const day of week.contributionDays) {
      if (
        !isRecord(day) ||
        typeof day.date !== "string" ||
        typeof day.contributionCount !== "number"
      ) {
        return null;
      }
      parsedWeek.push({ date: day.date, count: day.contributionCount });
    }
    parsedWeeks.push(parsedWeek);
  }

  return {
    login: viewer.login,
    profileUrl: viewer.url,
    followers,
    following,
    publicRepositories,
    privateRepositories,
    totalContributions,
    commits,
    pullRequests,
    issues,
    weeks: parsedWeeks,
  };
}

export async function loadGithubActivity(
  encryptedAccessToken: string
): Promise<GithubActivityResult> {
  let accessToken: string;
  try {
    accessToken = decryptGithubAccessToken(encryptedAccessToken);
  } catch (error) {
    if (!(error instanceof GithubTokenError)) throw error;
    return {
      kind: "unavailable",
      message: "Reconnect GitHub to securely refresh your activity connection.",
      reconnect: true,
    };
  }

  const to = new Date();
  const from = new Date(to);
  from.setUTCDate(from.getUTCDate() - 364);
  from.setUTCHours(0, 0, 0, 0);

  let response: Response;
  try {
    response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "AgileBegins",
      },
      body: JSON.stringify({
        query: ACTIVITY_QUERY,
        variables: { from: from.toISOString(), to: to.toISOString() },
      }),
      cache: "no-store",
    });
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    return {
      kind: "unavailable",
      message: "GitHub activity could not be reached. Try again shortly.",
      reconnect: false,
    };
  }

  if (response.status === 401) {
    return {
      kind: "unavailable",
      message: "Your GitHub authorization expired. Reconnect your account.",
      reconnect: true,
    };
  }
  if (response.status === 403) {
    return {
      kind: "unavailable",
      message: "GitHub temporarily blocked this activity request. Try again later.",
      reconnect: false,
    };
  }
  if (!response.ok) {
    return {
      kind: "unavailable",
      message: "GitHub activity could not be loaded. Try again later.",
      reconnect: false,
    };
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    return {
      kind: "unavailable",
      message: "GitHub returned an unreadable activity response.",
      reconnect: false,
    };
  }
  if (
    isRecord(payload) &&
    Array.isArray(payload.errors) &&
    payload.errors.length > 0
  ) {
    return {
      kind: "unavailable",
      message: "GitHub could not provide activity with the current authorization.",
      reconnect: true,
    };
  }

  const activity = parseActivity(payload);
  if (!activity) {
    return {
      kind: "unavailable",
      message: "GitHub returned incomplete activity data.",
      reconnect: false,
    };
  }
  return { kind: "ready", activity };
}
