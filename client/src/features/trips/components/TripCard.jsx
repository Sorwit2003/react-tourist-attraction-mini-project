import ExternalLink from "../../../components/ExternalLink";
import { truncateText } from "../utils/truncateText";
import CopyLinkButton from "./CopyLinkButton";
import TripPhotos from "./TripPhotos";
import TripTags from "./TripTags";
import "./TripCard.css";

function TripCard({ trip, onTagClick }) {
  const [coverPhoto, ...otherPhotos] = trip.photos;

  return (
    <article className="trip-card">
      <img src={coverPhoto} alt={trip.title} className="trip-card__cover" />
      <div>
        <h2 className="trip-card__title">
          <ExternalLink href={trip.url}>{trip.title}</ExternalLink>
        </h2>
        <p className="trip-card__description">{truncateText(trip.description)}</p>
        <ExternalLink href={trip.url} className="trip-card__read-more">
          อ่านต่อ
        </ExternalLink>
        <TripTags tags={trip.tags} onTagClick={onTagClick} />
        <div className="trip-card__footer">
          <TripPhotos photos={otherPhotos.slice(0, 3)} title={trip.title} />
          <CopyLinkButton url={trip.url} />
        </div>
      </div>
    </article>
  );
}

export default TripCard;