import { useEffect, useState } from 'react';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Klarvo` : 'Klarvo: AI mission planning for active debris removal';
  }, [title]);
}
import { CONTACT_EMAIL, FORM_ENDPOINT } from '../config.js';

export function LogoMark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M4 11V4h7M21 4h7v7M28 21v7h-7M11 28H4v-7" stroke="currentColor" strokeWidth="2.6" />
      <rect x="12.5" y="12.5" width="7" height="7" fill="var(--accent)" transform="rotate(45 16 16)" />
    </svg>
  );
}

export function Logo({ big = false }) {
  return (
    <span className={`logo ${big ? 'logo--big' : ''}`}>
      <LogoMark size={big ? 88 : 26} />
      <span className="logo__word">KLARVO</span>
    </span>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" fill="none" />
    </svg>
  );
}

export function IconFlag() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M7 1 13.5 12.5H.5Z" fill="var(--risk)" />
      <path d="M7 5v3.6M7 10v1" stroke="#0a0606" strokeWidth="1.6" />
    </svg>
  );
}
export function IconTick() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x=".7" y=".7" width="12.6" height="12.6" fill="none" stroke="var(--ok)" strokeWidth="1.3" />
      <path d="M3.6 7.2 6 9.6c1.4-2.6 2.8-4.3 4.6-5.8" fill="none" stroke="var(--ok)" strokeWidth="1.8" />
    </svg>
  );
}
export function IconScan() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M1 5V1h4M9 1h4v4M13 9v4H9M5 13H1V9" fill="none" stroke="var(--text)" strokeWidth="1.4" />
      <rect x="5.8" y="5.8" width="2.4" height="2.4" fill="var(--text)" />
    </svg>
  );
}
export function IconTarget() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <circle cx="7" cy="7" r="5.2" fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="2.2 1.8" />
      <rect x="5.3" y="5.3" width="3.4" height="3.4" fill="var(--accent)" transform="rotate(45 7 7)" />
    </svg>
  );
}

/** Framed section with grid-corner crosses, like a blueprint sheet. */
export function Section({ id, className = '', children, label }) {
  return (
    <section id={id} className={`section ${className}`}>
      <span className="cross cross--tl" aria-hidden="true" />
      <span className="cross cross--tr" aria-hidden="true" />
      {label && <div className="section__label mono">{label}</div>}
      {children}
    </section>
  );
}

export function Eyebrow({ pre, hi, post }) {
  return (
    <p className="eyebrow">
      {pre && <span>{pre} </span>}
      <span className="hl">{hi}</span>
      {post && <span> {post}</span>}
    </p>
  );
}

export function Typewriter({ words, className = '' }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let ms = del ? 28 : 62;
    if (!del && n === word.length) ms = 2200;
    if (del && n === 0) ms = 300;
    const id = setTimeout(() => {
      if (!del && n === word.length) setDel(true);
      else if (del && n === 0) {
        setDel(false);
        setI((v) => v + 1);
      } else setN((v) => v + (del ? -1 : 1));
    }, ms);
    return () => clearTimeout(id);
  }, [n, del, i, words]);

  const word = words[i % words.length];
  return (
    <span className={className}>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true">{word.slice(0, n)}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

export function EmailForm({ source = 'hero', cta = 'Request access' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  async function submit(e) {
    e.preventDefault();
    if (!email) return;
    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent('Klarvo early access');
      const body = encodeURIComponent(`Please add ${email} to the Klarvo early access list.\n\nSource: ${source}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setStatus('mail');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, source }),
      });
      setStatus(res.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  }

  const msg = {
    done: '✓ Request logged. We will be in touch.',
    mail: `Your mail app should open. If not, write to ${CONTACT_EMAIL}.`,
    error: `Could not send. Write to ${CONTACT_EMAIL}.`,
  }[status];

  return (
    <form className="email-form" onSubmit={submit}>
      <label className="sr-only" htmlFor={`email-${source}`}>Work email</label>
      <span className="email-form__prompt mono" aria-hidden="true">&gt;_</span>
      <input
        id={`email-${source}`}
        type="email"
        required
        placeholder="operator@agency.space"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
      />
      <button className="btn btn--solid" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : cta} <Arrow />
      </button>
      {msg && <p className={`email-form__msg mono ${status === 'error' ? 'is-error' : ''}`} role="status">{msg}</p>}
    </form>
  );
}

/** Adds .in to [data-reveal] elements when they scroll into view. */
export function useReveal(key) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
