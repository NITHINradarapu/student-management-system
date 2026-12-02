import { useEffect, useState } from 'react';
import Icon from './Icon';

const EMPTY = { name: '', email: '', course: '' };

/**
 * StudentModal — Add / Edit student form with client-side + inline server validation.
 * Mount with a key (e.g. student?.id ?? 'new') so initial state resets cleanly.
 */
function StudentModal({ student, courseOptions = [], serverError, onSave, onClose, saving }) {
  const isEdit = Boolean(student);
  const [form, setForm] = useState(() => (
    student
      ? { name: student.name, email: student.email, course: student.course }
      : EMPTY
  ));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && !saving) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, saving]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    else if (form.name.length > 100) next.name = 'Max 100 characters';

    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email';
    else if (form.email.length > 255) next.email = 'Max 255 characters';

    if (!form.course.trim()) next.course = 'Course is required';
    else if (form.course.length > 100) next.course = 'Max 100 characters';

    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSave({
      name: form.name.trim(),
      email: form.email.trim(),
      course: form.course.trim(),
    });
  };

  const isEmailServerError = Boolean(
    serverError && serverError.toLowerCase().includes('email')
  );
  const emailErrorMessage = errors.email || (isEmailServerError ? serverError : '');
  const generalServerError = serverError && !isEmailServerError ? serverError : '';

  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <div>
            <h2 className="modal-title" id="modal-title">
              {isEdit ? 'Edit student record' : 'Enroll new student'}
            </h2>
            <p className="modal-subtitle">
              {isEdit
                ? 'Update academic contact details and program assignment.'
                : 'Enter student details to create an active registry record.'}
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
          >
            <Icon name="x" size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {generalServerError && (
            <div className="form-banner-error" role="alert">
              <Icon name="alert" size={16} />
              <span>{generalServerError}</span>
            </div>
          )}

          <div className="form-group">
            <div className="form-label-row">
              <label className="form-label" htmlFor="name">Full name</label>
              <span className="form-counter">{form.name.length}/100</span>
            </div>
            <input
              id="name"
              name="name"
              type="text"
              maxLength={100}
              className={`form-input${errors.name ? ' error' : ''}`}
              placeholder="Alice Johnson"
              value={form.name}
              onChange={handleChange}
              autoFocus
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              maxLength={255}
              className={`form-input${emailErrorMessage ? ' error' : ''}`}
              placeholder="alice.johnson@university.edu"
              value={form.email}
              onChange={handleChange}
            />
            {emailErrorMessage && <p className="form-error">{emailErrorMessage}</p>}
          </div>

          <div className="form-group">
            <div className="form-label-row">
              <label className="form-label" htmlFor="course">Program / Course</label>
              <span className="form-counter">{form.course.length}/100</span>
            </div>
            <input
              id="course"
              name="course"
              type="text"
              maxLength={100}
              list="course-suggestions"
              className={`form-input${errors.course ? ' error' : ''}`}
              placeholder="Computer Science"
              value={form.course}
              onChange={handleChange}
            />
            {courseOptions.length > 0 && (
              <datalist id="course-suggestions">
                {courseOptions.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            )}
            {errors.course && <p className="form-error">{errors.course}</p>}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Icon name="check" size={16} />
              <span>
                {saving
                  ? 'Saving…'
                  : isEdit ? 'Save changes' : 'Create student'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentModal;
