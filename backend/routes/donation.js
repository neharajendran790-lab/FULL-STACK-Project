const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");

/* =========================
   POST: CREATE DONATION
   URL: /api/donations
========================= */
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, amount } = req.body;

    // Validation
    if (!name || !email || !phone || !amount) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const donation = new Donation({
      name,
      email,
      phone,
      amount,
      status: "Completed",
    });

    await donation.save();

    res.status(201).json({
      success: true,
      message: "Donation saved successfully",
      donation,
    });
  } catch (err) {
    console.error("Donation save error:", err);
    res.status(500).json({
      success: false,
      message: "Donation failed",
    });
  }
});

/* =========================
   GET: DONATION LIST
   URL: /api/donations
========================= */
router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.status(200).json(donations);
  } catch (err) {
    console.error("Fetch donations error:", err);
    res.status(500).json({
      message: "Error fetching donations",
    });
  }
});

module.exports = router;
