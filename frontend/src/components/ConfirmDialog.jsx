import { useEffect } from 'react';
import Icon from './Icon';
import { formatStudentId } from '../utils/formatters';

/**
 * ConfirmDialog — confirmation modal for soft-delete (archive) or permanent delete.
 * Props: type ('archive'|'delete'), student, onConfirm(), onCancel(), loading
 */
function ConfirmDialog({ type, student, onConfirm, onCancel, loading }) {
  const isDelete = type === 'delete';

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && !loading) onCancel();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onCancel, loading]);

  const title = isDelete ? 'Permanently delete student' : 'Archive student record';
  const body = isDelete
    ? 'This removes the record from the MySQL database permanently and cannot be undone.'
    : 'This moves the student out of the active directory while preserving their record in the database.';

  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget && !loading) onCancel();
      }}
    >
      <div
        className="modal modal-sm"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        <div className="confirm-header">
          <div className={`confirm-icon ${isDelete ? 'danger' : 'warning'}`}>
            <Icon name={isDelete ? 'trash' : 'archive'} size={18} />
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onCancel}
            disabled={loading}
            aria-label="Close confirmation dialog"
          >
            <Icon name="x" size={16} />
          </button>
        </div>

        <h2 className="confirm-title" id="confirm-title">{title}</h2>
        <p className="confirm-body">{body}</p>

        {student && (
          <div className="confirm-summary">
            <div className="confirm-summary-top">
              <span className="confirm-student-name">{student.name}</span>
              <span className="ledger-tag">{formatStudentId(student.id)}</span>
            </div>
            <div className="confirm-student-meta">
              {student.email} · {student.course}
            </div>
          </div>
        )}

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`btn ${isDelete ? 'btn-danger-solid' : 'btn-warning'}`}
            onClick={onConfirm}
            disabled={loading}
          >
            <Icon name={isDelete ? 'trash' : 'archive'} size={16} />
            <span>
              {loading
                ? 'Processing…'
                : isDelete ? 'Delete permanently' : 'Archive record'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
