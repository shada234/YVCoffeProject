// models/order.js
const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  userId:     String,
  fullName:   String,
  phone:      String,
  items: [
    {
      name:     String,
      price:    Number,
      quantity: { type: Number, default: 1 }
    }
  ],
  pickupTime:  { type: String, required: true },
  status:      { type: String, default: "בהכנה" },
  station:     { type: String, required: true },
  orderNumber: { type: Number }
}, { timestamps: true }); //
module.exports = mongoose.model("Order", OrderSchema);
