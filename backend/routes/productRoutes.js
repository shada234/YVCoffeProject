// Product routes: per-route CORS, Multer uploads, and role-based access.

const express = require('express');
const router = express.Router();
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const requireAuth = require('../middleware/requireAuth');

const MenuItem = require('../models/MenuItem');
const { addNewMenuItem } = require('../controllers/menuController');

// Per-route CORS for http://127.0.0.1:5500 (credentials enabled)
const corsOpts = cors({
  origin: 'http://127.0.0.1:5500',
  credentials: true,
});

// Multer storage: save images to frontend_customer/images (timestamped filenames)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(
      null,
      path.join(
        __dirname,
        '../../YVCoffe_cafeteria/YVCoffe_cafeteria-website-main/frontend_customer/images'
      )
    );
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// GET /all — list all items (roles: admin, employee)
router.get('/all', corsOpts, requireAuth(['admin', 'employee']), async (req, res) => {
  try {
    const products = await MenuItem.find();
    res.json(products);
  } catch (err) {
    console.error('❌ שגיאה בשליפת מוצרים:', err);
    res.status(500).json({ message: 'שגיאה בשליפת מוצרים' });
  }
});

// CORS preflight for non-simple requests
router.options('/add', corsOpts);
router.options('/updateAvailability', corsOpts);
router.options('/:id', corsOpts);

// PUT /updateAvailability — set availability; "all" updates same-name items; else by _id (roles: admin, employee)
router.put(
  '/updateAvailability',
  corsOpts,
  requireAuth(['admin', 'employee']),
  async (req, res) => {
    const { id, available, station } = req.body;
    try {
      if (station === 'all') {
        const item = await MenuItem.findById(id);
        if (!item) return res.status(404).send('מוצר לא נמצא');

        // Bulk update: all documents with the same name
        await MenuItem.updateMany(
          { name: item.name },
          { $set: { available } }
        );
      } else {
        const result = await MenuItem.updateOne(
          { _id: id },
          { $set: { available } }
        );
        if (result.matchedCount === 0)
          return res.status(404).send('לא נמצאה התאמה לעדכון');
      }
      res.sendStatus(200);
    } catch (err) {
      console.error('❌ שגיאה פנימית בשרת:', err);
      res.status(500).send('שגיאה בעדכון זמינות');
    }
  }
);

// PUT /:id — update name/price; optional image (role: admin)
router.put(
  '/:id',
  corsOpts,
  requireAuth(['admin']),
  upload.single('image'),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { name, price } = req.body;

      const update = {};
      if (typeof name !== 'undefined') update.name = name;
      if (typeof price !== 'undefined') {
        const n = Number(price);
        if (!Number.isNaN(n)) update.price = n;
      }
      if (req.file) {
        // Keep same relative path format as on creation
        update.image = `frontend_customer/images/${req.file.filename}`;
      }

      const updated = await MenuItem.findByIdAndUpdate(id, update, { new: true });
      if (!updated) return res.status(404).json({ message: 'מוצר לא נמצא' });

      res.json(updated);
    } catch (err) {
      console.error('❌ שגיאה בעדכון מוצר:', err);
      res.status(500).json({ message: 'שגיאה בעדכון מוצר' });
    }
  }
);

// POST /add — create new item (optional image); main logic in controller (role: admin)
router.post(
  '/add',
  requireAuth(['admin']),
  upload.single('image'),
  addNewMenuItem
);

// DELETE /:id — remove item by id (role: admin)
router.delete(
  '/:id',
  corsOpts,
  requireAuth(['admin']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await MenuItem.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ message: 'מוצר לא נמצא' });
      return res.sendStatus(204);
    } catch (err) {
      console.error('❌ שגיאה במחיקה:', err);
      return res.status(500).json({ message: 'שגיאה במחיקה' });
    }
  }
);

module.exports = router;
