import { Link } from 'react-router-dom';

// state: 'done' | 'now' | 'ahead'. When a stage moves on, change it here and update the heading.
const STAGES = [
  { name: 'Real data', state: 'done', text: 'Public orbits and object records, joined into one list the planner can use.' },
  { name: 'Simulation', state: 'now', text: 'We fly the plans in software, with changing orbits, fuel and limits.' },
  { name: 'Hardware on the ground', state: 'ahead', text: 'Small test vehicles that float on air, so the planner meets real physics.' },
  { name: 'A small mission in orbit', state: 'ahead', text: 'The whole system, working in real mission conditions.' },
];
const STATE_LABEL = { done: 'Done', now: 'We are here', ahead: 'Not yet' };

// One shallow parabola, y = 10 + 170 (x - 0.375)^2, with the stages at x = 0, 1/4, 1/2 and 3/4.
const curveY = (x) => 10 + 170 * (x - 0.375) ** 2;
const stageX = (i) => i / STAGES.length;

/** Exact quadratic Bezier for the piece of the curve between x = a and x = b, in a 1000-wide viewBox. */
function curve(a, b) {
  const controlY = curveY(a) + 170 * (a - 0.375) * (b - a);
  return `M${a * 1000} ${curveY(a)} Q${(a + b) * 500} ${controlY} ${b * 1000} ${curveY(b)}`;
}

export default function Stages() {
  const now = stageX(STAGES.findIndex((s) => s.state === 'now'));
  return (
    <section id="stages" className="stages" aria-labelledby="stages-title">
      <h2 id="stages-title" className="stages__title">
        <span>The planner works in simulation.</span> <span>It has not flown yet.</span>
      </h2>
      <p className="stages__lede">We are proving Klarvo in four stages, from public data to a small mission in orbit.</p>

      <div className="stages__route" data-reveal>
        <svg className="stages__line" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path className="stages__ahead" d={curve(now, stageX(STAGES.length - 1))} />
        </svg>
        <svg className="stages__line stages__line--done" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path className="stages__done" d={curve(0, now)} />
        </svg>
        <ol className="stages__list">
          {STAGES.map(({ name, state, text }, i) => (
            <li
              key={name}
              className={`stage stage--${state}`}
              style={{ '--y': `${curveY(stageX(i))}px` }}
              aria-current={state === 'now' ? 'step' : undefined}
            >
              <span className="stage__dot" aria-hidden="true" />
              <h3 className="stage__name">{name}</h3>
              <p className="stage__state">{STATE_LABEL[state]}</p>
              <p className="stage__text">{text}</p>
            </li>
          ))}
        </ol>
      </div>

      <p className="stages__need">
        We do not have a customer yet. We are looking for one mission team to test the planner with.
        <br />
        <Link to="/contact" className="stages__link">Talk to us about your mission</Link>
      </p>
    </section>
  );
}
