function LogoMark({ size = 40 }) {
  return (
    <img src="/logo.png" alt="Oxtrum" width={size} height={size}
      style={{ display: 'block', flex: 'none', width: size, height: size, objectFit: 'contain' }} />
  );
}

export default function Logo({ size = 40, wordmark = true, color = 'var(--text-primary)', style, ...rest }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, lineHeight: 1, ...style }} {...rest}>
      <LogoMark size={size} />
      {wordmark && (
        <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-semibold)', fontSize: size * 0.5, letterSpacing: '-0.01em', color }}>
          Oxtrum
        </span>
      )}
    </span>
  );
}
