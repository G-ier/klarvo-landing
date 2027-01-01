import PageHeader from '../components/PageHeader.jsx';
import { EmailForm, usePageTitle } from '../components/ui.jsx';
import { CONTACT_EMAIL } from '../config.js';

const STEPS = [
  ['Tell us', 'Your mission, vehicle and the orbital region you care about.'],
  ['We run it', 'We put your catalog slice and vehicle profile through Klarvo Catalog and Klarvo Eye.'],
  ['Walkthrough', 'A briefing on the removal sequence: order, Δv, propellant, days, what the twin showed, and what was left out.'],
];

function NextSteps() {
  return (
    <div className="next">
      <div className="viz__bar mono">
        <span>what happens next</span>
        <span className="muted">EARLY ACCESS</span>
      </div>
      <ol>
        {STEPS.map(([t, d], i) => (
          <li key={t}>
            <span className="card__n mono">0{i + 1}</span>
            <div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="next__mail mono">
        Prefer email? <a href={`mailto:${CONTACT_EMAIL}`} className="link-accent">{CONTACT_EMAIL}</a>
      </p>
    </div>
  );
}

export default function Contact() {
  usePageTitle('Contact');
  return (
    <PageHeader
      crumbs={['Contact']}
      tag="KLARVO EYE + KLARVO CATALOG"
      title={<>Clear the right debris, <span className="hl-text">in the right order.</span></>}
      lede="Request early access or book a briefing. Leave a work email and we will reply within a few working days."
      aside={<NextSteps />}
      actions={false}
    >
      <EmailForm source="contact" cta="Request access" />
    </PageHeader>
  );
}
