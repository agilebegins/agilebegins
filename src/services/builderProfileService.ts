import type { BuilderProfileFields, UserDocument } from "@/models/user";
import { getBuilderProfileCompletion } from "@/models/user";
import { userRepository } from "@/repositories/userRepository";
import type { BuilderProfileInput } from "@/validators/builderProfile";

export interface BuilderProfileView {
  fullName: string;
  collegeAisheCode: string;
  collegeName: string;
  isVerifiedCollege: boolean;
  graduationYear: number | null;
  builderTracks: NonNullable<BuilderProfileFields["builderTracks"]>;
  discordUsername: string;
}

function toBuilderProfileView(user: UserDocument): BuilderProfileView {
  return {
    fullName: user.fullName ?? "",
    collegeAisheCode: user.collegeAisheCode ?? "",
    collegeName: user.collegeName ?? "",
    isVerifiedCollege: user.isVerifiedCollege === true,
    graduationYear: user.graduationYear ?? null,
    builderTracks: user.builderTracks ?? [],
    discordUsername: user.discordUsername ?? "",
  };
}

export const builderProfileService = {
  getStatus(user: UserDocument) {
    return {
      profile: toBuilderProfileView(user),
      profileCompleted: getBuilderProfileCompletion(user),
    };
  },

  async saveProfile(user: UserDocument, input: BuilderProfileInput) {
    await userRepository.updateProfile(user._id, input);
    const updatedUser = await userRepository.findById(user._id);
    if (!updatedUser) throw new Error("Account no longer exists.");

    return this.getStatus(updatedUser);
  },
};
