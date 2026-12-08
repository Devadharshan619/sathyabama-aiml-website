import { newsTicker, breadcrumb } from '../../data/navigation';

/** "NEWS UPDATE" ticker + breadcrumb strip (the official .content-top region). */
export default function NewsTicker() {
  const duration = `${Math.max(40, newsTicker.length * 6)}s`;
  const items = [...newsTicker, ...newsTicker]; // duplicated for a seamless loop

  return (
    <div className="content-top">
      <section className="news-ticker" aria-label="News update">
        <h2 className="news-ticker__title">News Update</h2>
        <div className="news-ticker__viewport">
          <div className="news-ticker__track" style={{ '--ticker-duration': duration }}>
            {items.map((n, i) => (
              <a
                key={`${n.href}-${i}`}
                href={n.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={i >= newsTicker.length ? true : undefined}
                tabIndex={i >= newsTicker.length ? -1 : undefined}
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <nav className="container breadcrumb-wrap" aria-label="Breadcrumb">
        <ol className="breadcrumb">
          {breadcrumb.map((b) => (
            <li key={b.label} className={b.home ? 'breadcrumb__home' : b.href ? '' : 'active'} aria-current={b.href ? undefined : 'page'}>
              {b.href ? (
                <a href={b.href} target="_blank" rel="noopener noreferrer" title={b.home ? 'Home' : undefined}>
                  {b.home ? <span className="sr-only">Home</span> : b.label}
                </a>
              ) : (
                b.label
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
