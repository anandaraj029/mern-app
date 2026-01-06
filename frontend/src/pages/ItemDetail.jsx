// pages/ItemDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './ItemDetail.css';

const ItemDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        inStock: true
    });
    const [error, setError] = useState('');

    useEffect(() => {
        fetchItem();
    }, [id]);

    const fetchItem = async () => {
        try {
            const res = await api.get(`/items/${id}`);
            setItem(res.data.item);
            setFormData({
                title: res.data.item.title,
                description: res.data.item.description,
                price: res.data.item.price,
                category: res.data.item.category,
                inStock: res.data.item.inStock
            });
        } catch (error) {
            setError('Item not found');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({
            ...formData,
            [e.target.name]: value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/items/${id}`, formData);
            setEditing(false);
            fetchItem();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to update item');
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await api.delete(`/items/${id}`);
                navigate('/dashboard');
            } catch (error) {
                setError('Failed to delete item');
            }
        }
    };

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (error && !item) {
        return (
            <div className="error-container">
                <h2>{error}</h2>
                <button onClick={() => navigate('/dashboard')} className="btn-primary">
                    Back to Dashboard
                </button>
            </div>
        );
    }

    const isOwner = user?.id === item?.user?._id;

    return (
        <div className="item-detail-container">
            <button onClick={() => navigate('/dashboard')} className="back-button">
                ← Back to Dashboard
            </button>

            {error && <div className="error-message">{error}</div>}

            {!editing ? (
                <div className="item-detail-card">
                    <div className="item-header">
                        <h1>{item.title}</h1>
                        <span className={`status-badge ${item.inStock ? 'in-stock' : 'out-stock'}`}>
                            {item.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                    </div>

                    <div className="item-meta">
                        <span className="category-badge">{item.category}</span>
                        <span className="price">${item.price}</span>
                    </div>

                    <div className="item-description">
                        <h3>Description</h3>
                        <p>{item.description}</p>
                    </div>

                    <div className="item-info">
                        <div className="info-row">
                            <strong>Created by:</strong>
                            <span>{item.user?.name}</span>
                        </div>
                        <div className="info-row">
                            <strong>Created at:</strong>
                            <span>{new Date(item.createdAt).toLocaleString()}</span>
                        </div>
                        <div className="info-row">
                            <strong>Last updated:</strong>
                            <span>{new Date(item.updatedAt).toLocaleString()}</span>
                        </div>
                    </div>

                    {isOwner && (
                        <div className="item-actions">
                            <button onClick={() => setEditing(true)} className="btn-primary">
                                Edit Item
                            </button>
                            <button onClick={handleDelete} className="btn-danger">
                                Delete Item
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div className="item-edit-card">
                    <h2>Edit Item</h2>
                    <form onSubmit={handleUpdate}>
                        <div className="form-group">
                            <label htmlFor="title">Title</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="5"
                                required
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="price">Price</label>
                                <input
                                    type="number"
                                    id="price"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    min="0"
                                    step="0.01"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="category">Category</label>
                                <select
                                    id="category"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                >
                                    <option value="electronics">Electronics</option>
                                    <option value="clothing">Clothing</option>
                                    <option value="books">Books</option>
                                    <option value="home">Home</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    name="inStock"
                                    checked={formData.inStock}
                                    onChange={handleChange}
                                />
                                In Stock
                            </label>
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
                </div>
            )}
        </div>
    );
};

export default ItemDetail;