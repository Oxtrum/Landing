const PATHS = {
  mobile: <><rect x="7" y="2.5" width="10" height="19" rx="2.2"/><line x1="10.5" y1="18.4" x2="13.5" y2="18.4"/></>,
  web: <><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><line x1="2.5" y1="8.6" x2="21.5" y2="8.6"/><polyline points="9.5 12 7.5 14 9.5 16"/><polyline points="14.5 12 16.5 14 14.5 16"/></>,
  system: <><rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/><line x1="10" y1="6.5" x2="14" y2="6.5"/><line x1="6.5" y1="10" x2="6.5" y2="14"/></>,
  support: <><path d="M12 2.6 20 7.1v9.8L12 21.4 4 16.9V7.1Z"/><polyline points="8.5 12 11 14.5 15.8 9.6"/></>,
  requirements: <><path d="M6 3.2h8.5L19 7.6V20.8H6Z"/><polyline points="14 3.2 14 8 18.8 8"/><line x1="9" y1="12.5" x2="16" y2="12.5"/><line x1="9" y1="16" x2="14" y2="16"/></>,
  design: <><polygon points="12 3 21 19 3 19"/><circle cx="12" cy="14.5" r="2.2"/></>,
  develop: <><polyline points="8.5 8 4 12 8.5 16"/><polyline points="15.5 8 20 12 15.5 16"/><line x1="13.4" y1="6.5" x2="10.6" y2="17.5"/></>,
  delivery: <><path d="M3.5 8 12 3.5 20.5 8v8L12 20.5 3.5 16Z"/><polyline points="3.5 8 12 12.5 20.5 8"/><line x1="12" y1="12.5" x2="12" y2="20.5"/></>,
  arrow: <polyline points="5 12 19 12 14 7 M19 12 14 17"/>,
  arrowUp: <><line x1="12" y1="20" x2="12" y2="5"/><polyline points="6.5 10.5 12 5 17.5 10.5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="4 7 12 13 20 7"/></>,
  phone: <path d="M6 3.5h4l1.6 4-2.2 1.6a11 11 0 0 0 5 5l1.6-2.2 4 1.6v4a1.6 1.6 0 0 1-1.7 1.6C11.4 24 3 15.6 3 6.2A1.6 1.6 0 0 1 4.6 4.5"/>,
  chevronRight: <polyline points="9 5 16 12 9 19"/>,
  close: <><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></>,
  check: <polyline points="5 12.5 10 17.5 19 6.5"/>,
  external: <><path d="M14 4h6v6"/><line x1="20" y1="4" x2="11" y2="13"/><path d="M18 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V8a1.5 1.5 0 0 1 1.5-1.5H11"/></>,
};

export default function Icon({ name, size = 24, strokeWidth = 1.5, color = 'currentColor', style, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color}
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      style={{ display: 'block', flex: 'none', ...style }} aria-hidden="true" {...rest}>
      {PATHS[name] || null}
    </svg>
  );
}
