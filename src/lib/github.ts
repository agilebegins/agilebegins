import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { httpError } from "@/lib/http";
import { env } from "@/lib/env";

const GITHUB_AUTH_URL = "https://github.com/login/oauth/authorize";
const GITHUB_TOKEN_URL = "https://github.com/login/oauth/access_token";
const GITHUB_API_URL = "https://api.github.com";

export const GITHUB_STATE_COOKIE = "github_oauth_state";
export const GITHUB_STATE_MAX_AGE_SECONDS = 10 * 60;

export interface GithubProfile {
  id: number;
  login: string;
  email?: string | null;
  name?: string | null;
}

export interface GithubIdentity {
  profile: GithubProfile;
  accessToken: string;
}

export class GithubTokenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GithubTokenError";
  }
}

function githubTokenEncryptionKey(): Buffer {
  return createHmac("sha256", env.github().clientSecret)
    .update("agilebegins:github-access-token:v1")
    .digest();
}

export function encryptGithubAccessToken(accessToken: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", githubTokenEncryptionKey(), iv);
  const encrypted = Buffer.concat([
    cipher.update(accessToken, "utf8"),
    cipher.final(),
  ]);
  return [
    "v1",
    iv.toString("base64url"),
    cipher.getAuthTag().toString("base64url"),
    encrypted.toString("base64url"),
  ].join(".");
}

export function decryptGithubAccessToken(encryptedToken: string): string {
  const [version, encodedIv, encodedTag, encodedCiphertext, ...extra] =
    encryptedToken.split(".");
  if (
    version !== "v1" ||
    !encodedIv ||
    !encodedTag ||
    !encodedCiphertext ||
    extra.length > 0
  ) {
    throw new GithubTokenError("Stored GitHub access token has an invalid format.");
  }
  const iv = Buffer.from(encodedIv, "base64url");
  const tag = Buffer.from(encodedTag, "base64url");
  const ciphertext = Buffer.from(encodedCiphertext, "base64url");
  if (iv.length !== 12 || tag.length !== 16 || ciphertext.length === 0) {
    throw new GithubTokenError(
      "Stored GitHub access token has invalid encryption data."
    );
  }
  const decipher = createDecipheriv(
    "aes-256-gcm",
    githubTokenEncryptionKey(),
    iv
  );
  decipher.setAuthTag(tag);
  try {
    return Buffer.concat([
      decipher.update(ciphertext),
      decipher.final(),
    ]).toString("utf8");
  } catch {
    throw new GithubTokenError("Stored GitHub access token could not be decrypted.");
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function buildGithubAuthUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: env.github().clientId,
    redirect_uri: githubCallbackUrl(),
    response_type: "code",
    scope: "read:user user:email repo",
    state,
  });
  return `${GITHUB_AUTH_URL}?${params.toString()}`;
}

export function githubCallbackUrl(): string {
  return new URL("/api/auth/github/callback", env.appUrl()).toString();
}

async function readJson(response: Response, errorMessage: string): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw httpError.badRequest(errorMessage);
  }
}

async function githubApiRequest(
  path: string,
  accessToken: string
): Promise<Response> {
  return fetch(`${GITHUB_API_URL}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${accessToken}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "AgileBegins",
    },
    cache: "no-store",
  });
}

export async function verifyGithubCode(code: string): Promise<GithubIdentity> {
  const github = env.github();
  const tokenResponse = await fetch(GITHUB_TOKEN_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      code,
      client_id: github.clientId,
      client_secret: github.clientSecret,
      redirect_uri: githubCallbackUrl(),
      grant_type: "authorization_code",
    }),
    cache: "no-store",
  });
  if (!tokenResponse.ok) {
    throw httpError.badRequest("GitHub sign-in failed. Please try again.");
  }

  const tokenBody = await readJson(
    tokenResponse,
    "GitHub sign-in failed. Please try again."
  );
  if (!isRecord(tokenBody) || typeof tokenBody.access_token !== "string") {
    throw httpError.badRequest("GitHub did not return an access token.");
  }
  const grantedScopes =
    typeof tokenBody.scope === "string"
      ? tokenBody.scope.split(/[,\s]+/).filter(Boolean)
      : [];
  if (!grantedScopes.includes("repo") || !grantedScopes.includes("user:email")) {
    throw httpError.forbidden(
      "GitHub repository and verified-email access are required for activity tracking."
    );
  }

  const accessToken = tokenBody.access_token;
  const profileResponse = await githubApiRequest("/user", accessToken);
  if (!profileResponse.ok) {
    throw httpError.badRequest("GitHub sign-in failed. Could not fetch your profile.");
  }
  const profileBody = await readJson(
    profileResponse,
    "GitHub returned an invalid profile."
  );
  if (
    !isRecord(profileBody) ||
    typeof profileBody.id !== "number" ||
    !Number.isSafeInteger(profileBody.id) ||
    typeof profileBody.login !== "string" ||
    !profileBody.login
  ) {
    throw httpError.badRequest("GitHub returned an invalid profile.");
  }

  const emailsResponse = await githubApiRequest("/user/emails", accessToken);
  if (!emailsResponse.ok) {
    throw httpError.badRequest(
      "GitHub could not verify an email for this account. Check the requested permissions and try again."
    );
  }
  const emailsBody = await readJson(
    emailsResponse,
    "GitHub returned invalid email data."
  );
  const emails = Array.isArray(emailsBody) ? emailsBody : [];
  const verifiedPrimaryEmail = emails.find(
    (entry) =>
      isRecord(entry) &&
      entry.primary === true &&
      entry.verified === true &&
      typeof entry.email === "string"
  );
  const profile: GithubProfile = {
    id: profileBody.id,
    login: profileBody.login,
    email:
      isRecord(verifiedPrimaryEmail) &&
      typeof verifiedPrimaryEmail.email === "string"
        ? verifiedPrimaryEmail.email
        : null,
    name: typeof profileBody.name === "string" ? profileBody.name : null,
  };
  return { profile, accessToken };
}

export function signGithubState(returnTo: string, userId?: string): string {
  const nonce = randomBytes(32).toString("hex");
  const signature = createHmac("sha256", env.jwt.accessSecret())
    .update(`${nonce}.${returnTo}.${userId ?? ""}`)
    .digest("hex");
  return `${nonce}.${signature}`;
}

export function checkGithubState(
  state: string,
  returnTo: string,
  userId?: string
): boolean {
  const parts = state.split(".");
  if (
    parts.length !== 2 ||
    !/^[a-f0-9]{64}$/.test(parts[0]) ||
    !/^[a-f0-9]{64}$/.test(parts[1])
  ) {
    return false;
  }
  const expected = createHmac("sha256", env.jwt.accessSecret())
    .update(`${parts[0]}.${returnTo}.${userId ?? ""}`)
    .digest();
  const supplied = Buffer.from(parts[1], "hex");
  return timingSafeEqual(expected, supplied);
}
