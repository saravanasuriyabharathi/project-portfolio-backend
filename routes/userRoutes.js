const express = require('express')
const router = express.Router()
const User = require('../models/User')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// get all users - needed for assigning tasks
router.get('/', protect, async (req, res) => {
  try {
    const users = await User.find().select('-password')
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: 'error fetching users' })
  }
})

// get current logged in user
router.get('/me', protect, async (req, res) => {
  res.json(req.user)
})

module.exports = router
