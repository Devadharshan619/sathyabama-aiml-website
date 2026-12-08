import SourceTag from '../common/SourceTag';
import { alumni } from '../../data/placements';

/** "Distinguished Alumni" row of bordered photo cards. */
export default function Alumni() {
  return (
    <section className="notable-alumni" id="alumni" data-search-title="Distinguished Alumni">
      <h2 className="block-title block-title--center">
        {alumni.title} <SourceTag source={alumni.source} />
      </h2>
      <div className="alumni-grid">
        {alumni.items.map((a) => (
          <figure className="alumni-card" key={a.name}>
            <img src={a.image} alt={a.name} width="189" height="200" loading="lazy" />
            <figcaption>{a.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
