const express = require('express');
const {OAuth2Client} = require('google-auth-library');
const User = require('../model/user.model');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Expect GOOGLE_CLIENT_ID in env for verification
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// POST /api/google/verify - { idToken }
router.post('/verify', async (req, res) => {
  try {
    const { idToken } = req.body;
    if (!idToken) return res.status(400).json({ message: 'idToken required' });
    const ticket = await client.verifyIdToken({ idToken, audience: process.env.GOOGLE_CLIENT_ID });
    const payload = ticket.getPayload();
    // payload contains email, name, sub (google id)
    const email = payload.email;
    const username = payload.name || payload.email.split('@')[0];
    const googleId = payload.sub;

    // find or create user
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ username, number: '', email, password: googleId }); // password placeholder
      await user.save();
    }

    const tokenPayload = { id: user._id.toString(), username: user.username, number: user.number };
    const secret = process.env.ACCESS_TOKEN;
    const accessToken = jwt.sign(tokenPayload, secret, { expiresIn: '1d' });
    const userObj = user.toObject(); delete userObj.password;
    return res.json({ ...userObj, accessToken });
  } catch (err) {
    console.error('Google verify error:', err);
    return res.status(500).json({ message: 'Google verification failed' });
  }
});

module.exports = router;
