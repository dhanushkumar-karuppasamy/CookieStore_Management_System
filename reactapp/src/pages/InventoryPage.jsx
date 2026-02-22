import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, AlertTriangle, Package } from 'lucide-react';
import { toast } from 'react-toastify';
import { inventoryAPI } from '../services/api';
import Modal from '../components/Modal';
import '../styles/InventoryPage.css';

const InventoryPage = () => {
  const [inventory, setInventory] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRestockModal, setShowRestockModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [restockQuantity, setRestockQuantity] = useState('');
  const [formData, setFormData] = useState({
    ingredientName: '',
    quantity: '',
    unit: '',
    minimumStock: '',
    reorderLevel: '',
    supplierName: '',
    supplierContact: ''
  });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const [inventoryRes, lowStockRes] = await Promise.all([
        inventoryAPI.getAllInventory(),
        inventoryAPI.getLowStockItems()
      ]);
      setInventory(inventoryRes.data);
      setLowStockItems(lowStockRes.data);
    } catch (error) {
      console.error('Error fetching inventory:', error);
      toast.error('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      await inventoryAPI.addInventoryItem(formData);
      toast.success('Inventory item added successfully');
      setShowAddModal(false);
      resetForm();
      fetchInventory();
    } catch (error) {
      console.error('Error adding inventory item:', error);
    }
  };

  const handleRestock = async (e) => {
    e.preventDefault();
    try {
      await inventoryAPI.restockItem(selectedItem.id, parseFloat(restockQuantity));
      toast.success('Item restocked successfully');
      setShowRestockModal(false);
      setRestockQuantity('');
      setSelectedItem(null);
      fetchInventory();
    } catch (error) {
      console.error('Error restocking item:', error);
    }
  };

  const handleDeleteItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await inventoryAPI.deleteInventoryItem(id);
        toast.success('Inventory item deleted');
        fetchInventory();
      } catch (error) {
        console.error('Error deleting inventory item:', error);
      }
    }
  };

  const openRestockModal = (item) => {
    setSelectedItem(item);
    setShowRestockModal(true);
  };

  const resetForm = () => {
    setFormData({
      ingredientName: '',
      quantity: '',
      unit: '',
      minimumStock: '',
      reorderLevel: '',
      supplierName: '',
      supplierContact: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const unitOptions = ['kg', 'g', 'L', 'mL', 'pieces', 'dozen', 'packets'];

  return (
    <div className="inventory-page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1>Inventory Management 📦</h1>
          <p>Track and manage your ingredients and supplies</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={20} />
          Add Item
        </button>
      </motion.div>

      {lowStockItems.length > 0 && (
        <motion.div
          className="alert-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="alert alert-warning">
            <AlertTriangle size={24} />
            <div>
              <h3>Low Stock Alert!</h3>
              <p>{lowStockItems.length} item(s) need restocking</p>
            </div>
          </div>
        </motion.div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      ) : (
        <div className="inventory-grid">
          {inventory.length > 0 ? (
            inventory.map((item, index) => {
              const isLowStock = item.quantity <= item.reorderLevel;
              return (
                <motion.div
                  key={item.id}
                  className={`inventory-card ${isLowStock ? 'low-stock' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                >
                  {isLowStock && (
                    <div className="low-stock-badge">
                      <AlertTriangle size={16} />
                      Low Stock
                    </div>
                  )}
                  
                  <h3>{item.ingredientName}</h3>
                  
                  <div className="inventory-details">
                    <div className="detail-row">
                      <span>Quantity:</span>
                      <strong>{item.quantity} {item.unit}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Min Stock:</span>
                      <span>{item.minimumStock} {item.unit}</span>
                    </div>
                    <div className="detail-row">
                      <span>Reorder Level:</span>
                      <span>{item.reorderLevel} {item.unit}</span>
                    </div>
                    {item.supplierName && (
                      <div className="detail-row">
                        <span>Supplier:</span>
                        <span>{item.supplierName}</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span>Last Restocked:</span>
                      <span>{new Date(item.lastRestocked).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="inventory-actions">
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => openRestockModal(item)}
                    >
                      Restock
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteItem(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="no-data">
              <Package size={64} />
              <p>No inventory items found</p>
            </div>
          )}
        </div>
      )}

      {/* Add Item Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          resetForm();
        }}
        title="Add Inventory Item"
      >
        <form onSubmit={handleAddItem} className="inventory-form">
          <div className="form-group">
            <label>Ingredient Name *</label>
            <input
              type="text"
              name="ingredientName"
              value={formData.ingredientName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Quantity *</label>
              <input
                type="number"
                step="0.01"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Unit *</label>
              <select name="unit" value={formData.unit} onChange={handleChange} required>
                <option value="">Select Unit</option>
                {unitOptions.map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Minimum Stock</label>
              <input
                type="number"
                step="0.01"
                name="minimumStock"
                value={formData.minimumStock}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Reorder Level</label>
              <input
                type="number"
                step="0.01"
                name="reorderLevel"
                value={formData.reorderLevel}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Supplier Name</label>
            <input
              type="text"
              name="supplierName"
              value={formData.supplierName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Supplier Contact</label>
            <input
              type="text"
              name="supplierContact"
              value={formData.supplierContact}
              onChange={handleChange}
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
              Add Item
            </button>
          </div>
        </form>
      </Modal>

      {/* Restock Modal */}
      <Modal
        isOpen={showRestockModal}
        onClose={() => {
          setShowRestockModal(false);
          setRestockQuantity('');
          setSelectedItem(null);
        }}
        title={`Restock ${selectedItem?.ingredientName}`}
      >
        <form onSubmit={handleRestock} className="restock-form">
          <div className="current-stock">
            <p>Current Stock: <strong>{selectedItem?.quantity} {selectedItem?.unit}</strong></p>
          </div>

          <div className="form-group">
            <label>Add Quantity *</label>
            <input
              type="number"
              step="0.01"
              value={restockQuantity}
              onChange={(e) => setRestockQuantity(e.target.value)}
              placeholder={`Enter quantity in ${selectedItem?.unit}`}
              required
            />
          </div>

          {restockQuantity && (
            <div className="new-stock">
              <p>New Stock: <strong>
                {(parseFloat(selectedItem?.quantity || 0) + parseFloat(restockQuantity)).toFixed(2)} {selectedItem?.unit}
              </strong></p>
            </div>
          )}

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={() => {
              setShowRestockModal(false);
              setRestockQuantity('');
              setSelectedItem(null);
            }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Confirm Restock
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default InventoryPage;