// Message block for empty lists (empty cart, no search results, …).
export function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="flex flex-col items-start gap-4 border-y border-line py-12 sm:items-center sm:text-center">
      {Icon && <Icon className="size-8 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />}
      <div className="max-w-md">
        <h2 className="text-2xl">{title}</h2>
        {children && <div className="mt-2 text-ink-soft">{children}</div>}
      </div>
      {action}
    </div>
  );
}
