import Icon from './Icon';

/**
 * Sidebar — persistent collapsible desktop rail / mobile slide-over navigation.
 * Props: totalCount, courseEntries ([course, count][]), selectedCourse,
 *        onSelectCourse(course), onOpenAdd(), apiStatus ('connected'|'error'|'loading'),
 *        onRetry(), isOpen, isCollapsed, onClose(), onNavigate()
 */
function Sidebar({
  totalCount,
  courseEntries,
  selectedCourse,
  onSelectCourse,
  onOpenAdd,
  apiStatus,
  onRetry,
  isOpen,
  isCollapsed,
  onClose,
  onNavigate,
}) {
  const handleSelectCourse = (course) => {
    onSelectCourse(course);
    onNavigate();
  };

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onNavigate} aria-hidden="true" />}

      <aside
        className={`sidebar${isOpen ? ' open' : ''}${isCollapsed ? ' collapsed' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="sidebar-brand">
          <div className="brand-mark" aria-hidden="true">
            <Icon name="ledger" size={18} />
          </div>
          <div className="brand-text">
            <span className="brand-name">Student Registry</span>
            <span className="brand-meta">Academic Records</span>
          </div>
          <button
            type="button"
            className="btn-icon sidebar-close-btn"
            onClick={onClose}
            title="Collapse sidebar"
            aria-label="Collapse or close navigation"
          >
            <Icon name="x" size={16} />
          </button>
        </div>

        <div className="sidebar-action-wrap">
          <button
            type="button"
            className="btn btn-primary sidebar-cta"
            onClick={() => {
              onNavigate();
              onOpenAdd();
            }}
          >
            <Icon name="plus" size={16} />
            <span>Enroll student</span>
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <div className="nav-section-label">Directory</div>
            <button
              type="button"
              className={`nav-row${selectedCourse === '' ? ' active' : ''}`}
              onClick={() => handleSelectCourse('')}
            >
              <span className="nav-row-left">
                <Icon name="users" size={16} />
                <span>All students</span>
              </span>
              <span className="nav-count">{totalCount}</span>
            </button>
          </div>

          <div className="nav-section">
            <div className="nav-section-label">Programs</div>
            {courseEntries.length === 0 ? (
              <div className="nav-empty">No active programs</div>
            ) : (
              <div className="nav-list">
                {courseEntries.map(([course, count]) => (
                  <button
                    key={course}
                    type="button"
                    className={`nav-row${selectedCourse === course ? ' active' : ''}`}
                    onClick={() => handleSelectCourse(course)}
                    title={course}
                  >
                    <span className="nav-row-left">
                      <Icon name="layers" size={16} />
                      <span className="nav-row-label">{course}</span>
                    </span>
                    <span className="nav-count">{count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="status-row">
            <span className={`status-dot ${apiStatus}`} aria-hidden="true" />
            <div className="status-copy">
              <span className="status-title">
                {apiStatus === 'connected'
                  ? 'Registry connected'
                  : apiStatus === 'loading'
                    ? 'Connecting'
                    : 'Service unreachable'}
              </span>
              <span className="status-host">localhost:8080</span>
            </div>
            {apiStatus === 'error' && (
              <button type="button" className="status-retry" onClick={onRetry}>
                Retry
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
