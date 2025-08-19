// models/Employee.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


const employeeSchema = new mongoose.Schema({
  fullName: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  isActive: { type: Boolean, default: true }
}, { timestamps: true });




employeeSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const hashed = await bcrypt.hash(this.password, 10);
    this.password = hashed;
    next();
  } catch (err) {
    next(err);
  }
});




module.exports = mongoose.model('Employee', employeeSchema);
