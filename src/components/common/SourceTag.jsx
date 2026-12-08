import { REVIEW_MODE, SOURCES } from '../../config/site';

/** Small provenance label shown only while REVIEW_MODE is on (see src/config/site.js). */
export default function SourceTag({ source, className = '' }) {
  if (!REVIEW_MODE || !source || !SOURCES[source]) return null;
  const { label, tone } = SOURCES[source];
  return (
    <span className={`source-tag source-tag--${tone} ${className}`} title={`Content source class ${source}: ${label}`}>
      {source} · {label}
    </span>
  );
}
