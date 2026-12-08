import RichText from './RichText';

/** Clearly marked text placeholder for information the department still has to supply. */
export function Placeholder({ title, text }) {
  return (
    <div className="placeholder-box" role="note">
      {title && (
        <p className="placeholder-box__title">
          <RichText text={title} />
        </p>
      )}
      {text && (
        <p className="placeholder-box__text">
          <RichText text={text} />
        </p>
      )}
    </div>
  );
}

/** Image-shaped placeholder that keeps the intended aspect ratio. */
export function ImagePlaceholder({ label, width = 800, height = 533, className = '' }) {
  return (
    <div
      className={`image-placeholder ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, maxWidth: width }}
      role="img"
      aria-label={label}
    >
      <span>{label}</span>
      <small>
        {width} × {height} px · replace with an approved photograph
      </small>
    </div>
  );
}
