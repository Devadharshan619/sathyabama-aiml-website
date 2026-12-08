import { useState } from 'react';
import Blocks from '../common/Blocks';
import SourceTag from '../common/SourceTag';
import { insights } from '../../data/facilities';

/** Bordered "Insights" box with tabs: Collaboration and MOU's | Facilities. */
export default function Insights() {
  const [active, setActive] = useState(insights.tabs[0].id);

  return (
    <section className="sb-tabs insights" id="insights" data-search-title="Insights – Collaborations, MoUs and Facilities">
      <h2 className="block-title">
        {insights.title} <SourceTag source={insights.source} />
      </h2>
      <div className="custom-tabs" role="tablist" aria-label="Insights">
        {insights.tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`insights-tab-${t.id}`}
            aria-selected={t.id === active}
            aria-controls={`insights-panel-${t.id}`}
            className={t.id === active ? 'active' : ''}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {insights.tabs.map((t) => (
        <div
          key={t.id}
          id={`insights-panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`insights-tab-${t.id}`}
          className="insights__panel"
          hidden={t.id !== active}
        >
          <Blocks blocks={t.blocks} />
        </div>
      ))}
    </section>
  );
}
