import { useEffect, useRef, useState, useCallback } from 'react';
import Icon from './Icon';

const ICON_MAP = {
  success: 'check',
  error: 'alert',
  info: 'info',
};

/**
 * Toast — enterprise notification stack with pause-on-hover and exit transition.
 * Props: toasts[], removeToast(id)
 */
function Toast({ toasts, removeToast }) {
  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onClose={() => removeToast(t.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }) {
  const [exiting, setExiting] = useState(false);
  const timerRef = useRef(null);
  const exitTimerRef = useRef(null);

  const triggerClose = useCallback(() => {
    setExiting(true);
    exitTimerRef.current = setTimeout(onClose, 180);
  }, [onClose]);

  const startTimer = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(triggerClose, 4000);
  }, [triggerClose]);

  useEffect(() => {
    timerRef.current = setTimeout(triggerClose, 4000);
    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(exitTimerRef.current);
    };
  }, [triggerClose]);

  const iconName = ICON_MAP[toast.type] || 'info';

  return (
    <div
      className={`toast ${toast.type}${exiting ? ' exiting' : ''}`}
      role="alert"
      onMouseEnter={() => clearTimeout(timerRef.current)}
      onMouseLeave={startTimer}
    >
      <span className="toast-icon">
        <Icon name={iconName} size={16} />
      </span>
      <span className="toast-msg">{toast.message}</span>
      <button
        type="button"
        className="toast-close"
        onClick={triggerClose}
        aria-label="Dismiss notification"
      >
        <Icon name="x" size={14} />
      </button>
    </div>
  );
}

export default Toast;
