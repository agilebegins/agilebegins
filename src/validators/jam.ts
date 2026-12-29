import { z } from "zod";

const roadmapStepSchema = z.object({
  stepNumber: z.string().trim().max(10).optional(),
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(500),
});

const codeSnippetSchema = z.object({
  headerText: z.string().trim().min(1).max(100),
  lines: z.array(z.string().trim().min(1).max(500)).min(1).max(20),
});

export const jamInputSchema = z.object({
  title: z.string().trim().min(3).max(120),
  categoryTag: z.string().trim().min(2).max(50),
  description: z.string().trim().min(10).max(5000),
  tagline: z.string().trim().max(300).default(""),
  skillLevelBadge: z.string().trim().max(100).default(""),
  roadmap: z.array(roadmapStepSchema).max(4).default([]),
  takeaways: z.array(z.string().trim().min(1).max(250)).max(12).default([]),
  codeSnippet: codeSnippetSchema.nullable().optional().default(null),
  attendeeCountText: z.string().trim().max(100).default(""),
  ctaText: z.string().trim().max(80).default(""),
  ctaLink: z
    .string()
    .trim()
    .max(500)
    .refine(
      (value) =>
        !value ||
        (value.startsWith("/") && !value.startsWith("//")) ||
        /^https:\/\//i.test(value),
      "Use an HTTPS URL or a site-relative path."
    )
    .default(""),
  date: z.string().refine(
    (value) => {
      if (!value) return true;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
      const date = new Date(`${value}T00:00:00.000Z`);
      return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
    },
    "Enter a valid date."
  ),
  time: z.string().refine(
    (value) => !value || /^([01]\d|2[0-3]):[0-5]\d$/.test(value),
    "Enter a valid time."
  ),
  venue: z.string().trim().min(2).max(200),
  discordAccess: z.string().trim().min(1).max(300).default("Shared after you join"),
  imageUrl: z.union([
    z.literal(""),
    z
      .string()
      .trim()
      .url()
      .max(500)
      .refine((value) => value.startsWith("https://"), "Use a secure HTTPS image URL."),
  ]).optional(),
  status: z.enum(["coming_soon", "open", "completed"]),
}).superRefine((jam, context) => {
  if (jam.status === "open" && !jam.date) {
    context.addIssue({ code: "custom", path: ["date"], message: "Add a date or set the schedule to Coming soon." });
  }
  if (jam.status === "open" && !jam.time) {
    context.addIssue({ code: "custom", path: ["time"], message: "Add a time or set the schedule to Coming soon." });
  }
});

export type JamInput = z.infer<typeof jamInputSchema>;
