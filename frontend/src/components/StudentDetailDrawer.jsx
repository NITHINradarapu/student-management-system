import { useEffect, useState } from 'react';
import Icon from './Icon';
import { formatDateTime, formatStudentId, getInitials } from '../utils/formatters';

/**
 * StudentDetailDrawer — slide-over record inspector backed by GET /students/{id}.
 * Props: student (latest fetched/selected object), loading, error,
 *        onClose(), onEdit(student), onSoftDelete(student), onHardDelete(student)
 */
function StudentDetailDrawer({
  student,
  loading,
  error,
  onClose,
  onEdit,
  onSoftDelete,
  onHardDelete,
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleCopyEmail = async () => {
    if (!student?.email || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(student.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access denied silently ignored
    }
  };

  return (
    <div
      className="drawer-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-student-name"
      >
        <div className="drawer-header">
          <div className="drawer-header-meta">
            <span className="ledger-tag">
              <span className="ledger-dot" aria-hidden="true" />
              <span>{formatStudentId(student?.id)}</span>
            </span>
            <span className="status-pill">Active record</span>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close student details"
          >
            <Icon name="x" size={16} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-profile">
            <div className="drawer-avatar" aria-hidden="true">
              {getInitials(student?.name)}
            </div>
            <div>
              <h2 className="drawer-title" id="drawer-student-name">
                {student?.name || 'Student Record'}
              </h2>
              <p className="drawer-subtitle">{student?.course || '—'}</p>
            </div>
          </div>

          {error && (
            <div className="drawer-alert" role="status">
              <Icon name="alert" size={16} />
              <span>{error}</span>
            </div>
          )}

          <dl className="detail-list">
            <div className="detail-item">
              <dt className="detail-label">Email address</dt>
              <dd className="detail-value detail-value-row">
                <span className="detail-email">{student?.email || '—'}</span>
                {student?.email && (
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                    aria-label="Copy email address"
                  >
                    <Icon name={copied ? 'check' : 'copy'} size={14} />
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
              </dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Enrolled program</dt>
              <dd className="detail-value">
                <span className="course-tag">{student?.course || '—'}</span>
              </dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Registry ID</dt>
              <dd className="detail-value mono">{formatStudentId(student?.id)}</dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Created at</dt>
              <dd className="detail-value mono">
                {loading && !student?.createdAt ? 'Refreshing…' : formatDateTime(student?.createdAt)}
              </dd>
            </div>

            <div className="detail-item">
              <dt className="detail-label">Last updated</dt>
              <dd className="detail-value mono">
                {loading && !student?.updatedAt ? 'Refreshing…' : formatDateTime(student?.updatedAt)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="drawer-footer">
          <button
            type="button"
            className="btn btn-primary drawer-edit-btn"
            onClick={() => onEdit(student)}
          >
            <Icon name="edit" size={16} />
            <span>Edit record</span>
          </button>
          <div className="drawer-secondary-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onSoftDelete(student)}
            >
              <Icon name="archive" size={16} />
              <span>Archive</span>
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onHardDelete(student)}
            >
              <Icon name="trash" size={16} />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default StudentDetailDrawer;
