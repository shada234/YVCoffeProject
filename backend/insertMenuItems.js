/**
 * insertMenuItems.js
 * Seed script: flattens the in-memory `menuData` catalog into MongoDB documents.
 *
 * Usage:
 *   1) Ensure MONGO_URI is set in your .env
 *   2) Run: `node insertMenuItems.js`
 *
 * What it does:
 *   - Connects to MongoDB
 *   - Iterates all stations and categories in `menuData`
 *   - Normalizes each menu item into a DB-friendly shape
 *   - Wipes the MenuItem collection (deleteMany) and bulk-inserts fresh items
 *
 */

const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem'); 
const menuData = require('./menuData');

require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log("✅ Connected to MongoDB!");

  // Accumulator for all items we will insert
  const items = [];

  // Flatten `menuData` => array of documents:
  // menuData[station][category] -> array of items
  for (const station in menuData) {
    for (const category in menuData[station]) {
      menuData[station][category].forEach(item => {
        items.push({
          // Copy over name & image as-is from the catalog
          name: item.name,
          image: item.image,

          // Convert price "18₪" -> 18 (ILS). parseInt will drop any decimals.
          // If you ever need decimals, switch to parseFloat after stripping the symbol.
          price: parseInt(item.price.replace("₪", "").trim()),

          // Keep grouping info so the app can filter by station/category later
          station,
          category,

          // Extras are optional; default to empty object when missing
          extras: item.extras || {}
        });
      });
    }
  }

  // Danger: full reset of the collection before seeding
  await MenuItem.deleteMany(); // Clean slate before inserting fresh data

  // Bulk insert all normalized documents
  await MenuItem.insertMany(items);

  console.log("✅ Menu items inserted successfully!");
  // Close the DB connection gracefully
  mongoose.connection.close();
})
.catch(err => {
  console.error("❌ Error connecting to MongoDB:", err);
});
