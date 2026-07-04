import { useState } from 'react';

export default function Input({ label, as = 'input', id, style, wrapStyle, rows = 5, ...rest }) {
  const [focused, setFocused] = useState(false);
  const fieldId = id || (label ? `f-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const fieldStyle = {
    width: '100%', background: focused ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.03)',
    color: 'var(--text-primary)', fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-body)',
    lineHeight: 'var(--lh-snug)', padding: as === 'textarea' ? '14px 16px' : '0 16px',
    height: as === 'textarea' ? 'auto' : 52, minHeight: as === 'textarea' ? 120 : undefined,
    borderRadius: 'var(--radius-sm)',
    border: `1px solid ${focused ? 'var(--accent)' : 'var(--border-hairline-strong)'}`,
    boxShadow: focused ? 'var(--glow-focus)' : 'none', outline: 'none',
    resize: as === 'textarea' ? 'vertical' : undefined,
    transition: 'border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out), background var(--dur) var(--ease-out)',
    ...style,
  };
  const Field = as === 'textarea' ? 'textarea' : 'input';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, ...wrapStyle }}>
      {label && (
        <label htmlFor={fieldId} style={{ fontSize: 'var(--fs-caption)', fontWeight: 'var(--fw-medium)', letterSpacing: '0.02em', color: 'var(--text-secondary)' }}>
          {label}
        </label>
      )}
      <Field id={fieldId} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={fieldStyle} {...(as === 'textarea' ? { rows } : {})} {...rest} />
    </div>
  );
}
