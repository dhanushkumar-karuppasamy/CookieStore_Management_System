import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Shield, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/ProfilePage.css';

const ProfilePage = () => {
  const { user } = useAuth();

  const getRoleBadgeColor = (role) => {
    const colors = {
      ROLE_ADMIN: '#e74c3c',
      ROLE_MANAGER: '#3498db',
      ROLE_HEAD_BAKER: '#9b59b6',
      ROLE_BAKER: '#f39c12',
      ROLE_INVENTORY_MANAGER: '#1abc9c',
      ROLE_SALES_ASSOCIATE: '#2ecc71',
      ROLE_CUSTOMER: '#95a5a6',
      ROLE_GUEST: '#bdc3c7'
    };
    return colors[role] || '#95a5a6';
  };

  return (
    <div className="profile-page">
      <motion.div
        className="profile-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="profile-header">
          <div className="profile-avatar">
            <User size={64} />
          </div>
          <h1>{user?.firstName} {user?.lastName}</h1>
          <p className="username">@{user?.username}</p>
        </div>

        <div className="profile-info">
          <motion.div
            className="info-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="info-icon">
              <Mail size={24} />
            </div>
            <div className="info-content">
              <label>Email Address</label>
              <p>{user?.email}</p>
            </div>
          </motion.div>

          <motion.div
            className="info-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="info-icon">
              <Phone size={24} />
            </div>
            <div className="info-content">
              <label>Phone Number</label>
              <p>{user?.phoneNumber || 'Not provided'}</p>
            </div>
          </motion.div>

          <motion.div
            className="info-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="info-icon">
              <Shield size={24} />
            </div>
            <div className="info-content">
              <label>Roles & Permissions</label>
              <div className="role-badges">
                {user?.roles?.map(role => (
                  <span
                    key={role}
                    className="role-badge"
                    style={{
                      backgroundColor: `${getRoleBadgeColor(role)}20`,
                      color: getRoleBadgeColor(role),
                      border: `1px solid ${getRoleBadgeColor(role)}`
                    }}
                  >
                    {role.replace('ROLE_', '').replace('_', ' ')}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="info-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="info-icon">
              <Calendar size={24} />
            </div>
            <div className="info-content">
              <label>Member Since</label>
              <p>{new Date().getFullYear()}</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="profile-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="stat-item">
            <h3>Active</h3>
            <p>Account Status</p>
          </div>
          <div className="stat-item">
            <h3>{user?.roles?.length || 0}</h3>
            <p>Assigned Roles</p>
          </div>
          <div className="stat-item">
            <h3>✓</h3>
            <p>Verified</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;