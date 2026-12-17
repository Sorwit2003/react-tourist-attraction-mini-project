import TripCard from "./TripCard";

function TripList({ trips, onTagClick }) {
  return trips.map((trip) => (
    <TripCard key={trip.eid} trip={trip} onTagClick={onTagClick} />
  ));
}

export default TripList;