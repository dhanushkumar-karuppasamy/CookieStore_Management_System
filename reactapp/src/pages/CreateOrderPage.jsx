import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Plus, Minus, Trash2, CreditCard } from 'lucide-react';
import { toast } from 'react-toastify';
import { cookieAPI, orderAPI } from '../services/api';
import '../styles/CreateOrderPage.css';

const CreateOrderPage = () => {
  const [cookies, setCookies] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderDetails, setOrderDetails] = useState({
    deliveryAddress: '',
    contactNumber: '',
    specialInstructions: '',
    deliveryDate: ''
  });

  useEffect(() => {
    fetchCookies();
  }, []);

  const fetchCookies = async () => {
    try {
      const response = await cookieAPI.getAllCookies();
      setCookies(response.data.filter(c => c.isAvailable));
    } catch (error) {
      console.error('Error fetching cookies:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (cookie) => {
    const existingItem = cart.find(item => item.cookieId === cookie.id);
    
    if (existingItem) {
      if (existingItem.quantity >= cookie.quantityAvailable) {
        toast.warning(`Only ${cookie.quantityAvailable} available in stock`);
        return;
      }
      setCart(cart.map(item =>
        item.cookieId === cookie.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        cookieId: cookie.id,
        cookieName: cookie.cookieName,
        price: cookie.price,
        quantity: 1,
        maxQuantity: cookie.quantityAvailable
      }]);
    }
    toast.success(`${cookie.cookieName} added to cart!`);
  };

  const updateQuantity = (cookieId, change) => {
    setCart(cart.map(item => {
      if (item.cookieId === cookieId) {
        const newQuantity = item.quantity + change;
        if (newQuantity < 1) return item;
        if (newQuantity > item.maxQuantity) {
          toast.warning(`Only ${item.maxQuantity} available`);
          return item;
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const removeFromCart = (cookieId) => {
    setCart(cart.filter(item => item.cookieId !== cookieId));
    toast.info('Item removed from cart');
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleInputChange = (e) => {
    setOrderDetails({
      ...orderDetails,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }

    if (!orderDetails.deliveryAddress || !orderDetails.contactNumber) {
      toast.error('Please fill in delivery address and contact number');
      return;
    }

    try {
      const orderData = {
        items: cart.map(item => ({
          cookieId: item.cookieId,
          quantity: item.quantity
        })),
        deliveryAddress: orderDetails.deliveryAddress,
        contactNumber: orderDetails.contactNumber,
        specialInstructions: orderDetails.specialInstructions,
        deliveryDate: orderDetails.deliveryDate || null
      };

      await orderAPI.createOrder(orderData);
      toast.success('Order placed successfully! 🎉');
      setCart([]);
      setOrderDetails({
        deliveryAddress: '',
        contactNumber: '',
        specialInstructions: '',
        deliveryDate: ''
      });
    } catch (error) {
      console.error('Error placing order:', error);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="create-order-page">
      <div className="order-container">
        <div className="products-section">
          <h1>🍪 Select Cookies</h1>
          <div className="products-grid">
            {cookies.map((cookie, index) => (
              <motion.div
                key={cookie.id}
                className="product-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <img
                  src={cookie.imageUrl || `https://source.unsplash.com/300x200/?cookie,${cookie.flavor}`}
                  alt={cookie.cookieName}
                />
                <div className="product-info">
                  <h3>{cookie.cookieName}</h3>
                  <p className="flavor">{cookie.flavor}</p>
                  <div className="product-footer">
                    <span className="price">₹{cookie.price}</span>
                    <span className="stock">Stock: {cookie.quantityAvailable}</span>
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => addToCart(cookie)}
                  >
                    <Plus size={16} />
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <div className="cart-sticky">
            <h2>
              <ShoppingCart size={24} />
              Your Cart ({cart.length})
            </h2>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty</p>
                <p className="empty-cart-hint">Add some delicious cookies!</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.cookieId} className="cart-item">
                      <div className="item-details">
                        <h4>{item.cookieName}</h4>
                        <p className="item-price">₹{item.price} each</p>
                      </div>
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.cookieId, -1)}>
                          <Minus size={16} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.cookieId, 1)}>
                          <Plus size={16} />
                        </button>
                        <button
                          className="remove-btn"
                          onClick={() => removeFromCart(item.cookieId)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="item-subtotal">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-form">
                  <h3>Delivery Details</h3>
                  
                  <div className="form-group">
                    <label>Delivery Address *</label>
                    <textarea
                      name="deliveryAddress"
                      value={orderDetails.deliveryAddress}
                      onChange={handleInputChange}
                      placeholder="Enter your delivery address"
                      rows="3"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Contact Number *</label>
                    <input
                      type="tel"
                      name="contactNumber"
                      value={orderDetails.contactNumber}
                      onChange={handleInputChange}
                      placeholder="Enter contact number"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Preferred Delivery Date</label>
                    <input
                      type="datetime-local"
                      name="deliveryDate"
                      value={orderDetails.deliveryDate}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Special Instructions</label>
                    <textarea
                      name="specialInstructions"
                      value={orderDetails.specialInstructions}
                      onChange={handleInputChange}
                      placeholder="Any special requests?"
                      rows="2"
                    />
                  </div>
                </div>

                <div className="cart-total">
                  <div className="total-row">
                    <span>Subtotal:</span>
                    <strong>₹{calculateTotal().toFixed(2)}</strong>
                  </div>
                  <div className="total-row">
                    <span>Tax (5%):</span>
                    <strong>₹{(calculateTotal() * 0.05).toFixed(2)}</strong>
                  </div>
                  <div className="total-row grand-total">
                    <span>Total:</span>
                    <strong>₹{(calculateTotal() * 1.05).toFixed(2)}</strong>
                  </div>
                </div>

                <button
                  className="btn btn-primary btn-full place-order-btn"
                  onClick={handlePlaceOrder}
                >
                  <CreditCard size={20} />
                  Place Order
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateOrderPage;