import React from 'react'
import { useAuth } from 'sessionize-auth'

const Profile: React.FC = () => {
  const { account, logout } = useAuth()

  return (
    <div className="card">
      <h1>👤 Profile</h1>
      <p>Manage your account settings and preferences.</p>

      <div style={{ 
        background: '#fff3cd', 
        padding: '1rem', 
        borderRadius: '8px', 
        marginBottom: '2rem',
        border: '1px solid #ffeaa7'
      }}>
        <h3>⚠️ Demo Notice</h3>
        <p>
          This is a demonstration of the Sessionize Auth library. 
          In a real application, this would be your actual profile page 
          with editable user information.
        </p>
      </div>

      <div style={{ 
        background: '#f8f9fa', 
        padding: '1.5rem', 
        borderRadius: '8px', 
        marginBottom: '2rem' 
      }}>
        <h3>Account Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label><strong>User ID:</strong></label>
            <p>{account?.id}</p>
          </div>
          <div>
            <label><strong>Email Address:</strong></label>
            <p>{account?.email}</p>
          </div>
          <div>
            <label><strong>Display Name:</strong></label>
            <p>{account?.name}</p>
          </div>
          <div>
            <label><strong>Role:</strong></label>
            <p>{account?.role}</p>
          </div>
        </div>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <h3>🔐 Security Settings</h3>
          <p>
            Manage your password, two-factor authentication, 
            and other security preferences.
          </p>
          <button className="btn btn-secondary" style={{ marginTop: '1rem' }}>
            Change Password
          </button>
        </div>

        <div className="feature-card">
          <h3>📧 Notifications</h3>
          <p>
            Configure email notifications, alerts, and 
            communication preferences.
          </p>
          <button className="btn btn-secondary" style={{ marginTop: '1rem' }}>
            Manage Notifications
          </button>
        </div>

        <div className="feature-card">
          <h3>🌐 Privacy</h3>
          <p>
            Control your privacy settings, data sharing 
            preferences, and account visibility.
          </p>
          <button className="btn btn-secondary" style={{ marginTop: '1rem' }}>
            Privacy Settings
          </button>
        </div>
      </div>

      <div style={{ 
        background: '#f8d7da', 
        padding: '1rem', 
        borderRadius: '8px', 
        marginTop: '2rem',
        border: '1px solid #f5c6cb'
      }}>
        <h4>Danger Zone</h4>
        <p>Permanently delete your account or sign out from all devices.</p>
        <button className="btn btn-danger" onClick={logout}>
          Sign Out
        </button>
      </div>
    </div>
  )
}

export default Profile
