import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Plus, SlidersHorizontal } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { cookieAPI } from '../services/api';
import CookieCard from '../components/CookieCard';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import '../styles/CookiesPage.css';

const CookiesPage = () => {
  const { hasRole } = useAuth();
  const [cookies, setCookies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCookie, setSelectedCookie] = useState(null);
  const [formData, setFormData] = useState({
    cookieName: '',
    flavor: '',
    price: '',
    quantityAvailable: '',
    description: '',
    imageUrl: '',
    category: '',
    isAvailable: true
  });

  const canEdit = hasRole(['ROLE_ADMIN', 'ROLE_MANAGER']);

  useEffect(() => {
    fetchCookies();
  }, [currentPage, sortBy, sortDir, searchTerm]);

  const fetchCookies = async () => {
    setLoading(true);
    try {
      let response;
      if (searchTerm) {
        response = await cookieAPI.searchCookies(searchTerm, currentPage, 12);
      } else {
        response = await cookieAPI.getCookiesPaginated(currentPage, 12, sortBy, sortDir);
      }
      setCookies(response.data.content || []);
      setTotalPages(response.data.totalPages || 0);
    } catch (error) {
      console.error('Error fetching cookies:', error);
      toast.error('Failed to load cookies');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const handleAddCookie = async (e) => {
    e.preventDefault();
    try {
      await cookieAPI.addCookie(formData);
      toast.success('Cookie added successfully! 🍪');
      setShowAddModal(false);
      resetForm();
      fetchCookies();
    } catch (error) {
      console.error('Error adding cookie:', error);
    }
  };

  const handleEditCookie = async (e) => {
    e.preventDefault();
    try {
      await cookieAPI.updateCookie(selectedCookie.id, formData);
      toast.success('Cookie updated successfully! ✨');
      setShowEditModal(false);
      resetForm();
      fetchCookies();
    } catch (error) {
      console.error('Error updating cookie:', error);
    }
  };

  const handleDeleteCookie = async (id) => {
    if (window.confirm('Are you sure you want to delete this cookie?')) {
      try {
        await cookieAPI.deleteCookie(id);
        toast.success('Cookie deleted successfully');
        fetchCookies();
      } catch (error) {
        console.error('Error deleting cookie:', error);
      }
    }
  };

  const openEditModal = (cookie) => {
    setSelectedCookie(cookie);
    setFormData({
      cookieName: cookie.cookieName,
      flavor: cookie.flavor,
      price: cookie.price,
      quantityAvailable: cookie.quantityAvailable,
      description: cookie.description || '',
      imageUrl: cookie.imageUrl || '',
      category: cookie.category || '',
      isAvailable: cookie.isAvailable
    });
    setShowEditModal(true);
  };

  const resetForm = () => {
    setFormData({
      cookieName: '',
      flavor: '',
      price: '',
      quantityAvailable: '',
      description: '',
      imageUrl: '',
      category: '',
      isAvailable: true
    });
    setSelectedCookie(null);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const flavorOptions = ['Chocolate', 'Vanilla', 'Strawberry', 'Butter', 'Oatmeal', 'Peanut Butter'];
  const categoryOptions = ['Classic', 'Premium', 'Seasonal', 'Special'];

  return (
    <div className="cookies-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1>Cookie Collection 🍪</h1>
          <p>Browse and manage your delicious cookies</p>
        </div>
        {canEdit && (
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <Plus size={20} />
            Add Cookie
          </button>
        )}
      </motion.div>

      <motion.div
        className="filters-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search cookies by name or flavor..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        <div className="filter-controls">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="id">Default</option>
            <option value="cookieName">Name</option>
            <option value="price">Price</option>
            <option value="quantityAvailable">Stock</option>
          </select>

          <select value={sortDir} onChange={(e) => setSortDir(e.target.value)}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </motion.div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      ) : (
        <>
          <motion.div
            className="cookies-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <AnimatePresence>
              {cookies.length > 0 ? (
                cookies.map((cookie, index) => (
                  <motion.div
                    key={cookie.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                  >
                    <CookieCard
                      cookie={cookie}
                      onAddToCart={() => toast.info('Add to cart feature coming soon!')}
                      onEdit={openEditModal}
                      onDelete={handleDeleteCookie}
                      canEdit={canEdit}
                    />
                  </motion.div>
                ))
              ) : (
                <div className="no-data">
                  <p>No cookies found</p>
                </div>
              )}
            </AnimatePresence>
          </motion.div>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}

      {/* Add Cookie Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          resetForm();
        }}
        title="Add New Cookie"
      >
        <form onSubmit={handleAddCookie} className="cookie-form">
          <div className="form-group">
            <label>Cookie Name *</label>
            <input
              type="text"
              name="cookieName"
              value={formData.cookieName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Flavor *</label>
              <select name="flavor" value={formData.flavor} onChange={handleChange} required>
                <option value="">Select Flavor</option>
                {flavorOptions.map(flavor => (
                  <option key={flavor} value={flavor}>{flavor}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="">Select Category</option>
                {categoryOptions.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price (₹) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label>Quantity *</label>
              <input
                type="number"
                name="quantityAvailable"
                value={formData.quantityAvailable}
                onChange={handleChange}
                min="0"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
            />
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="isAvailable"
                checked={formData.isAvailable}
                onChange={handleChange}
              />
              Available for Sale
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={() => {
              setShowAddModal(false);
              resetForm();
            }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Cookie
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Cookie Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          resetForm();
        }}
        title="Edit Cookie"
      >
        <form onSubmit={handleEditCookie} className="cookie-form">
          <div className="form-group">
            <label>Cookie Name *</label>
            <input
              type="text"
              name="cookieName"
              value={formData.cookieName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Flavor *</label>
              <select name="flavor" value={formData.flavor} onChange={handleChange} required>
                <option value="">Select Flavor</option>
                {flavorOptions.map(flavor => (
                  <option key={flavor} value={flavor}>{flavor}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="">Select Category</option>
                {categoryOptions.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price (₹) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label>Quantity *</label>
              <input
                type="number"
                name="quantityAvailable"
                value={formData.quantityAvailable}
                onChange={handleChange}
                min="0"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
            />
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="isAvailable"
                checked={formData.isAvailable}
                onChange={handleChange}
              />
              Available for Sale
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={() => {
              setShowEditModal(false);
              resetForm();
            }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Update Cookie
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CookiesPage;