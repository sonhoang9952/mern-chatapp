import bcrypt from "bcryptjs";
import { config } from "dotenv";

import User from "../models/user.model.js";
import { connectDB } from "../lib/db.js";

config();

const seedUsers = [
  {
    email: "emma.thompson@example.com",
    fullName: "Emma Thompson",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    email: "olivia.martinez@example.com",
    fullName: "Olivia Martinez",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    email: "sophia.chen@example.com",
    fullName: "Sophia Chen",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/3.jpg",
  },
  {
    email: "ava.johnson@example.com",
    fullName: "Ava Johnson",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    email: "mia.williams@example.com",
    fullName: "Mia Williams",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/5.jpg",
  },
  {
    email: "isabella.brown@example.com",
    fullName: "Isabella Brown",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    email: "charlotte.davis@example.com",
    fullName: "Charlotte Davis",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/7.jpg",
  },
  {
    email: "amelia.wilson@example.com",
    fullName: "Amelia Wilson",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/8.jpg",
  },
  {
    email: "harper.anderson@example.com",
    fullName: "Harper Anderson",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/9.jpg",
  },
  {
    email: "evelyn.taylor@example.com",
    fullName: "Evelyn Taylor",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/10.jpg",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    const usersWithHashedPassword = await Promise.all(
      seedUsers.map(async (user) => {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        return { ...user, password: hashedPassword };
      }),
    );

    await User.insertMany(usersWithHashedPassword);
    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
};

seedDatabase();
