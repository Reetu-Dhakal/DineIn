
import mongoose, { Document, Schema, Types } from "mongoose";

interface IMenuOption {
  name: string;
  additionalPrice: number;
}

export interface IMenuItem extends Document {
  category: Types.ObjectId;
  name: string;
  description: string;
  image?: string;
  price: number;
  preparationTime: number;
  customizations: IMenuOption[];
  addOns: IMenuOption[];
  isAvailable: boolean;
  isActive: boolean;
}

const menuOptionSchema = new Schema<IMenuOption>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    additionalPrice: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
  },
  { _id: false }
);

const menuItemSchema = new Schema<IMenuItem>(
  {
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    image: String,
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    preparationTime: {
      type: Number,
      required: true,
      min: 1,
    },
    customizations: {
      type: [menuOptionSchema],
      default: [],
    },
    addOns: {
      type: [menuOptionSchema],
      default: [],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

menuItemSchema.index({ category: 1, isActive: 1 });

const MenuItem = mongoose.model<IMenuItem>(
  "MenuItem",
  menuItemSchema
);

export default MenuItem;
