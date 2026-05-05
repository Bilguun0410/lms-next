import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
  {
    title: String,
    author: String,
  },
  { timestamps: true },
);

// Prevent model recompilation on Next.js hot reloads
export const Book =
  mongoose.models.Book || mongoose.model("Book", BookSchema);
