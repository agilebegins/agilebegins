import { z } from "zod";

export const jamInputSchema = z.object({
  heading: z.string().trim().min(3).max(120),
  description: z.string().trim().min(10).max(5000),
  category: z.string().trim().min(2).max(50),
  imageUrl: z.union([
    z.literal(""),
    z
      .string()
      .trim()
      .url()
      .max(500)
      .refine((value) => value.startsWith("https://"), "Use a secure HTTPS image URL."),
  ]).optional(),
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
