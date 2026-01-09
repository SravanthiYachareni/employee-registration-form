import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

const Register = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        role: '',
        experience: '',
        details: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await api.post('/auth/register', formData);
            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <div className="card" style={{ maxWidth: '500px' }}>
                <h2>Register Employee</h2>
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>First Name</label>
                        <input name="firstName" value={formData.firstName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Last Name</label>
                        <input name="lastName" value={formData.lastName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Role</label>
                        <input name="role" value={formData.role} onChange={handleChange} placeholder="e.g. Developer" required />
                    </div>
                    <div className="form-group">
                        <label>Experience (Years)</label>
                        <input type="number" step="0.1" name="experience" value={formData.experience} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Details</label>
                        <textarea name="details" value={formData.details} onChange={handleChange} rows="3"></textarea>
                    </div>
                    <button type="submit">Register</button>
                    <Link to="/login" className="link">Already have an account? Login</Link>
                </form>
            </div>
        </div>
    );
};

export default Register;
