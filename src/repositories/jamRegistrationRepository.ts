import { connectDB } from "@/lib/mongodb";
import { COLLECTIONS } from "@/lib/constants";
import type {
  JamRegistrationDocument,
  JamRegistrationView,
} from "@/models/jamRegistration";
import { ObjectId } from "mongodb";

function toView(registration: JamRegistrationDocument): JamRegistrationView {
  return {
    _id: registration._id.toString(),
    jamId: registration.jamId.toString(),
    name: registration.name,
    email: registration.email,
    attendance: registration.attendance,
    createdAt: registration.createdAt.toISOString(),
  };
}

export const jamRegistrationRepository = {
  async findByUserAndJam(
    userId: ObjectId,
    jamId: ObjectId
  ): Promise<JamRegistrationDocument | null> {
    const db = await connectDB();
    return db
      .collection<JamRegistrationDocument>(COLLECTIONS.JAM_REGISTRATIONS)
      .findOne({ userId, jamId });
  },

  async create(
    jamId: ObjectId,
    userId: ObjectId,
    name: string,
    email: string
  ): Promise<JamRegistrationDocument> {
    const db = await connectDB();
    const now = new Date();
    const registration: JamRegistrationDocument = {
      _id: new ObjectId(),
      jamId,
      userId,
      name,
      email,
      attendance: false,
      createdAt: now,
      updatedAt: now,
    };
    await db
      .collection<JamRegistrationDocument>(COLLECTIONS.JAM_REGISTRATIONS)
      .insertOne(registration);
    return registration;
  },

  async listByJam(jamId: ObjectId): Promise<JamRegistrationView[]> {
    const db = await connectDB();
    const registrations = await db
      .collection<JamRegistrationDocument>(COLLECTIONS.JAM_REGISTRATIONS)
      .find({ jamId })
      .sort({ createdAt: -1 })
      .limit(2000)
      .toArray();
    return registrations.map(toView);
  },

  async setAttendance(id: ObjectId, jamId: ObjectId, attendance: boolean): Promise<boolean> {
    const db = await connectDB();
    const result = await db
      .collection<JamRegistrationDocument>(COLLECTIONS.JAM_REGISTRATIONS)
      .updateOne(
        { _id: id, jamId },
        { $set: { attendance, updatedAt: new Date() } }
      );
    return result.matchedCount > 0;
  },
};
