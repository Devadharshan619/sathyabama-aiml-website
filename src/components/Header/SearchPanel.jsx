import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { goToAnchor } from '../../utils/links';

/**
 * Page search. Searches the text of every element marked with data-search-title
 * (all sections and accordion items of this page, including collapsed panels)
 * and jumps to the chosen result. Works entirely in the browser.
 */
function runSearch(query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const nodes = [...document.querySelectorAll('[data-search-title]')];
  const results = [];
  nodes.forEach((node) => {
    const text = node.textContent.replace(/\s+/g, ' ');
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return;
    const start = Math.max(0, idx - 60);
    results.push({
      id: node.id,
      title: node.dataset.searchTitle,
      snippet: `${start > 0 ? '…' : ''}${text.slice(start, idx + q.length + 80)}…`,
    });
  });
  return results.slice(0, 12);
}

export default function SearchPanel({ open, onClose, variant = 'dropdown' }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && variant === 'dropdown') inputRef.current?.focus();
  }, [open, variant]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const submit = (e) => {
    e.preventDefault();
    setResults(runSearch(query));
  };

  const choose = (id) => {
    goToAnchor(`#${id}`);
    setResults([]);
    setQuery('');
    onClose?.();
  };

  if (!open) return null;

  return (
    <div className={`search-panel search-panel--${variant}`} role="search">
      <form onSubmit={submit} className="search-panel__form">
        <label htmlFor={`site-search-${variant}`} className="sr-only">
          Search this department page
        </label>
        <input
          ref={inputRef}
          id={`site-search-${variant}`}
          type="search"
          placeholder="Search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setResults(runSearch(e.target.value));
          }}
        />
        <button type="submit" aria-label="Search">
          <Search size={18} />
        </button>
        {variant === 'dropdown' && (
          <button type="button" className="search-panel__close" aria-label="Close search" onClick={onClose}>
            <X size={18} />
          </button>
        )}
      </form>
      {query.trim().length >= 2 && (
        <div className="search-panel__results" aria-live="polite">
          {results.length === 0 ? (
            <p className="search-panel__empty">No matches on this page for “{query}”.</p>
          ) : (
            <ul>
              {results.map((r) => (
                <li key={r.id}>
                  <button type="button" onClick={() => choose(r.id)}>
                    <strong>{r.title}</strong>
                    <span>{r.snippet}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
