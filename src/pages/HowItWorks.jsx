import PageHeader from '../components/PageHeader.jsx';
import { Capabilities, CTA, DigitalTwin, Pipeline, Verify } from '../components/Sections.jsx';
import { usePageTitle } from '../components/ui.jsx';

export default function HowItWorks() {
  usePageTitle('How it works');
  return (
    <>
      <PageHeader
        crumbs={['How it works']}
        title={<>From debris <span className="muted">to removal plan.</span></>}
        lede="Klarvo Catalog indexes and scores the debris. Klarvo Eye plans a removal sequence within your mission constraints. A digital twin simulates every decision before it reaches the spacecraft."
      />
      <Pipeline />
      <DigitalTwin />
      <Verify />
      <Capabilities start={9} />
      <CTA />
    </>
  );
}
