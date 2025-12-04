import express from 'express'
import * as ctrl from '../controllers/itemController.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// public list + detail
router.get('/', ctrl.listItems)
router.get('/:id', ctrl.getItem)

// protected: create/update/delete
router.post('/', auth, ctrl.createItem)
router.put('/:id', auth, ctrl.updateItem)
router.delete('/:id', auth, ctrl.deleteItem)

export default router
