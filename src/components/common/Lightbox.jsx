import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/** Simple accessible image viewer (the official testimonials link to the full-size image). */
export default function Lightbox({ image, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!image) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [image, onClose]);

  if (!image) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.alt} onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close image">
        <X size={26} />
      </button>
      <img src={image.src} alt={image.alt} onClick={(e) => e.stopPropagation()} />
    </div>
  );
}
