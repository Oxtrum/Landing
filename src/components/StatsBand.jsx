const stats = [
  ['< 24 h', 'Tiempo de respuesta'],
  ['100%', 'Del código es tuyo'],
  ['Semanal', 'Avances que puedes ver'],
  ['Incluido', 'Soporte post-entrega'],
];

export default function StatsBand() {
  return (
    <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--gutter)' }}>
      <div className="ox-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 'var(--sp-5)',
        padding: 'var(--sp-6) var(--sp-7)', borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-hairline)', background: 'var(--surface-glass)',
        backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}>
        {stats.map(([n, l], i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 6, textAlign: 'center',
            borderLeft: i === 0 ? 'none' : '1px solid var(--border-hairline)' }}>
            <span style={{ fontSize: 'var(--fs-h2)', fontWeight: 'var(--fw-bold)', letterSpacing: '-0.02em', color: 'var(--accent-bright)', lineHeight: 1 }}>{n}</span>
            <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-secondary)', letterSpacing: '0.01em' }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
