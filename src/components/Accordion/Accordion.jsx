import { useCallback, useEffect, useState } from 'react';
import Blocks from '../common/Blocks';
import SourceTag from '../common/SourceTag';

/**
 * Accordion group replicating the official ".accordian-wrp": pink header bars with an
 * orange +/− icon; several panels may be open at once; the first item can start open.
 * Opening via URL hash (#laboratories etc.) is supported so menu / search links work.
 */
export default function Accordion({ items, className = '' }) {
  const [openIds, setOpenIds] = useState(() => {
    const initial = new Set(items.filter((i) => i.open).map((i) => i.id));
    const hashId = window.location.hash.slice(1);
    if (items.some((i) => i.id === hashId)) initial.add(hashId);
    return initial;
  });

  const toggle = (id) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const openFromHash = useCallback(() => {
    const id = window.location.hash.slice(1);
    if (!id || !items.some((i) => i.id === id)) return;
    setOpenIds((prev) => new Set(prev).add(id));
    window.requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [items]);

  useEffect(() => {
    // State already includes the initial hash (see useState); only scroll to it here.
    const hashId = window.location.hash.slice(1);
    if (items.some((i) => i.id === hashId)) {
      window.requestAnimationFrame(() => document.getElementById(hashId)?.scrollIntoView({ block: 'start' }));
    }
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [openFromHash, items]);

  return (
    <div className={`accordion ${className}`}>
      {items.map((item) => {
        const open = openIds.has(item.id);
        return (
          <div className="accordion__item" id={item.id} key={item.id} data-search-title={item.title}>
            <h3 className="accordion__heading">
              <button
                type="button"
                className={`accordion__header ${open ? 'active' : ''}`}
                aria-expanded={open}
                aria-controls={`${item.id}-panel`}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <SourceTag source={item.source} />
              </button>
            </h3>
            <div id={`${item.id}-panel`} className={`accordion__panel ${open ? 'is-open' : ''}`} role="region" aria-label={item.title} inert={!open}>
              <div className="accordion__clip">
                <div className="accordion__body">{item.content ?? <Blocks blocks={item.blocks} />}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
