import { useEffect, useState } from 'react';

/** Rotating ranking / accreditation logos (the official header cycles them in a 140×80 box). */
export default function RankingRotator({ logos, interval = 3500 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || logos.length < 2) return undefined;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % logos.length), interval);
    return () => window.clearInterval(id);
  }, [paused, logos.length, interval]);

  return (
    <div
      className="ranking-rotator"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="University rankings and accreditations"
      role="region"
    >
      {logos.map((logo, i) => (
        <img
          key={logo.src}
          src={logo.src}
          alt={logo.alt}
          width="140"
          height="80"
          className={i === index ? 'is-active' : ''}
          aria-hidden={i === index ? undefined : true}
        />
      ))}
    </div>
  );
}
