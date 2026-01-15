const bcrypt = require('bcryptjs')

module.exports = [
  {
    id: 1,
    name: 'Admin Utama',
    email: 'admin@mail.com',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin'
  },
  {
    id: 2,
    name: 'User Satu',
    email: 'user1@mail.com',
    password: bcrypt.hashSync('user123', 10),
    role: 'user'
  },
  {
    id: 3,
    name: 'User Dua',
    email: 'user2@mail.com',
    password: bcrypt.hashSync('user456', 10),
    role: 'user'
  }
]
