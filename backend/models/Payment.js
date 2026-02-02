const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  campaign: String,
  amount: Number,
  paymentId: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Payment", paymentSchema);
