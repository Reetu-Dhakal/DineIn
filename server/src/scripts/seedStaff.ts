
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "../models/User";

dotenv.config();

const createStaffAccount = async (
  nameKey: string,
  emailKey: string,
  passwordKey: string,
  role: "waiter" | "kitchen"
): Promise<void> => {
  const name = process.env[nameKey];
  const email = process.env[emailKey]?.trim().toLowerCase();
  const password = process.env[passwordKey];

  if (!name || !email || !password) {
    throw new Error(`Missing environment variables for ${role} account.`);
  }

  if (password.length < 12) {
    throw new Error(`${role} password must contain at least 12 characters.`);
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    console.log(`${role} account already exists: ${email}`);
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await User.create({
    name,
    email,
    password: hashedPassword,
    role,
    isActive: true,
  });

  console.log(`${role} account created successfully: ${email}`);
};

const seedStaff = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error("MONGO_URI is missing.");
    }

    await mongoose.connect(mongoURI);
    console.log("Connected to MongoDB.");

    await createStaffAccount(
      "INITIAL_WAITER_NAME",
      "INITIAL_WAITER_EMAIL",
      "INITIAL_WAITER_PASSWORD",
      "waiter"
    );

    await createStaffAccount(
      "INITIAL_KITCHEN_NAME",
      "INITIAL_KITCHEN_EMAIL",
      "INITIAL_KITCHEN_PASSWORD",
      "kitchen"
    );

    console.log("Staff setup completed.");
  } catch (error) {
    console.error("Staff setup failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedStaff();
