// One-off script to list users from MongoDB for verification
// Usage: node scripts/list-users.js

const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../model/user.model.js');

async function listUsers() {
  const uri = process.env.DATABASE_URL || process.env.MONGODB_URI;
  if (!uri) {
    console.error('DATABASE_URL / MONGODB_URI not set in environment');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log('Connected to MongoDB');

    const count = await User.countDocuments();
    console.log(`Total users in collection: ${count}`);

    const users = await User.find({}, { password: 0 }).limit(20).lean();
    console.log(JSON.stringify(users, null, 2));

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error listing users:', err && err.message ? err.message : err);
    process.exit(1);
  }
}

listUsers();
