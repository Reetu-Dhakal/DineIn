
import mongoose, { Document, Schema, Types } from "mongoose";

export type PaymentMethod = "cash" | "esewa" | "khalti";

export type PaymentStatus =
  | "pending"
  | "succeeded"
  | "failed"
  | "refunded";

export interface IPayment extends Document {
  bill: Types.ObjectId;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  gatewayTransactionId?: string;
  gatewayReference?: string;
  verifiedAt?: Date;
}

const paymentSchema = new Schema<IPayment>(
  {
    bill: {
      type: Schema.Types.ObjectId,
      ref: "Bill",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    currency: {
      type: String,
      default: "NPR",
      uppercase: true,
    },
    method: {
      type: String,
      enum: ["cash", "esewa", "khalti"],
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "succeeded", "failed", "refunded"],
      default: "pending",
    },
    gatewayTransactionId: String,
    gatewayReference: String,
    verifiedAt: Date,
  },
  { timestamps: true }
);

paymentSchema.index({ bill: 1, createdAt: -1 });
paymentSchema.index(
  { gatewayTransactionId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      gatewayTransactionId: { $type: "string" },
    },
  }
);

const Payment = mongoose.model<IPayment>("Payment", paymentSchema);

export default Payment;
