import React from 'react';
import StatusTag from './StatusTag';
import PriorityTag from './PriorityTag';

const TaskDetailModal = ({ isOpen, task, onClose, onDelete, onUpdate }) => {
    const [isEditing, setIsEditing] = React.useState(false);
    const [editedTask, setEditedTask] = React.useState(null);

    React.useEffect(() => {
        if (task) {
            setEditedTask({ ...task });
            setIsEditing(false); // Reset edit mode when task changes
        }
    }, [task]);

    if (!isOpen || !task) return null;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            onClose();
        }
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            onDelete(task.id);
            onClose();
        }
    };

    const handleSave = () => {
        onUpdate(task.id, editedTask);
        setIsEditing(false);
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <div
            className="modal-overlay"
            onClick={handleOverlayClick}
            onKeyDown={handleKeyDown}
        >
            <div className="modal">
                <div className="modal-header">
                    <h2>{isEditing ? 'Edit Task' : 'Task Details'}</h2>
                    <button className="modal-close" onClick={onClose}>
                        ×
                    </button>
                </div>

                <div className="modal-body">
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--color-text-muted)',
                            marginBottom: '0.5rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                        }}>
                            ID
                        </div>
                        <div style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            color: 'var(--color-primary-light)',
                        }}>
                            #{task.id}
                        </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--color-text-muted)',
                            marginBottom: '0.5rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                        }}>
                            Todo
                        </div>
                        {isEditing ? (
                            <input
                                type="text"
                                className="form-input"
                                value={editedTask.todo}
                                onChange={(e) => setEditedTask({ ...editedTask, todo: e.target.value })}
                                style={{ width: '100%', padding: '0.5rem' }}
                            />
                        ) : (
                            <div style={{ fontSize: '1.125rem', fontWeight: '600' }}>
                                {task.todo}
                            </div>
                        )}
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--color-text-muted)',
                            marginBottom: '0.5rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                        }}>
                            Status
                        </div>
                        {isEditing ? (
                            <select
                                className="form-select"
                                value={editedTask.completed ? 'true' : 'false'}
                                onChange={(e) => setEditedTask({ ...editedTask, completed: e.target.value === 'true' })}
                                style={{ width: '100%', padding: '0.5rem' }}
                            >
                                <option value="false">Pending (False)</option>
                                <option value="true">Completed (True)</option>
                            </select>
                        ) : (
                            <div style={{ fontSize: '1rem' }}>
                                {task.completed ? 'Completed' : 'Pending'}
                            </div>
                        )}
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--color-text-muted)',
                            marginBottom: '0.5rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                        }}>
                            User ID
                        </div>
                        {isEditing ? (
                            <input
                                type="number"
                                className="form-input"
                                value={editedTask.userId}
                                onChange={(e) => setEditedTask({ ...editedTask, userId: parseInt(e.target.value) || 0 })}
                                style={{ width: '100%', padding: '0.5rem' }}
                            />
                        ) : (
                            <div style={{ fontSize: '1rem' }}>
                                {task.userId}
                            </div>
                        )}
                    </div>
                </div>

                <div className="modal-footer">
                    {isEditing ? (
                        <>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setIsEditing(false)}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={handleSave}
                            >
                                Save Changes
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleDelete}
                                style={{
                                    background: 'var(--color-danger-bg)',
                                    color: 'var(--color-danger-light)',
                                    border: '1px solid var(--color-danger)',
                                    marginRight: 'auto'
                                }}
                            >
                                Delete
                            </button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => setIsEditing(true)}
                            >
                                Edit
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={onClose}>
                                Close
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskDetailModal;
