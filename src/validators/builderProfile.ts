import { z } from "zod";

export const BUILDER_TRACKS = [
  "Web",
  "Systems",
  "AI/ML",
  "Mobile",
  "Design",
  "Hardware",
] as const;

export type BuilderTrack = (typeof BUILDER_TRACKS)[number];

export const builderProfileSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, { error: "Full name must be at least 2 characters." })
      .max(100, { error: "Full name is too long." }),
    collegeAisheCode: z.string().trim().max(20),
    collegeName: z
      .string()
      .trim()
      .min(2, { error: "Select or enter your college or campus." })
      .max(180, { error: "College name is too long." }),
    isVerifiedCollege: z.boolean(),
    graduationYear: z
      .number()
      .int()
      .min(2025, { error: "Choose a graduation year from 2025 to 2030." })
      .max(2030, { error: "Choose a graduation year from 2025 to 2030." }),
    builderTracks: z
      .array(z.enum(BUILDER_TRACKS))
      .min(1, { error: "Choose at least one builder track." })
      .max(BUILDER_TRACKS.length)
      .refine((tracks) => new Set(tracks).size === tracks.length, {
        error: "Builder tracks cannot be duplicated.",
      }),
    discordUsername: z
      .string()
      .trim()
      .min(2, { error: "Enter your Discord username." })
      .max(80, { error: "Discord username is too long." }),
  })
  .superRefine((profile, context) => {
    if (profile.isVerifiedCollege && !profile.collegeAisheCode) {
      context.addIssue({
        code: "custom",
        path: ["collegeAisheCode"],
        message: "Choose a verified campus from the directory.",
      });
    }
    if (!profile.isVerifiedCollege && profile.collegeAisheCode) {
      context.addIssue({
        code: "custom",
        path: ["collegeAisheCode"],
        message: "Manually entered campuses cannot use an AISHE code.",
      });
    }
  });

export type BuilderProfileInput = z.infer<typeof builderProfileSchema>;
