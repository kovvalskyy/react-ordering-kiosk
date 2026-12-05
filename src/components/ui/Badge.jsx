export default function Badge({ children, active = false, onClick, className = '' }) {
  const classes = ['badge', active ? 'is-active' : '', className].filter(Boolean).join(' ');

  if (onClick) {
    return (
      <button type="button" className={classes} onClick={onClick}>
        {children}
      </button>
    );
  }

  return <span className={classes}>{children}</span>;
}
