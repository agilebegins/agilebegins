import type { ObjectId } from "mongodb";

export type JamStatus = "coming_soon" | "open" | "completed";

export interface JamDocument {
  _id: ObjectId;
  slug: string;
  heading: string;
  description: string;
  category: string;
  imageUrl: string | null;
  date: string | null;
  time: string | null;
  venue: string;
  status: JamStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface JamView extends Omit<JamDocument, "_id" | "createdAt" | "updatedAt"> {
  _id: string;
  createdAt: string;
  updatedAt: string;
  registrationCount?: number;
}

export type NewJam = Omit<JamDocument, "_id">;
