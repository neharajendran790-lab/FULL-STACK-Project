const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

/* =======================
   SIGNUP ROUTE
======================= */
router.post("/signup", async (req, res) => {
  try {
    console.log("Signup request body:", req.body); // 🔍 DEBUG

    const { name, email, password } = req.body;

    // 1. Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Save user
    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    // 5. Success response
    res.status(201).json({
      success: true,
      message: "Signup successful"
    });

  } catch (err) {
    console.error("Signup error:", err); // 🔥 IMPORTANT
    res.status(500).json({ message: "Signup failed" });
  }
});

/* =======================
   LOGIN ROUTE
======================= */
router.post("/login", async (req, res) => {
  try {
    console.log("Login request body:", req.body); // 🔍 DEBUG

    const { email, password } = req.body;

    // 1. Validation
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // 4. Success response
    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    console.error("Login error:", err); // 🔥 IMPORTANT
    res.status(500).json({ message: "Login failed" });
  }
});

module.exports = router;
