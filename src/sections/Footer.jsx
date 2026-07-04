import Logo from '../components/Logo.jsx';

const links = [['Servicios', '#servicios'], ['Proyecto', '#proyecto'], ['Proceso', '#proceso'], ['Contacto', '#contacto']];

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-hairline)', padding: 'var(--sp-8) var(--gutter)' }}>
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-6)', alignItems: 'center', justifyContent: 'space-between' }}>
        <Logo size={34} />
        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-5)' }}>
          {links.map(([t, h]) => (
            <a key={h} href={h} style={{ fontSize: 'var(--fs-small)', color: 'var(--text-secondary)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}>{t}</a>
          ))}
        </nav>
        <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-tertiary)' }}>
          © {new Date().getFullYear()} Oxtrum. Todos los derechos reservados.
        </span>
      </div>
    </footer>
  );
}
