import RichText from '../common/RichText';
import SourceTag from '../common/SourceTag';
import { visionMission } from '../../data/department';

/** Two bordered boxes: Vision and Mission. */
export default function VisionMission() {
  return (
    <section className="vision-mission" id="vision-mission" data-search-title="Vision and Mission">
      <div className="vision-mission__grid">
        <div className="vm-box">
          <h2 className="vm-box__label">Vision</h2>
          <p className="text-align-justify">{visionMission.vision}</p>
        </div>
        <div className="vm-box">
          <h2 className="vm-box__label">Mission</h2>
          <ul className="sb-list">
            {visionMission.mission.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="aiml-note">
        <SourceTag source={visionMission.source} /> <RichText text={visionMission.note} />
      </p>
    </section>
  );
}
