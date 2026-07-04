import Logo from '../components/Logo.jsx';
import Button from '../components/Button.jsx';

const links = [['Servicios', '#servicios'], ['Proyecto', '#proyecto'], ['Proceso', '#proceso'], ['Contacto', '#contacto']];

export default function Nav() {
  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 50, backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', background: 'rgba(5,8,15,.65)', borderBottom: '1px solid var(--border-hairline)' }}>
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', height: 72, padding: '0 var(--gutter)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#top"><Logo size={34} /></a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-6)' }}>
          <div className="ox-navlinks" style={{ display: 'flex', gap: 'var(--sp-6)' }}>
            {links.map(([t, h]) => (
              <a key={h} href={h} style={{ fontSize: 'var(--fs-small)', color: 'var(--text-secondary)', transition: 'color var(--dur) var(--ease-out)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}>{t}</a>
            ))}
          </div>
          <Button variant="primary" size="sm" href="#contacto">Cotización gratis</Button>
        </nav>
      </div>
    </div>
  );
}
