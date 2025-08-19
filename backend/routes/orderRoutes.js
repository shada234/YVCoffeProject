// Order routes: create orders, list by station/user, update status, and filter by date range.

const express = require("express");
const router  = express.Router();
const Order   = require("../models/order");

// POST /api/orders — create a new order (sequential orderNumber starting at 600000)
router.post("/", async (req, res) => {
  try {
    const { userId, fullName, phone, pickupTime, items, station } = req.body;

    // Validate required fields
    if (!station) return res.status(400).json({ message:"חסרה תחנה" });
    if (!Array.isArray(items) || !items.length)
      return res.status(400).json({ message:"עגלה ריקה" });

    // Incremental order number (max + 1, base 600000)
    const last   = await Order.findOne().sort({ orderNumber:-1 });
    const number = last ? last.orderNumber + 1 : 600000;

    const order  = await Order.create({
      userId, fullName, phone, pickupTime,
      items,                // includes quantity
      station,              // station key in English
      orderNumber : number,
      status      : "בהכנה"
    });

    res.json(order);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message:"שגיאה בשמירת הזמנה" });
  }
});

// GET /api/orders/station/:key — list active (status != "נמסר") orders by station, newest first
router.get("/station/:key", async (req, res) => {
  try {
    const orders = await Order.find({
      station : req.params.key,
      status  : { $ne : "נמסר" }
    }).sort({ createdAt : -1 });

    res.json(orders);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message:"שגיאה בשליפה לפי תחנה" });
  }
});

// GET /api/orders/user/:userId — list a user's orders, newest first
router.get("/user/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId : req.params.userId })
                              .sort({ createdAt : -1 });
    res.json(orders);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message:"שגיאה בשליפת הזמנות" });
  }
});

// PUT /api/orders/:id/status — update order status (returns updated doc)
router.put("/:id/status", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status : req.body.status },
      { new     : true }
    );
    if (!order) return res.status(404).json({ message:"לא נמצא" });
    res.json(order);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message:"שגיאה בעדכון סטטוס" });
  }
});

// GET /api/orders?from=yyyy-mm-dd&to=yyyy-mm-dd — list orders with optional date range (inclusive)
router.get('/', async (req, res) => {
  try {
    const { from, to } = req.query;

    const filter = {};
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) {
        const endDate = new Date(to);
        endDate.setHours(23, 59, 59, 999); // include full day for "to"
        filter.createdAt.$lte = endDate;
      }
    }

    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);

  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
