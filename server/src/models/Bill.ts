
import mongoose, { Document, Schema, Types } from "mongoose";

export type BillStatus =
  | "open"
  | "partially_paid"
  | "paid"
  | "void";

export interface IBill extends Document {
  billNumber: string;
  tableSession: Types.ObjectId;
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  tipAmount: number;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  status: BillStatus;
  issuedAt: Date;
  paidAt?: Date;
}

const billSchema = new Schema<IBill>(
  {
    billNumber: {
      type: String,
      required: true,
      unique: true,
    },
    tableSession: {
      type: Schema.Types.ObjectId,
      ref: "TableSession",
      required: true,
      unique: true,
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    taxRate: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    taxAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    tipAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    amountPaid: {
      type: Number,
      default: 0,
      min: 0,
    },
    balanceDue: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ["open", "partially_paid", "paid", "void"],
      default: "open",
    },
    issuedAt: {
      type: Date,
      default: Date.now,
    },
    paidAt: Date,
  },
  { timestamps: true }
);

billSchema.index({ status: 1, createdAt: -1 });

const Bill = mongoose.model<IBill>("Bill", billSchema);

export default Bill;
