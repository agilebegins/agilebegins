import type { ObjectId } from "mongodb";

export interface JamRegistrationDocument {
  _id: ObjectId;
  jamId: ObjectId;
  userId: ObjectId;
  name: string;
  email: string;
  attendance: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface JamRegistrationView {
  _id: string;
  jamId: string;
  name: string;
  email: string;
  attendance: boolean;
  createdAt: string;
}
