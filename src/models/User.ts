import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
    role: String,
    avatar: String,
  },
  { timestamps: true },
);

// Prevent model recompilation on Next.js hot reloads
export const User =
  mongoose.models.User || mongoose.model("User", UserSchema);
