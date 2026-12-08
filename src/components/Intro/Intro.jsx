import Blocks from '../common/Blocks';
import SourceTag from '../common/SourceTag';
import Marquee from '../Marquee/Marquee';
import Lightbox from '../common/Lightbox';
import { useState } from 'react';
import { pageTitle, banners, intro, convocationLink } from '../../data/department';
import { recruiterLogos, testimonials } from '../../data/placements';

/** Page title, banners, overview text, recruiters and testimonials (official .school-desc block). */
export default function Intro() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section className="school-desc" id="overview" data-search-title="Department Overview">
      <h1 className="page-title">{pageTitle}</h1>

      {banners.map((b) => (
        <figure className="banner" key={b.src}>
          <img src={b.src} alt={b.alt} width={b.width} height={b.height} fetchPriority="high" />
          <SourceTag source={b.source} className="source-tag--overlay" />
        </figure>
      ))}

      {intro.map((group, i) => (
        <div className="intro-group" key={i}>
          <SourceTag source={group.source} />
          {group.heading && <h2 className="sr-only">{group.heading}</h2>}
          <Blocks blocks={group.blocks} />
        </div>
      ))}

      <p className="text-align-center convocation">
        <a href={convocationLink.href} target="_blank" rel="noopener noreferrer">
          {convocationLink.label}
        </a>
      </p>

      <div id="recruiters" data-search-title="Our Top Recruiters">
        <h2 className="red-heading text-align-center">
          Our Top Recruiters <SourceTag source="B" />
        </h2>
        <Marquee
          label="Our top recruiters"
          className="marquee--logos"
          items={recruiterLogos}
          speed={55}
          renderItem={(logo) => <img src={logo.src} alt={logo.alt} width="150" height="108" loading="lazy" />}
        />
      </div>

      <div id="testimonials" data-search-title="Student Testimonials">
        <p className="red-heading red-heading--p text-align-center">
          Student Testimonials <SourceTag source="C" />
        </p>
        <Marquee
          label="Student testimonials"
          className="marquee--testimonials"
          items={testimonials}
          speed={35}
          renderItem={(t, duplicate) => (
            <button type="button" className="testimonial-card" onClick={() => setLightbox(t)} tabIndex={duplicate ? -1 : undefined} aria-label={`Open ${t.alt}`}>
              <img src={t.src} alt={t.alt} loading="lazy" />
            </button>
          )}
        />
      </div>

      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
