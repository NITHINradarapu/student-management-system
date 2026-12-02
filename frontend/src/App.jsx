import { useState, useEffect, useCallback, useMemo } from 'react';
import './App.css';

import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  softDelete,
  hardDelete,
} from './api/studentApi';

import Icon                from './components/Icon';
import Sidebar             from './components/Sidebar';
import StatsBar            from './components/StatsBar';
import StudentTable        from './components/StudentTable';
import StudentDetailDrawer from './components/StudentDetailDrawer';
import StudentModal        from './components/StudentModal';
import ConfirmDialog       from './components/ConfirmDialog';
import Toast               from './components/Toast';

let toastId = 0;

export default function App() {
  // ── Data state ────────────────────────────────────────────────────────────
  const [students, setStudents]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [apiError, setApiError]     = useState(false);

  // ── Filtering & sorting ───────────────────────────────────────────────────
  const [search, setSearch]                 = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [sortBy, setSortBy]                 = useState('newest');

  // ── Navigation & drawer state ─────────────────────────────────────────────
  const [sidebarOpen, setSidebarOpen]           = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [detailStudent, setDetailStudent]       = useState(null);
  const [detailLoading, setDetailLoading]   = useState(false);
  const [detailError, setDetailError]       = useState('');

  // ── Modal state ───────────────────────────────────────────────────────────
  const [showModal, setShowModal]           = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [saving, setSaving]                 = useState(false);
  const [modalServerError, setModalServerError] = useState('');

  // ── Confirm dialog state ──────────────────────────────────────────────────
  const [confirm, setConfirm]       = useState(null);
  const [confirming, setConfirming] = useState(false);

  // ── Toast state ───────────────────────────────────────────────────────────
  const [toasts, setToasts]         = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Load students ─────────────────────────────────────────────────────────
  const refreshStudents = useCallback(async () => {
    setLoading(true);
    setApiError(false);
    try {
      const { data } = await getAllStudents();
      setStudents(data);
    } catch {
      setApiError(true);
      addToast('Failed to load students. Check backend connection.', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    let cancelled = false;
    async function loadInitial() {
      try {
        const { data } = await getAllStudents();
        if (!cancelled) {
          setStudents(data);
          setApiError(false);
        }
      } catch {
        if (!cancelled) {
          setApiError(true);
          addToast('Failed to load students. Check backend connection.', 'error');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    loadInitial();
    return () => {
      cancelled = true;
    };
  }, [addToast]);

  // ── Course aggregations ───────────────────────────────────────────────────
  const courseEntries = useMemo(() => {
    const counts = new Map();
    for (const s of students) {
      const key = s.course?.trim();
      if (!key) continue;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [students]);

  const courseOptions = useMemo(
    () => courseEntries.map(([course]) => course).sort((a, b) => a.localeCompare(b)),
    [courseEntries]
  );

  // ── Filtered & sorted list ────────────────────────────────────────────────
  const visibleStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = students.filter((s) => {
      if (selectedCourse && s.course !== selectedCourse) return false;
      if (!query) return true;
      return (
        s.name.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query) ||
        s.course.toLowerCase().includes(query)
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'course-asc':
        sorted.sort((a, b) => a.course.localeCompare(b.course) || a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => {
          const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return timeB - timeA || (b.id ?? 0) - (a.id ?? 0);
        });
        break;
    }
    return sorted;
  }, [students, search, selectedCourse, sortBy]);

  const hasActiveFilters = Boolean(search.trim() || selectedCourse);
  const clearFilters = () => {
    setSearch('');
    setSelectedCourse('');
  };

  // ── Student detail drawer (GET /students/{id}) ────────────────────────────
  const openDetail = async (student) => {
    setDetailStudent(student);
    setDetailLoading(true);
    setDetailError('');
    try {
      const { data } = await getStudentById(student.id);
      setDetailStudent(data);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Could not refresh student record details.';
      setDetailError(msg);
    } finally {
      setDetailLoading(false);
    }
  };

  const closeDetail = useCallback(() => {
    setDetailStudent(null);
    setDetailError('');
  }, []);

  // ── Add / Edit modal ──────────────────────────────────────────────────────
  const openAdd = () => {
    setEditingStudent(null);
    setModalServerError('');
    setShowModal(true);
  };

  const openEdit = (student) => {
    setEditingStudent(student);
    setModalServerError('');
    setShowModal(true);
  };

  const closeModal = useCallback(() => {
    setShowModal(false);
    setEditingStudent(null);
    setModalServerError('');
  }, []);

  const handleSave = async (data) => {
    setSaving(true);
    setModalServerError('');
    try {
      if (editingStudent) {
        const { data: updated } = await updateStudent(editingStudent.id, data);
        addToast(`"${data.name}" updated`);
        if (detailStudent?.id === editingStudent.id) {
          setDetailStudent(updated);
        }
      } else {
        await createStudent(data);
        addToast(`"${data.name}" enrolled`);
      }
      closeModal();
      refreshStudents();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Unable to save student record.';
      setModalServerError(msg);
      addToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  // ── Archive / Delete confirmation ─────────────────────────────────────────
  const promptSoftDelete = (student) => setConfirm({ type: 'archive', student });
  const promptHardDelete = (student) => setConfirm({ type: 'delete', student });

  const closeConfirm = useCallback(() => {
    setConfirm(null);
  }, []);

  const handleConfirm = async () => {
    if (!confirm) return;
    setConfirming(true);
    const { type, student } = confirm;
    try {
      if (type === 'archive') {
        await softDelete(student.id);
        addToast(`"${student.name}" archived`, 'info');
      } else {
        await hardDelete(student.id);
        addToast(`"${student.name}" permanently deleted`, 'info');
      }
      if (detailStudent?.id === student.id) {
        closeDetail();
      }
      setConfirm(null);
      refreshStudents();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Action failed.';
      addToast(msg, 'error');
    } finally {
      setConfirming(false);
    }
  };

  const openSidebar = () => {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setSidebarCollapsed(false);
    } else {
      setSidebarOpen(true);
    }
  };

  const closeSidebar = () => {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setSidebarCollapsed(true);
    } else {
      setSidebarOpen(false);
    }
  };

  const apiStatus = loading ? 'loading' : apiError ? 'error' : 'connected';

  return (
    <div className="app-shell">
      <Sidebar
        totalCount={students.length}
        courseEntries={courseEntries}
        selectedCourse={selectedCourse}
        onSelectCourse={setSelectedCourse}
        onOpenAdd={openAdd}
        apiStatus={apiStatus}
        onRetry={refreshStudents}
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        onClose={closeSidebar}
        onNavigate={() => setSidebarOpen(false)}
      />

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className={`btn-icon mobile-menu-btn${sidebarCollapsed ? ' show-desktop' : ''}`}
              onClick={openSidebar}
              title="Open sidebar"
              aria-label="Open navigation menu"
            >
              <Icon name="menu" size={18} />
            </button>
            <div>
              <h1 className="page-title">
                {selectedCourse ? selectedCourse : 'Student Directory'}
              </h1>
              <p className="page-meta">
                {loading
                  ? 'Loading registry records…'
                  : `Showing ${visibleStudents.length} of ${students.length} active records`}
              </p>
            </div>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={refreshStudents}
              disabled={loading}
              aria-label="Refresh student list"
            >
              <Icon name="refresh" size={16} />
              <span className="btn-label-desktop">Refresh</span>
            </button>
            <button
              type="button"
              className="btn btn-primary"
              id="add-student-btn"
              onClick={openAdd}
            >
              <Icon name="plus" size={16} />
              <span>Add student</span>
            </button>
          </div>
        </header>

        <main className="workspace">
          <StatsBar
            students={students}
            courseEntries={courseEntries}
            loading={loading}
          />

          <section className="toolbar" aria-label="Search and filter controls">
            <div className="search-wrap">
              <span className="search-icon" aria-hidden="true">
                <Icon name="search" size={16} />
              </span>
              <input
                id="search-input"
                type="search"
                className="search-input"
                placeholder="Search by name, email, or course"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search students"
              />
              {search && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <Icon name="x" size={14} />
                </button>
              )}
            </div>

            <div className="toolbar-controls">
              <div className="select-wrap">
                <label className="sr-only" htmlFor="course-filter">Filter by program</label>
                <select
                  id="course-filter"
                  className="select-input"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                >
                  <option value="">All programs</option>
                  {courseOptions.map((course) => (
                    <option key={course} value={course}>{course}</option>
                  ))}
                </select>
              </div>

              <div className="select-wrap">
                <label className="sr-only" htmlFor="sort-select">Sort students</label>
                <select
                  id="sort-select"
                  className="select-input"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="newest">Newest first</option>
                  <option value="name-asc">Name (A–Z)</option>
                  <option value="name-desc">Name (Z–A)</option>
                  <option value="course-asc">Program (A–Z)</option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={clearFilters}
                >
                  Clear
                </button>
              )}
            </div>
          </section>

          <StudentTable
            students={visibleStudents}
            totalCount={students.length}
            loading={loading}
            apiError={apiError}
            hasActiveFilters={hasActiveFilters}
            selectedId={detailStudent?.id ?? null}
            onSelect={openDetail}
            onEdit={openEdit}
            onSoftDelete={promptSoftDelete}
            onHardDelete={promptHardDelete}
            onRetry={refreshStudents}
            onClearFilters={clearFilters}
            onOpenAdd={openAdd}
          />
        </main>
      </div>

      {detailStudent && (
        <StudentDetailDrawer
          student={detailStudent}
          loading={detailLoading}
          error={detailError}
          onClose={closeDetail}
          onEdit={openEdit}
          onSoftDelete={promptSoftDelete}
          onHardDelete={promptHardDelete}
        />
      )}

      {showModal && (
        <StudentModal
          key={editingStudent?.id ?? 'new'}
          student={editingStudent}
          courseOptions={courseOptions}
          serverError={modalServerError}
          onSave={handleSave}
          onClose={closeModal}
          saving={saving}
        />
      )}

      {confirm && (
        <ConfirmDialog
          type={confirm.type}
          student={confirm.student}
          onConfirm={handleConfirm}
          onCancel={closeConfirm}
          loading={confirming}
        />
      )}

      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
