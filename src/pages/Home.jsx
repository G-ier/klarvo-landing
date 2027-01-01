import Hero from '../components/Hero.jsx';
import Stages from '../components/Stages.jsx';
import { CTA, DigitalTwin, Explore, Problem, Solutions, Sources } from '../components/Sections.jsx';
import { usePageTitle } from '../components/ui.jsx';

export default function Home() {
  usePageTitle(null);
  return (
    <>
      <Hero />
      <Sources />
      <Problem />
      <Solutions />
      <DigitalTwin />
      <Stages />
      <Explore />
      <CTA />
    </>
  );
}
