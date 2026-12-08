import RichText from '../common/RichText';
import SourceTag from '../common/SourceTag';
import { ImagePlaceholder } from '../common/Placeholder';
import { aimlEvents, cseEvents, eventArchives } from '../../data/events';
import { linkProps } from '../../utils/links';

function EventItem({ event }) {
  const image = event.image ? (
    <figure className="block-figure">
      <img src={event.image} alt={event.alt || 'Department event photograph'} width={event.width} height={event.height} loading="lazy" decoding="async" />
    </figure>
  ) : null;

  return (
    <article className="event-item">
      {event.heading && <p className="block-strong">{event.heading}</p>}
      {event.imageFirst && image}
      <p className="text-align-justify">
        <RichText text={event.text} />
      </p>
      {!event.imageFirst && image}
      {event.placeholder && <ImagePlaceholder label={event.imageLabel} width={1000} height={667} className="block-figure" />}
    </article>
  );
}

/** Content of the "Events" accordion: AI & ML events first, then parent-department events. */
export default function EventsList() {
  return (
    <>
      <div className="events-group">
        <p className="events-group__title">
          AI & ML Events <SourceTag source="E" />
        </p>
        {aimlEvents.map((e, i) => (
          <EventItem key={i} event={e} />
        ))}
      </div>
      <div className="events-group">
        <p className="events-group__title">
          Department of CSE Events <SourceTag source="C" />
        </p>
        {cseEvents.map((e) => (
          <EventItem key={e.image} event={e} />
        ))}
      </div>
      {eventArchives.map((a) => (
        <p className="text-align-justify" key={a.href}>
          <a href={a.href} {...linkProps(a.href)}>
            {a.label}
          </a>
        </p>
      ))}
    </>
  );
}
