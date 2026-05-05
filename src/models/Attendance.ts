import mongoose from "mongoose";

const AttendanceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: { type: Date, required: true },
    status: {
      type: String,
      enum: ["present", "absent", "late"],
      default: "present",
    },
    checkIn: { type: Date },
    checkOut: { type: Date },
    note: { type: String },
  },
  { timestamps: true },
);

// Prevent model recompilation on Next.js hot reloads
export const Attendance =
  mongoose.models.Attendance ||
  mongoose.model("Attendance", AttendanceSchema);
