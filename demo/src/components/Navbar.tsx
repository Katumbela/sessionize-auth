import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from 'sessionize-auth'

const Navbar: React.FC = () => {
  const { account, isAuthenticated, closeSession } = useAuth()

  return (
    <nav className="nav">
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        {isAuthenticated && (
          <>
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link to="/profile">Profile</Link>
            </li>
          </>
        )}
        <li className="user-info">
          {isAuthenticated ? (
            <>
              <span className="status authenticated">
                Logged in as {account?.name || account?.email}
              </span>
              <button className="btn btn-danger" onClick={closeSession}>
                Logout
              </button>
            </>
          ) : (
            <>
              <span className="status unauthenticated">
                Not authenticated
              </span>
              <Link to="/login" className="btn">
                Login
              </Link>
            </>
          )}
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
