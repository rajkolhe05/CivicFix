const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register User
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }
    const role = email.includes('admin') ? 'admin' : 'user';
    user = new User({ email, password, name, role });
    await user.save();
    res.status(201).json({ message: 'User registered successfully', role });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message || error });
  }
});

// Login User
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const role = user.email.includes('admin') ? 'admin' : user.role;
    res.status(200).json({ message: 'Login successful', role: role, email: user.email });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message || error });
  }
});

module.exports = router;