const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const Hotel = require('../model/hotel.model');
const User = require('../model/user.model');

// Simple admin protection: require ADMIN_KEY in header x-admin-key and a server-side env match
function requireAdmin(req, res, next) {
  const key = req.headers['x-admin-key'];
  if (!key || key !== process.env.ADMIN_KEY) return res.status(403).json({ message: 'Forbidden' });
  next();
}

// POST /api/admin/restore-users - restore a backup JSON file (safe admin)
router.post('/restore-users', requireAdmin, async (req, res) => {
  try {
    const { backupFile } = req.body;
    if (!backupFile) return res.status(400).json({ message: 'backupFile required' });
    const p = path.join(__dirname, '..', 'scripts', 'backups', backupFile);
    if (!fs.existsSync(p)) return res.status(404).json({ message: 'backup not found' });
    const raw = fs.readFileSync(p, 'utf8');
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return res.status(400).json({ message: 'invalid backup format' });
    // restore users (upsert by email)
    let restored = 0;
    for (const u of arr) {
      if (!u.email) continue;
      await User.findOneAndUpdate({ email: u.email }, { $set: u }, { upsert: true });
      restored++;
    }
    return res.json({ restored });
  } catch (err) {
    console.error('restore error', err);
    return res.status(500).json({ message: 'restore failed' });
  }
});

// POST /api/admin/seed-hotels - seed hotels from data/hotels.js (idempotent upsert)
router.post('/seed-hotels', requireAdmin, async (req, res) => {
  try {
    const hotelsFile = require('../data/hotels');
    const hotels = Array.isArray(hotelsFile) ? hotelsFile : (hotelsFile && hotelsFile.data ? hotelsFile.data : []);
    let processed = 0;
    for (const h of hotels) {
      await Hotel.findOneAndUpdate({ name: h.name, city: h.city }, { $set: h }, { upsert: true });
      processed++;
    }
    return res.json({ processed });
  } catch (err) {
    console.error('seed hotels error', err);
    return res.status(500).json({ message: 'seed failed' });
  }
});

module.exports = router;
