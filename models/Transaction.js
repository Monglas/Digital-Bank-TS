const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  sender: String,
  receiver: String,
  amount: Number,
  status: {
    type: String,
    default: "success"
  }
}, { timestamps: true });

module.exports = mongoose.model("Transaction", transactionSchema);