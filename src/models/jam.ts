import type { ObjectId } from "mongodb";

export type JamStatus = "coming_soon" | "open" | "completed";

export interface JamRoadmapStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface JamCodeSnippet {
  headerText: string;
  lines: string[];
}

export interface JamDocument {
  _id: ObjectId;
  slug: string;
  title: string;
  categoryTag: string;
  description: string;
  tagline: string;
  skillLevelBadge: string | null;
  roadmap: JamRoadmapStep[];
  takeaways: string[];
  codeSnippet: JamCodeSnippet | null;
  attendeeCountText: string | null;
  ctaText: string | null;
  ctaLink: string | null;
  date: string | null;
  time: string | null;
  venue: string;
  discordAccess: string;
  imageUrl: string | null;
  status: JamStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type JamStoredDocument = Omit<
  Partial<JamDocument>,
  | "_id"
  | "slug"
  | "description"
  | "date"
  | "time"
  | "venue"
  | "status"
  | "createdAt"
  | "updatedAt"
> &
  Pick<
    JamDocument,
    "_id" | "slug" | "description" | "date" | "time" | "venue" | "status" | "createdAt" | "updatedAt"
  > & {
    heading?: string;
    category?: string;
  };

export interface JamView extends Omit<JamDocument, "_id" | "createdAt" | "updatedAt"> {
  _id: string;
  createdAt: string;
  updatedAt: string;
  registrationCount?: number;
}

export type NewJam = Omit<JamDocument, "_id">;
