export default function AmbientGlow({ variant = 'a' }) {
  const blobs = variant === 'a'
    ? [{ cls: 'ox-drift-1', top: '-10%', left: '8%', size: 520 }, { cls: 'ox-drift-2', bottom: '-14%', right: '6%', size: 460 }]
    : [{ cls: 'ox-drift-2', top: '-16%', right: '14%', size: 500 }, { cls: 'ox-drift-1', bottom: '-12%', left: '10%', size: 420 }];
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {blobs.map((b, i) => (
        <span key={i} className={b.cls} style={{ position: 'absolute', top: b.top, bottom: b.bottom,
          left: b.left, right: b.right, width: b.size, height: b.size, borderRadius: '50%',
          background: 'radial-gradient(circle, var(--ox-teal-08), transparent 62%)', filter: 'blur(30px)' }} />
      ))}
    </div>
  );
}
