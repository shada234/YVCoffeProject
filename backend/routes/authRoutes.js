// Auth routes: per-route CORS, check email, signup/login, forgot/reset password, user info, email verification.

const express = require('express');
const router = express.Router();
const cors = require('cors');
const User = require('../models/user');
const Employee = require("../models/Employee");
const { sendResetEmail, sendWelcomeEmail, sendVerificationEmail } = require('../utils/emailService');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

// Per-route CORS for http://127.0.0.1:5500 (allow credentials/cookies)
const corsOpts = cors({
  origin: 'http://127.0.0.1:5500',
  credentials: true,
});

/* =====================  /auth/me  ===================== */
// Returns basic user info from session or 'user' cookie.
// Always responds 200 to avoid noisy 404/401 in console/UI.
router.get('/me', corsOpts, (req, res) => {
  let user = req.user;

  if (!user && req.cookies?.user) {
    try {
      // Try to parse 'user' cookie; ignore parse errors
      user = JSON.parse(req.cookies.user);
    } catch (_) { /* ignore and treat as guest */ }
  }

  if (!user) {
    // Guest shape expected by frontend
    return res.json({ authenticated: false, role: 'employee' });
  }

  res.json({
    authenticated: true,
    role: user.role,
    name: user.fullName || user.name,
    email: user.email,
  });
});

/* =====================  Check if email exists  ===================== */
// Looks up email in both User and Employee collections.
router.post('/check-email', corsOpts, async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    const employee = await Employee.findOne({ email });

    return res.status(200).json({ exists: Boolean(user || employee) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "שגיאה בשרת" });
  }
});

/* =====================  Signup  ===================== */
// Registers a new user, generates verification token, sends verification email.
router.post('/signup', corsOpts, async (req, res) => {
  const { email, password, fullName, phone } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "משתמש כבר קיים" });

    const token = crypto.randomBytes(32).toString('hex');

    const newUser = new User({
      email,
      password,
      fullName,
      phone,
      isVerified: false,
      verifyToken: token,
      verifyTokenExpire: Date.now() + 1000 * 60 * 60
    });

    await newUser.save();
    await sendVerificationEmail(email, fullName, token);

    res.status(201).json({ message: "נרשמת בהצלחה, נשלח אליך מייל לאימות" });
  } catch (err) {
    console.error("שגיאה בהרשמה:", err);
    res.status(500).json({ message: "שגיאה בשרת" });
  }
});

/* =====================  Login  ===================== */
// Supports customer (User) and employee login. Validates, sets 'user' JSON cookie, returns user object.
router.post('/login', corsOpts, async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = await User.findOne({ email });

    // If not in User, try Employee (must be active)
    if (!user) {
      const employee = await Employee.findOne({ email });

      if (!employee || !employee.isActive) {
        return res.status(401).json({ message: "פרטי התחברות שגויים" });
      }

      const isMatch = await bcrypt.compare(password, employee.password);
      if (!isMatch) {
        return res.status(401).json({ message: "סיסמה שגויה" });
      }

      user = {
        _id: employee._id,
        email: employee.email,
        fullName: employee.fullName,
        phone: employee.phone || "",
        role: "employee",
        isActive: true,
        isVerified: true
      };
    } else {
      // Require verified email for Users; block password login if registered via Google
      if (!user.isVerified) {
        return res.status(401).json({ message: "נא לאמת את כתובת האימייל שלך לפני ההתחברות" });
      }
      if (!user.password) {
        return res.status(401).json({ message: "המשתמש נרשם באמצעות Google ואינו יכול להתחבר עם סיסמה" });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "סיסמה שגויה" });
      }
      // Ensure role exists (defaults to 'customer')
      if (!user.role) user.role = 'customer';
    }

    // Set a readable JSON cookie so `requireAuth` can parse it on the server
    res.cookie(
      "user",
      JSON.stringify({
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        isActive: user.isActive,
        isVerified: user.isVerified
      }),
      {
        httpOnly: false,     // Consider true in production (server-only access)
        sameSite: 'Lax',
        secure: false,       // true on HTTPS in production
        path: "/",
        maxAge: 1000 * 60 * 60 * 24
      }
    );

    req.user = user;

    return res.json({ message: "התחברות הצליחה", user });
  } catch (err) {
    console.error("שגיאה בשרת:", err);
    res.status(500).json({ message: "שגיאה בשרת" });
  }
});

/* =====================  Forgot password  ===================== */
// Issues a 15-minute reset token and emails a link to reset_password.html.
router.post('/forgot-password', corsOpts, async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'המשתמש לא נמצא' });

    const token = crypto.randomBytes(32).toString('hex');
    user.resetToken = token;
    user.resetTokenExpire = Date.now() + 1000 * 60 * 15; // 15 minutes
    await user.save();

    const resetLink = `http://localhost:3000/reset_password.html?token=${token}&email=${email}`;
    await sendResetEmail(email, resetLink);

    res.json({ message: 'קישור לאיפוס סיסמה נשלח למייל' });
  } catch (err) {
    console.error('שגיאה בשליחת קישור איפוס:', err);
    res.status(500).json({ message: 'שגיאה בשרת' });
  }
});

/* =====================  Reset password  ===================== */
// Validates token/expiry; sets new password; hashing is handled by User pre('save').
router.post('/reset-password', corsOpts, async (req, res) => {
  try {
    const { email, token, newPassword } = req.body;

    const user = await User.findOne({
      email,
      resetToken: token,
      resetTokenExpire: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ message: 'קישור איפוס לא תקין או פג תוקף' });
    }

    user.password = newPassword;      // raw value; pre('save') hashes it
    user.resetToken = undefined;
    user.resetTokenExpire = undefined;

    await user.save();

    return res.json({ message: 'הסיסמה אופסה בהצלחה' });
  } catch (err) {
    console.error('שגיאה באיפוס הסיסמה:', err);
    return res.status(500).json({ message: 'שגיאה באיפוס הסיסמה' });
  }
});

/* =====================  Get user display name by id  ===================== */
// Returns { name } for a given user id.
router.get('/user/:id', corsOpts, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("fullName");
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({ name: user.fullName });
  } catch (err) {
    console.error("שגיאה בשליפת המשתמש:", err);
    res.status(500).json({ error: "שגיאת שרת" });
  }
});

/* =====================  Email verification  ===================== */
// Confirms verification token; marks user verified; sends welcome email.
router.get('/verify-email', corsOpts, async (req, res) => {
  const { email, token } = req.query;

  try {
    const user = await User.findOne({
      email,
      verifyToken: token,
      verifyTokenExpire: { $gt: Date.now() }
    });

    if (!user) return res.status(400).json({ message: 'הקישור לא תקין או פג תוקף' });

    user.isVerified = true;
    user.verifyToken = undefined;
    user.verifyTokenExpire = undefined;
    await user.save();

    await sendWelcomeEmail(email, user.fullName);

    res.json({ message: 'האימייל אומת בהצלחה!' });
  } catch (err) {
    console.error('שגיאה באימות האימייל:', err);
    res.status(500).json({ message: 'שגיאה באימות האימייל' });
  }
});

module.exports = router;
