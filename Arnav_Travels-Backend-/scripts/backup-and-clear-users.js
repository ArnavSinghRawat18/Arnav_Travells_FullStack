// Backup users to a file and then delete all users from MongoDB
// Usage: node scripts/backup-and-clear-users.js

const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const User = require('../model/user.model.js');

async function backupAndClear() {
  const uri = process.env.DATABASE_URL || process.env.MONGODB_URI;
  if (!uri) {
    console.error('DATABASE_URL / MONGODB_URI not set in environment');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log('Connected to MongoDB');

    const users = await User.find({}, { password: 0 }).lean();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupsDir = path.join(__dirname, 'backups');
    if (!fs.existsSync(backupsDir)) fs.mkdirSync(backupsDir, { recursive: true });
    const backupPath = path.join(backupsDir, `users-backup-${timestamp}.json`);

    fs.writeFileSync(backupPath, JSON.stringify(users, null, 2), 'utf8');
    console.log(`Backup written to ${backupPath} (${users.length} users)`);

    // Delete all users
    const deleteResult = await User.deleteMany({});
    console.log(`Deleted ${deleteResult.deletedCount} users from the collection.`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB. Done.');
    process.exit(0);
  } catch (err) {
    console.error('Error during backup and clear:', err && err.message ? err.message : err);
    process.exit(1);
  }
}

backupAndClear();
