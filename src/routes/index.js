import express from 'express'
import authRoutes from './auth.js'
import itemsRoutes from './items.js'
import txRoutes from './transactions.js'

const router = express.Router()

router.use('/auth', authRoutes)
router.use('/items', itemsRoutes)
router.use('/transactions', txRoutes)

export default router
