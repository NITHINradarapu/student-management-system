/** Skeleton loader rows matching the 6-column table layout */
function SkeletonRow() {
  return (
    <tr className="skeleton-row" aria-hidden="true">
      <td><div className="skeleton w-id" /></td>
      <td><div className="skeleton w-name" /></td>
      <td><div className="skeleton w-email" /></td>
      <td><div className="skeleton w-course" /></td>
      <td><div className="skeleton w-date" /></td>
      <td>
        <div className="skeleton-actions">
          <div className="skeleton sq" />
          <div className="skeleton sq" />
          <div className="skeleton sq" />
          <div className="skeleton sq" />
        </div>
      </td>
    </tr>
  );
}

export default SkeletonRow;
