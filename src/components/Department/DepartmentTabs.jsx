import { useState } from 'react';
import Blocks from '../common/Blocks';
import SourceTag from '../common/SourceTag';
import { departmentTabs } from '../../data/department';

const isPlaceholderValue = (v) => String(v).trim().startsWith('[');

/**
 * Department switcher (official: "CSE | IT" pill tabs). The chosen tab changes both the
 * description and the three statistic boxes, so parent-department figures are never
 * shown under the AI & ML tab.
 */
export default function DepartmentTabs() {
  const [active, setActive] = useState(departmentTabs[0].id);
  const tab = departmentTabs.find((t) => t.id === active);

  const onKey = (e, index) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + departmentTabs.length) % departmentTabs.length;
    setActive(departmentTabs[next].id);
    document.getElementById(`dept-tab-${departmentTabs[next].id}`)?.focus();
  };

  return (
    <section className="department-lists" id="department" data-search-title="Department Profile">
      <div className="dept-tabs" role="tablist" aria-label="Department">
        {departmentTabs.map((t, i) => (
          <button
            key={t.id}
            id={`dept-tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={t.id === active}
            aria-controls="department-description"
            tabIndex={t.id === active ? 0 : -1}
            className={t.id === active ? 'active' : ''}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id="department-description" className="department-description" role="tabpanel" aria-labelledby={`dept-tab-${active}`}>
        <SourceTag source={tab.source} />
        <Blocks blocks={tab.description} />
      </div>
      {/* Inactive tab text stays in the DOM (hidden) so page search can find it. */}
      <div hidden>
        {departmentTabs
          .filter((t) => t.id !== active)
          .map((t) => (
            <Blocks key={t.id} blocks={t.description} />
          ))}
      </div>

      <div className="counts" id="department-data">
        <div className="count-wrp">
          {tab.counts.map((c) => (
            <div className="count-box" key={c.label}>
              <div className={`count-box__value ${isPlaceholderValue(c.value) ? 'is-placeholder' : ''}`}>{c.value}</div>
              <div className="count-box__label">{c.label}</div>
            </div>
          ))}
        </div>
        <SourceTag source={tab.source} className="source-tag--overlay" />
      </div>
    </section>
  );
}
