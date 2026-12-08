import { socialConnect, appLinks, footerColumns, copyright, footerBottom } from '../../data/footer';
import { linkProps } from '../../utils/links';

/** "Connect with us" strip, dark footer with menu columns, and the footer-bottom legal links. */
export default function Footer() {
  return (
    <>
      <section className="connect-bar" aria-label="Connect with us">
        <div className="connect-bar__inner">
          <div className="connect-bar__col">
            <h3>Connect With Us</h3>
            <div className="connect-social">
              {socialConnect.map((s) => (
                <a key={s.id} className={`connect-sprite connect-sprite--${s.id}`} href={s.href} target="_blank" rel="noopener noreferrer">
                  <span className="sr-only">{s.label}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="connect-bar__col connect-bar__col--apps">
            <h3>Download App</h3>
            {appLinks.map((a) => (
              <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer">
                <img src={a.img} alt={a.label} width={a.width} height={a.height} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <img src="/assets/branding/sathyabama-logo.svg" alt="Sathyabama Institute of Science and Technology" width="263" height="58" loading="lazy" />
            <p>{copyright}</p>
          </div>
          <nav className="footer__menus" aria-label="Footer navigation">
            {footerColumns.map((col) => (
              <div className="footer__col" key={col.label}>
                <a className="footer__col-title" href={col.href} {...linkProps(col.href)}>
                  {col.label}
                </a>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} {...linkProps(l.href)}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </footer>

      <div className="footer-bottom">
        <div className="container">
          <p className="footer-bottom__updated">
            <strong>{footerBottom.lastUpdated}</strong> &nbsp;|&nbsp;{' '}
            <a href={footerBottom.whatsappChannel.href} target="_blank" rel="noopener noreferrer">
              <strong>{footerBottom.whatsappChannel.label}</strong>
            </a>
          </p>
          <p className="footer-bottom__links">
            {footerBottom.links.map((l, i) => (
              <span key={l.label}>
                <a href={l.href} {...linkProps(l.href)}>
                  {l.label}
                </a>
                {i < footerBottom.links.length - 1 && ' // '}
              </span>
            ))}
          </p>
          <p className="footer-bottom__note">
            Academic prototype prepared for departmental review — not an official Sathyabama website. Official content ©
            Sathyabama Institute of Science and Technology; see CONTENT-SOURCE-REGISTER.md.
          </p>
        </div>
      </div>
    </>
  );
}
