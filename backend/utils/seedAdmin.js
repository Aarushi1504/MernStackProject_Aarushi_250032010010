require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL || "admin@hrms.com";
    const exists = await User.findOne({ email });

    if (exists) {
      console.log("Admin already exists:", email);
    } else {
      await User.create({
        name: "Admin",
        email,
        password: process.env.ADMIN_PASSWORD || "Admin@123",
        role: "admin",
      });
      console.log("Admin created:", email);
    }
  } catch (err) {
    console.error("Seed failed:", err.message);
  } finally {
    await mongoose.disconnect();
  }
})();