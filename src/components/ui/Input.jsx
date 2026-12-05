import { useId } from 'react';

export default function Input({ label, id, className = '', ...props }) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={["input-group", className].filter(Boolean).join(' ')}>
      {label ? (
        <label className="input-label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}

      <input id={inputId} className="input" {...props} />
    </div>
  );
}
