import { useId } from 'react';

export function TextField({ label, hint, type = 'text', ...inputProps }) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        aria-describedby={hintId}
        className="h-11 rounded-md border border-line-strong bg-surface px-3 text-base text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className="text-xs text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
