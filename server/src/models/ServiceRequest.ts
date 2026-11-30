
import mongoose, { Document, Schema, Types } from "mongoose";

export type ServiceRequestType =
  | "call_waiter"
  | "request_bill"
  | "assistance"
  | "other";

export type ServiceRequestStatus =
  | "pending"
  | "acknowledged"
  | "completed"
  | "cancelled";

export interface IServiceRequest extends Document {
  table: Types.ObjectId;
  tableSession: Types.ObjectId;
  type: ServiceRequestType;
  message?: string;
  status: ServiceRequestStatus;
  assignedWaiter?: Types.ObjectId;
  completedAt?: Date;
}

const serviceRequestSchema = new Schema<IServiceRequest>(
  {
    table: {
      type: Schema.Types.ObjectId,
      ref: "Table",
      required: true,
    },
    tableSession: {
      type: Schema.Types.ObjectId,
      ref: "TableSession",
      required: true,
    },
    type: {
      type: String,
      enum: ["call_waiter", "request_bill", "assistance", "other"],
      required: true,
    },
    message: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    status: {
      type: String,
      enum: ["pending", "acknowledged", "completed", "cancelled"],
      default: "pending",
    },
    assignedWaiter: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    completedAt: Date,
  },
  { timestamps: true }
);

serviceRequestSchema.index({ status: 1, createdAt: 1 });
serviceRequestSchema.index({ tableSession: 1 });

const ServiceRequest = mongoose.model<IServiceRequest>(
  "ServiceRequest",
  serviceRequestSchema
);

export default ServiceRequest;
