import express from 'express'
import * as ctrl from '../controllers/txController.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// list (requires auth)
router.get('/', auth, ctrl.listTx)
// create transaction (IN or OUT)
router.post('/', auth, ctrl.createTx)

export default router
