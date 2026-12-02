import Icon from './Icon';
import SkeletonRow from './SkeletonRow';
import { formatDate, formatStudentId, getInitials } from '../utils/formatters';

/**
 * StudentTable — enterprise directory table + mobile card list.
 * Props: students[], totalCount, loading, apiError, hasActiveFilters,
 *        selectedId, onSelect(student), onEdit(student),
 *        onSoftDelete(student), onHardDelete(student),
 *        onRetry(), onClearFilters(), onOpenAdd()
 */
function StudentTable({
  students,
  totalCount,
  loading,
  apiError,
  hasActiveFilters,
  selectedId,
  onSelect,
  onEdit,
  onSoftDelete,
  onHardDelete,
  onRetry,
  onClearFilters,
  onOpenAdd,
}) {
  const renderEmptyOrError = () => {
    if (apiError) {
      return (
        <div className="state-panel">
          <div className="state-icon error">
            <Icon name="alert" size={20} />
          </div>
          <div className="state-title">Unable to reach student service</div>
          <div className="state-body">
            Check that the Spring Boot backend is running on localhost:8080 and try again.
          </div>
          <button type="button" className="btn btn-secondary" onClick={onRetry}>
            <Icon name="refresh" size={16} />
            <span>Retry connection</span>
          </button>
        </div>
      );
    }

    if (hasActiveFilters && totalCount > 0) {
      return (
        <div className="state-panel">
          <div className="state-icon">
            <Icon name="search" size={20} />
          </div>
          <div className="state-title">No matching records</div>
          <div className="state-body">
            No students match the current search query or program filter.
          </div>
          <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
            Clear filters
          </button>
        </div>
      );
    }

    return (
      <div className="state-panel">
        <div className="state-icon">
          <Icon name="ledger" size={20} />
        </div>
        <div className="state-title">No students enrolled</div>
        <div className="state-body">
          Add the first student record to begin managing the academic directory.
        </div>
        <button type="button" className="btn btn-primary" onClick={onOpenAdd}>
          <Icon name="plus" size={16} />
          <span>Add student</span>
        </button>
      </div>
    );
  };

  return (
    <div className="directory-surface">
      {/* Desktop & tablet table */}
      <div className="table-scroll">
        <table className="table">
          <thead>
            <tr>
              <th className="col-id">ID</th>
              <th>Student</th>
              <th>Email</th>
              <th>Program</th>
              <th className="col-date">Enrolled</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
            ) : students.length === 0 ? (
              <tr>
                <td colSpan={6} className="state-cell">
                  {renderEmptyOrError()}
                </td>
              </tr>
            ) : (
              students.map((s) => {
                const isSelected = selectedId === s.id;
                return (
                  <tr
                    key={s.id}
                    className={`student-row${isSelected ? ' selected' : ''}`}
                    onClick={() => onSelect(s)}
                  >
                    <td className="col-id">
                      <span className="ledger-tag">
                        <span className="ledger-dot" aria-hidden="true" />
                        <span>{formatStudentId(s.id)}</span>
                      </span>
                    </td>
                    <td>
                      <div className="student-identity">
                        <span className="avatar-chip" aria-hidden="true">
                          {getInitials(s.name)}
                        </span>
                        <span className="cell-name">{s.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="cell-email">{s.email}</span>
                    </td>
                    <td>
                      <span className="course-tag">{s.course}</span>
                    </td>
                    <td className="col-date">
                      <span className="cell-date">{formatDate(s.createdAt)}</span>
                    </td>
                    <td className="col-actions" onClick={(e) => e.stopPropagation()}>
                      <div className="cell-actions">
                        <button
                          type="button"
                          className="btn-icon"
                          title="View student details"
                          aria-label={`View details for ${s.name}`}
                          onClick={() => onSelect(s)}
                        >
                          <Icon name="eye" size={16} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon edit"
                          title="Edit student"
                          aria-label={`Edit ${s.name}`}
                          onClick={() => onEdit(s)}
                        >
                          <Icon name="edit" size={16} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon archive"
                          title="Archive student"
                          aria-label={`Archive ${s.name}`}
                          onClick={() => onSoftDelete(s)}
                        >
                          <Icon name="archive" size={16} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon delete"
                          title="Permanently delete student"
                          aria-label={`Permanently delete ${s.name}`}
                          onClick={() => onHardDelete(s)}
                        >
                          <Icon name="trash" size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile card list (< 640px) */}
      <div className="mobile-cards">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="mobile-card skeleton-card" aria-hidden="true">
              <div className="skeleton w-name" />
              <div className="skeleton w-email" />
              <div className="skeleton w-course" />
            </div>
          ))
        ) : students.length === 0 ? (
          renderEmptyOrError()
        ) : (
          students.map((s) => (
            <article
              key={s.id}
              className={`mobile-card${selectedId === s.id ? ' selected' : ''}`}
              onClick={() => onSelect(s)}
            >
              <div className="mobile-card-top">
                <div className="student-identity">
                  <span className="avatar-chip" aria-hidden="true">
                    {getInitials(s.name)}
                  </span>
                  <div>
                    <div className="cell-name">{s.name}</div>
                    <div className="cell-email">{s.email}</div>
                  </div>
                </div>
                <span className="ledger-tag">
                  <span className="ledger-dot" aria-hidden="true" />
                  <span>{formatStudentId(s.id)}</span>
                </span>
              </div>

              <div className="mobile-card-meta">
                <span className="course-tag">{s.course}</span>
                <span className="cell-date">Enrolled {formatDate(s.createdAt)}</span>
              </div>

              <div className="mobile-card-actions" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onSelect(s)}
                >
                  <Icon name="eye" size={16} />
                  <span>Details</span>
                </button>
                <button
                  type="button"
                  className="btn-icon edit"
                  aria-label={`Edit ${s.name}`}
                  onClick={() => onEdit(s)}
                >
                  <Icon name="edit" size={16} />
                </button>
                <button
                  type="button"
                  className="btn-icon archive"
                  aria-label={`Archive ${s.name}`}
                  onClick={() => onSoftDelete(s)}
                >
                  <Icon name="archive" size={16} />
                </button>
                <button
                  type="button"
                  className="btn-icon delete"
                  aria-label={`Delete ${s.name}`}
                  onClick={() => onHardDelete(s)}
                >
                  <Icon name="trash" size={16} />
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

export default StudentTable;
