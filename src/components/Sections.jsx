import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, EmailForm, Eyebrow, IconFlag, IconTarget, IconTick, Section } from './ui.jsx';

/* ------------------------------------------------------------------ */
const SOURCES = [
  ['CELESTRAK', 'TLE snapshots'],
  ['GCAT', 'Object metadata'],
  ['DISCOS-STYLE CSV', 'Mass & dimensions'],
  ['McKNIGHT ET AL. 2021', 'Criticality method'],
  ['SCIPY RK45', 'Cowell propagation'],
  ['BASILISK', '6-DOF upgrade hook'],
];
const SOURCES_NOTE = 'Inputs and methods we build on, not partners or customers. No proprietary environment model required.';

function SourceGrid() {
  return (
    <ul className="sources__grid">
      {SOURCES.map(([a, b]) => (
        <li key={a}>
          <span className="sources__name">{a}</span>
          <span className="sources__desc mono">{b}</span>
        </li>
      ))}
    </ul>
  );
}

/** Full-bleed strip (home) or a spaced, boxed section with its own heading (inner pages). */
export function Sources({ framed = false }) {
  if (framed) {
    return (
      <Section id="sources" className="sources-framed" label="[ OPEN BY DESIGN ]">
        <div className="center" data-reveal>
          <Eyebrow pre="BUILT ON" hi="OPEN" post="ORBITAL DATA & METHODS" />
          <h2 className="h2">
            Nothing hidden. <span className="muted">Every input can be checked.</span>
          </h2>
        </div>
        <div className="sources-box" data-reveal>
          <SourceGrid />
          <p className="sources__note mono">{SOURCES_NOTE}</p>
        </div>
      </Section>
    );
  }
  return (
    <div className="sources">
      <p className="sources__title">
        BUILT ON <span className="hl">OPEN</span> ORBITAL DATA <span className="hl">&amp;</span> METHODS
      </p>
      <SourceGrid />
      <p className="sources__note mono">{SOURCES_NOTE}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function Problem() {
  const cards = [
    ['01', 'Fragmented data', 'Orbits, object metadata and risk models live in different files, formats and epochs. Nobody sees one picture.'],
    ['02', 'A combinatorial choice', 'n candidate targets means n! visiting orders, and the geometry drifts under J2 while you decide.'],
    ['03', 'Decisions nobody simulated', 'A removal sequence that has not been flown against propellant, drag, power and capture limits is not a plan.'],
  ];
  return (
    <Section id="problem" className="problem">
      <div className="center" data-reveal>
        <Eyebrow pre="THE REMOVAL" hi="CHALLENGE" />
        <h2 className="h2">
          One removal mission.
          <br />
          <span className="muted">Which objects, in which order?</span>
        </h2>
        <p className="lede">
          An active debris removal mission buys a fixed Δv budget, a launch-mass limit and a few months of operations.
          The targets you pick, and the order you visit them, decide how much collision risk actually leaves orbit.
        </p>
      </div>
      <div className="cards3">
        {cards.map(([n, t, d]) => (
          <article key={n} className="card" data-reveal>
            <span className="card__n mono">{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
export const SOLUTIONS = [
  {
    to: '/eye',
    n: '01 · DECIDE',
    status: 'v0.3 RESEARCH PREVIEW',
    name: 'Eye',
    pitch: 'AI mission planning for removal: a series of debris to clear, in the right order, within every mission constraint.',
    tags: ['Removal sequencing', 'Mission constraints', 'Digital twin'],
    accent: true,
  },
  {
    to: '/catalog',
    n: '02 · KNOW',
    status: 'EARLY ACCESS',
    name: 'Catalog',
    pitch: 'Every derelict in low Earth orbit, indexed and scored as a removal candidate.',
    tags: ['Derelict index', 'Criticality Δq', 'Density context'],
  },
];

export function Solutions() {
  return (
    <Section id="solutions" className="solutions" label="[ SOLUTIONS ]">
      <div className="center" data-reveal>
        <Eyebrow pre="BUILT FOR" hi="ACTIVE DEBRIS REMOVAL" />
        <h2 className="h2">
          Find the debris. <span className="muted">Then plan its removal.</span>
        </h2>
      </div>
      <div className="products">
        {SOLUTIONS.map((x) => (
          <Link key={x.to} to={x.to} className={`product product--link ${x.accent ? 'product--accent' : ''}`} data-reveal>
            <header className="product__head">
              <span className="product__n mono">{x.n}</span>
              <span className={`tag mono ${x.accent ? 'tag--accent' : ''}`}>{x.status}</span>
            </header>
            <h3 className="product__name">
              Klarvo <span className={x.accent ? 'hl-text' : undefined}>{x.name}</span>
            </h3>
            <p className="product__pitch">{x.pitch}</p>
            {x.accent ? <QueueViz /> : <CatalogViz />}
            <div className="product__foot">
              <span className="product__tags mono">
                {x.tags.map((t) => <span key={t}>{t}</span>)}
              </span>
              <span className="link-accent">Explore Klarvo {x.name} <Arrow /></span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function Spec({ items }) {
  return (
    <ul className="spec">
      {items.map(([k, v]) => (
        <li key={k}>
          <b>{k}</b>
          <span>{v}</span>
        </li>
      ))}
    </ul>
  );
}

export function CatalogViz() {
  const rows = [
    ['R/B', 'SSO 98.6°', 0.91, 'flag'],
    ['PAYLOAD', '71.0°', 0.74, 'flag'],
    ['R/B', '82.9°', 0.58, 'watch'],
    ['DEB', '53.1°', 0.22, 'ok'],
    ['PAYLOAD', 'SSO 97.9°', 0.09, 'ok'],
  ];
  return (
    <div className="viz viz--table mono" aria-label="Illustrative catalog rows">
      <div className="viz__bar">
        <span>catalog / leo-derelicts</span>
        <span className="muted">ILLUSTRATIVE</span>
      </div>
      <table>
        <thead>
          <tr><th>CLASS</th><th>INCL</th><th>Δq</th><th /></tr>
        </thead>
        <tbody>
          {rows.map(([c, i, q, v], k) => (
            <tr key={k}>
              <td>{c}</td>
              <td>{i}</td>
              <td>
                <span className="qbar"><span style={{ width: `${q * 100}%` }} className={`qbar__fill is-${v}`} /></span>
                {q.toFixed(2)}
              </td>
              <td className="vcell">{v === 'flag' ? <IconFlag /> : v === 'ok' ? <IconTick /> : <span className="watch">◌</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function QueueViz() {
  const rows = [
    ['SEQ-01', 'R/B', 'REMOVE · 1', true],
    ['SEQ-02', 'R/B', 'REMOVE · 2', true],
    ['SEQ-03', 'PAYLOAD', 'REMOVE · 3', true],
    ['SEQ-04', 'R/B', 'REMOVE · 4', true],
    ['—', 'R/B', 'DEFER · Δv', false],
    ['—', 'DEB', 'HOLD · mass', false],
  ];
  return (
    <div className="viz viz--queue mono" aria-label="Illustrative removal sequence">
      <div className="viz__bar">
        <span>sequence --launch-cap 1500kg</span>
        <span className="muted">ILLUSTRATIVE</span>
      </div>
      <ol>
        {rows.map(([t, c, d, on], k) => (
          <li key={k} className={on ? 'is-target' : ''}>
            <span className="q__rank">{String(k + 1).padStart(2, '0')}</span>
            <span className="q__t">{on ? <IconTarget /> : null} {t}</span>
            <span className="q__c">{c}</span>
            <span className="q__d">{d}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
const CAPS = [
  ['TLE INGEST', 'Public three-line element snapshots parsed into one epoch-stamped catalog.', 'catalog'],
  ['METADATA JOIN', 'GCAT and DISCOS-style metadata joined per object: class, mass, dimensions, owner.', 'catalog'],
  ['Δq CRITICALITY', 'Reproducible derelict criticality after McKnight et al. (2021). Open formula, no proprietary environment model.', 'catalog'],
  ['DENSITY KDE', 'Empirical spatial-density estimate over the catalog, so risk reflects the neighbourhood an object lives in.', 'catalog'],
  ['REINFORCEMENT LEARNING', 'Agents trained on randomised removal scenarios learn which sequences pay off. Infeasible moves are masked out and a safe hold is always available.', 'eye'],
  ['TRANSFORMER MODELS', 'Transformer-based models attend over a changing set of candidate objects and their relative geometry, so plans carry over to catalogs they have never seen.', 'eye'],
  ['MISSION CONSTRAINTS', 'Δv budget, propellant, launch-mass cap, mission days, capture limits and disposal fuel are hard limits, not preferences.', 'eye'],
  ['ORBITAL DYNAMICS', 'Secular J2 drift of node and perigee plus exact plane-change bounds. The geometry moves while the sequence is planned.', 'eye'],
  ['CLASSICAL BASELINES', 'Beam search, annealing and exact branch-and-bound with MILP bounds. Every AI plan is benchmarked against them.', 'eye'],
  ['DIGITAL TWIN', 'Each decision is flown in a digital twin of the mission: independent propagation with J2 and drag, eclipse, power and slew. Only what passes is sent to the spacecraft.', 'verify'],
  ['MONTE CARLO', 'Dispersion trials over uncertain masses, areas and execution errors.', 'verify'],
  ['CAPTURE LIMITS', 'Contact simulation of clamping a tumbling rocket stage. Plans are checked against the capture envelope.', 'verify'],
];
const GROUP = { catalog: 'KLARVO CATALOG', eye: 'KLARVO EYE', verify: 'DIGITAL TWIN & VERIFICATION' };

export function Capabilities({ groups, start = 0 }) {
  const items = groups ? CAPS.filter((c) => groups.includes(c[2])) : CAPS;
  const [active, setActive] = useState(Math.min(start, items.length - 1));
  const cur = items[active];
  return (
    <Section id="capabilities" className="caps">
      <div className="caps__detail" data-reveal>
        <div className="caps__dial" aria-hidden="true">
          <span className="caps__dial-ring" />
          <span className="caps__dial-core mono">{String(active + 1).padStart(2, '0')}</span>
        </div>
        <div>
          <p className="mono caps__k">{GROUP[cur[2]]}</p>
          <h3 className="caps__title">{cur[0]}</h3>
          <p className="caps__desc">{cur[1]}</p>
        </div>
      </div>
      <div className="caps__grid" role="list" style={{ '--cols': Math.min(items.length, 6) }}>
        {items.map(([t], i) => (
          <button
            key={t}
            role="listitem"
            className={`caps__cell ${i === active ? 'is-on' : ''}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            {t}
          </button>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
export function Adaptive() {
  return (
    <Section id="adaptive" className="adaptive" label="[ ADAPTIVE ]">
      <div className="split">
        <div data-reveal>
          <Eyebrow pre="BUILT TO" hi="ADAPT" />
          <h2 className="h2 h2--left">
            The orbit changes.
            <br />
            <span className="muted">Your vehicle has limits.</span>
          </h2>
          <p className="lede lede--left">
            Klarvo Eye learns from randomised removal scenarios and re-plans on fresh catalog epochs. It reads the
            space environment and your spacecraft together, so a plan that looks good on paper also fits the vehicle that
            has to fly it.
          </p>
        </div>
        <div className="adapt-cols" data-reveal>
          <div className="adapt">
            <p className="adapt__h mono"><span className="sq" /> SPACE ENVIRONMENT</p>
            <ul>
              <li>J2 nodal and apsidal drift</li>
              <li>Atmospheric drag on every leg</li>
              <li>Eclipse fraction and battery depth of discharge</li>
              <li>New catalog epochs and unseen object sets</li>
              <li>Local debris density around each target</li>
            </ul>
          </div>
          <div className="adapt adapt--accent">
            <p className="adapt__h mono"><span className="sq sq--accent" /> YOUR SPACECRAFT</p>
            <ul>
              <li>Wet mass and propellant, tracked with Tsiolkovsky</li>
              <li>Launch-mass cap and Δv budget</li>
              <li>Slew limits</li>
              <li>Capture envelope for tumbling stages</li>
              <li>Disposal fuel carried for each removal</li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
const TWIN_CHECKS = ['Orbits · J2 & drag', 'Propellant & Δv', 'Eclipse & power', 'Slew', 'Capture envelope'];

export function DigitalTwin() {
  return (
    <Section id="twin" className="twin" label="[ DIGITAL TWIN ]">
      <div className="center" data-reveal>
        <Eyebrow pre="SIMULATED" hi="BEFORE IT FLIES" />
        <h2 className="h2">
          Every decision flies <span className="muted">in the twin first.</span>
        </h2>
        <p className="lede">
          Klarvo keeps a digital twin of each removal mission: the spacecraft, the objects in its sequence and the
          orbits they share. Every decision is simulated there first, so the spacecraft only receives decisions that
          have already worked.
        </p>
      </div>
      <div className="twin__flow" data-reveal>
        <div className="twin__step">
          <span className="card__n mono">01 · DECIDE</span>
          <h3>Klarvo Eye</h3>
          <p>Proposes the next removals in the sequence, within the mission constraints.</p>
        </div>
        <span className="twin__link" aria-hidden="true" />
        <div className="twin__step twin__step--core">
          <span className="card__n mono">02 · SIMULATE</span>
          <h3>Digital twin</h3>
          <ul className="twin__checks mono">
            {TWIN_CHECKS.map((c) => (
              <li key={c}><IconTick /> {c}</li>
            ))}
          </ul>
        </div>
        <span className="twin__link" aria-hidden="true" />
        <div className="twin__step">
          <span className="card__n mono">03 · COMMUNICATE</span>
          <h3>Spacecraft</h3>
          <p>Receives only decisions that passed the twin, with the numbers behind them.</p>
        </div>
      </div>
      <p className="twin__loop mono" data-reveal>
        <IconFlag /> A decision that fails in the twin goes back to Klarvo Eye and is re-planned. It never reaches the spacecraft.
      </p>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
const STEPS = [
  ['INDEX', 'Klarvo Catalog builds the derelict catalog from public TLE and metadata.'],
  ['SCORE', 'Each object gets a criticality Δq and density context. You add priorities and region masks.'],
  ['SEQUENCE', 'Klarvo Eye uses reinforcement learning and Transformer-based models to build removal sequences within your mission constraints.'],
  ['SIMULATE', 'Every candidate decision is flown in a digital twin of the mission: orbits, drag, power, slew and capture.'],
  ['DECIDE', 'You get a ranked, auditable plan. The spacecraft gets a decision that has already been simulated.'],
];

export function Pipeline() {
  return (
    <Section id="how" className="pipeline">
      <div className="center" data-reveal>
        <Eyebrow pre="FROM CATALOG TO" hi="DECISION" />
        <h2 className="h2">Five steps. Every one auditable.</h2>
      </div>
      <ol className="steps">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="step" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
            <span className="step__n mono">0{i + 1}</span>
            <span className="step__line" aria-hidden="true" />
            <h3 className="step__t">{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ol>
      <div className="console mono" data-reveal>
        <div className="console__bar">
          <span className="console__dots" aria-hidden="true"><i /><i /><i /></span>
          <span>klarvo — mission planning</span>
          <span className="muted">ILLUSTRATIVE</span>
        </div>
        <pre>
          <span className="c-dim">$</span> klarvo select --catalog leo-derelicts --launch-cap 1500kg --vehicle servicer.yaml{'\n'}
          <span className="c-dim">▸</span> catalog     derelicts indexed ............... <span className="c-ok">ok</span>{'\n'}
          <span className="c-dim">▸</span> scoring     Δq + density context ............ <span className="c-ok">ok</span>{'\n'}
          <span className="c-dim">▸</span> sequence    rl · transformer · beam · b&amp;b{'\n'}
          <span className="c-dim">▸</span> twin        J2 · drag · power · slew ........ <span className="c-ok">pass</span>{'\n'}
          <span className="c-dim">▸</span> capture     tumble envelope ................. <span className="c-ok">pass</span>{'\n'}
          <span className="c-warn">!</span> excluded    2 candidates · Δv budget exceeded{'\n'}
          <span className="c-plan">✓ plan        removal sequence · Δv · propellant · days</span>
          <span className="caret" aria-hidden="true" />
        </pre>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
export function Verify() {
  const log = [
    {
      d: '24 DEC 2026',
      k: 'CORRECTION',
      warn: true,
      t: 'A 10-object demo file turned out to be hand-written, not real catalog data (17 of 20 TLE lines fail the checksum). Results based on it are withdrawn. On a rerun with real orbits, classical beam search did as well as or better than the learned model.',
    },
    {
      d: 'v0.3',
      k: 'RELEASE',
      t: 'Two-tier verification: analytical J2 margin audit plus numerical Cowell propagation with drag, eclipse, battery and slew checks.',
    },
    {
      d: 'STUDY',
      k: 'CAPTURE',
      t: 'Contact simulation of clamping a tumbling rocket stage, published with its model, assumptions and limits.',
    },
  ];
  return (
    <Section id="verify" className="verify" label="[ VERIFICATION ]">
      <div className="split">
        <div data-reveal>
          <Eyebrow pre="TWO TIERS OF" hi="VERIFICATION" />
          <h2 className="h2 h2--left">
            No decision ships
            <br />
            <span className="muted">without the twin.</span>
          </h2>
          <div className="tiers">
            <div className="tier">
              <span className="tier__n mono">TIER 1</span>
              <h3>Analytical audit</h3>
              <p>J2 margin checks on every leg: node drift, plane-change bounds, propellant left after each burn.</p>
            </div>
            <div className="tier">
              <span className="tier__n mono">TIER 2</span>
              <h3>Digital twin</h3>
              <p>The decision is flown in a digital twin of the mission: independent RK45 propagation with J2 and drag, eclipse, battery depth of discharge, slew and capture. Only decisions that pass are sent to the spacecraft. Ready for 6-DOF Basilisk.</p>
            </div>
          </div>
        </div>
        <div className="vlog" data-reveal>
          <div className="vlog__head mono">
            <span>VERIFICATION LOG</span>
            <span className="muted">we publish our corrections</span>
          </div>
          <ul>
            {log.map((e) => (
              <li key={e.d} className={e.warn ? 'is-warn' : ''}>
                <div className="vlog__meta mono">
                  <span>{e.d}</span>
                  <span className={`vlog__k ${e.warn ? 'is-warn' : ''}`}>{e.warn ? <IconFlag /> : <IconTick />} {e.k}</span>
                </div>
                <p>{e.t}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
export function Operators() {
  const who = [
    ['Mission designers', 'Compare candidate removal sequences in hours, not weeks, with the physics and the trade-offs visible.', ['Sequences ranked by risk removed', 'Δv, propellant and days per leg', 'Side by side with classical baselines']],
    ['Removal & servicing operators', 'Plan a removal series your vehicle can actually reach, capture and dispose of.', ['Vehicle profile: mass, propellant, launch cap', 'Capture-envelope checks', 'Disposal fuel carried per removal']],
    ['Agencies & programmes', 'Set priorities and regions, then see exactly why each object was chosen or left out.', ['Priority fields and region masks', 'Open criticality method', 'An audit trail for every choice']],
  ];
  return (
    <Section id="operators" className="operators" label="[ OPERATORS ]">
      <div className="cards3 cards3--flush">
        {who.map(([t, d, pts], i) => (
          <article key={t} className="card card--op" data-reveal>
            <span className="card__n mono">OP-0{i + 1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
            <ul className="card__list">
              {pts.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
export function Explore() {
  const items = [
    ['/how-it-works', '01', 'How it works', 'From catalog to simulated decision, in five auditable steps.'],
    ['/study', '02', 'Study case', 'A multi-target removal case on the real catalog. In evaluation, out shortly.'],
    ['/operators', '03', 'Operators', 'Mission designers, removal operators, agencies and programmes.'],
  ];
  return (
    <Section id="explore" className="explore" label="[ EXPLORE ]">
      <div className="explore__grid">
        {items.map(([to, n, t, d]) => (
          <Link key={to} to={to} className="explore__item" data-reveal>
            <span className="card__n mono">{n}</span>
            <span className="explore__t">{t} <Arrow /></span>
            <span className="explore__d">{d}</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
export function CTA() {
  return (
    <Section id="contact" className="cta">
      <div className="cta__inner" data-reveal>
        <p className="eyebrow mono"><span className="blink-sq" aria-hidden="true" /> EARLY ACCESS · FOR DEBRIS REMOVAL MISSIONS</p>
        <h2 className="cta__title">
          Clear the right debris,
          <br />
          in the right <span className="hl-text">order.</span>
        </h2>
        <p className="lede">Planning a removal mission? Tell us about it. We will run your target region and vehicle through Klarvo and walk you through the plan.</p>
        <EmailForm source="cta" cta="Request a briefing" />
        <Link to="/how-it-works" className="link-accent mono">Or read how it works <Arrow /></Link>
      </div>
    </Section>
  );
}
