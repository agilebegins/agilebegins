import type { NextRequest } from "next/server";
import { findVerifiedCollege } from "@/lib/collegeDirectory";
import { fail, httpError, ok, readJson, run } from "@/lib/http";
import { requireAuth } from "@/middlewares/auth";
import { builderProfileService } from "@/services/builderProfileService";
import { builderProfileSchema } from "@/validators/builderProfile";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  return run(async () => {
    const user = await requireAuth(request);
    return ok(builderProfileService.getStatus(user));
  });
}

export async function PUT(request: NextRequest) {
  return run(async () => {
    const user = await requireAuth(request);
    const body = await readJson(request);
    const parsed = builderProfileSchema.safeParse({
      fullName: body.fullName,
      collegeAisheCode: body.collegeAisheCode,
      collegeName: body.collegeName,
      isVerifiedCollege: body.isVerifiedCollege,
      graduationYear: body.graduationYear,
      builderTracks: body.builderTracks,
      discordUsername: body.discordUsername,
    });
    if (!parsed.success) return fail(parsed.error);

    let profile = parsed.data;
    if (profile.isVerifiedCollege) {
      const verifiedCollege = findVerifiedCollege(
        profile.collegeAisheCode,
        profile.collegeName
      );
      if (!verifiedCollege) {
        throw httpError.badRequest(
          "Choose a campus from the directory or enter it manually."
        );
      }
      profile = {
        ...profile,
        collegeAisheCode: verifiedCollege.aisheCode,
        collegeName: verifiedCollege.name,
      };
    }

    return ok(await builderProfileService.saveProfile(user, profile));
  });
}
