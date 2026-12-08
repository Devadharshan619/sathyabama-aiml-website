import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import NavMenu from '../Navigation/NavMenu';
import RankingRotator from './RankingRotator';
import SearchPanel from './SearchPanel';
import { socialTop, topMenu, loginMenu, mainNav, rankingLogos } from '../../data/navigation';
import { OFFICIAL_SITE } from '../../config/site';

/** Institutional header: top utility bar + maroon navigation bar (replica of the official header). */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const loginRef = useRef(null);

  useEffect(() => {
    if (!loginOpen) return undefined;
    const close = (e) => {
      if (!loginRef.current?.contains(e.target)) setLoginOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [loginOpen]);

  useEffect(() => {
    document.body.classList.toggle('mobile-menu-open', menuOpen);
  }, [menuOpen]);

  return (
    <>
      <header className="site-header" id="top">
        <div className="top-header">
          <div className="container top-header__inner">
            <div className="top-social" aria-label="Sathyabama on social media">
              {socialTop.map((s) => (
                <a key={s.id} className={`social-sprite social-sprite--${s.id}`} href={s.href} target="_blank" rel="noopener noreferrer">
                  <span className="sr-only">{s.label}</span>
                </a>
              ))}
            </div>

            <nav className="top-menu" aria-label="Top header menu">
              <NavMenu items={topMenu} className="top-menu__list" label="Top header menu" />
            </nav>

            <div className="top-actions">
              <div className="top-search">
                <button
                  type="button"
                  className="top-search__toggle"
                  aria-expanded={searchOpen}
                  aria-label="Search this page"
                  onClick={() => setSearchOpen((v) => !v)}
                >
                  <Search size={20} strokeWidth={2.6} />
                </button>
                <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />
              </div>
              <div className="top-search-inline">
                <SearchPanel open variant="inline" />
              </div>

              <div className={`login ${loginOpen ? 'is-open' : ''}`} ref={loginRef}>
                <button type="button" className="login__btn" aria-expanded={loginOpen} onClick={() => setLoginOpen((v) => !v)}>
                  Log in <span className="caret caret--white" aria-hidden="true" />
                </button>
                <ul className="login__menu">
                  {loginMenu.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ranking-mobile">
              <RankingRotator logos={rankingLogos} />
            </div>
          </div>
        </div>

        <div className="navbar">
          <div className="container navbar__inner">
            <a className="navbar__logo" href={OFFICIAL_SITE} target="_blank" rel="noopener noreferrer" title="Sathyabama Institute of Science and Technology – Home">
              <img src="/assets/branding/sathyabama-logo.svg" alt="Sathyabama Institute of Science and Technology (Deemed to be University) – Category 1 University by UGC" width="421" height="93" />
            </a>

            <button
              type="button"
              className={`navbar__toggle ${menuOpen ? 'is-active' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="icon-bar" />
              <span className="icon-bar" />
              <span className="icon-bar" />
            </button>

            <nav id="main-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
              <NavMenu items={mainNav} className="main-nav__list" label="Main navigation" onNavigate={() => setMenuOpen(false)} />
            </nav>

            <div className="ranking-desktop">
              <RankingRotator logos={rankingLogos} />
            </div>
          </div>
        </div>
      </header>
      <div className="header-spacer" aria-hidden="true" />
    </>
  );
}
