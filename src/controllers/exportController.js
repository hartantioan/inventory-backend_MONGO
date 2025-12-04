import Excel from 'exceljs'
import Transaction from '../models/transactionModel.js'

export const exportStock = async (req, res) => {
  try {
    const { item, from, to } = req.query

    const filter = {}

    // Item filter
    if (item) filter.item = item

    // Date range filter
    if (from || to) {
      filter.date = {}
      if (from) filter.date.$gte = new Date(from)
      if (to) filter.date.$lte = new Date(to)
    }

    const data = await Transaction
      .find(filter)
      .populate('item')
      .lean()

    const workbook = new Excel.Workbook()
    const sheet = workbook.addWorksheet('Stock')

    sheet.columns = [
      { header: 'Date', key: 'date', width: 20 },
      { header: 'Type', key: 'type', width: 10 },
      { header: 'Item', key: 'itemName', width: 30 },
      { header: 'Qty', key: 'qty', width: 10 },
      { header: 'Note', key: 'note', width: 40 }
    ]

    const rows = data.map(d => ({
      date: new Date(d.date).toLocaleDateString(),
      type: d.type,
      itemName: d.item?.name || '-',
      qty: d.qty,
      note: d.note
    }))

    sheet.addRows(rows)

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    res.setHeader('Content-Disposition', 'attachment; filename=stock-filtered.xlsx')

    await workbook.xlsx.write(res)
    res.end()

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
