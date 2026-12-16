export default function EmptyState({ icon = 'inventory_2', title, message, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <span className="material-symbols-outlined text-[64px] text-outline mb-4">{icon}</span>
      <h2 className="text-xl font-bold text-primary mb-2">{title}</h2>
      {message && <p className="text-on-surface-variant mb-6 max-w-md">{message}</p>}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-6 py-2.5 rounded bg-secondary text-on-secondary font-semibold hover:opacity-90 transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
