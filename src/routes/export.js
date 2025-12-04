import express from 'express'
import { exportItems } from '../controllers/exportController.js'
import auth from '../middleware/auth.js'

const router = express.Router()

router.get('/items', auth, exportItems)
router.get('/stock', auth, exportStock)

export default router
