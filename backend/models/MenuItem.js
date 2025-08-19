// MenuItem model: schema for menu items

const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  price:    { type: Number, required: true },
  image:    { type: String },
  station:  { type: String, required: true },  // station key (e.g., coffee_bar)
  category: { type: String, required: true },
  extras:   { type: Object },                  // optional item-specific extras
  available:{ type: Boolean, default: true }   // available for ordering
});

// Export model
module.exports = mongoose.model('MenuItem', menuItemSchema);
