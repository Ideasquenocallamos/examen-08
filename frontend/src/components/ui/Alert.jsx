const variants = {
  error:   'bg-red-50 border-red-300 text-red-800',
  success: 'bg-emerald-50 border-emerald-300 text-emerald-800',
  info:    'bg-blue-50 border-blue-300 text-blue-800',
  warning: 'bg-amber-50 border-amber-300 text-amber-800',
};

const icons = {
  error:   '✕',
  success: '✓',
  info:    'ℹ',
  warning: '⚠',
};

export default function Alert({ variant = 'error', message, onClose }) {
  if (!message) return null;
  return (
    <div className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${variants[variant]}`} role="alert">
      <span className="mt-0.5 shrink-0 font-bold">{icons[variant]}</span>
      <span className="flex-1">{message}</span>
      {onClose && (
        <button onClick={onClose} className="shrink-0 opacity-60 hover:opacity-100 transition-opacity" aria-label="Cerrar">
          ✕
        </button>
      )}
    </div>
  );
}
