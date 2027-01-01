import OrbitGlobe from '../components/OrbitGlobe.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { Adaptive, Capabilities, CTA, DigitalTwin, QueueViz, Spec } from '../components/Sections.jsx';
import { Eyebrow, IconFlag, IconScan, IconTarget, IconTick, Section, usePageTitle } from '../components/ui.jsx';

function EyeGlobe() {
  return (
    <div className="hud-box">
      <div className="hud-box__globe">
        <OrbitGlobe mode="decide" />
      </div>
      <div className="hud-box__bar mono">
        <span className="hud__k">KLARVO EYE · DECIDE</span>
        <span className="muted">ILLUSTRATIVE</span>
      </div>
      <ul className="hud-box__legend mono">
        <li><IconScan /> Analyzing</li>
        <li><IconFlag /> Flagged</li>
        <li><IconTick /> Nominal</li>
        <li><IconTarget /> Target</li>
      </ul>
    </div>
  );
}

export default function Eye() {
  usePageTitle('Klarvo Eye');
  return (
    <>
      <PageHeader
        crumbs={['Solutions', 'Klarvo Eye']}
        tag="v0.3 RESEARCH PREVIEW"
        title={<>Klarvo <span className="hl-text">Eye</span></>}
        lede="AI mission planning for active debris removal. Eye builds the series of derelicts one spacecraft should remove, in the order that makes sense and within every mission constraint, then simulates each decision in a digital twin before it is sent to the spacecraft."
        aside={<EyeGlobe />}
      />

      <Section id="what" className="detail" label="[ WHAT EYE DOES ]">
        <div className="split">
          <div data-reveal>
            <Eyebrow pre="FROM CANDIDATES TO A" hi="REMOVAL SEQUENCE" />
            <h2 className="h2 h2--left">
              A removal series.
              <br />
              <span className="muted">Not a single target.</span>
            </h2>
            <Spec
              items={[
                ['Sequence', 'Plans a series of removals, one after another, where the orbits line up and the propellant allows it.'],
                ['Learn', 'Reinforcement learning, advanced deep learning and Transformer-based models reason over a changing set of candidate objects.'],
                ['Constrain', 'Δv budget, propellant, launch-mass cap, mission days, capture limits and disposal fuel are respected, never traded away.'],
                ['Simulate', 'Every decision runs in a digital twin of the mission first, so the spacecraft only receives decisions that already worked.'],
                ['Prioritise', 'Operator-set priority fields and orbital-region masks steer which debris comes first.'],
                ['Benchmark', 'Checked against beam search, annealing and exact branch-and-bound. The best simulated plan wins.'],
              ]}
            />
          </div>
          <div data-reveal>
            <QueueViz />
            <p className="footnote mono">Illustrative output. Objects outside the Δv or mass budget are deferred, never forced into the sequence.</p>
          </div>
        </div>
      </Section>

      <DigitalTwin />
      <Capabilities groups={['eye']} />
      <Adaptive />
      <CTA />
    </>
  );
}
