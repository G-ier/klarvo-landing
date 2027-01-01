import { Link } from 'react-router-dom';
import { Arrow } from './ui.jsx';

/** Top block of every inner page: breadcrumb, h1, lede, actions and an optional visual. */
export default function PageHeader({ crumbs = [], tag, title, lede, aside, actions = true, children }) {
  return (
    <header className={`page-hero ${aside ? 'page-hero--split' : ''}`}>
      <span className="cross cross--tl" aria-hidden="true" />
      <span className="cross cross--tr" aria-hidden="true" />
      <div className="page-hero__copy">
        <nav className="crumbs mono" aria-label="Breadcrumb">
          <Link to="/">KLARVO</Link>
          {crumbs.map((c) => (
            <span key={c}>
              <span className="crumbs__sep" aria-hidden="true">/</span>
              {c.toUpperCase()}
            </span>
          ))}
        </nav>
        {tag && <span className="tag tag--accent mono page-hero__tag">{tag}</span>}
        <h1 className="page-hero__title">{title}</h1>
        {lede && <p className="page-hero__lede">{lede}</p>}
        {children}
        {actions && (
          <div className="page-hero__actions">
            <Link to="/contact" className="btn btn--solid">Request access <Arrow /></Link>
            <Link to="/contact" className="btn btn--bracket">Book a briefing</Link>
          </div>
        )}
      </div>
      {aside && <div className="page-hero__aside">{aside}</div>}
    </header>
  );
}
