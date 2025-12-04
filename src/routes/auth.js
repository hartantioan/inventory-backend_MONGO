import express from 'express'
import * as ctrl from '../controllers/AuthController.js'

const router = express.Router()

router.post('/register', ctrl.register)
router.post('/login', ctrl.login)

export default router
