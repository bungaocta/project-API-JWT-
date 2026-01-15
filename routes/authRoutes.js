const express = require('express')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const users = require('../data/users')

const router = express.Router()

router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan password wajib diisi' })
    }

    const user = users.find(u => u.email === email)
    if (!user) {
      return res.status(401).json({ message: 'Login gagal' })
    }

    const isMatch = bcrypt.compareSync(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Login gagal' })
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    )

    res.json({
      message: 'Login berhasil',
      token
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
