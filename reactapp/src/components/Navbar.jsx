import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, Cookie, ShoppingCart, Package, Factory, 
  User, LogOut, Sun, Moon, Menu, X 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout, hasRole } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: Home, roles: [] },
    { path: '/cookies', label: 'Cookies', icon: Cookie, roles: [] },
    { 
      path: '/create-order', 
      label: 'Place Order', 
      icon: ShoppingCart, 
      roles: ['ROLE_CUSTOMER', 'ROLE_SALES_ASSOCIATE', 'ROLE_ADMIN', 'ROLE_MANAGER'] 
    },
    { path: '/orders', label: 'My Orders', icon: Package, roles: [] },
    { 
      path: '/inventory', 
      label: 'Inventory', 
      icon: Package, 
      roles: ['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_INVENTORY_MANAGER'] 
    },
    { 
      path: '/production', 
      label: 'Production', 
      icon: Factory, 
      roles: ['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_HEAD_BAKER', 'ROLE_BAKER'] 
    }
  ];

  const visibleLinks = navLinks.filter(link => 
    link.roles.length === 0 || hasRole(link.roles)
  );

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          🍪 Cookie Store
        </Link>

        <div className="navbar-desktop">
          <ul className="navbar-menu">
            {visibleLinks.map((link) => {
              const Icon = link.icon;
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`navbar-link ${location.pathname === link.path ? 'active' : ''}`}
                  >
                    <Icon size={18} />
                    <span>{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="navbar-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <Link to="/profile" className="user-profile">
              <User size={20} />
              <span>{user?.username}</span>
            </Link>

            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="navbar-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="navbar-mobile-menu">
              {visibleLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className={`navbar-mobile-link ${location.pathname === link.path ? 'active' : ''}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Icon size={18} />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  to="/profile"
                  className="navbar-mobile-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User size={18} />
                  <span>Profile</span>
                </Link>
              </li>
              <li>
                <button className="navbar-mobile-link" onClick={toggleTheme}>
                  {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                  <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                </button>
              </li>
              <li>
                <button 
                  className="navbar-mobile-link logout-link" 
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;