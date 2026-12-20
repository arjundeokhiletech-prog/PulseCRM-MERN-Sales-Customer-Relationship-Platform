import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './FormPage.css';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const STORAGE_KEY = 'crm_mock_products_v1';

function readStoredProducts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function writeStoredProducts(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function FormPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    id: null,
    productName: '',
    time: '',
    price: '',
    quantity: '',
    netPrice: '',
    profit: 0,
    category: '',
    totalSales: 0,
    totalProfit: 0,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  useEffect(() => {
    if (location.state && location.state.item) {
      const { item } = location.state;
      setFormData({ ...item });
      setIsEditing(true);
    } else {
      setFormData((prevData) => ({
        ...prevData,
        time: getCurrentTime(),
        id: Date.now(),
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => {
      const updatedData = {
        ...prevData,
        [name]: value,
      };

      if (name === 'price' || name === 'netPrice' || name === 'quantity') {
        const priceNum = Number(updatedData.price) || 0;
        const netPriceNum = Number(updatedData.netPrice) || 0;
        const qtyNum = Number(updatedData.quantity) || 0;

        updatedData.profit = Number((priceNum - netPriceNum).toFixed(2));
        updatedData.totalSales = Number((qtyNum * priceNum).toFixed(2));
        updatedData.totalProfit = Number((qtyNum * netPriceNum).toFixed(2));
      }

      return updatedData;
    });
  };

  const saveLocally = (payload, editMode) => {
    const existing = readStoredProducts();
    const nextItems = editMode
      ? existing.map((item) => (item.id === payload.id ? payload : item))
      : [payload, ...existing.filter((item) => item.id !== payload.id)];
    writeStoredProducts(nextItems);
  };

  const addData = async (payload) => {
    try {
      const response = await axios.post(
        'https://crm-backend-fywc.onrender.com/api/products',
        payload,
        { timeout: 2500 }
      );
      if (response.status === 201) {
        saveLocally(response.data?.id ? response.data : payload, false);
        return;
      }
    } catch {
      // Fallback to localStorage for offline screenshot demos
    }
    saveLocally(payload, false);
    setStatusNote('Saved locally for demo mode.');
  };

  const updateData = async (payload) => {
    try {
      const response = await axios.put(
        `https://crm-backend-fywc.onrender.com/api/products/${payload.id}`,
        payload,
        { timeout: 2500 }
      );
      if (response.status === 200) {
        saveLocally(response.data?.id ? response.data : payload, true);
        return;
      }
    } catch {
      // Fallback to localStorage for offline screenshot demos
    }
    saveLocally(payload, true);
    setStatusNote('Updated locally for demo mode.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isEditing) {
      await updateData(formData);
    } else {
      await addData(formData);
    }

    navigate('/table-view', { state: { item: formData, statusNote } });
  };

  return (
    <div className="form-shell">
      <div className="form-container">
        <div className="form-header">
          <p className="form-eyebrow">SalesFlow Catalog</p>
          <h2 className="form-title">
            {isEditing ? 'Edit Product Data' : 'Add Product Data'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          <label className="form-field form-field-full">
            <span className="form-label">Product Name</span>
            <input
              className="form-input"
              name="productName"
              placeholder="e.g. Studio Display"
              onChange={handleChange}
              value={formData.productName}
              required
            />
          </label>

          <label className="form-field">
            <span className="form-label">Category</span>
            <input
              className="form-input"
              name="category"
              placeholder="e.g. Hardware"
              onChange={handleChange}
              value={formData.category}
              required
            />
          </label>

          <label className="form-field">
            <span className="form-label">Recorded Time</span>
            <input
              className="form-input"
              name="time"
              value={formData.time}
              placeholder="Time"
              disabled
            />
          </label>

          <label className="form-field">
            <span className="form-label">Price</span>
            <input
              className="form-input"
              type="number"
              step="any"
              name="price"
              placeholder="0.00"
              onChange={handleChange}
              value={formData.price}
              required
            />
          </label>

          <label className="form-field">
            <span className="form-label">Net Price</span>
            <input
              className="form-input"
              type="number"
              step="any"
              name="netPrice"
              placeholder="0.00"
              onChange={handleChange}
              value={formData.netPrice}
              required
            />
          </label>

          <label className="form-field">
            <span className="form-label">Quantity</span>
            <input
              className="form-input"
              type="number"
              name="quantity"
              placeholder="0"
              onChange={handleChange}
              value={formData.quantity}
              required
            />
          </label>

          <label className="form-field">
            <span className="form-label">Unit Profit</span>
            <input
              className="form-input"
              name="profit"
              value={formData.profit}
              placeholder="Profit"
              disabled
            />
          </label>

          <label className="form-field">
            <span className="form-label">Total Sales</span>
            <input
              className="form-input"
              name="totalSales"
              value={formData.totalSales}
              placeholder="Total Sales"
              disabled
            />
          </label>

          <label className="form-field">
            <span className="form-label">Total Profit</span>
            <input
              className="form-input"
              name="totalProfit"
              value={formData.totalProfit}
              placeholder="Total Profit"
              disabled
            />
          </label>

          <div className="form-actions form-field-full">
            <button type="submit" className="form-button primary">
              {isEditing ? 'Update Product' : 'Save Product'}
            </button>
            <button
              type="button"
              className="form-button secondary"
              onClick={() => navigate('/visualization')}
            >
              See Visualization
            </button>
            <button
              type="button"
              className="form-button tertiary"
              onClick={() => navigate('/table-view')}
            >
              View as Table
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FormPage;