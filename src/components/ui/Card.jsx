export default function Card({ title, subtitle, footer, children, className = '' }) {
  const classes = ['card', className].filter(Boolean).join(' ');

  return (
    <article className={classes}>
      {title || subtitle ? (
        <header className="card-header">
          {title ? <h3 className="card-title">{title}</h3> : null}
          {subtitle ? <p className="card-subtitle">{subtitle}</p> : null}
        </header>
      ) : null}

      <div className="card-body">{children}</div>

      {footer ? <footer className="card-footer">{footer}</footer> : null}
    </article>
  );
}
