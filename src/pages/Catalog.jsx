import PageHeader from '../components/PageHeader.jsx';
import { CatalogViz, Capabilities, CTA, Sources, Spec } from '../components/Sections.jsx';
import { Eyebrow, Section, usePageTitle } from '../components/ui.jsx';

export default function Catalog() {
  usePageTitle('Klarvo Catalog');
  return (
    <>
      <PageHeader
        crumbs={['Solutions', 'Klarvo Catalog']}
        tag="EARLY ACCESS"
        title={<>Klarvo <span className="hl-text">Catalog</span></>}
        lede="The removal-candidate catalog of low Earth orbit. Every derelict indexed and scored by Klarvo: orbits, object metadata and criticality in one place, built from open data you can check."
        aside={<CatalogViz />}
      />

      <Section id="what" className="detail" label="[ WHAT THE CATALOG HOLDS ]">
        <div className="split">
          <div data-reveal>
            <Eyebrow pre="ONE" hi="PICTURE" post="OF WHAT IS LEFT" />
            <h2 className="h2 h2--left">
              Every derelict.
              <br />
              <span className="muted">Scored and queryable.</span>
            </h2>
          </div>
          <div data-reveal>
            <Spec
              items={[
                ['Ingest', 'Public TLE snapshots and GCAT / DISCOS-style metadata, merged into one catalog.'],
                ['Filter', 'Derelicts only: rocket bodies, dead payloads, fragments.'],
                ['Score', 'Criticality Δq from an open, reproducible method (after McKnight et al. 2021).'],
                ['Context', "Empirical spatial density of each object's neighbourhood."],
                ['Query', 'By regime, inclination band, node, mass and area.'],
              ]}
            />
          </div>
        </div>
      </Section>

      <Capabilities groups={['catalog']} />
      <Sources framed />
      <CTA />
    </>
  );
}
