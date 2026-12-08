import { useState } from 'react';
import RichText from '../common/RichText';
import SourceTag from '../common/SourceTag';
import { researchTabs } from '../../data/academic';

/** "Research" underline tabs (Funded Projects / Publications / Patents). */
export default function ResearchTabs() {
  const [active, setActive] = useState(researchTabs.tabs[0].id);
  const tab = researchTabs.tabs.find((t) => t.id === active);

  return (
    <section className="sb-tabs research" id="research" data-search-title="Research">
      <h2 className="block-title">
        {researchTabs.title} <SourceTag source={researchTabs.source} />
      </h2>
      <div className="custom-tabs" role="tablist" aria-label="Research">
        {researchTabs.tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`research-tab-${t.id}`}
            aria-selected={t.id === active}
            aria-controls="research-panel"
            className={t.id === active ? 'active' : ''}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="research-card" id="research-panel" role="tabpanel" aria-labelledby={`research-tab-${active}`}>
        <div className="research-card__img">
          <img src={tab.image} alt={tab.label} width="285" height="197" loading="lazy" />
        </div>
        <div className="research-card__content">
          <h3>{tab.label}</h3>
          <p className="text-align-justify">
            <RichText text={tab.text} />
          </p>
        </div>
      </div>
      {/* Keep the other tab texts in the DOM (hidden) so page search can find them. */}
      <div hidden>
        {researchTabs.tabs
          .filter((t) => t.id !== active)
          .map((t) => (
            <p key={t.id}>{t.text}</p>
          ))}
      </div>
      <p className="aiml-note">
        <RichText text={researchTabs.aimlNote} />
      </p>
    </section>
  );
}
