import { AgentsView, AudienceRail, useAudience } from '../components/Audience.jsx';
import Hero from '../components/Hero.jsx';
import Stages from '../components/Stages.jsx';
import { CTA, DigitalTwin, Explore, Problem, Solutions, Sources } from '../components/Sections.jsx';
import { usePageTitle } from '../components/ui.jsx';

export default function Home() {
  usePageTitle(null);
  const [view, setView] = useAudience();
  const agents = view === 'agents';
  // The rail stays mounted in both views, so keyboard focus survives the switch.
  return (
    <>
      <div className={agents ? 'agents' : 'humans'}>
        <AudienceRail view={view} onChange={setView} />
        {agents ? <AgentsView /> : <Hero />}
      </div>
      {!agents && (
        <>
          <Sources />
          <Problem />
          <Solutions />
          <DigitalTwin />
          <Stages />
          <Explore />
          <CTA />
        </>
      )}
    </>
  );
}
