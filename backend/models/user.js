// Mongoose User schema with roles, OAuth fields, reset/verify tokens, and flags.

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: false }, 
  fullName: String,
  phone: String,
  role: {
    type: String,
    enum: ["customer", "employee", "admin"],
    default: "customer"
  },
  googleId: String,
  resetToken: String,
  resetTokenExpire: Date,
  
  // Added: email verification fields
  verifyToken: String,
  verifyTokenExpire: Date,
  
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  station: String
});

// Hash password before saving (only when modified)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const hashed = await bcrypt.hash(this.password, 10);
    this.password = hashed;
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = mongoose.model('User', userSchema);
