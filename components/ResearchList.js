'use client';

import { useEffect, useState } from 'react';
import { fetchResearchFromSheet, sortPapersLatestFirst } from '../utils/fetchResearchSheet';

// `papers` comes from content/research.md at build time and renders
// immediately; a live fetch from the research Google Sheet then overrides
// them in the browser if it succeeds, so the page never blocks on the
// network and degrades gracefully if the sheet is empty or unreachable.
export default function ResearchList({ papers }) {
  const [live, setLive] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetchResearchFromSheet()
      .then((list) => {
        if (cancelled || list.length === 0) return;
        setLive(list);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const items = sortPapersLatestFirst(live ?? papers);

  return (
    <div className="research-list">
      {items.map((p, i) => {
        const peopleText = Array.isArray(p.people) ? p.people.join(', ') : p.people;
        return (
          <div key={`${p.name}-${i}`} className="research-item">
            <p className="research-item__title">{p.name}</p>
            {peopleText && <p className="research-item__authors">{peopleText}</p>}
            <div className="research-item__meta">
              {p.venue && <span className="research-item__venue">{p.venue}</span>}
              {p.date && <span className="tag">{p.date}</span>}
              {p.paperLink && (
                <a
                  href={p.paperLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ext-link"
                >
                  Read paper ↗
                </a>
              )}
              {p.codeLink && (
                <a
                  href={p.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ext-link"
                >
                  Website / Code ↗
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
