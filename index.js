const express = require('express')
const dotenv = require('dotenv')
const authRoutes = require('./routes/authRoutes')
const authMiddleware = require('./middleware/authMiddleware')

dotenv.config()
const app = express()
app.use(express.json())

app.use('/auth', authRoutes)

app.get('/profile', authMiddleware, (req, res) => {
  res.json({
    message: 'Data profile',
    user: req.user
  })
})

app.listen(process.env.PORT, () => {
  console.log(`Server running di port ${process.env.PORT}`)

  const errorHandler = require('./middleware/errorHandler')

app.use(errorHandler)

})