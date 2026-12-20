const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Product = require('./models/Product');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, dbState: mongoose.connection.readyState });
});

app.get('/api/products', async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const b = req.body;
    const price = Number(b.price) || 0;
    const netPrice = Number(b.netPrice) || 0;
    const quantity = Number(b.quantity) || 0;

    const created = await Product.create({
      productName: b.productName,
      time: b.time || '',
      price,
      quantity,
      netPrice,
      profit: price - netPrice,
      category: b.category,
      totalSales: price * quantity,
      totalProfit: (price - netPrice) * quantity,
    });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const b = req.body;
    const price = Number(b.price) || 0;
    const netPrice = Number(b.netPrice) || 0;
    const quantity = Number(b.quantity) || 0;

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      {
        productName: b.productName,
        time: b.time || '',
        price,
        quantity,
        netPrice,
        profit: price - netPrice,
        category: b.category,
        totalSales: price * quantity,
        totalProfit: (price - netPrice) * quantity,
      },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete('/api/products', async (_req, res) => {
  try {
    await Product.deleteMany({});
    res.json({ message: 'All products deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas');
    app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });