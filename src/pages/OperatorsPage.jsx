import PageHeader from '../components/PageHeader.jsx';
import { CTA, Operators, Problem } from '../components/Sections.jsx';
import { usePageTitle } from '../components/ui.jsx';

export default function OperatorsPage() {
  usePageTitle('Operators');
  return (
    <>
      <PageHeader
        crumbs={['Operators']}
        title={<>For the people <span className="muted">who fly it.</span></>}
        lede="Klarvo is built for the teams that plan, fly and fund active debris removal. Each gets the same ranked, auditable removal plan, seen from their side."
      />
      <Operators />
      <Problem />
      <CTA />
    </>
  );
}
