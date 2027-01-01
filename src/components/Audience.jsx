import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const MARKDOWN_URL = '/llms.txt';
const VIEWS = [
  ['humans', 'FOR HUMANS'],
  ['agents', 'FOR AGENTS'],
];

/** Current view, kept in the URL (`/?view=agents`) so it can be linked. Humans is the default. */
export function useAudience() {
  const [params, setParams] = useSearchParams();
  const view = params.get('view') === 'agents' ? 'agents' : 'humans';
  const setView = (next) => {
    if (next === view) return;
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      if (next === 'agents') p.set('view', 'agents');
      else p.delete('view');
      return p;
    });
  };
  return [view, setView];
}

export function AudienceRail({ view, onChange }) {
  return (
    <div className="rail" role="group" aria-label="Site version">
      {VIEWS.map(([k, l]) => (
        <button key={k} className={`rail__btn ${view === k ? 'is-on' : ''}`} onClick={() => onChange(k)} aria-pressed={view === k}>
          <span className="rail__dot" />
          <span className="rail__txt">{l}</span>
        </button>
      ))}
    </div>
  );
}

/** The whole site as raw markdown, read from the same file agents can fetch directly. */
export function AgentsView() {
  const [text, setText] = useState('');
  const [failed, setFailed] = useState(false);
  const [copy, setCopy] = useState('Copy markdown');

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(MARKDOWN_URL, { signal: ctrl.signal })
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error(res.status))))
      .then(setText)
      .catch(() => {
        if (!ctrl.signal.aborted) setFailed(true);
      });
    return () => ctrl.abort();
  }, []);

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(text);
      setCopy('Copied');
    } catch {
      setCopy('Could not copy');
    }
    setTimeout(() => setCopy('Copy markdown'), 2000);
  }

  return (
    <div className="agents__doc">
      <h1 className="sr-only">Klarvo, markdown version for agents</h1>
      <div className="agents__bar">
        <a href={MARKDOWN_URL} className="link-accent mono">{MARKDOWN_URL}</a>
        <button className="btn btn--solid" onClick={copyAll} disabled={!text}>
          <span aria-live="polite">{copy}</span>
        </button>
      </div>
      {failed ? (
        <p className="agents__status mono" role="alert">Could not load the markdown. Reload the page to try again.</p>
      ) : (
        <pre className="agents__md mono" aria-busy={!text}>
          {text
            ? text.split('\n').map((line, i) => (
                <span key={i} className={/^#{1,6} /.test(line) ? 'agents__h' : undefined}>{line}{'\n'}</span>
              ))
            : 'Loading markdown…'}
        </pre>
      )}
    </div>
  );
}
