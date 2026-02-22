import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import CookiesPage from './pages/CookiesPage';
import OrdersPage from './pages/OrdersPage';
import CreateOrderPage from './pages/CreateOrderPage';
import InventoryPage from './pages/InventoryPage';
import ProductionPage from './pages/ProductionPage';
import ProfilePage from './pages/ProfilePage';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

// Styles
import './styles/App.css';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <>
                      <Navbar />
                      <Dashboard />
                    </>
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/cookies"
                element={
                  <ProtectedRoute>
                    <>
                      <Navbar />
                      <CookiesPage />
                    </>
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/create-order"
                element={
                  <ProtectedRoute>
                    <>
                      <Navbar />
                      <CreateOrderPage />
                    </>
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <>
                      <Navbar />
                      <OrdersPage />
                    </>
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/inventory"
                element={
                  <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_INVENTORY_MANAGER']}>
                    <>
                      <Navbar />
                      <InventoryPage />
                    </>
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/production"
                element={
                  <ProtectedRoute roles={['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_HEAD_BAKER', 'ROLE_BAKER']}>
                    <>
                      <Navbar />
                      <ProductionPage />
                    </>
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <>
                      <Navbar />
                      <ProfilePage />
                    </>
                  </ProtectedRoute>
                }
              />
              
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="colored"
            />
          </div>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;