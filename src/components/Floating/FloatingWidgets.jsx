import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { contactWidgets } from '../../data/footer';

/**
 * Floating elements of the official page:
 *  - vertical "Admission Enquiry" tab that slides a panel in from the right
 *  - WhatsApp floating button (desktop)
 *  - back-to-top button
 *  - mobile sticky bar (Whatsapp | Admission | Phone)
 *
 * The official enquiry panel contains a data-collecting web form with reCAPTCHA. This prototype
 * does NOT collect personal data; the panel links to the official form instead.
 */
export default function FloatingWidgets() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 100);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!enquiryOpen) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setEnquiryOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enquiryOpen]);

  return (
    <>
      <button type="button" className="enquiry-tab" onClick={() => setEnquiryOpen(true)} aria-haspopup="dialog">
        Admission Enquiry
      </button>

      <div className={`enquiry-overlay ${enquiryOpen ? 'is-open' : ''}`} onClick={() => setEnquiryOpen(false)} aria-hidden="true" />
      <aside className={`enquiry-panel ${enquiryOpen ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="enquiry-title" inert={!enquiryOpen}>
        <button ref={closeRef} type="button" className="enquiry-panel__close" onClick={() => setEnquiryOpen(false)} aria-label="Close admission enquiry">
          <X size={28} />
        </button>
        <div className="enquiry-panel__head">
          <img src="/assets/branding/sathyabama-logo.svg" alt="Sathyabama Institute of Science and Technology" width="170" height="38" className="enquiry-panel__logo" />
          <h2 id="enquiry-title">Admission Enquiry 2026</h2>
        </div>
        <p>
          Admission enquiries for <strong>B.E. CSE – Artificial Intelligence and Machine Learning</strong> and all other
          programmes are handled by the University Admissions Office through the official enquiry form.
        </p>
        <a className="enquiry-panel__cta" href={contactWidgets.admission.href} target="_blank" rel="noopener noreferrer">
          Open the official Admission Enquiry form
        </a>
        <ul className="enquiry-panel__contacts">
          <li>
            <a href={contactWidgets.phone.href}>Call the Admissions Office</a>
          </li>
          <li>
            <a href={contactWidgets.whatsapp.href} target="_blank" rel="noopener noreferrer">
              WhatsApp enquiry
            </a>
          </li>
        </ul>
        <p className="enquiry-panel__note">
          This review prototype does not collect personal information. The official form (with its consent checkbox and
          CAPTCHA) opens on sathyabama.ac.in.
        </p>
      </aside>

      <a className="whatsapp-float" href={contactWidgets.whatsapp.href} target="_blank" rel="noopener noreferrer" title="Whatsapp Enquiry">
        <span className="sr-only">Whatsapp Enquiry</span>
      </a>

      <button
        type="button"
        className={`back-to-top ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      />

      <div className="mob-sticky-btm">
        <a className="mob-sticky-btm__whatsapp" href={contactWidgets.whatsapp.href} target="_blank" rel="noopener noreferrer">
          {contactWidgets.whatsapp.label}
        </a>
        <a className="mob-sticky-btm__admission" href={contactWidgets.admission.href} target="_blank" rel="noopener noreferrer">
          {contactWidgets.admission.label}
        </a>
        <a className="mob-sticky-btm__phone" href={contactWidgets.phone.href}>
          {contactWidgets.phone.label}
        </a>
      </div>
    </>
  );
}
