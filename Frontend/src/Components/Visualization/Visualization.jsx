import React, { useState, useEffect } from 'react';
import { Line, Bar, Doughnut, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Visualization.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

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

function normalizeProducts(items) {
  return (Array.isArray(items) ? items : []).map((item) => {
    const price = Number(item.price) || 0;
    const quantity = Number(item.quantity) || 0;
    const netPrice = Number(item.netPrice) || 0;
    const profit =
      item.profit !== undefined && item.profit !== ''
        ? Number(item.profit) || 0
        : price - netPrice;
    const totalSales =
      item.totalSales !== undefined && item.totalSales !== ''
        ? Number(item.totalSales) || 0
        : price * quantity;

    return {
      ...item,
      price,
      quantity,
      netPrice,
      profit,
      totalSales,
    };
  });
}

function readStoredProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_PRODUCTS));
      return normalizeProducts(SEED_PRODUCTS);
    }
    const parsed = JSON.parse(raw);
    return normalizeProducts(Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_PRODUCTS);
  } catch {
    return normalizeProducts(SEED_PRODUCTS);
  }
}

function VisualizationPage() {
  const [productData, setProductData] = useState([]);
  const [totalProfit, setTotalProfit] = useState(0);
  const [totalSalesSum, setTotalSalesSum] = useState(0);
  const [notice, setNotice] = useState('');
  const navigate = useNavigate();

  const colorPalette = [
    '#007aff',
    '#34c759',
    '#ff9500',
    '#5856d6',
    '#ff2d55',
    '#32ade6',
    '#af52de',
    '#ffcc00',
    '#00c7be',
    '#64d2ff',
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          'https://crm-backend-fywc.onrender.com/api/products',
          { timeout: 2500 }
        );
        const normalized = normalizeProducts(response.data);
        const rows = normalized.length > 0 ? normalized : readStoredProducts();
        setProductData(rows);
        setTotalProfit(rows.reduce((acc, item) => acc + item.profit, 0));
        setTotalSalesSum(rows.reduce((acc, item) => acc + item.totalSales, 0));
      } catch {
        const rows = readStoredProducts();
        setProductData(rows);
        setTotalProfit(rows.reduce((acc, item) => acc + item.profit, 0));
        setTotalSalesSum(rows.reduce((acc, item) => acc + item.totalSales, 0));
        setNotice('Showing local demo analytics (backend offline).');
      }
    };
    fetchData();
  }, []);

  const categories = [...new Set(productData.map((item) => item.category || 'Uncategorized'))];

  const profitByCategoryData = {
    labels: categories,
    datasets: [
      {
        label: 'Profit by Category',
        data: categories.map((category) =>
          productData
            .filter((item) => (item.category || 'Uncategorized') === category)
            .reduce((acc, item) => acc + item.profit, 0)
        ),
        backgroundColor: categories.map((_, i) => colorPalette[i % colorPalette.length]),
        borderRadius: 8,
      },
    ],
  };

  const salesByTimeData = {
    labels: productData.map((item) => item.time || '—'),
    datasets: [
      {
        label: 'Sales by Time',
        data: productData.map((item) => item.totalSales),
        fill: false,
        backgroundColor: '#007aff',
        borderColor: '#007aff',
        borderWidth: 2.5,
        pointRadius: 4,
        tension: 0.3,
      },
    ],
  };

  const profitByProductData = {
    labels: productData.map((item) => item.productName),
    datasets: [
      {
        label: 'Profit by Product',
        data: productData.map((item) => item.profit),
        backgroundColor: productData.map((_, i) => colorPalette[i % colorPalette.length]),
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const totalSalesByProductData = {
    labels: productData.map((item) => item.productName),
    datasets: [
      {
        label: 'Total Sales by Product',
        data: productData.map((item) => item.totalSales),
        backgroundColor: productData.map((_, i) => colorPalette[i % colorPalette.length]),
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        labels: {
          color: '#424245',
          font: { family: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif', size: 12 },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: '#6e6e73' },
        grid: { color: 'rgba(60, 60, 67, 0.08)' },
      },
      y: {
        ticks: { color: '#6e6e73' },
        grid: { color: 'rgba(60, 60, 67, 0.08)' },
      },
    },
  };

  const radialOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#424245',
          font: { family: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif', size: 12 },
        },
      },
    },
  };

  return (
    <div className="viz-shell">
      <div className="viz-container">
        <div className="viz-header">
          <div>
            <p className="viz-eyebrow">SalesFlow Analytics</p>
            <h2 className="viz-title">Product Data Visualizations</h2>
          </div>
          <div className="viz-actions">
            <button type="button" className="viz-btn secondary" onClick={() => navigate('/table-view')}>
              Table View
            </button>
            <button type="button" className="viz-btn primary" onClick={() => navigate('/form')}>
              Add Product
            </button>
          </div>
        </div>

        {notice && <p className="viz-notice">{notice}</p>}

        <div className="viz-metrics">
          <div className="metric-card">
            <span className="metric-label">Total Profit</span>
            <strong className="metric-value">${totalProfit.toFixed(2)}</strong>
          </div>
          <div className="metric-card">
            <span className="metric-label">Total Sales</span>
            <strong className="metric-value">${totalSalesSum.toFixed(2)}</strong>
          </div>
          <div className="metric-card">
            <span className="metric-label">Tracked Products</span>
            <strong className="metric-value">{productData.length}</strong>
          </div>
        </div>

        <div className="chart-grid">
          <section className="chart-card">
            <h3 className="chart-title">Profit by Category</h3>
            <Bar data={profitByCategoryData} options={chartOptions} />
          </section>

          <section className="chart-card">
            <h3 className="chart-title">Sales by Time</h3>
            <Line data={salesByTimeData} options={chartOptions} />
          </section>

          <section className="chart-card">
            <h3 className="chart-title">Profit by Product</h3>
            <Doughnut data={profitByProductData} options={radialOptions} />
          </section>

          <section className="chart-card">
            <h3 className="chart-title">Total Sales by Product</h3>
            <Pie data={totalSalesByProductData} options={radialOptions} />
          </section>
        </div>
      </div>
    </div>
  );
}

export default VisualizationPage;