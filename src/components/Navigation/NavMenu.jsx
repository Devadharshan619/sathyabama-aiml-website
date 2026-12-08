import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { linkProps, goToAnchor } from '../../utils/links';

/**
 * Recursive dropdown menu (desktop: opens on hover / keyboard focus;
 * mobile: each parent gets a chevron toggle). Used by the top bar and the main navigation.
 */
function NavItem({ item, depth, onNavigate }) {
  const [open, setOpen] = useState(false);
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const isAnchor = item.href?.startsWith('#');

  const handleClick = (e) => {
    if (isAnchor) {
      e.preventDefault();
      goToAnchor(item.href);
      onNavigate?.();
    }
  };

  return (
    <li className={`nav-item depth-${depth} ${hasChildren ? 'has-children' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav-item__row">
        <a href={item.href} className="nav-link" onClick={handleClick} {...linkProps(item.href)}>
          {item.label}
          {hasChildren && <span className="caret" aria-hidden="true" />}
        </a>
        {hasChildren && (
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-label={`${open ? 'Collapse' : 'Expand'} ${item.label} menu`}
            onClick={() => setOpen((v) => !v)}
          >
            <ChevronDown size={20} strokeWidth={3} aria-hidden="true" />
          </button>
        )}
      </div>
      {hasChildren && (
        <ul className="dropdown-menu" role="menu" aria-label={item.label}>
          {item.children.map((child) => (
            <NavItem key={child.label} item={child} depth={depth + 1} onNavigate={onNavigate} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function NavMenu({ items, className = '', onNavigate, label }) {
  return (
    <ul className={`nav-menu ${className}`} aria-label={label}>
      {items.map((item) => (
        <NavItem key={item.label} item={item} depth={0} onNavigate={onNavigate} />
      ))}
    </ul>
  );
}
