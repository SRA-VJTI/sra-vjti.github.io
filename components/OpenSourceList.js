'use client';

import { useEffect, useState } from 'react';
import { fetchOpenSourceFromSheet } from '../utils/fetchOpenSourceSheet';

// `items` comes from content/opensource.md at build time and renders
// immediately; a live fetch from the Open Source Google Sheet then overrides
// them in the browser if it succeeds.
export default function OpenSourceList({ items }) {
  const [live, setLive] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetchOpenSourceFromSheet()
      .then((list) => {
        if (cancelled || list.length === 0) return;
        setLive(list);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const entries = live ?? items;
  const byYear = {};
  for (const c of entries) (byYear[c.year] ??= []).push(c);
  const years = Object.keys(byYear).sort((a, b) => b - a);

  return (
    <>
      {years.map((year) => (
        <div key={year} className="year-section">
          <p className="year-section__heading">{year}</p>
          <div className="oss-grid">
            {byYear[year].map((c, i) => (
              <div key={`${c.contributor}-${i}`} className="oss-card">
                <p className="oss-card__contributor">{c.contributor}</p>
                <p className="oss-card__org">
                  {[c.organization, c.program].filter(Boolean).join(' · ')}
                </p>
                {c.description && <p className="oss-card__desc">{c.description}</p>}
                {(c.pr || c.github) && (
                  <div className="oss-card__links">
                    {c.pr && (
                      <a href={c.pr} target="_blank" rel="noopener noreferrer" className="ext-link">
                        PR ↗
                      </a>
                    )}
                    {c.github && (
                      <a href={c.github} target="_blank" rel="noopener noreferrer" className="ext-link">
                        GitHub ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
