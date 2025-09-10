import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from 'sessionize-auth'

const Home: React.FC = () => {
  const { isAuthenticated, account } = useAuth()

  return (
    <div className="card">
      <h1>🚀 Sessionize Auth Demo</h1>
      <p>
        Welcome to the demo application showcasing the new Sessionize Auth v2.0 features!
      </p>

      {isAuthenticated ? (
        <div>
          <h2>Welcome back, {account?.name || account?.email}!</h2>
          <p>You are successfully authenticated. Try accessing the protected routes:</p>
          <div style={{ marginTop: '1rem' }}>
            <Link to="/dashboard" className="btn">
              Go to Dashboard
            </Link>
            <Link to="/profile" className="btn btn-secondary">
              View Profile
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <h2>Get Started</h2>
          <p>Please log in to access the protected features of this demo.</p>
          <Link to="/login" className="btn">
            Login Now
          </Link>
        </div>
      )}

      <div className="feature-grid">
        <div className="feature-card">
          <h3>🔐 Enhanced Security</h3>
          <p>
            Multiple storage options including localStorage, sessionStorage, cookies, 
            Redis, and database stores for maximum flexibility.
          </p>
        </div>

        <div className="feature-card">
          <h3>⚡ Return-to Functionality</h3>
          <p>
            Automatic redirection to the original page after login, with configurable 
            return-to parameters and smart session management.
          </p>
        </div>

        <div className="feature-card">
          <h3>🎯 Framework Adapters</h3>
          <p>
            Dedicated adapters for React, Next.js, and Angular with optimized 
            performance and developer experience.
          </p>
        </div>

        <div className="feature-card">
          <h3>🛠️ Backend SDK</h3>
          <p>
            Node.js middleware and validators for server-side session validation 
            with Express, Fastify, and other frameworks.
          </p>
        </div>

        <div className="feature-card">
          <h3>📱 TypeScript First</h3>
          <p>
            Full TypeScript support with strong typing, better IntelliSense, 
            and improved developer experience.
          </p>
        </div>

        <div className="feature-card">
          <h3>🔄 Pluggable Architecture</h3>
          <p>
            Modular design allowing you to swap storage backends, validators, 
            and adapters based on your specific needs.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
