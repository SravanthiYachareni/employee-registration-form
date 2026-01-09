import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Dashboard = () => {
    const [employee, setEmployee] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('/employees/me');
                setEmployee(response.data);
            } catch (err) {
                console.error("Failed to fetch data", err);
                // If unauthorized, redirect to login
                navigate('/login');
            }
        };

        fetchData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!employee) return <div className="container"><p>Loading...</p></div>;

    return (
        <div className="container">
            <div className="card dashboard">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2>Employee Dashboard</h2>
                    <button onClick={handleLogout} style={{ padding: '0.5rem 1rem', background: '#e74c3c' }}>Logout</button>
                </div>

                <div className="profile-details">
                    <div className="detail-row">
                        <span className="detail-label">Name:</span>
                        <span>{employee.firstName} {employee.lastName}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Email:</span>
                        <span>{employee.email}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Role:</span>
                        <span>{employee.role}</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Experience:</span>
                        <span>{employee.experience} years</span>
                    </div>
                    <div className="detail-row">
                        <span className="detail-label">Details:</span>
                        <span>{employee.details}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
