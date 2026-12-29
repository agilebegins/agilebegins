import { connectDB } from "@/lib/mongodb";
import { COLLECTIONS } from "@/lib/constants";
import type {
  JamDocument,
  JamStoredDocument,
  JamView,
  NewJam,
} from "@/models/jam";
import { ObjectId } from "mongodb";

function normalizeJam(jam: JamStoredDocument): JamDocument {
  const { heading, category, ...storedJam } = jam;
  return {
    ...storedJam,
    title: jam.title ?? heading ?? "",
    categoryTag: jam.categoryTag ?? category ?? "",
    tagline: jam.tagline ?? "",
    skillLevelBadge: jam.skillLevelBadge ?? null,
    roadmap: jam.roadmap ?? [],
    takeaways: jam.takeaways ?? [],
    codeSnippet: jam.codeSnippet ?? null,
    attendeeCountText: jam.attendeeCountText ?? null,
    ctaText: jam.ctaText ?? null,
    ctaLink: jam.ctaLink ?? null,
    discordAccess: jam.discordAccess ?? "Shared after you join",
    imageUrl: jam.imageUrl ?? null,
  };
}

function toView(jam: JamStoredDocument, registrationCount?: number): JamView {
  const normalizedJam = normalizeJam(jam);
  return {
    ...normalizedJam,
    _id: normalizedJam._id.toString(),
    createdAt: normalizedJam.createdAt.toISOString(),
    updatedAt: normalizedJam.updatedAt.toISOString(),
    ...(registrationCount === undefined ? {} : { registrationCount }),
  };
}

export const jamRepository = {
  async listPublic(): Promise<JamView[]> {
    const db = await connectDB();
    const jams = await db
      .collection<JamStoredDocument>(COLLECTIONS.JAMS)
      .find({ status: { $ne: "completed" } })
      .sort({ date: 1, createdAt: -1 })
      .limit(50)
      .toArray();
    return jams.map((jam) => toView(jam));
  },

  async listAdmin(): Promise<JamView[]> {
    const db = await connectDB();
    const jams = await db
      .collection<JamStoredDocument>(COLLECTIONS.JAMS)
      .aggregate<JamStoredDocument & { registrationCount: number }>([
        {
          $lookup: {
            from: COLLECTIONS.JAM_REGISTRATIONS,
            localField: "_id",
            foreignField: "jamId",
            as: "registrations",
          },
        },
        {
          $addFields: { registrationCount: { $size: "$registrations" } },
        },
        { $project: { registrations: 0 } },
        { $sort: { date: 1, createdAt: -1 } },
      ])
      .toArray();
    return jams.map((jam) => toView(jam, jam.registrationCount));
  },

  async findBySlug(slug: string): Promise<JamDocument | null> {
    const db = await connectDB();
    const jam = await db.collection<JamStoredDocument>(COLLECTIONS.JAMS).findOne({
      slug: slug.trim().toLowerCase(),
      status: { $ne: "completed" },
    });
    return jam ? normalizeJam(jam) : null;
  },

  async findById(id: ObjectId): Promise<JamDocument | null> {
    const db = await connectDB();
    const jam = await db.collection<JamStoredDocument>(COLLECTIONS.JAMS).findOne({ _id: id });
    return jam ? normalizeJam(jam) : null;
  },

  async findPublicByIdentifier(identifier: string): Promise<JamDocument | null> {
    const objectId = /^[\da-f]{24}$/i.test(identifier)
      ? new ObjectId(identifier)
      : null;
    const jam = objectId
      ? await this.findById(objectId)
      : await this.findBySlug(identifier);
    return jam?.status === "completed" ? null : jam;
  },

  async create(input: NewJam): Promise<JamDocument> {
    const db = await connectDB();
    const jam: JamDocument = { _id: new ObjectId(), ...input };
    await db.collection<JamDocument>(COLLECTIONS.JAMS).insertOne(jam);
    return jam;
  },

  async update(
    id: ObjectId,
    input: Omit<NewJam, "createdAt" | "updatedAt">
  ): Promise<void> {
    const db = await connectDB();
    await db.collection<JamDocument>(COLLECTIONS.JAMS).updateOne(
      { _id: id },
      { $set: { ...input, updatedAt: new Date() } }
    );
  },
};
