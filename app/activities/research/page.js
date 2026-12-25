import { getPage, pageTitle } from '../../../lib/content';
import ResearchList from '../../../components/ResearchList';

export const metadata = { title: pageTitle('research') };

export default function Research() {
  const page = getPage('research');

  return (
    <div className="container">
      <div className="page-header">
        <p className="page-header__eyebrow">{page.eyebrow}</p>
        <h1 className="page-header__title">{page.title}</h1>
        <p className="page-header__desc">{page.desc}</p>
      </div>

      <div className="section--sm">
        <ResearchList papers={page.papers} />
      </div>
    </div>
  );
}
