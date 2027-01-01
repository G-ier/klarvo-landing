import PageHeader from '../components/PageHeader.jsx';
import { usePageTitle } from '../components/ui.jsx';

export default function NotFound() {
  usePageTitle('Not found');
  return (
    <PageHeader
      crumbs={['404']}
      tag="SIGNAL LOST"
      title={<>No object <span className="muted">at this address.</span></>}
      lede="This page is not in the catalog. Use the menu to get back on orbit."
    />
  );
}
