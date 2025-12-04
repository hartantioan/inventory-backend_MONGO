import mongoose from 'mongoose'

const txSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
  type: { type: String, enum: ['IN','OUT'], required: true },
  qty: { type: Number, required: true },
  note: { type: String, default: '' },
  date: { type: Date, default: Date.now },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true })

export default mongoose.model('Transaction', txSchema)
