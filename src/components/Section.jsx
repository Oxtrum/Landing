export default function Section({ id, children, style }) {
  return (
    <section id={id} style={{ padding: 'var(--section-pad-y) var(--gutter)', ...style }}>
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', width: '100%' }}>{children}</div>
    </section>
  );
}
