
import mongoose, { Document, Schema, Types } from "mongoose";

export type SessionStatus = "open" | "closed";

export interface ITableSession extends Document {
  table: Types.ObjectId;
  guestAccessTokenHash: string;
  numberOfGuests: number;
  status: SessionStatus;
  openedAt: Date;
  closedAt?: Date;
}

const tableSessionSchema = new Schema<ITableSession>(
  {
    table: {
      type: Schema.Types.ObjectId,
      ref: "Table",
      required: true,
    },
    guestAccessTokenHash: {
      type: String,
      required: true,
      select: false,
    },
    numberOfGuests: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },
    openedAt: {
      type: Date,
      default: Date.now,
    },
    closedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

tableSessionSchema.index({ table: 1, status: 1 });

const TableSession = mongoose.model<ITableSession>(
  "TableSession",
  tableSessionSchema
);

export default TableSession;
