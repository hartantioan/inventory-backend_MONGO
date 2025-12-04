import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import router from './routes/index.js'
import dotenv from 'dotenv'
dotenv.config()

const app = express()
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json())
app.use(cookieParser())

// connect db
mongoose.connect(process.env.MONGO_URI, {
  // options not required with mongoose >= 6
}).then(()=> console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err.message)
    process.exit(1)
  })

app.get('/', (req, res) => res.json({ ok: true, msg: 'Inventory API' }))

app.use('/api', router)

// basic error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ message: err.message || 'Server error' })
})

export default app
