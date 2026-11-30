
import mongoose, { Document, Schema, Types } from "mongoose";

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "preparing"
  | "ready"
  | "served"
  | "rejected"
  | "cancelled";

export type OrderItemStatus =
  | "pending"
  | "preparing"
  | "ready"
  | "served"
  | "cancelled";

interface ISelectedOption {
  name: string;
  additionalPrice: number;
}

export interface IOrderItem {
  menuItem: Types.ObjectId;
  name: string;
  quantity: number;
  unitPrice: number;
  selectedCustomizations: ISelectedOption[];
  selectedAddOns: ISelectedOption[];
  specialInstructions?: string;
  itemStatus: OrderItemStatus;
}

export interface IOrder extends Document {
  orderNumber: string;
  table: Types.ObjectId;
  tableSession: Types.ObjectId;
  items: IOrderItem[];
  subtotal: number;
  status: OrderStatus;
  confirmedBy?: Types.ObjectId;
  confirmedAt?: Date;
  rejectedReason?: string;
  servedAt?: Date;
}

const selectedOptionSchema = new Schema<ISelectedOption>(
  {
    name: {
      type: String,
      required: true,
    },
    additionalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const orderItemSchema = new Schema<IOrderItem>(
  {
    menuItem: {
      type: Schema.Types.ObjectId,
      ref: "MenuItem",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    unitPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    selectedCustomizations: {
      type: [selectedOptionSchema],
      default: [],
    },
    selectedAddOns: {
      type: [selectedOptionSchema],
      default: [],
    },
    specialInstructions: {
      type: String,
      trim: true,
    },
    itemStatus: {
      type: String,
      enum: ["pending", "preparing", "ready", "served", "cancelled"],
      default: "pending",
    },
  },
  { _id: true }
);

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },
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
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items: IOrderItem[]) => items.length > 0,
        message: "An order must contain at least one item.",
      },
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: [
        "placed",
        "confirmed",
        "preparing",
        "ready",
        "served",
        "rejected",
        "cancelled",
      ],
      default: "placed",
    },
    confirmedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    confirmedAt: Date,
    rejectedReason: {
      type: String,
      trim: true,
    },
    servedAt: Date,
  },
  { timestamps: true }
);

orderSchema.index({ tableSession: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: 1 });

const Order = mongoose.model<IOrder>("Order", orderSchema);

export default Order;
