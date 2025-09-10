import React from 'react'
import { useAuth } from 'sessionize-auth'

const Dashboard: React.FC = () => {
  const { account } = useAuth()

  return (
    <div className="card">
      <h1>📊 Dashboard</h1>
      <p>Welcome to your protected dashboard!</p>

      <div style={{ 
        background: '#e3f2fd', 
        padding: '1rem', 
        borderRadius: '8px', 
        marginBottom: '2rem' 
      }}>
        <h3>User Information</h3>
        <p><strong>ID:</strong> {account?.id}</p>
        <p><strong>Name:</strong> {account?.name}</p>
        <p><strong>Email:</strong> {account?.email}</p>
        <p><strong>Role:</strong> {account?.role}</p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <h3>🔒 Protected Content</h3>
          <p>
            This content is only accessible to authenticated users. 
            The session is managed automatically by Sessionize Auth.
          </p>
        </div>

        <div className="feature-card">
          <h3>⚡ Real-time Updates</h3>
          <p>
            Session state is synchronized across all components using 
            Zustand store for optimal performance.
          </p>
        </div>

        <div className="feature-card">
          <h3>🔄 Auto-refresh</h3>
          <p>
            Session data is automatically refreshed and validated 
            to ensure security and consistency.
          </p>
        </div>
      </div>

      <div style={{ 
        background: '#f8f9fa', 
        padding: '1rem', 
        borderRadius: '8px', 
        marginTop: '2rem' 
      }}>
        <h4>Session Details</h4>
        <pre style={{ 
          background: '#fff', 
          padding: '1rem', 
          borderRadius: '4px', 
          overflow: 'auto',
          fontSize: '0.875rem'
        }}>
          {JSON.stringify(account, null, 2)}
        </pre>
      </div>
    </div>
  )
}

export default Dashboard
