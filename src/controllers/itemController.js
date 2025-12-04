import Item from '../models/Items.js'

export const createItem = async (req, res) => {
  try {
    const item = await Item.create({
      name: req.body.name,
      category: req.body.category,
      unit: req.body.unit,
      price: req.body.price,
      meta: req.body.meta || {}
    });

    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listItems = async (req, res) => {
  try {
    const { q, page = 1, limit = 50 } = req.query
    const filter = q ? { $or: [{ name: new RegExp(q,'i') }, { code: new RegExp(q,'i') }] } : {}
    const items = await Item.find(filter)
      .skip((page-1)*limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 })
    const total = await Item.countDocuments(filter)
    res.json({ items, total })
  } catch (err) {
    console.error(err)
    res.status(400).json({ message: err.message })
  }
}

export const getItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
    if (!item) return res.status(404).json({ message: 'Item not found' })
    res.json(item)
  } catch (err) {
    console.error(err)
    res.status(400).json({ message: err.message })
  }
}

export const updateItem = async (req, res) => {
  try {
    const { name, barcode, price } = req.body;

    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { name, barcode, price },
      { new: true }
    );

    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};


export const deleteItem = async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id)
    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(400).json({ message: err.message })
  }
}
