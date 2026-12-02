const PATHS = {
  ledger: (
    <>
      <path d="M5 3.5h8.5a2 2 0 0 1 2 2v11H6.5A1.5 1.5 0 0 1 5 15V3.5Z" />
      <path d="M8.5 7.5h4M8.5 10.5h3" />
    </>
  ),
  users: (
    <>
      <path d="M13.5 16.5v-1.25a3 3 0 0 0-3-3h-5a3 3 0 0 0-3 3v1.25" />
      <circle cx="8" cy="6.25" r="2.75" />
      <path d="M16.5 16.5v-1.25a3 3 0 0 0-2-2.83" />
      <path d="M12.5 3.67a2.75 2.75 0 0 1 0 5.16" />
    </>
  ),
  layers: (
    <>
      <path d="m10 3 7 3.75L10 10.5 3 6.75 10 3Z" />
      <path d="m3 10.25 7 3.75 7-3.75" />
      <path d="m3 13.75 7 3.75 7-3.75" />
    </>
  ),
  search: (
    <>
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13.2 13.2 3.3 3.3" />
    </>
  ),
  refresh: (
    <>
      <path d="M16.25 4.5v4h-4" />
      <path d="M15.8 11.75A6.25 6.25 0 1 1 14 5.65l2.25 2.85" />
    </>
  ),
  plus: (
    <>
      <path d="M10 4.25v11.5M4.25 10h11.5" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 10s2.75-4.75 7.5-4.75S17.5 10 17.5 10s-2.75 4.75-7.5 4.75S2.5 10 2.5 10Z" />
      <circle cx="10" cy="10" r="2.25" />
    </>
  ),
  edit: (
    <>
      <path d="M11.75 4.25a1.75 1.75 0 0 1 2.48 2.48L6.5 14.46 3.25 15.25l.79-3.25 7.71-7.75Z" />
      <path d="m10.5 5.5 2.5 2.5" />
    </>
  ),
  archive: (
    <>
      <rect x="2.75" y="4" width="14.5" height="3.25" rx="0.75" />
      <path d="M4.25 7.25V15a1.25 1.25 0 0 0 1.25 1.25h9A1.25 1.25 0 0 0 15.75 15V7.25" />
      <path d="M8.25 10.75h3.5" />
    </>
  ),
  trash: (
    <>
      <path d="M3.75 5.5h12.5" />
      <path d="M7.5 5.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5" />
      <path d="M5.5 5.5v10a1.25 1.25 0 0 0 1.25 1.25h6.5A1.25 1.25 0 0 0 14.5 15.5v-10" />
      <path d="M8.5 8.75v4.5M11.5 8.75v4.5" />
    </>
  ),
  check: (
    <>
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </>
  ),
  x: (
    <>
      <path d="m5.25 5.25 9.5 9.5M14.75 5.25l-9.5 9.5" />
    </>
  ),
  info: (
    <>
      <circle cx="10" cy="10" r="6.75" />
      <path d="M10 9.25v4M10 6.75h.01" />
    </>
  ),
  alert: (
    <>
      <path d="M10 3.5 2.75 16.25h14.5L10 3.5Z" />
      <path d="M10 8.5v3.5M10 14.25h.01" />
    </>
  ),
  menu: (
    <>
      <path d="M3.5 5.75h13M3.5 10h13M3.5 14.25h13" />
    </>
  ),
  copy: (
    <>
      <rect x="7" y="7" width="9.5" height="9.5" rx="1.5" />
      <path d="M4.5 13H4a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 4 2.5h7.5A1.5 1.5 0 0 1 13 4v.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="10" cy="10" r="6.75" />
      <path d="M10 6.25V10l2.5 1.5" />
    </>
  ),
  mail: (
    <>
      <rect x="2.75" y="4.5" width="14.5" height="11" rx="1.5" />
      <path d="m3.5 5.5 6.5 5 6.5-5" />
    </>
  ),
};

/**
 * Consistent 1.5px-stroke SVG icon set.
 * Props: name, size (16 default), className
 */
function Icon({ name, size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {PATHS[name] ?? null}
    </svg>
  );
}

export default Icon;
