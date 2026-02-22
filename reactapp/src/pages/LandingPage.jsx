import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cookie, ShoppingCart, Package, TrendingUp, Users, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/LandingPage.css';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const features = [
    {
      icon: Cookie,
      title: 'Cookie Management',
      description: 'Manage your cookie inventory with ease and efficiency'
    },
    {
      icon: ShoppingCart,
      title: 'Order Processing',
      description: 'Streamlined order management and tracking system'
    },
    {
      icon: Package,
      title: 'Inventory Control',
      description: 'Real-time inventory tracking and automated restocking'
    },
    {
      icon: TrendingUp,
      title: 'Analytics & Reports',
      description: 'Comprehensive insights and business analytics'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Role-based access for your entire team'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security for your data'
    }
  ];

  return (
    <div className="landing-page">
      <div className="landing-hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Welcome to Cookie Store
            <span className="cookie-emoji">🍪</span>
          </motion.h1>
          
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Your Complete Cookie Business Management Solution
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Sign In
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800" 
            alt="Delicious Cookies"
          />
        </motion.div>
      </div>

      <section className="features-section">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Why Choose Us?
        </motion.h2>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(255, 165, 0, 0.2)' }}
            >
              <div className="feature-icon">
                <feature.icon size={40} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Transform Your Cookie Business?</h2>
          <p>Join thousands of satisfied customers managing their cookie stores efficiently</p>
          <Link to="/register" className="btn btn-primary btn-large">
            Start Free Trial
          </Link>
        </motion.div>
      </section>

      <footer className="landing-footer">
        <p>&copy; 2025 Cookie Store Management. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;