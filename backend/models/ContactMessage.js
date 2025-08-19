const mongoose = require('mongoose');

const contactMessageSchema = new mongoose.Schema({
  name: String,
  phone: String,  
  email: String,
  subject: String,
  message: String
}, { timestamps: true });

module.exports = mongoose.model('ContactMessage', contactMessageSchema);
