// pages/Home.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="home">
            <section className="hero">
                <div className="hero-content">
                    <h1>Welcome to MyApp</h1>
                    <p className="hero-subtitle">
                        A modern full-stack application built with MERN stack
                    </p>
                    <p className="hero-description">
                        Manage your items efficiently with our intuitive dashboard.
                        Create, read, update, and delete items with ease.
                    </p>

                    <div className="hero-buttons">
                        {isAuthenticated ? (
                            <Link to="/dashboard" className="btn-primary btn-large">
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link to="/register" className="btn-primary btn-large">
                                    Get Started
                                </Link>
                                <Link to="/login" className="btn-secondary btn-large">
                                    Login
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </section>

            <section className="features">
                <h2>Features</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🔐</div>
                        <h3>Secure Authentication</h3>
                        <p>JWT-based authentication system to keep your data safe</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">📝</div>
                        <h3>Item Management</h3>
                        <p>Create, edit, and delete items with full CRUD operations</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🎨</div>
                        <h3>Modern UI</h3>
                        <p>Clean and responsive design that works on all devices</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h3>Fast Performance</h3>
                        <p>Built with React and Node.js for optimal speed</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🗂️</div>
                        <h3>Organized Data</h3>
                        <p>Categorize and filter items efficiently</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🔄</div>
                        <h3>Real-time Updates</h3>
                        <p>See changes instantly across your dashboard</p>
                    </div>
                </div>
            </section>

            <section className="tech-stack">
                <h2>Built With</h2>
                <div className="tech-list">
                    <div className="tech-item">
                        <strong>MongoDB</strong>
                        <span>Database</span>
                    </div>
                    <div className="tech-item">
                        <strong>Express.js</strong>
                        <span>Backend Framework</span>
                    </div>
                    <div className="tech-item">
                        <strong>React</strong>
                        <span>Frontend Library</span>
                    </div>
                    <div className="tech-item">
                        <strong>Node.js</strong>
                        <span>Runtime Environment</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;