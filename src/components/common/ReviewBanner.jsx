import { useState } from 'react';
import { X } from 'lucide-react';
import { REVIEW_MODE, SOURCES } from '../../config/site';

/** Thin notice explaining the review tags. Shown only while REVIEW_MODE is on. */
export default function ReviewBanner() {
  const [open, setOpen] = useState(true);
  if (!REVIEW_MODE || !open) return null;
  return (
    <div className="review-banner container" role="note">
      <p>
        <strong>Review copy for the Department / Year Coordinator.</strong> Coloured tags show where each section comes from:
        {Object.entries(SOURCES).map(([key, s]) => (
          <span key={key} className={`source-tag source-tag--${s.tone}`}>
            {key} · {s.label}
          </span>
        ))}
        Official assets require institutional approval before public release.
      </p>
      <button type="button" onClick={() => setOpen(false)} aria-label="Hide review notice">
        <X size={16} />
      </button>
    </div>
  );
}
