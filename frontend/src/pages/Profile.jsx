// pages/Profile.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './Profile.css';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: ''
    });
    const [userItems, setUserItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name,
                email: user.email
            });
            fetchUserItems();
        }
    }, [user]);

    const fetchUserItems = async () => {
        try {
            const res = await api.get(`/items/user/${user.id}`);
            setUserItems(res.data.items);
        } catch (error) {
            console.error('Error fetching items:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            await api.put('/users/profile', formData);
            setMessage('Profile updated successfully!');
            setEditing(false);
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
        }
    };

    const handleDeleteAccount = async () => {
        if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            try {
                await api.delete('/users/profile');
                logout();
                navigate('/');
            } catch (error) {
                setError('Failed to delete account');
            }
        }
    };

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="profile-container">
            <div className="profile-header">
                <h1>My Profile</h1>
            </div>

            {message && <div className="success-message">{message}</div>}
            {error && <div className="error-message">{error}</div>}

            <div className="profile-content">
                <div className="profile-card">
                    <h2>Profile Information</h2>

                    {!editing ? (
                        <div className="profile-info">
                            <div className="info-item">
                                <strong>Name:</strong>
                                <span>{user?.name}</span>
                            </div>
                            <div className="info-item">
                                <strong>Email:</strong>
                                <span>{user?.email}</span>
                            </div>
                            <div className="info-item">
                                <strong>Role:</strong>
                                <span>{user?.role}</span>
                            </div>
                            <div className="info-item">
                                <strong>Member Since:</strong>
                                <span>{new Date(user?.createdAt).toLocaleDateString()}</span>
                            </div>

                            <button onClick={() => setEditing(true)} className="btn-primary">
                                Edit Profile
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="profile-form">
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-buttons">
                                <button type="submit" className="btn-primary">
                                    Save Changes
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setEditing(false)}
                                    className="btn-secondary"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                <div className="profile-card">
                    <h2>My Items</h2>
                    <p className="stats">Total Items: {userItems.length}</p>

                    {userItems.length === 0 ? (
                        <p className="no-items">You haven't created any items yet.</p>
                    ) : (
                        <div className="items-list">
                            {userItems.slice(0, 5).map((item) => (
                                <div key={item._id} className="item-preview">
                                    <h4>{item.title}</h4>
                                    <p>${item.price} • {item.category}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="profile-card danger-zone">
                    <h2>Danger Zone</h2>
                    <p>Once you delete your account, there is no going back. Please be certain.</p>
                    <button onClick={handleDeleteAccount} className="btn-danger">
                        Delete Account
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;