import React, { useEffect } from 'react';

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  type?: 'success' | 'error' | 'info';
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: (id: string) => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 3600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toast.id]);

  const type = toast.type ?? 'success';
  const icon = type === 'error' ? 'error' : type === 'info' ? 'info' : 'task_alt';

  return (
    <div className="xn-toast" role="status">
      <span className={`xn-toast-icon is-${type}`}>
        <span className="material-symbols-outlined">{icon}</span>
      </span>
      <div className="xn-toast-body">
        <div className="xn-toast-title">{toast.title}</div>
        <div className="xn-toast-desc">{toast.description}</div>
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="xn-toast-close"
        aria-label="بستن اعلان"
      >
        <span className="material-symbols-outlined">close</span>
      </button>
    </div>
  );
};

export const Toast: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;
  // Cap the stack to the two newest toasts so rapid demo navigation never buries the page.
  const visible = toasts.slice(-2);

  return (
    <div className="xn-toast-stack" dir="rtl">
      {visible.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};
