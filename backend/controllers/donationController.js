const Donation = require("../models/Donation");

/* =========================
   CREATE DONATION
========================= */
exports.createDonation = async (req, res) => {
  try {
    const { name, email, phone, amount } = req.body;

    // 🔐 Validation
    if (!name || !email || !phone || !amount) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 💾 Save donation
    const donation = new Donation({
      name,
      email,
      phone,
      amount,
      status: "Completed",
    });

    await donation.save();

    // ✅ Success response
    res.status(201).json({
      success: true,
      message: "Donation successful",
      donation,
    });

  } catch (error) {
    console.error("Donation error:", error);

    // ❌ Error response
    res.status(500).json({
      success: false,
      message: "Donation failed",
      error: error.message,
    });
  }
};

/* =========================
   GET ALL DONATIONS
========================= */
exports.getDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      donations,
    });

  } catch (error) {
    console.error("Fetch donations error:", error);

    res.status(500).json({
      success: false,
      message: "Error fetching donations",
    });
  }
};
