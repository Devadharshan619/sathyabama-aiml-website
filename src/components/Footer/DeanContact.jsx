import SourceTag from '../common/SourceTag';
import { dean } from '../../data/department';

/** Maroon contact bar at the end of the school page. */
export default function DeanContact() {
  return (
    <section className="dean-info" id="contact" data-search-title="Contact">
      <div className="dean-info__name">
        <div>{dean.name}</div>
        <div>{dean.designation}</div>
        <SourceTag source={dean.source} />
      </div>
      <div className="dean-info__contact">
        <a className="dean-info__phone" href={dean.phoneHref}>
          {dean.phone}
        </a>
        <a className="dean-info__email" href={`mailto:${dean.email}`}>
          {dean.email}
        </a>
      </div>
    </section>
  );
}
