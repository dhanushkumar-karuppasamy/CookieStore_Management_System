import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cookie, ShoppingCart, Package, TrendingUp, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cookieAPI, orderAPI, inventoryAPI } from '../services/api';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalCookies: 0,
    totalOrders: 0,
    lowStockItems: 0,
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [cookiesRes, ordersRes] = await Promise.all([
        cookieAPI.getAllCookies(),
        orderAPI.getMyOrders(0, 5)
      ]);

      let lowStock = 0;
      if (user.roles.includes('ROLE_ADMIN') || user.roles.includes('ROLE_INVENTORY_MANAGER')) {
        const inventoryRes = await inventoryAPI.getLowStockItems();
        lowStock = inventoryRes.data.length;
      }

      setStats({
        totalCookies: cookiesRes.data.length,
        totalOrders: ordersRes.data.totalElements || 0,
        lowStockItems: lowStock,
        recentOrders: ordersRes.data.content || []
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Cookies',
      value: stats.totalCookies,
      icon: Cookie,
      color: '#ff6b35',
      bgColor: '#fff5f2'
    },
    {
      title: 'My Orders',
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: '#4ecdc4',
      bgColor: '#f0fffe'
    },
    {
      title: 'Low Stock Items',
      value: stats.lowStockItems,
      icon: AlertTriangle,
      color: '#ffe66d',
      bgColor: '#fffef5'
    },
    {
      title: 'Revenue',
      value: '₹' + (stats.totalOrders * 500),
      icon: TrendingUp,
      color: '#95e1d3',
      bgColor: '#f5fffd'
    }
  ];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <motion.div
        className="dashboard-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Welcome back, {user?.firstName || user?.username}! 🍪</h1>
        <p>Here's what's happening with your cookie store today</p>
      </motion.div>

      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-card"
            style={{ 
              backgroundColor: stat.bgColor,
              borderLeft: `4px solid ${stat.color}`
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
          >
            <div className="stat-icon" style={{ color: stat.color }}>
              <stat.icon size={32} />
            </div>
            <div className="stat-content">
              <h3>{stat.title}</h3>
              <p className="stat-value">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="recent-activity"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <h2>Recent Orders</h2>
        {stats.recentOrders.length > 0 ? (
          <div className="activity-list">
            {stats.recentOrders.map((order, index) => (
              <motion.div
                key={order.id}
                className="activity-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
              >
                <div className="activity-info">
                  <h4>Order #{order.id}</h4>
                  <p>{new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
                <div className="activity-meta">
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                  <span className="amount">₹{order.totalAmount}</span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="no-data">No recent orders</p>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;