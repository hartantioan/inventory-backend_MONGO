import mongoose from 'mongoose'

const itemSchema = new mongoose.Schema({
  code: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  category: { type: String, default: '' },
  unit: { type: String, default: '' },
  price: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  meta: { type: Object, default: {} }
}, { timestamps: true })

// AUTO GENERATE CODE LIKE ITM-0001, ITM-0002 ...
itemSchema.pre('validate', async function (next) {
  if (this.code) return next(); // if code already exists, skip

  const lastItem = await mongoose.model('Item').findOne().sort({ createdAt: -1 });

  let nextNumber = 1;
  if (lastItem && lastItem.code) {
    const num = parseInt(lastItem.code.replace(/\D/g, '')); // take numbers only
    nextNumber = num + 1;
  }

  this.code = "ITM-" + String(nextNumber).padStart(4, "0");
  next();
});

export default mongoose.model('Item', itemSchema)
