const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    productName: { type: String, required: true, trim: true },
    time: { type: String, default: '' },
    price: { type: Number, required: true, default: 0 },
    quantity: { type: Number, required: true, default: 0 },
    netPrice: { type: Number, required: true, default: 0 },
    profit: { type: Number, default: 0 },
    category: { type: String, required: true, trim: true },
    totalSales: { type: Number, default: 0 },
    totalProfit: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);