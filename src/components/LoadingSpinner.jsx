import React from 'react';

const LoadingSpinner = ({ size = 'medium' }) => {
    const sizeMap = {
        small: '24px',
        medium: '40px',
        large: '60px',
    };

    return (
        <div className="loading-container">
            <div
                className="spinner"
                style={{
                    width: sizeMap[size],
                    height: sizeMap[size]
                }}
            />
        </div>
    );
};

export default LoadingSpinner;
