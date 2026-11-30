import jwt from "jsonwebtoken";

interface StaffTokenPayload {
  userId: string;
  role: "waiter" | "kitchen";
}

export const generateToken = (payload: StaffTokenPayload): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing from environment variables.");
  }

  return jwt.sign(payload, secret, {
    expiresIn: "1d",
  });
};