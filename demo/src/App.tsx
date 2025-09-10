import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from 'sessionize-auth'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'

// Mock user type
interface User {
    id: string;
    email: string;
    name: string;
    role: string;
}

function App() {
    return (
        <AuthProvider<User>
            config={{
                storageType: 'localStorage',
                redirectPath: '/login',
                returnToParam: 'returnTo'
            }}
        >
            <div className="container">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </div>
        </AuthProvider>
    )
}

export default App
