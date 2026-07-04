import { useRef, useState, useCallback, useEffect } from 'react';

function parseHSL(s) {
  const m = String(s).match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!m) return { h: 180, s: 80, l: 60 };
  return { h: parseFloat(m[1]), s: parseFloat(m[2]), l: parseFloat(m[3]) };
}

function buildBoxShadow(glowColor, intensity) {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const L = [
    [0,0,0,1,100,true],[0,0,1,0,60,true],[0,0,3,0,50,true],[0,0,6,0,40,true],
    [0,0,15,0,30,true],[0,0,25,2,20,true],[0,0,50,2,10,true],
    [0,0,1,0,60,false],[0,0,3,0,50,false],[0,0,6,0,40,false],
    [0,0,15,0,30,false],[0,0,25,2,20,false],[0,0,50,2,10,false],
  ];
  return L.map(([x, y, blur, spread, alpha, inset]) =>
    `${inset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px hsl(${base} / ${Math.min(alpha * intensity, 100)}%)`
  ).join(', ');
}

const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
const easeInCubic = (x) => x * x * x;

function animateValue({ start = 0, end = 100, duration = 1000, delay = 0, ease = easeOutCubic, onUpdate, onEnd }) {
  const t0 = performance.now() + delay;
  function tick() {
    const elapsed = performance.now() - t0;
    const t = Math.min(elapsed / duration, 1);
    onUpdate(start + (end - start) * ease(t));
    if (t < 1) requestAnimationFrame(tick);
    else if (onEnd) onEnd();
  }
  setTimeout(() => requestAnimationFrame(tick), delay);
}

const GP = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%'];
const CM = [0, 1, 2, 0, 1, 2, 1];

function buildMesh(colors) {
  const g = [];
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(CM[i], colors.length - 1)];
    g.push(`radial-gradient(at ${GP[i]}, ${c} 0px, transparent 50%)`);
  }
  g.push(`linear-gradient(${colors[0]} 0 100%)`);
  return g;
}

