// components/Loading.jsx
import './Loading.css';

const Loading = ({ size = 'medium', text = 'Loading...' }) => {
    const sizeClass = `spinner-${size}`;

    return (
        <div className="loading-container">
            <div className={`spinner ${sizeClass}`}>
                <div className="spinner-circle"></div>
                <div className="spinner-circle"></div>
                <div className="spinner-circle"></div>
            </div>
            {text && <p className="loading-text">{text}</p>}
        </div>
    );
};

// Skeleton loader for cards
export const SkeletonCard = () => {
    return (
        <div className="skeleton-card">
            <div className="skeleton skeleton-title"></div>
            <div className="skeleton skeleton-text"></div>
            <div className="skeleton skeleton-text short"></div>
            <div className="skeleton skeleton-button"></div>
        </div>
    );
};

// Full page loader
export const FullPageLoader = () => {
    return (
        <div className="fullpage-loader">
            <Loading size="large" text="Loading your data..." />
        </div>
    );
};

export default Loading;