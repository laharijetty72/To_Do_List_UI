import React, { useState, useEffect } from 'react';
import { validateTask } from '../utils/taskHelpers';

const AddTaskModal = ({ isOpen, onClose, onAdd }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isOpen) {
            setFormData({
                title: '',
                description: '',
                status: 'pending',
                priority: 'medium',
            });
            setErrors({});
        }
    }, [isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: null,
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validation = validateTask(formData);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        onAdd(formData);
        onClose();
    };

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

    if (!isOpen) return null;

    return (
        <div
            className="modal-overlay"
            onClick={handleOverlayClick}
            onKeyDown={handleKeyDown}
        >
            <div className="modal">
                <div className="modal-header">
                    <h2>Add New Task</h2>
                    <button className="modal-close" onClick={onClose}>
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label className="form-label required" htmlFor="task-title">
                                Title
                            </label>
                            <input
                                id="task-title"
                                type="text"
                                name="title"
                                className="form-input"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter task title"
                                autoFocus
                            />
                            {errors.title && (
                                <div className="form-error">{errors.title}</div>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="task-description">
                                Description
                            </label>
                            <textarea
                                id="task-description"
                                name="description"
                                className="form-textarea"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter task description (optional)"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label required" htmlFor="task-status">
                                Status
                            </label>
                            <select
                                id="task-status"
                                name="status"
                                className="form-select"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="pending">Pending</option>
                                <option value="completed">Completed</option>
                            </select>
                            {errors.status && (
                                <div className="form-error">{errors.status}</div>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="form-label required" htmlFor="task-priority">
                                Priority
                            </label>
                            <select
                                id="task-priority"
                                name="priority"
                                className="form-select"
                                value={formData.priority}
                                onChange={handleChange}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                            {errors.priority && (
                                <div className="form-error">{errors.priority}</div>
                            )}
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Add Task
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTaskModal;
