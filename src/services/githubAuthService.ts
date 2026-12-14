import { DEFAULT_TTL_MS, ROLES } from "@/lib/constants";
import { encryptGithubAccessToken } from "@/lib/github";
import { httpError } from "@/lib/http";
import type { GithubIdentity } from "@/lib/github";
import { refreshTokenRepository } from "@/repositories/refreshTokenRepository";
import { userRepository } from "@/repositories/userRepository";
import {
  createTokenId,
  hashToken,
  signAccessToken,
  signRefreshToken,
} from "@/lib/tokens";
import { toPublicUser, type PublicUser, type UserDocument } from "@/models/user";

async function issueSession(user: UserDocument): Promise<{
  accessToken: string;
  refreshToken: string;
}> {
  const tokenId = createTokenId();
  const accessToken = await signAccessToken({
    id: user._id.toString(),
    role: user.role,
  });
  const refreshToken = await signRefreshToken({
    id: user._id.toString(),
    role: user.role,
    tokenId,
  });
  await refreshTokenRepository.create({
    userId: user._id,
    tokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + DEFAULT_TTL_MS.REFRESH),
    revokedAt: null,
  });
  return { accessToken, refreshToken };
}

async function finishLogin(
  user: UserDocument,
  isNewUser: boolean
): Promise<{
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
  isNewUser: boolean;
}> {
  const tokens = await issueSession(user);
  return { user: toPublicUser(user), ...tokens, isNewUser };
}

export const githubAuthService = {
  async callback(
    identity: GithubIdentity,
    currentUser?: UserDocument | null
  ): Promise<{
    user: PublicUser;
    accessToken: string;
    refreshToken: string;
    isNewUser: boolean;
  }> {
    const githubId = String(identity.profile.id);
    const encryptedAccessToken = encryptGithubAccessToken(identity.accessToken);
    const linkedUser = await userRepository.findByGithubId(githubId);

    if (currentUser) {
      if (currentUser.githubId && currentUser.githubId !== githubId) {
        throw httpError.conflict(
          "A different GitHub account is already linked to this account."
        );
      }
      if (linkedUser && !linkedUser._id.equals(currentUser._id)) {
        throw httpError.conflict(
          "This GitHub account is already linked to another user."
        );
      }

      await userRepository.updateProfile(currentUser._id, {
        githubId,
        githubUsername: identity.profile.login,
        githubAccessToken: encryptedAccessToken,
      });
      const refreshed = await userRepository.findById(currentUser._id);
      if (!refreshed) {
        throw new Error("Linked user could not be reloaded.");
      }
      return finishLogin(refreshed, false);
    }

    if (linkedUser) {
      await userRepository.updateProfile(linkedUser._id, {
        githubUsername: identity.profile.login,
        githubAccessToken: encryptedAccessToken,
      });
      const refreshed = await userRepository.findById(linkedUser._id);
      if (!refreshed) {
        throw new Error("GitHub user could not be reloaded.");
      }
      return finishLogin(refreshed, false);
    }

    const email = identity.profile.email?.toLowerCase().trim();
    if (!email) {
      throw httpError.badRequest(
        "GitHub did not provide a verified email. Sign in with another method, then link GitHub from your profile."
      );
    }

    const existingByEmail = await userRepository.findByEmail(email);
    if (existingByEmail) {
      if (existingByEmail.githubId && existingByEmail.githubId !== githubId) {
        throw httpError.conflict(
          "This account is already linked to a different GitHub account."
        );
      }
      await userRepository.updateProfile(existingByEmail._id, {
        emailVerified: true,
        githubId,
        githubUsername: identity.profile.login,
        githubAccessToken: encryptedAccessToken,
      });
      const refreshed = await userRepository.findById(existingByEmail._id);
      if (!refreshed) {
        throw new Error("GitHub-linked user could not be reloaded.");
      }
      return finishLogin(refreshed, false);
    }

    const user = await userRepository.create({
      name: identity.profile.name?.trim() || identity.profile.login,
      email,
      password: "",
      role: ROLES.STUDENT,
      emailVerified: true,
      githubId,
      githubUsername: identity.profile.login,
      githubAccessToken: encryptedAccessToken,
    });
    return finishLogin(user, true);
  },
};
