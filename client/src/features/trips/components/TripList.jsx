import TripCard from "./TripCard";

function TripList({ trips }) {
  return trips.map((trip) => <TripCard key={trip.eid} trip={trip} />);
}

export default TripList;