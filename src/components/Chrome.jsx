import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Arrow, Logo } from './ui.jsx';
import { lockScroll, scrollToTarget } from '../smooth.js';

const SOLUTIONS = [
  {
    to: '/eye',
    name: 'Klarvo Eye',
    tag: 'DECIDE',
    status: 'v0.3 preview',
    desc: 'AI mission planning for debris removal: which series of objects to remove, in which order, within your mission constraints.',
    points: ['Removal sequencing', 'Mission constraints', 'Digital twin'],
  },
  {
    to: '/catalog',
    name: 'Klarvo Catalog',
    tag: 'KNOW',
    status: 'early access',
    desc: 'The removal-candidate catalog of LEO: every derelict indexed and scored by Klarvo.',
    points: ['Derelict index', 'Criticality Δq', 'Density context'],
  },
];

const LINKS = [
  ['How it works', '/how-it-works'],
  ['Study case', '/study'],
  ['Operators', '/operators'],
];

function SolutionMark({ tag }) {
  return (
    <span className="sol-mark mono" aria-hidden="true">
      {tag === 'DECIDE' ? (
        <svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2.5 2" /><rect x="7" y="7" width="4" height="4" fill="currentColor" transform="rotate(45 9 9)" /></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 18 18"><path d="M2 4h14M2 9h14M2 14h9" stroke="currentColor" strokeWidth="1.6" /></svg>
      )}
    </span>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false); // mobile sheet
  const [drop, setDrop] = useState(false); // desktop solutions dropdown
  const [scrolled, setScrolled] = useState(false);
  const [sheetTop, setSheetTop] = useState(0);
  const navRef = useRef(null);
  const hoverT = useRef(0);
  const { pathname } = useLocation();
  const onSolution = pathname === '/eye' || pathname === '/catalog';

  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [pathname]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // close on Escape / outside click / resize to desktop
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') {
        setDrop(false);
        setOpen(false);
      }
    };
    const click = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setDrop(false);
    };
    const resize = () => {
      if (window.innerWidth > 1040) setOpen(false);
    };
    document.addEventListener('keydown', key);
    document.addEventListener('pointerdown', click);
    window.addEventListener('resize', resize);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('pointerdown', click);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // lock page scroll while the mobile sheet is open
  useEffect(() => {
    if (!open) return undefined;
    setSheetTop(navRef.current.getBoundingClientRect().bottom);
    lockScroll(true);
    return () => lockScroll(false);
  }, [open]);

  const close = () => {
    setOpen(false);
    setDrop(false);
  };
  const enter = () => {
    clearTimeout(hoverT.current);
    setDrop(true);
  };
  const leave = () => {
    clearTimeout(hoverT.current);
    hoverT.current = setTimeout(() => setDrop(false), 160);
  };

  return (
    <header ref={navRef} className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner">
        <Link to="/" className="nav__logo" aria-label="Klarvo home" onClick={close}>
          <Logo />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          <div className="nav__drop" onMouseEnter={enter} onMouseLeave={leave}>
            <button
              className={`nav__link nav__trigger ${drop ? 'is-on' : ''} ${onSolution ? 'is-active' : ''}`}
              aria-expanded={drop}
              aria-controls="solutions-menu"
              onClick={() => setDrop((v) => !v)}
            >
              <span className="plus" aria-hidden="true" /> Solutions
            </button>
            <div id="solutions-menu" className={`mega ${drop ? 'is-open' : ''}`} role="menu">
              <div className="mega__grid">
                {SOLUTIONS.map((x) => (
                  <Link key={x.to} to={x.to} className="mega__item" role="menuitem" onClick={close}>
                    <span className="mega__top">
                      <SolutionMark tag={x.tag} />
                      <span className="mega__tag mono">{x.tag}</span>
                      <span className="mega__status mono">{x.status}</span>
                    </span>
                    <span className="mega__name">{x.name} <Arrow /></span>
                    <span className="mega__desc">{x.desc}</span>
                    <span className="mega__points mono">
                      {x.points.map((p) => <span key={p}>{p}</span>)}
                    </span>
                  </Link>
                ))}
                <Link to="/study" className="mega__promo" role="menuitem" onClick={close}>
                  <span className="mono mega__tag">STUDY CASE</span>
                  <span className="mega__promo-v">In evaluation</span>
                  <span className="mono mega__promo-d">Multi-target removal case · out shortly</span>
                  <span className="link-accent">What it covers <Arrow /></span>
                </Link>
              </div>
            </div>
          </div>
          {LINKS.map(([l, h]) => (
            <NavLink key={h} to={h} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`} onClick={close}>
              {l}
            </NavLink>
          ))}
        </nav>

        <div className="nav__cta">
          <Link to="/contact" className="btn btn--bracket" onClick={close}>Book a briefing</Link>
          <Link to="/contact" className="btn btn--solid" onClick={close}>Request access</Link>
        </div>

        <button
          className="nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`sheet ${open ? 'is-open' : ''}`}
        data-lenis-prevent
        style={{ top: sheetTop }}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="sheet__body">
          <p className="sheet__label mono">SOLUTIONS</p>
          {SOLUTIONS.map((x, i) => (
            <Link key={x.to} to={x.to} className="sheet__sol" onClick={close} style={{ '--i': i }}>
              <SolutionMark tag={x.tag} />
              <span>
                <span className="sheet__name">{x.name}</span>
                <span className="sheet__desc">{x.desc}</span>
              </span>
              <Arrow />
            </Link>
          ))}
          <p className="sheet__label mono">EXPLORE</p>
          {LINKS.map(([l, h], i) => (
            <Link key={h} to={h} className="sheet__link" onClick={close} style={{ '--i': i + 2 }}>
              {l} <Arrow />
            </Link>
          ))}
        </div>
        <div className="sheet__cta">
          <Link to="/contact" className="btn btn--bracket" onClick={close}>Book a briefing</Link>
          <Link to="/contact" className="btn btn--solid" onClick={close}>Request access</Link>
        </div>
      </div>
    </header>
  );
}

const FOOT = [
  ['Solutions', [['Klarvo Eye', '/eye'], ['Klarvo Catalog', '/catalog'], ['Adaptive planning', '/eye#adaptive']]],
  ['Research', [['Study case', '/study'], ['How it works', '/how-it-works'], ['Verification log', '/how-it-works#verify'], ['Capabilities', '/how-it-works#capabilities']]],
  ['Company', [['Mission', '/#problem'], ['Development stages', '/#stages'], ['Operators', '/operators'], ['Contact', '/contact']]],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <Logo big />
          <p className="footer__tag">AI mission planning for active debris removal.</p>
        </div>
        <div className="footer__cta">
          <Link to="/contact" className="btn btn--bracket btn--lg">Contact us</Link>
        </div>
      </div>
      <div className="footer__cols">
        {FOOT.map(([title, links]) => (
          <div key={title} className="footer__col">
            <p className="footer__head mono">{title}</p>
            <ul>
              {links.map(([l, h]) => (
                <li key={l}>
                  <Link to={h}><span className="footer__hook" aria-hidden="true">↳</span> {l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="footer__col footer__col--status">
          <p className="footer__head mono">System status</p>
          <ul className="status-list mono">
            <li><span className="dot dot--ok" /> Klarvo Eye · v0.3 preview</li>
            <li><span className="dot dot--ok" /> Klarvo Catalog · early access</li>
            <li><span className="dot dot--warn" /> Flight heritage · none yet</li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom mono">
        <span>© 2027 Klarvo</span>
        <span>Orbit visualisation is illustrative. Altitudes exaggerated. Object IDs are not real designations.</span>
        <a href="#" onClick={(e) => { e.preventDefault(); scrollToTarget(0); }}>Back to top ↑</a>
      </div>
    </footer>
  );
}
