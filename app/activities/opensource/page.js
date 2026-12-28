import { getPage, pageTitle } from '../../../lib/content';
import OpenSourceList from '../../../components/OpenSourceList';

export const metadata = { title: pageTitle('opensource') };

export default function OpenSource() {
  const page = getPage('opensource');

  return (
    <div className="container">
      <div className="page-header">
        <p className="page-header__eyebrow">{page.eyebrow}</p>
        <h1 className="page-header__title">{page.title}</h1>
        <p className="page-header__desc">{page.desc}</p>
      </div>

      <div className="section--sm">
        <OpenSourceList items={page.opensource} />
      </div>
    </div>
  );
}
