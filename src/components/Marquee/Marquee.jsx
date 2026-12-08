import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * Continuous horizontal scroller (replaces the official page's <marquee> elements).
 * Pauses on hover/focus and has a visible pause button for accessibility.
 */
export default function Marquee({ items, renderItem, speed = 40, className = '', label }) {
  const [paused, setPaused] = useState(false);
  const duration = `${Math.max(20, items.length * (100 / speed) * 2.2)}s`;
  const loop = [...items, ...items];

  return (
    <div className={`marquee ${paused ? 'is-paused' : ''} ${className}`} role="region" aria-label={label}>
      <div className="marquee__viewport">
        <div className="marquee__track" style={{ '--marquee-duration': duration }}>
          {loop.map((item, i) => (
            <div className="marquee__item" key={i} aria-hidden={i >= items.length ? true : undefined}>
              {renderItem(item, i >= items.length)}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="marquee__control" onClick={() => setPaused((p) => !p)} aria-label={paused ? `Play ${label}` : `Pause ${label}`}>
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
}
