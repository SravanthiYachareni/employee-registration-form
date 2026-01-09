import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const authHeader = window.btoa(email + ':' + password);

        try {
            // First try to hit the login endpoint with credentials
            const response = await api.get('/auth/login', {
                headers: {
                    Authorization: 'Basic ' + authHeader
                }
            });

            // If success, store user and authdata
            localStorage.setItem('user', JSON.stringify({
                ...response.data,
                authdata: authHeader
            }));

            navigate('/dashboard');
        } catch (err) {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h2>Login</h2>
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Login</button>
                    <Link to="/register" className="link">Don't have an account? Register</Link>
                </form>
            </div>
        </div>
    );
};

export default Login;
