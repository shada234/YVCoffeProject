// Contact messages routes: create (public), list (admin/employee), delete (admin).

const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');
const requireAuth = require('../middleware/requireAuth'); // access control

// POST /api/contact — create a new contact message (public)
router.post('/', async (req, res) => {
  console.log("📩 POST /api/contact קיבלנו בקשה עם:", req.body);

  try {
    const { name, phone, email, subject, message } = req.body;
    const newMessage = new ContactMessage({ name, phone, email, subject, message });
    await newMessage.save();
    console.log("✅ נשמר במסד");
    res.status(201).json({ message: 'Message saved!' });
  } catch (err) {
    console.error("❌ שגיאה בשמירה למסד:", err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/contact — list all messages (roles: admin, employee)
router.get('/', requireAuth(['admin', 'employee']), async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error("❌ שגיאה בשליפת הודעות:", err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/contact/:id — delete a message by id (role: admin)
router.delete('/:id', requireAuth(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await ContactMessage.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Message not found' });
    }
    res.json({ message: 'Message deleted successfully' });
  } catch (err) {
    console.error("❌ שגיאה במחיקת הודעה:", err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
