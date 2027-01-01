import { useCallback, useEffect, useRef, useState } from 'react';
import OrbitGlobe from './OrbitGlobe.jsx';
import { Arrow, EmailForm, IconFlag, IconScan, IconTarget, IconTick, Typewriter } from './ui.jsx';

const WORDS = ['planned by AI.', 'in the right order.', 'simulated first.'];

function clock(d) {
  return d.toISOString().slice(11, 19);
}

export default function Hero() {
  const [mode, setMode] = useState('observe');
  const [auto, setAuto] = useState(true);
  const [log, setLog] = useState([]);
  const [stats, setStats] = useState({ inView: 0, flagged: 0, scanning: 0, targets: 0 });
  const [now, setNow] = useState(() => new Date());
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!auto) return undefined;
    const id = setInterval(() => setMode((m) => (m === 'observe' ? 'decide' : 'observe')), 11000);
    return () => clearInterval(id);
  }, [auto]);

  const onEvent = useCallback((e) => {
    setLog((l) => [{ ...e, time: clock(new Date()) }, ...l].slice(0, 6));
  }, []);
  const onStats = useCallback((s) => {
    setStats((p) =>
      p.inView === s.inView && p.flagged === s.flagged && p.scanning === s.scanning && p.targets === s.targets ? p : s
    );
  }, []);

  const choose = (m) => {
    setAuto(false);
    setMode(m);
  };

  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="rail" role="group" aria-label="Globe mode">
        {[
          ['observe', 'OBSERVE'],
          ['decide', 'DECIDE'],
        ].map(([k, l]) => (
          <button key={k} className={`rail__btn ${mode === k ? 'is-on' : ''}`} onClick={() => choose(k)} aria-pressed={mode === k}>
            <span className="rail__dot" />
            <span className="rail__txt">{l}</span>
          </button>
        ))}
      </div>

      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow mono">
            <span className="blink-sq" aria-hidden="true" /> ACTIVE DEBRIS REMOVAL · AI MISSION PLANNING
          </p>
          <h1 className="hero__title">
            Debris
            <br />
            removal,
          </h1>
          <Typewriter className="hero__typed" words={WORDS} />
          <p className="hero__lede">
            Klarvo is the AI planning layer for active debris removal. We index the derelicts in low Earth orbit, plan
            the series one spacecraft should remove, in the order that makes sense and within every mission constraint,
            and simulate each decision in a digital twin before it reaches the spacecraft.
          </p>
          <EmailForm source="hero" />
          <p className="hero__sub">
            Early access for debris removal missions and operators.{' '}
            <a href="#solutions" className="link-accent">
              See the solutions <Arrow />
            </a>
          </p>
        </div>

        <div className="hero__viz">
          <div className="globe-box">
            <OrbitGlobe mode={mode} onEvent={onEvent} onStats={onStats} />
          </div>

          <div className="hud hud--tl mono" aria-hidden="true">
            <span className="hud__k">KLARVO EYE</span>
            <span>LIVE VIEW · ILLUSTRATIVE</span>
            <span>EPOCH {now.toISOString().slice(0, 10)} {clock(now)}Z</span>
          </div>

          <div className="hud hud--tr mono" aria-hidden="true">
            <span className={`mode-chip ${mode === 'decide' ? 'is-decide' : ''}`}>
              MODE · {mode === 'observe' ? 'OBSERVE' : 'DECIDE'}
            </span>
          </div>

          <dl className="readout mono" aria-live="off">
            <div>
              <dt>IN VIEW</dt>
              <dd>{String(stats.inView).padStart(4, '0')}</dd>
            </div>
            <div>
              <dt>ANALYZING</dt>
              <dd>{String(stats.scanning).padStart(2, '0')}</dd>
            </div>
            <div className="is-risk">
              <dt>FLAGGED</dt>
              <dd>{String(stats.flagged).padStart(2, '0')}</dd>
            </div>
            <div className="is-accent">
              <dt>TARGETS</dt>
              <dd>{String(stats.targets).padStart(2, '0')}</dd>
            </div>
          </dl>

          <div className="feed mono">
            <div className="feed__head">
              <span>DECISION FEED</span>
              <span className="feed__live"><span className="dot dot--ok" /> STREAM</span>
            </div>
            <ul>
              {log.length === 0 && <li className="feed__empty">awaiting first pass…</li>}
              {log.map((e) => (
                <li key={e.key} className={`feed__row v-${e.verdict.toLowerCase()}`}>
                  <span className="feed__t">{e.time}</span>
                  <span className="feed__id">{e.cls} {e.id}</span>
                  <span className="feed__v">
                    {e.verdict === 'TARGET' ? `TGT-0${e.rank}` : e.verdict} · Δq {e.dq.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="legend mono" aria-label="Legend">
            <li><IconScan /> Analyzing</li>
            <li><IconFlag /> Flagged</li>
            <li><IconTick /> Nominal</li>
            <li><IconTarget /> Target</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
