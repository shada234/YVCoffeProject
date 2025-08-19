// Popular products route: reads 'popularList' document and returns the referenced MenuItem docs.

const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const MenuItem = require('../models/MenuItem'); // Correct model name used below

// GET /popular-products — returns the products whose IDs appear in 'popularList.productIds'
router.get('/popular-products', async (req, res) => {
  try {
    // Use raw MongoDB handle for the 'popularList' collection
    const db = mongoose.connection.db;

    // Fetch the singleton doc that stores the list of product IDs
    const list = await db.collection('popularList').findOne({ _id: 'popularList' });

    // If list missing/empty → return empty array
    if (!list || !list.productIds || list.productIds.length === 0) {
      console.log('⚠️ No products in list');
      return res.json([]);
    }

    // Convert string IDs to ObjectId (critical if productIds are stored as strings)
    const productIds = list.productIds.map(id => new mongoose.Types.ObjectId(id));

    // Query MenuItem documents by the collected IDs
    const products = await MenuItem.find({ _id: { $in: productIds } });

    res.json(products);
  } catch (err) {
    console.error('❌ שגיאה:', err);
    res.status(500).json({ error: 'שגיאה בשרת' });
  }
});

// Export the router
module.exports = router;
