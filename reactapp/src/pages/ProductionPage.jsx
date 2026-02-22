import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Factory } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { productionAPI, cookieAPI } from '../services/api';
import Modal from '../components/Modal';
import Pagination from '../components/Pagination';
import '../styles/ProductionPage.css';

const ProductionPage = () => {
  const { hasRole } = useAuth();
  const [productions, setProductions] = useState([]);
  const [cookies, setCookies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    cookieId: '',
    batchSize: '',
    scheduledTime: '',
    qualityNotes: ''
  });

  const canSchedule = hasRole(['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_HEAD_BAKER']);

  useEffect(() => {
    fetchProductions();
    fetchCookies();
  }, [currentPage]);

  const fetchProductions = async () => {
    setLoading(true);
    try {
      const response = await productionAPI.getAllProductions(currentPage, 10);
      setProductions(response.data.content || []);
      setTotalPages(response.data.totalPages || 0);
    } catch (error) {
      console.error('Error fetching productions:', error);
      toast.error('Failed to load productions');
    } finally {
      setLoading(false);
    }
  };

  const fetchCookies = async () => {
    try {
      const response = await cookieAPI.getAllCookies();
      setCookies(response.data);
    } catch (error) {
      console.error('Error fetching cookies:', error);
    }
  };

  const handleScheduleProduction = async (e) => {
    e.preventDefault();
    try {
      const { cookieId, ...productionData } = formData;
      await productionAPI.scheduleProduction(productionData, cookieId);
      toast.success('Production scheduled successfully');
      setShowAddModal(false);
      resetForm();
      fetchProductions();
    } catch (error) {
      console.error('Error scheduling production:', error);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await productionAPI.updateProductionStatus(id, status);
      toast.success('Production status updated');
      fetchProductions();
    } catch (error) {
      console.error('Error updating production status:', error);
    }
  };

  const handleDeleteProduction = async (id) => {
    if (window.confirm('Are you sure you want to delete this production batch?')) {
      try {
        await productionAPI.deleteProduction(id);
        toast.success('Production batch deleted');
        fetchProductions();
      } catch (error) {
        console.error('Error deleting production:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      cookieId: '',
      batchSize: '',
      scheduledTime: '',
      qualityNotes: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SCHEDULED':
        return '#3498db';
      case 'IN_PROGRESS':
        return '#f39c12';
      case 'QUALITY_CHECK':
        return '#9b59b6';
      case 'COMPLETED':
        return '#27ae60';
      case 'CANCELLED':
        return '#e74c3c';
      default:
        return '#95a5a6';
    }
  };

  const statusOptions = ['SCHEDULED', 'IN_PROGRESS', 'QUALITY_CHECK', 'COMPLETED', 'CANCELLED'];

  return (
    <div className="production-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1>Production Management 🏭</h1>
          <p>Schedule and track cookie production batches</p>
        </div>
        {canSchedule && (
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <Plus size={20} />
            Schedule Production
          </button>
        )}
      </motion.div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      ) : (
        <>
          <div className="production-list">
            {productions.length > 0 ? (
              productions.map((production, index) => (
                <motion.div
                  key={production.id}
                  className="production-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className="production-header">
                    <div>
                      <h3>Batch #{production.id}</h3>
                      <p className="cookie-name">{production.cookie?.cookieName}</p>
                    </div>
                    <div
                      className="production-status"
                      style={{
                        backgroundColor: `${getStatusColor(production.status)}20`,
                        color: getStatusColor(production.status)
                      }}
                    >
                      {production.status.replace('_', ' ')}
                    </div>
                  </div>

                  <div className="production-details">
                    <div className="detail-item">
                      <span>Batch Size:</span>
                      <strong>{production.batchSize} units</strong>
                    </div>
                    <div className="detail-item">
                      <span>Baker:</span>
                      <span>{production.baker?.username}</span>
                    </div>
                    <div className="detail-item">
                      <span>Scheduled:</span>
                      <span>{new Date(production.scheduledTime).toLocaleString()}</span>
                    </div>
                    {production.startTime && (
                      <div className="detail-item">
                        <span>Started:</span>
                        <span>{new Date(production.startTime).toLocaleString()}</span>
                      </div>
                    )}
                    {production.completionTime && (
                      <div className="detail-item">
                        <span>Completed:</span>
                        <span>{new Date(production.completionTime).toLocaleString()}</span>
                      </div>
                    )}
                    {production.qualityNotes && (
                      <div className="detail-item full-width">
                        <span>Quality Notes:</span>
                        <p>{production.qualityNotes}</p>
                      </div>
                    )}
                  </div>

                  <div className="production-actions">
                    {production.status !== 'COMPLETED' && production.status !== 'CANCELLED' && (
                      <select
                        className="status-select"
                        value={production.status}
                        onChange={(e) => handleStatusUpdate(production.id, e.target.value)}
                      >
                        {statusOptions.map(status => (
                          <option key={status} value={status}>
                            {status.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    )}
                    
                    {canSchedule && production.status === 'SCHEDULED' && (
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDeleteProduction(production.id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="no-data">
                <Factory size={64} />
                <p>No production batches found</p>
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

      {/* Schedule Production Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          resetForm();
        }}
        title="Schedule Production"
      >
        <form onSubmit={handleScheduleProduction} className="production-form">
          <div className="form-group">
            <label>Cookie *</label>
            <select name="cookieId" value={formData.cookieId} onChange={handleChange} required>
              <option value="">Select Cookie</option>
              {cookies.map(cookie => (
                <option key={cookie.id} value={cookie.id}>
                  {cookie.cookieName} ({cookie.flavor})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Batch Size *</label>
            <input
              type="number"
              name="batchSize"
              value={formData.batchSize}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Scheduled Time *</label>
            <input
              type="datetime-local"
              name="scheduledTime"
              value={formData.scheduledTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Quality Notes</label>
            <textarea
              name="qualityNotes"
              value={formData.qualityNotes}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={() => {
              setShowAddModal(false);
              resetForm();
            }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Schedule Production
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProductionPage;