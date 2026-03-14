const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  productName: String,
  customerName: String,
  phone: String,
  address: String,
  quantity: Number
});

module.exports = mongoose.model("Order", OrderSchema);