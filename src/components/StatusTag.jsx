import React from 'react';

const StatusTag = ({ status }) => {
    const getStatusConfig = () => {
        switch (status) {
            case 'completed':
                return {
                    className: 'tag-status-completed',
                    icon: '✓',
                    label: 'Completed',
                };
            case 'pending':
                return {
                    className: 'tag-status-pending',
                    icon: '○',
                    label: 'Pending',
                };
            default:
                return {
                    className: 'tag-status-pending',
                    icon: '○',
                    label: 'Unknown',
                };
        }
    };

    const config = getStatusConfig();

    return (
        <span className={`tag ${config.className}`}>
            <span>{config.icon}</span>
            <span>{config.label}</span>
        </span>
    );
};

export default StatusTag;
