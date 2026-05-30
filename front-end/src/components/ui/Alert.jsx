const styles = {
  idle: 'border-slate-200 bg-white text-slate-700',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  error: 'border-rose-200 bg-rose-50 text-rose-900',
};

const icons = {
  idle: 'bi-info-circle',
  success: 'bi-check-circle',
  error: 'bi-exclamation-circle',
};

export function Alert({ status }) {
  return (
    <div className={`flex items-center gap-3 rounded-md border px-4 py-3 ${styles[status.type]}`}>
      <i className={`bi ${icons[status.type]}`} aria-hidden="true" />
      <p className="text-sm font-medium">{status.message}</p>
    </div>
  );
}
