import { useMemo, useState } from 'react';

/**
 * StatsBar — compact enterprise metrics + program distribution bar.
 * Props: students[], courseEntries ([course, count][]), loading
 */
function StatsBar({ students, courseEntries, loading }) {
  const total = students.length;
  const programCount = courseEntries.length;
  const [mountedAt] = useState(() => Date.now());

  const recentCount = useMemo(() => {
    const cutoff = mountedAt - 30 * 24 * 60 * 60 * 1000;
    return students.filter((s) => {
      if (!s.createdAt) return false;
      const t = new Date(s.createdAt).getTime();
      return !Number.isNaN(t) && t >= cutoff;
    }).length;
  }, [students, mountedAt]);

  const topPrograms = courseEntries.slice(0, 3);
  const topSum = topPrograms.reduce((acc, [, count]) => acc + count, 0);
  const otherCount = Math.max(0, total - topSum);

  return (
    <section className="stats-grid" aria-label="Registry summary">
      <div className="stat-card">
        <div className="stat-label">Active students</div>
        <div className="stat-value">{loading ? '—' : total}</div>
        <div className="stat-meta">Enrolled in registry</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Active programs</div>
        <div className="stat-value">{loading ? '—' : programCount}</div>
        <div className="stat-meta">Distinct courses</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Added last 30 days</div>
        <div className="stat-value">{loading ? '—' : recentCount}</div>
        <div className="stat-meta">Recent enrollments</div>
      </div>

      <div className="stat-card stat-card-wide">
        <div className="stat-wide-header">
          <span className="stat-label">Program distribution</span>
          <span className="stat-meta-mono">
            {total > 0 ? `${programCount} total` : 'No data'}
          </span>
        </div>

        {total === 0 ? (
          <div className="dist-empty">Enroll students to view program share</div>
        ) : (
          <>
            <div className="dist-bar" role="img" aria-label="Student enrollment distribution across programs">
              {topPrograms.map(([course, count], idx) => (
                <div
                  key={course}
                  className={`dist-segment seg-${idx}`}
                  style={{ width: `${(count / total) * 100}%` }}
                  title={`${course}: ${count}`}
                />
              ))}
              {otherCount > 0 && (
                <div
                  className="dist-segment seg-other"
                  style={{ width: `${(otherCount / total) * 100}%` }}
                  title={`Other programs: ${otherCount}`}
                />
              )}
            </div>

            <div className="dist-legend">
              {topPrograms.map(([course, count], idx) => (
                <div key={course} className="dist-legend-item">
                  <span className={`dist-swatch seg-${idx}`} aria-hidden="true" />
                  <span className="dist-name">{course}</span>
                  <span className="dist-count">{count}</span>
                </div>
              ))}
              {otherCount > 0 && (
                <div className="dist-legend-item">
                  <span className="dist-swatch seg-other" aria-hidden="true" />
                  <span className="dist-name">Other</span>
                  <span className="dist-count">{otherCount}</span>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default StatsBar;
