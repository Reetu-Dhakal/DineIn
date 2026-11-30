
import mongoose, { Document, Schema } from "mongoose";

export type TableStatus =
  | "available"
  | "occupied"
  | "reserved"
  | "maintenance";

export interface ITable extends Document {
  tableNumber: string;
  qrToken: string;
  capacity: number;
  status: TableStatus;
  isActive: boolean;
}

const tableSchema = new Schema<ITable>(
  {
    tableNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    qrToken: {
      type: String,
      required: true,
      unique: true,
    },
    capacity: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: ["available", "occupied", "reserved", "maintenance"],
      default: "available",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Table = mongoose.model<ITable>("Table", tableSchema);

export default Table;
