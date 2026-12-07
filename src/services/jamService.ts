import { MongoServerError, type ObjectId } from "mongodb";
import { httpError } from "@/lib/http";
import { jamRepository } from "@/repositories/jamRepository";
import { jamRegistrationRepository } from "@/repositories/jamRegistrationRepository";
import type { JamDocument, JamView } from "@/models/jam";
import type { JamInput } from "@/validators/jam";
import type { UserDocument } from "@/models/user";

function slugFor(heading: string, date: string | null): string {
  const titleSlug = heading
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${titleSlug || "jam"}-${date || "coming-soon"}`;
}

function toInput(input: JamInput) {
  return {
    slug: slugFor(input.heading, input.date || null),
    heading: input.heading,
    description: input.description,
    category: input.category,
    imageUrl: input.imageUrl || null,
    date: input.date || null,
    time: input.time || null,
    venue: input.venue,
    status: input.status,
  } as const;
}

export const jamService = {
  listPublic: () => jamRepository.listPublic(),

  async findPublicBySlug(slug: string): Promise<JamDocument> {
    const jam = await jamRepository.findBySlug(slug);
    if (!jam) throw httpError.notFound("Jam not found.");
    return jam;
  },

  listAdmin: (): Promise<JamView[]> => jamRepository.listAdmin(),

  async create(input: JamInput): Promise<JamView> {
    try {
      const jam = await jamRepository.create({
        ...toInput(input),
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      return serialize(jam);
    } catch (error) {
      if (error instanceof MongoServerError && error.code === 11000) {
        throw httpError.conflict("A jam with this heading and date already exists.");
      }
      throw error;
    }
  },

  async update(id: ObjectId, input: JamInput): Promise<void> {
    try {
      const current = await jamRepository.findById(id);
      if (!current) throw httpError.notFound("Jam not found.");
      await jamRepository.update(id, { ...toInput(input), slug: current.slug });
    } catch (error) {
      if (error instanceof MongoServerError && error.code === 11000) {
        throw httpError.conflict("A jam with this heading and date already exists.");
      }
      throw error;
    }
  },

  async register(slug: string, user: UserDocument) {
    const jam = await jamRepository.findBySlug(slug);
    if (!jam) throw httpError.notFound("Jam not found.");
    if (await jamRegistrationRepository.findByUserAndJam(user._id, jam._id)) {
      throw httpError.conflict("You have already claimed a seat for this jam.");
    }
    try {
      return await jamRegistrationRepository.create(
        jam._id,
        user._id,
        user.name,
        user.email
      );
    } catch (error) {
      if (error instanceof MongoServerError && error.code === 11000) {
        throw httpError.conflict("You have already claimed a seat for this jam.");
      }
      throw error;
    }
  },
};

function serialize(jam: JamDocument): JamView {
  return {
    ...jam,
    _id: jam._id.toString(),
    createdAt: jam.createdAt.toISOString(),
    updatedAt: jam.updatedAt.toISOString(),
  };
}
