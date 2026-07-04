export default function DeviceFrame({ src, alt = '', url = 'atrevida.fit', children, glow = true, style, ...rest }) {
  return (
    <div style={style} {...rest}>
      <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'var(--bg-well)',
        border: '1px solid var(--border-hairline-strong)',
        boxShadow: glow ? 'var(--glow-rest), var(--shadow-lift)' : 'var(--shadow-lift)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', height: 44,
          background: 'rgba(7,27,49,.7)', borderBottom: '1px solid var(--border-hairline)' }}>
          <span style={{ display: 'flex', gap: 7, flex: 'none' }}>
            {['#28324a', '#28324a', '#28324a'].map((c, i) => (
              <span key={i} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
            ))}
          </span>
          <span style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: 26, maxWidth: 320, margin: '0 auto', padding: '0 14px',
            borderRadius: 'var(--radius-pill)', background: 'rgba(242,242,242,.04)',
            border: '1px solid var(--border-hairline)', color: 'var(--text-secondary)',
            fontSize: 'var(--fs-caption)', letterSpacing: '0.02em' }}>{url}</span>
          <span style={{ width: 40, flex: 'none' }} />
        </div>
        <div style={{ position: 'relative', background: 'var(--surface-card)', aspectRatio: '16/10' }}>
          {src ? <img src={src} alt={alt} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} /> : children}
        </div>
      </div>
    </div>
  );
}
