const express = require('express');
const mongoose = require('mongoose');
const hotelDataAddedToDBRouter = require("./routes/dataimport.router.js");
const categoryDataAddedToDBRouter = require("./routes/categoryimport.router.js");
const hotelRouter = require('./routes/hotel.router.js');
const categoryRouter=require("./routes/category.router.js");
const singleHotelRouter = require('./routes/singlehotel.router.js'); // Import the single hotel route 
const authRouter =require("./routes/auth.router.js"); // Import the auth route
const googleRouter = require('./routes/google.router.js');
const adminRouter = require('./routes/admin.router.js');
const connectDB = require('./config/dbconfig.js');
const wishlistRouter=require("./routes/wishlist.router.js"); // Import the wishlist route
// category routes removed per request

const helmet = require('helmet');
const cors = require('cors');
const app = express();

// parse JSON bodies
app.use(express.json());

// security middleware
app.use(helmet());
app.use(cors());

// global DB availability flag for requests
app.use((req, res, next) => {
  try {
    req.dbConnected = mongoose && mongoose.connection && mongoose.connection.readyState === 1;
  } catch (_) {
    req.dbConnected = false;
  }
  next();
});

// Temporary verbose logging for readiness diagnostics (can be removed later)
app.use((req, res, next) => {
  if (req.path.startsWith('/api/hotels')) {
    console.log(`[REQ] ${req.method} ${req.originalUrl} dbConnected=${req.dbConnected} readyState=${mongoose.connection.readyState}`);
  }
  next();
});

// handle invalid JSON errors from body-parser/express.json
app.use(function (err, req, res, next) {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    console.error('Invalid JSON in request body:', err.message);
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }
  next();
});

const PORT = process.env.PORT || 3500;

app.get('/', (req, res) => {
  res.send('hello geeks');
});
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
app.get('/ready', (req, res) => {
  const ready = mongoose.connection.readyState === 1;
  res.status(ready ? 200 : 503).json({ ready, state: mongoose.connection.readyState });
});
app.use("/api/hoteldata", hotelDataAddedToDBRouter);
app.use("/api/categorydata", categoryDataAddedToDBRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/categories", categoryRouter);
// also support singular path used in Postman: /api/category
app.use("/api/category", categoryRouter);
app.use("/api/hotels", singleHotelRouter); // Use the single hotel route
app.use("/api/auth", authRouter); // Use the auth route
app.use('/api/google', googleRouter);
app.use('/api/admin', adminRouter);
app.use("/api/wishlist", wishlistRouter); // Use the wishlist route
// Also accept wishlist requests under the auth prefix for clients hitting /api/auth/wishlist
// app.use("/api/auth/wishlist", wishlistRouter);

console.log('Attempting to connect to MongoDB...');
// Make DB connection non-fatal for development: try to connect, log result, but start server even if it fails.
connectDB()
  .then(() => {
    console.log('MongoDB connection promise resolved');
  })
  .catch((err) => {
    console.error('MongoDB connect failed (continuing without DB):', err && err.message ? err.message : err);
  });

mongoose.connection.once('open', () => {
  console.log('connected to Db');
});

let server;
if (require.main === module) {
  server = app.listen(PORT, () => {
    console.log('Server is UP and running on port', PORT);
  });
}

async function gracefulShutdown() {
  try {
    console.log('Graceful shutdown initiated');
    if (server) {
      await new Promise(resolve => server.close(resolve));
    }
    if (mongoose && mongoose.connection && mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
      console.log('Mongo connection closed.');
    }
  } catch (err) {
    console.error('Error during graceful shutdown:', err.message || err);
  } finally {
    process.exit(0);
  }
}

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

module.exports = app;
