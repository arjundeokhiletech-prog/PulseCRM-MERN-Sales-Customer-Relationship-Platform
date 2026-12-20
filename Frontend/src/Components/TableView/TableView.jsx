import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CSVLink } from 'react-csv';
import axios from 'axios';
import './TableView.css';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const STORAGE_KEY = 'crm_mock_products_v1';

const SEED_PRODUCTS = [
  {
    id: 'prod-101',
    productName: 'Studio Display',
    time: '10:15 AM',
    price: 1599,
    quantity: 4,
    netPrice: 1200,
    category: 'Hardware',
  },
  {
    id: 'prod-102',
    productName: 'Magic Keyboard',
    time: '11:05 AM',
    price: 199,
    quantity: 12,
    netPrice: 140,
    category: 'Accessories',
  },
];

function readStoredProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PRODUCTS));
      return SEED_PRODUCTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_PRODUCTS;
  } catch {
    return SEED_PRODUCTS;
  }
}

function writeStoredProducts(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function TableView() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setNotice('');
    try {
      const response = await axios.get(
        'https://crm-backend-fywc.onrender.com/api/products',
        { timeout: 2500 }
      );
      if (Array.isArray(response.data) && response.data.length > 0) {
        setData(response.data);
        writeStoredProducts(response.data);
      } else {
        setData(readStoredProducts());
      }
    } catch {
      setData(readStoredProducts());
      setNotice('Showing local demo data (backend offline).');
    } finally {
      setLoading(false);
    }
  };

  const deleteAllData = async () => {
    try {
      await axios.delete('https://crm-backend-fywc.onrender.com/api/products', {
        timeout: 2500,
      });
    } catch {
      // Clear local demo data when offline
    }
    writeStoredProducts([]);
    setData([]);
    setNotice('All rows cleared locally.');
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="table-shell">
      <div className="table-container">
        <div className="table-header">
          <div>
            <p className="table-eyebrow">SalesFlow Catalog</p>
            <h2 className="table-title">Sales Data</h2>
          </div>
          <span className="table-count">
            {loading ? 'Loading...' : `${data.length} ${data.length === 1 ? 'record' : 'records'}`}
          </span>
        </div>

        {notice && <p className="table-notice">{notice}</p>}

        <div className="table-wrap">
          <table className="sales-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Time</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Net Price</th>
                <th>Profit</th>
                <th>Total Sales</th>
                <th>Total Profit</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={10} className="table-empty">
                    {loading ? 'Fetching records...' : 'No records yet. Add a product to populate the table.'}
                  </td>
                </tr>
              ) : (
                data.map((item, index) => {
                  const price = Number(item.price) || 0;
                  const qty = Number(item.quantity) || 0;
                  const netPrice = Number(item.netPrice) || 0;
                  const profit = price - netPrice;
                  const totalSales = price * qty;
                  const totalProfit = profit * qty;

                  return (
                    <tr key={item.id ?? index}>
                      <td className="cell-strong">{item.productName}</td>
                      <td className="cell-muted">{item.time}</td>
                      <td>{price}</td>
                      <td>{qty}</td>
                      <td>{netPrice}</td>
                      <td>{profit}</td>
                      <td>{totalSales}</td>
                      <td>{totalProfit}</td>
                      <td>
                        <span className="category-pill">{item.category}</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-edit"
                          onClick={() => navigate('/form', { state: { item } })}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="table-actions">
          <CSVLink data={data} filename="sales-data.csv" className="btn btn-primary">
            Export CSV
          </CSVLink>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/visualization', { state: { data } })}
          >
            View Visualizations
          </button>
          <button
            type="button"
            className="btn btn-tertiary"
            onClick={() => navigate('/form')}
          >
            Add Product
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={deleteAllData}
          >
            Delete All
          </button>
        </div>
      </div>
    </div>
  );
}

export default TableView;