// Joins class names and skips falsy values:
// cx('btn', isActive && 'btn-active') → 'btn btn-active' or 'btn'
export function cx(...classNames) {
  return classNames.filter(Boolean).join(' ');
}
