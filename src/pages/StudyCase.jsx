import PageHeader from '../components/PageHeader.jsx';
import { CTA } from '../components/Sections.jsx';
import { EmailForm, Eyebrow, Section, usePageTitle } from '../components/ui.jsx';

const COVERS = [
  ['The question', 'Which derelicts should one removal spacecraft visit, and in which order, to take out the most collision risk?'],
  ['The data', 'Derelicts from the public catalog: rocket bodies and dead satellites in low Earth orbit.'],
  ['The comparison', 'A Klarvo plan against simpler rules, such as removing the worst objects first.'],
  ['The measures', 'Risk removed, launch mass, Δv, propellant and mission days, inside a fixed launch-mass limit.'],
];

const STATUS = [
  ['Scope', 'Question, data and measures fixed.', 'done'],
  ['Evaluation', 'Results are being checked independently, including uncertain masses and areas.', 'active'],
  ['Publication', 'Full study with method, results and limits.', 'next'],
];

function StatusPanel() {
  return (
    <div className="next status">
      <div className="viz__bar mono">
        <span>study status</span>
        <span className="status__live"><span className="dot dot--ok" /> IN EVALUATION</span>
      </div>
      <ol>
        {STATUS.map(([t, d, st], i) => (
          <li key={t} className={`is-${st}`}>
            <span className="card__n mono">0{i + 1}</span>
            <div>
              <h3>
                {t} <span className="status__tag mono">{st === 'done' ? 'DONE' : st === 'active' ? 'IN PROGRESS' : 'OUT SHORTLY'}</span>
              </h3>
              <p>{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function StudyCase() {
  usePageTitle('Study case');
  return (
    <>
      <PageHeader
        crumbs={['Study case']}
        tag="IN EVALUATION"
        title={<>Removal study. <span className="muted">In evaluation.</span></>}
        lede="Our first study asks how one spacecraft should clear several derelicts from low Earth orbit. The full study is being evaluated right now and will be out shortly."
        aside={<StatusPanel />}
        actions={false}
      >
        <EmailForm source="study" cta="Notify me" />
        <p className="page-hero__note mono">One email when the study is published. Nothing else.</p>
      </PageHeader>

      <Section id="covers" className="notes" label="[ WHAT IT COVERS ]">
        <div className="center" data-reveal>
          <Eyebrow pre="WHAT THE STUDY" hi="LOOKS AT" />
          <h2 className="h2">
            One spacecraft. <span className="muted">Several derelicts.</span>
          </h2>
        </div>
        <ul className="notes__grid notes__grid--top">
          {COVERS.map(([t, d], i) => (
            <li key={t} data-reveal>
              <span className="card__n mono">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ul>
        <p className="footnote mono footnote--center">
          Numbers are held back until the evaluation is complete. No object has been cleared for removal.
        </p>
      </Section>
      <CTA />
    </>
  );
}
