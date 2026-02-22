import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, CheckCircle, XCircle, Truck } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';
import Pagination from '../components/Pagination';
import '../styles/OrdersPage.css';

const OrdersPage = () => {
  const { hasRole } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const isAdmin = hasRole(['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_SALES_ASSOCIATE']);

  useEffect(() => {
    fetchOrders();
  }, [currentPage, isAdmin]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = isAdmin 
        ? await orderAPI.getAllOrders(currentPage, 10)
        : await orderAPI.getMyOrders(currentPage, 10);
      
      setOrders(response.data.content || []);
      setTotalPages(response.data.totalPages || 0);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING':
        return <Clock size={20} />;
      case 'CONFIRMED':
      case 'IN_PRODUCTION':
        return <Package size={20} />;
      case 'OUT_FOR_DELIVERY':
        return <Truck size={20} />;
      case 'DELIVERED':
        return <CheckCircle size={20} />;
      case 'CANCELLED':
        return <XCircle size={20} />;
      default:
        return <Package size={20} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return '#f39c12';
      case 'CONFIRMED':
        return '#3498db';
      case 'IN_PRODUCTION':
        return '#9b59b6';
      case 'READY':
        return '#1abc9c';
      case 'OUT_FOR_DELIVERY':
        return '#e67e22';
      case 'DELIVERED':
        return '#27ae60';
      case 'CANCELLED':
        return '#e74c3c';
      default:
        return '#95a5a6';
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderAPI.updateOrderStatus(orderId, newStatus);
      toast.success('Order status updated successfully');
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await orderAPI.cancelOrder(orderId);
        toast.success('Order cancelled successfully');
        fetchOrders();
      } catch (error) {
        console.error('Error cancelling order:', error);
      }
    }
  };

  const statusOptions = [
    'PENDING', 'CONFIRMED', 'IN_PRODUCTION', 'READY', 
    'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'
  ];

  return (
    <div className="orders-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1>Orders 📦</h1>
          <p>{isAdmin ? 'Manage all orders' : 'View your order history'}</p>
        </div>
      </motion.div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      ) : (
        <>
          <div className="orders-list">
            {orders.length > 0 ? (
              orders.map((order, index) => (
                <motion.div
                  key={order.id}
                  className="order-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className="order-header">
                    <div className="order-id-section">
                      <h3>Order #{order.id}</h3>
                      <p className="order-date">
                        {new Date(order.orderDate).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div 
                      className="order-status"
                      style={{ 
                        backgroundColor: `${getStatusColor(order.status)}20`,
                        color: getStatusColor(order.status)
                      }}
                    >
                      {getStatusIcon(order.status)}
                      <span>{order.status.replace('_', ' ')}</span>
                    </div>
                  </div>

                  <div className="order-details">
                    <div className="order-items">
                      <h4>Items ({order.orderItems?.length || 0})</h4>
                      {order.orderItems?.map((item) => (
                        <div key={item.id} className="order-item">
                          <span>{item.cookie.cookieName}</span>
                          <span>x{item.quantity}</span>
                          <span>₹{item.subtotal}</span>
                        </div>
                      ))}
                    </div>

                    <div className="order-info">
                      {order.deliveryAddress && (
                        <div className="info-item">
                          <strong>Delivery Address:</strong>
                          <p>{order.deliveryAddress}</p>
                        </div>
                      )}
                      {order.contactNumber && (
                        <div className="info-item">
                          <strong>Contact:</strong>
                          <p>{order.contactNumber}</p>
                        </div>
                      )}
                      {order.specialInstructions && (
                        <div className="info-item">
                          <strong>Special Instructions:</strong>
                          <p>{order.specialInstructions}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="order-footer">
                    <div className="order-total">
                      <strong>Total Amount:</strong>
                      <span className="amount">₹{order.totalAmount}</span>
                    </div>

                    <div className="order-actions">
                      {isAdmin && order.status !== 'CANCELLED' && order.status !== 'DELIVERED' && (
                        <select
                          className="status-select"
                          value={order.status}
                          onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                        >
                          {statusOptions.map(status => (
                            <option key={status} value={status}>
                              {status.replace('_', ' ')}
                            </option>
                          ))}
                        </select>
                      )}

                      {order.status === 'PENDING' && (
                        <button
                          className="btn btn-danger"
                          onClick={() => handleCancelOrder(order.id)}
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="no-data">
                <Package size={64} />
                <p>No orders found</p>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}
    </div>
  );
};

export default OrdersPage;