import mongoose from "mongoose";
import { User } from "../src/models/User";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/academy-lms";

const seed = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    const email = "bilguunmunkhzul@gmail.com";
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("Super admin already exists");
    } else {
      const superAdmin = new User({
        name: "Admin",
        email,
        password: "admin",
        role: "super_admin",
      });

      await superAdmin.save();
      console.log("Super admin created successfully");
    }

    await mongoose.connection.close();
    console.log("Connection closed");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seed();
