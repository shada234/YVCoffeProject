/**
 * File: server.js
 * Purpose: Express app entry point (API + static hosting + sessions + auth).
 * Notes:
 *  - CORS is configured explicitly (including manual OPTIONS handling).
 *  - Static assets for both customer/employer frontends are served.
 *  - Routes are mounted under /api/* namespaces.
 *  - Passport session-based OAuth is initialized.
 *  - MongoDB is connected via MONGODB URI in .env (MONGO_URI).
 */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const session = require('express-session');
const passport = require('passport');
const cookieParser = require('cookie-parser');
require('dotenv').config();
require('./utils/passport'); // Passport strategies/config

const app = express();

/* ===== CORS (לפני כל הראוטים) =====
 * CORS middleware: allow frontend at 127.0.0.1:5500 (VSCode Live Server default).
 * Credentials enabled for cookies/sessions; restrict methods/headers.
 */
app.use(cors({
  origin: 'http://127.0.0.1:5500',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Manual preflight handling (instead of app.options('*', cors()))
// Adds CORS headers to every request and returns 204 for OPTIONS.
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://127.0.0.1:5500');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');

  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

/* ===== מידלוורים כללים =====
 * Common middleware: cookies + JSON body parsing.
 */
app.use(cookieParser());
app.use(express.json());

/* ===== סטטי =====
 * Serve static files for customer and employer frontends.
 */
app.use('/customer', express.static(path.join(__dirname, '../frontend_customer')));
app.use('/employer', express.static(path.join(__dirname, '../frontend_employer')));

/* ===== ראוטי עזר שלא דורשים התחברות =====
 * Public routes (no auth required): contact + admin employees management.
 */
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/admin/employees', require('./routes/adminEmployees'));

/* ===== OAuth סשנים =====
 * Session for Passport (server-side sessions).
 */
app.use(session({
  secret: 'yvc-secret-key', // Consider moving to process.env for production
  resave: false,
  saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session());

/* ===== ראוט בדיקה לתקשורת/CORS =====
 * Simple health/CORS probe endpoint.
 */
app.get('/api/ping', (req, res) => {
  res.json({ ok: true, time: Date.now() });
});

/* ===== ראוטים עיקריים =====
 * Mount core API routes.
 */
const orderRoutes = require('./routes/orderRoutes');
const popularRoutes = require('./routes/popularRoutes');
const menuRoutes = require('./routes/menuRoutes');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const googleAuthRoutes = require('./routes/googleAuthRoutes');

/* <<< הוספה כאן: מענה ממוקד ל-Preflight של הוספת מוצר ועדכון זמינות >>>
 * Explicit OPTIONS handlers for specific product endpoints (CORS preflight).
 */
app.options('/api/products/add', cors());
app.options('/api/products/updateAvailability', cors());

/* Mount route modules under their base paths */
app.use('/api/orders', orderRoutes);
app.use('/api', popularRoutes);           // e.g., /api/popular/...
app.use('/api/menu', menuRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/auth', googleAuthRoutes);
app.use('/api/auth', require('./routes/authRoutes')); // same as authRoutes above (kept as-is)

/* ===== סטטי נוסף =====
 * Additional static paths for images/assets.
 */
app.use('/images', express.static(path.join(__dirname, '../../YVCoffe_cafeteria/YVCoffe_cafeteria-website-main/frontend_customer/images')));
app.use('/logo.png', express.static(path.join(__dirname, '../YVCoffe_cafeteria-website-main/frontend_customer/images')));
app.use(express.static(path.join(__dirname, '../YVCoffe_cafeteria/YVCoffe_cafeteria-website-main/frontend_customer')));
app.use('/employer', express.static(path.join(__dirname, '../YVCoffe_cafeteria/frontend_employer')));

/* ===== שירות HTML עמודים =====
 * Serve raw HTML files by name from customer frontend folder.
 * Example: GET /home.html -> serves the file if present.
 */
app.get('/:page', (req, res) => {
  const file = req.params.page;
  const filePath = path.join(__dirname, '../YVCoffe_cafeteria/YVCoffe_cafeteria-website-main/frontend_customer', file);
  res.sendFile(filePath);
});

/* ===== DB =====
 * Connect to MongoDB using MONGO_URI from environment variables.
 */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ Failed to connect to MongoDB:', err));

/* ===== Server =====
 * Start HTTP server on PORT (default 3000).
 */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