export default function BorderGlow({
  children, edgeSensitivity = 30, glowColor = '180 80 60', backgroundColor = '#15191F',
  borderRadius = 22, glowRadius = 40, glowIntensity = 1.0, coneSpread = 25, animated = false,
  colors = ['#3FE0DF', '#1CC6C6', '#0E7C7C'], fillOpacity = 0.5, style, ...rest
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorAngle, setCursorAngle] = useState(45);
  const [edgeProximity, setEdgeProximity] = useState(0);
  const [sweepActive, setSweepActive] = useState(false);

  const center = useCallback((el) => {
    const { width, height } = el.getBoundingClientRect();
    return [width / 2, height / 2];
  }, []);

  const getEdgePx = useCallback((el, x, y) => {
    const [cx, cy] = center(el);
    const dx = x - cx, dy = y - cy;
    let kx = Infinity, ky = Infinity;
    if (dx !== 0) kx = cx / Math.abs(dx);
    if (dy !== 0) ky = cy / Math.abs(dy);
    return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
  }, [center]);

  const getAngle = useCallback((el, x, y) => {
    const [cx, cy] = center(el);
    const dx = x - cx, dy = y - cy;
    if (dx === 0 && dy === 0) return 0;
    let deg = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (deg < 0) deg += 360;
    return deg;
  }, [center]);

  const onMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    setEdgeProximity(getEdgePx(card, x, y));
    setCursorAngle(getAngle(card, x, y));
  }, [getEdgePx, getAngle]);

  useEffect(() => {
    if (!animated) return;
    const a0 = 110, a1 = 465;
    setSweepActive(true);
    setCursorAngle(a0);
    animateValue({ duration: 500, onUpdate: (v) => setEdgeProximity(v / 100) });
    animateValue({ ease: easeInCubic, duration: 1500, end: 50, onUpdate: (v) => setCursorAngle((a1 - a0) * (v / 100) + a0) });
    animateValue({ ease: easeOutCubic, delay: 1500, duration: 2250, start: 50, end: 100, onUpdate: (v) => setCursorAngle((a1 - a0) * (v / 100) + a0) });
    animateValue({ ease: easeInCubic, delay: 2500, duration: 1500, start: 100, end: 0, onUpdate: (v) => setEdgeProximity(v / 100), onEnd: () => setSweepActive(false) });
  }, [animated]);

  const isVisible = isHovered || sweepActive;
  const borderOpacity = isVisible ? Math.max(0, (edgeProximity * 100 - (edgeSensitivity + 20)) / (100 - (edgeSensitivity + 20))) : 0;
  const glowOpacity = isVisible ? Math.max(0, (edgeProximity * 100 - edgeSensitivity) / (100 - edgeSensitivity)) : 0;
  const mesh = buildMesh(colors);
  const angleDeg = `${cursorAngle.toFixed(3)}deg`;
  const trans = isVisible ? 'opacity .25s ease-out' : 'opacity .75s ease-in-out';
  const fillMask = [
    'linear-gradient(to bottom, black, black)',
    'radial-gradient(ellipse at 50% 50%, black 40%, transparent 65%)',
    'radial-gradient(ellipse at 66% 66%, black 5%, transparent 40%)',
    'radial-gradient(ellipse at 33% 33%, black 5%, transparent 40%)',
    'radial-gradient(ellipse at 66% 33%, black 5%, transparent 40%)',
    'radial-gradient(ellipse at 33% 66%, black 5%, transparent 40%)',
    `conic-gradient(from ${angleDeg} at center, transparent 5%, black 15%, black 85%, transparent 95%)`,
  ].join(', ');

  return (
    <div ref={cardRef} onPointerMove={onMove} onPointerEnter={() => setIsHovered(true)} onPointerLeave={() => setIsHovered(false)}
      style={{ position: 'relative', display: 'grid', isolation: 'isolate', border: '1px solid rgba(242,242,242,.12)', background: backgroundColor, borderRadius: `${borderRadius}px`, transform: 'translate3d(0,0,0.01px)', boxShadow: 'var(--shadow-lift)', ...style }} {...rest}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', zIndex: -1, border: '1px solid transparent',
        background: [`linear-gradient(${backgroundColor} 0 100%) padding-box`, 'linear-gradient(rgb(255 255 255/0%) 0% 100%) border-box', ...mesh.map(g => `${g} border-box`)].join(', '),
        opacity: borderOpacity,
        WebkitMaskImage: `conic-gradient(from ${angleDeg} at center, black ${coneSpread}%, transparent ${coneSpread + 15}%, transparent ${100 - coneSpread - 15}%, black ${100 - coneSpread}%)`,
        maskImage: `conic-gradient(from ${angleDeg} at center, black ${coneSpread}%, transparent ${coneSpread + 15}%, transparent ${100 - coneSpread - 15}%, black ${100 - coneSpread}%)`,
        transition: trans }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', zIndex: -1, border: '1px solid transparent',
        background: mesh.map(g => `${g} padding-box`).join(', '),
        WebkitMaskImage: fillMask, maskImage: fillMask,
        WebkitMaskComposite: 'source-out, source-over, source-over, source-over, source-over, source-over',
        maskComposite: 'subtract, add, add, add, add, add',
        opacity: borderOpacity * fillOpacity, mixBlendMode: 'soft-light', transition: trans }} />
      <span style={{ position: 'absolute', inset: `${-glowRadius}px`, borderRadius: 'inherit', pointerEvents: 'none', zIndex: 1,
        WebkitMaskImage: `conic-gradient(from ${angleDeg} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,
        maskImage: `conic-gradient(from ${angleDeg} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,
        opacity: glowOpacity, mixBlendMode: 'plus-lighter', transition: trans }}>
        <span style={{ position: 'absolute', inset: `${glowRadius}px`, borderRadius: 'inherit', boxShadow: buildBoxShadow(glowColor, glowIntensity) }} />
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'auto', zIndex: 1, borderRadius: 'inherit' }}>{children}</div>
    </div>
  );
}
