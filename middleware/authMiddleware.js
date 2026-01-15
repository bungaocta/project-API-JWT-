const jwt = require('jsonwebtoken')

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization

  console.log('AUTH HEADER:', authHeader)

  // 🔴 1. Token tidak ada
  if (!authHeader) {
    return res.status(401).json({ message: 'Token tidak ada' })
  }

  // 🔴 2. Format salah
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'token salah' })
  }

  const token = authHeader.split(' ')[1]
  console.log('TOKEN:', token)

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    // 🔴 3. Token ADA tapi SALAH → 403
    if (err) {
      console.log('JWT ERROR:', err.message)
      return res.status(403).json({ message: 'Token Yang Anda Masukkan Salah' })
    }

    // 🟢 4. Token BENAR
    req.user = decoded
    next()
  })
}
