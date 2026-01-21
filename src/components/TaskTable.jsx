import React, { useState, useEffect } from 'react';
import StatusTag from './StatusTag';
import PriorityTag from './PriorityTag';
const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid var(--color-border)',
    paddingRight: '1rem', // Scrollbar compensation
};

const cellStyle = {
    padding: '1.25rem 1.5rem',
    color: 'var(--color-text)',
    display: 'flex',
    alignItems: 'center',
};

const headerStyle = {
    ...rowStyle,
    background: 'rgba(255, 255, 255, 0.05)',
    fontWeight: 600,
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--color-text-secondary)',
    borderBottom: '1px solid var(--color-border)',
};

const colWidths = {
    id: '80px',
    todo: '1fr', // Flex grow
    completed: '150px',
    userId: '100px',
    actions: '150px', // Increased strictly
};

const TaskRow = ({ task, onViewTask, onToggleStatus }) => {
    const [isChecked, setIsChecked] = useState(task.status === 'completed');
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        setIsChecked(task.status === 'completed');
    }, [task.status]);

    const handleCheckboxChange = (e) => {
        e.stopPropagation();
        if (isUpdating) return;

        const newChecked = !isChecked;
        setIsChecked(newChecked);
        setIsUpdating(true);

        setTimeout(() => {
            onToggleStatus(task.id, task.status);
            setIsUpdating(false);
        }, 1000);
    };

    return (
        <div style={{ ...rowStyle, cursor: 'pointer', opacity: isUpdating ? 0.7 : 1 }} onClick={() => onViewTask(task)}>
            <div style={{ ...cellStyle, width: colWidths.id, fontWeight: 600, color: 'var(--color-text-muted)' }}>
                {task.id}
            </div>
            <div style={{ ...cellStyle, flex: 1, fontWeight: 500 }}>
                {task.todo}
            </div>
            <div style={{ ...cellStyle, width: colWidths.completed }}>
                {task.completed ? 'True' : 'False'}
            </div>
            <div style={{ ...cellStyle, width: colWidths.userId }}>
                {task.userId}
            </div>
            <div style={{ ...cellStyle, width: colWidths.actions, justifyContent: 'center' }}>
                <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={handleCheckboxChange}
                    onClick={(e) => e.stopPropagation()}
                    disabled={isUpdating}
                    title={isChecked ? 'Mark as pending' : 'Mark as completed'}
                    style={{
                        cursor: isUpdating ? 'wait' : 'pointer',
                        width: '18px',
                        height: '18px',
                        marginRight: '0.5rem'
                    }}
                />
                <button
                    className="btn-icon"
                    onClick={(e) => {
                        e.stopPropagation();
                        onViewTask(task);
                    }}
                    title="View details"
                >
                    view details
                </button>
            </div>
        </div>
    );
};

const TaskTable = ({ tasks, onViewTask, onToggleStatus, isLoading }) => {
    if (isLoading) {
        return (
            <div className="table-container">
                <div className="loading-container">
                    <div className="spinner" />
                </div>
            </div>
        );
    }

    if (tasks.length === 0) {
        return (
            <div className="table-container">
                <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <div className="empty-state-text">No tasks found</div>
                    <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                        Add a new task to get started
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="table-container" style={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
            <div style={headerStyle}>
                <div style={{ padding: '1rem 1.5rem', width: colWidths.id }}>ID</div>
                <div style={{ padding: '1rem 1.5rem', flex: 1 }}>Todo</div>
                <div style={{ padding: '1rem 1.5rem', width: colWidths.completed }}>Completed</div>
                <div style={{ padding: '1rem 1.5rem', width: colWidths.userId }}>User ID</div>
                <div style={{ padding: '1rem 1.5rem', width: colWidths.actions, textAlign: 'center' }}>Actions</div>
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
                {tasks.map(task => (
                    <TaskRow
                        key={task.id}
                        task={task}
                        onViewTask={onViewTask}
                        onToggleStatus={onToggleStatus}
                    />
                ))}
            </div>
        </div>
    );
};

export default TaskTable;