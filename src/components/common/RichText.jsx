import { Fragment } from 'react';
import { linkProps } from '../../utils/links';

/**
 * Renders a string with a tiny, safe inline markup:
 *   **bold**            -> <strong>
 *   [label](https://…)  -> <a>
 *   [PLACEHOLDER …]     -> highlighted placeholder marker (anything in square brackets written in CAPITALS)
 * No HTML is injected (no dangerouslySetInnerHTML).
 */
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\[[A-Z0-9 &—–:\-/]{6,}\])/g;

export default function RichText({ text }) {
  if (text == null) return null;
  const parts = String(text).split(TOKEN);
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={i} href={link[2]} {...linkProps(link[2])}>
          {link[1]}
        </a>
      );
    }
    if (/^\[[A-Z0-9 &—–:\-/]{6,}\]$/.test(part)) {
      return (
        <mark key={i} className="ph-marker">
          {part}
        </mark>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
