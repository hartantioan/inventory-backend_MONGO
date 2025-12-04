import jwt from 'jsonwebtoken'
import User from '../models/Users.js'
import dotenv from 'dotenv'
dotenv.config()

export default async function auth(req, res, next) {
  try {
    const header = req.headers.authorization
    if (!header) return res.status(401).json({ message: 'No authorization header' })
    const token = header.split(' ')[1]
    if (!token) return res.status(401).json({ message: 'Missing token' })
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.id).select('-password')
    if (!user) return res.status(401).json({ message: 'User not found' })
    req.user = user
    next()
  } catch (err) {
    console.error(err)
    return res.status(401).json({ message: 'Unauthorized' })
  }
}
