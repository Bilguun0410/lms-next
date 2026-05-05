import mongoose from "mongoose";
import { User } from "../src/models/User";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/academy-lms";

const dummyUsers = [
  {
    name: "Alice Johnson",
    email: "alice@example.com",
    password: "password123",
    role: "admin",
    avatar: "https://i.pravatar.cc/150?u=alice",
  },
  {
    name: "Bob Smith",
    email: "bob@example.com",
    password: "password123",
    role: "user",
    avatar: "https://i.pravatar.cc/150?u=bob",
  },
  {
    name: "Carol White",
    email: "carol@example.com",
    password: "password123",
    role: "user",
    avatar: "https://i.pravatar.cc/150?u=carol",
  },
  {
    name: "David Brown",
    email: "david@example.com",
    password: "password123",
    role: "user",
    avatar: "https://i.pravatar.cc/150?u=david",
  },
  {
    name: "Eva Martinez",
    email: "eva@example.com",
    password: "password123",
    role: "user",
    avatar: "https://i.pravatar.cc/150?u=eva",
  },
];

async function seedUsers() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    const inserted = await User.insertMany(dummyUsers);
    console.log(`Inserted ${inserted.length} dummy users.`);

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error seeding users:", error);
    process.exit(1);
  }
}

seedUsers();
