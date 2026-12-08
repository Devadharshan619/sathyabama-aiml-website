import SourceTag from '../common/SourceTag';
import { programmes } from '../../data/academic';

/** Maroon "Programme Offered" block with UG / PG / Ph.D. cards. */
export default function ProgrammeOffered() {
  return (
    <section className="program-offered" id="programmes" data-search-title="Programme Offered">
      <div className="program-offered__rows">
        <h2 className="block-title block-title--white">
          {programmes.title} <SourceTag source={programmes.source} />
        </h2>
        <div className="program-offered__grid">
          {programmes.groups.map((g) => (
            <article className="program-card" key={g.id}>
              <img className="program-card__icon" src={g.icon} alt="" width="50" height="52" aria-hidden="true" />
              <h3 className="program-card__title">{g.title}</h3>
              <ul className="program-card__list">
                {g.items.map((item) => {
                  const text = typeof item === 'string' ? item : item.text;
                  const highlight = typeof item === 'object' && item.highlight;
                  return (
                    <li key={text} className={highlight ? 'is-highlight' : ''}>
                      {text}
                      {highlight && <span className="program-card__badge">This programme</span>}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
