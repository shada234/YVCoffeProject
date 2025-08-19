// Menu controller: fetch menu (optional station filter) and add new menu items with de-duplication.

  const fs = require("fs");
  const MenuItem = require("../models/MenuItem.js");
  const path = require("path");

  // GET menu — optional filter by ?station=coffee_bar
  const getMenu = async (req, res) => {
    try {
      const { station } = req.query;
      const filter = station ? { station } : {};
      const menuItems = await MenuItem.find(filter);
      res.json(menuItems);
    } catch (error) {
      console.error("שגיאה בטעינת התפריט:", error);
      res.status(500).json({ error: "error with loading menu" });
    }
  };

  // Add new menu item — prevents duplicates per station and reuses existing image if same name exists
  // CORS origin used for explicit response headers:
  const ALLOW_ORIGIN = 'http://127.0.0.1:5500';

  const addNewMenuItem = async (req, res) => {
    try {
      // Set CORS headers on the response (explicit)
      res.setHeader('Access-Control-Allow-Origin', ALLOW_ORIGIN);
      res.setHeader('Access-Control-Allow-Credentials', 'true');

      console.log('[ADD] start', {
        body: {
          name: req.body?.name,
          price: req.body?.price,
          category: req.body?.category,
          stations: req.body?.stations
        },
        file: req.file
          ? { fieldname: req.file.fieldname, path: req.file.path, size: req.file.size }
          : null
      });

      // Parse and validate input
      const { name, price, category } = req.body;
      const stations = JSON.parse(req.body.stations || '[]');
      const uploadedImage = req.file;

      if (!name || !price || !category || !stations.length) {
        console.log('[ADD] 400 missing fields');
        return res.status(400).json({ message: 'חסרים שדות חובה' });
      }

      // If an item with the same name exists anywhere, reuse its image; otherwise require uploaded image
      let imagePath;
      const existingAny = await MenuItem.findOne({ name }).select('image');

      if (existingAny?.image) {
        imagePath = existingAny.image;

        // If a new image was uploaded but an existing image is reused, delete the uploaded file (non-blocking)
        if (uploadedImage) {
          fs.unlink(uploadedImage.path, (e) => {
            if (e) console.warn('[ADD] unlink failed:', e.message);
          });
        }
      } else {
        if (!uploadedImage) {
          return res.status(400).json({ message: 'לא הועלתה תמונה' });
        }
        imagePath = 'images/' + uploadedImage.filename;
      }

      const createdItems = [];
      const skippedStations = [];

      // Create a document only for stations where the item does not yet exist
      for (const station of stations) {
        const exists = await MenuItem.findOne({ name, station });
        if (exists) {
          skippedStations.push(station);
          continue;
        }

        const newItem = new MenuItem({
          name,
          price,
          category,
          station,
          image: imagePath,
          available: true,
          extras: {}
        });

        createdItems.push(await newItem.save());
      }

      // If nothing was created, return 409 with skipped stations
      if (createdItems.length === 0) {
        console.log('[ADD] 409 already exists in all selected stations', { skippedStations });
  return res.status(409).json({
                message: 'המוצר כבר קיים בכל התחנות שנבחרו',
                skipped: skippedStations
            });      }

      console.log('[ADD] responding 201', {
        created: createdItems.length,
        skipped: skippedStations
      });

      // Success: return explicit JSON with created/ skipped lists
        return res.status(201).json({
            message: 'המוצר נוסף בהצלחה',
            added: createdItems,
            skipped: skippedStations
        });

    } catch (err) {
      console.error('[ADD] error:', err);
      // Also ensure CORS headers on error responses
      res.setHeader('Access-Control-Allow-Origin', ALLOW_ORIGIN);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      return res.status(500).json({ message: 'שגיאה בשרת', error: err.message });
    }
  };

  module.exports = { getMenu, addNewMenuItem };
