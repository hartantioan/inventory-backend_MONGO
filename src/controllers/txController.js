import Transaction from '../models/Transaction.js'
import Item from '../models/Items.js'

export const listTx = async (req, res) => {
  try {
    const { type, page = 1, limit = 50, q } = req.query
    const filter = {}
    if (type) filter.type = type.toUpperCase()
    if (q) filter.note = new RegExp(q,'i')
    const data = await Transaction.find(filter)
      .populate('item')
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip((page-1)*limit)
      .limit(parseInt(limit))

    const total = await Transaction.countDocuments(filter)
    res.json({ data, total })
  } catch (err) {
    console.error(err)
    res.status(400).json({ message: err.message })
  }
}

export const createTx = async (req, res) => {
  try {
    const { item: itemId, type, qty, note, date } = req.body
    if (!itemId || !type || !qty) return res.status(400).json({ message: 'item, type, qty required' })
    const upperType = String(type).toUpperCase()
    if (!['IN','OUT'].includes(upperType)) return res.status(400).json({ message: 'type must be IN or OUT' })

    // Create transaction
    const tx = await Transaction.create({
      item: itemId,
      type: upperType,
      qty: Number(qty),
      note: note || '',
      date: date ? new Date(date) : new Date(),
      user: req.user._id
    })

    // update item stock atomically
    const delta = upperType === 'IN' ? Number(qty) : -Number(qty)
    const item = await Item.findByIdAndUpdate(itemId, { $inc: { stock: delta } }, { new: true })

    res.json({ tx, item })
  } catch (err) {
    console.error(err)
    res.status(400).json({ message: err.message })
  }
}
