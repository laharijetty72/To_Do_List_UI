import React from 'react';

const PriorityTag = ({ priority }) => {
    const getPriorityConfig = () => {
        switch (priority) {
            case 'low':
                return {
                    className: 'tag-priority-low',
                    icon: '▼',
                    label: 'Low',
                };
            case 'medium':
                return {
                    className: 'tag-priority-medium',
                    icon: '■',
                    label: 'Medium',
                };
            case 'high':
                return {
                    className: 'tag-priority-high',
                    icon: '▲',
                    label: 'High',
                };
            default:
                return {
                    className: 'tag-priority-low',
                    icon: '▼',
                    label: 'Unknown',
                };
        }
    };

    const config = getPriorityConfig();

    return (
        <span className={`tag ${config.className}`}>
            <span>{config.icon}</span>
            <span>{config.label}</span>
        </span>
    );
};

export default PriorityTag;
