import { connectDB } from "@/lib/mongodb";
import { COLLECTIONS } from "@/lib/constants";
import type { JamDocument, JamView, NewJam } from "@/models/jam";
import { ObjectId } from "mongodb";

function toView(jam: JamDocument, registrationCount?: number): JamView {
  return {
    ...jam,
    _id: jam._id.toString(),
    createdAt: jam.createdAt.toISOString(),
    updatedAt: jam.updatedAt.toISOString(),
    ...(registrationCount === undefined ? {} : { registrationCount }),
  };
}

export const jamRepository = {
  async listPublic(): Promise<JamView[]> {
    const db = await connectDB();
    const jams = await db
      .collection<JamDocument>(COLLECTIONS.JAMS)
      .find({ status: { $ne: "completed" } })
      .sort({ date: 1, createdAt: -1 })
      .limit(50)
      .toArray();
    return jams.map((jam) => toView(jam));
  },

  async listAdmin(): Promise<JamView[]> {
    const db = await connectDB();
    const jams = await db
      .collection<JamDocument>(COLLECTIONS.JAMS)
      .aggregate<JamDocument & { registrationCount: number }>([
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
    return db.collection<JamDocument>(COLLECTIONS.JAMS).findOne({
      slug: slug.trim().toLowerCase(),
      status: { $ne: "completed" },
    });
  },

  async findById(id: ObjectId): Promise<JamDocument | null> {
    const db = await connectDB();
    return db.collection<JamDocument>(COLLECTIONS.JAMS).findOne({ _id: id });
  },

  async create(input: NewJam): Promise<JamDocument> {
    const db = await connectDB();
    const jam: JamDocument = { _id: new ObjectId(), ...input };
    await db.collection<JamDocument>(COLLECTIONS.JAMS).insertOne(jam);
    return jam;
  },

  async update(
    id: ObjectId,
    input: Pick<
      NewJam,
      | "slug"
      | "heading"
      | "description"
      | "category"
      | "imageUrl"
      | "date"
      | "time"
      | "venue"
      | "status"
    >
  ): Promise<void> {
    const db = await connectDB();
    await db.collection<JamDocument>(COLLECTIONS.JAMS).updateOne(
      { _id: id },
      { $set: { ...input, updatedAt: new Date() } }
    );
  },
};
