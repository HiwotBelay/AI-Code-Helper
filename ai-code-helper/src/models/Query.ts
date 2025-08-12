import mongoose, { Schema, InferSchemaType, Model } from "mongoose";

const QuerySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    prompt: { type: String, required: true },
    response: { type: String, required: true },
  },
  { timestamps: true }
);

export type QueryDocument = InferSchemaType<typeof QuerySchema> & { _id: mongoose.Types.ObjectId };

export const Query: Model<QueryDocument> =
  mongoose.models.Query || mongoose.model<QueryDocument>("Query", QuerySchema);