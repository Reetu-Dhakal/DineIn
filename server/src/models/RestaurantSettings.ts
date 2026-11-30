
import mongoose, { Document, Schema } from "mongoose";

export interface IRestaurantSettings extends Document {
  restaurantName: string;
  currency: string;
  taxEnabled: boolean;
  taxRate: number;
  taxInclusive: boolean;
  address?: string;
  contactNumber?: string;
}

const restaurantSettingsSchema = new Schema<IRestaurantSettings>(
  {
    restaurantName: {
      type: String,
      required: true,
      trim: true,
    },
    currency: {
      type: String,
      default: "NPR",
      uppercase: true,
      trim: true,
    },
    taxEnabled: {
      type: Boolean,
      default: true,
    },
    taxRate: {
      type: Number,
      default: 13,
      min: 0,
      max: 100,
    },
    taxInclusive: {
      type: Boolean,
      default: false,
    },
    address: String,
    contactNumber: String,
  },
  { timestamps: true }
);

const RestaurantSettings = mongoose.model<IRestaurantSettings>(
  "RestaurantSettings",
  restaurantSettingsSchema
);

export default RestaurantSettings;
