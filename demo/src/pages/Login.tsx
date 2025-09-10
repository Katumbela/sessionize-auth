import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from 'sessionize-auth'

interface User {
    id: string;
    email: string;
    name: string;
    role: string;
}

const Login: React.FC = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const { login, isAuthenticated } = useAuth<User>()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            const returnTo = searchParams.get('returnTo')
            navigate(returnTo || '/dashboard', { replace: true })
        }
    }, [isAuthenticated, navigate, searchParams])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate API call
        setTimeout(() => {
            // Mock user data
            const mockUser: User = {
                id: '1',
                email: email,
                name: email.split('@')[0],
                role: 'user'
            }

            const returnTo = searchParams.get('returnTo')
            login(mockUser, returnTo || undefined)
            setIsLoading(false)
        }, 1000)
    }

    const handleDemoLogin = () => {
        setEmail('demo@example.com')
        setPassword('password')
    }

    return (
        <div className="card" style={{ maxWidth: '400px', margin: '2rem auto' }}>
            <h2>Login</h2>
            <p>Enter your credentials to access the demo application.</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="Enter your email"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Enter your password"
                    />
                </div>

                <button
                    type="submit"
                    className="btn"
                    disabled={isLoading}
                    style={{ width: '100%' }}
                >
                    {isLoading ? 'Logging in...' : 'Login'}
                </button>
            </form>

            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                <p style={{ color: '#666', marginBottom: '1rem' }}>
                    Or try the demo with:
                </p>
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleDemoLogin}
                    style={{ width: '100%' }}
                >
                    Demo Login
                </button>
            </div>

            <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
                <h4>Demo Credentials:</h4>
                <p><strong>Email:</strong> demo@example.com</p>
                <p><strong>Password:</strong> password</p>
                <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>
                    This is a demo application. Any email/password combination will work.
                </p>
            </div>
        </div>
    )
}

export default Login
