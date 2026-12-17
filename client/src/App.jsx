import { useState } from "react";
import SearchBar from "./features/trips/components/SearchBar";
import { useTrips } from "./features/trips/hooks/useTrips";

function App() {
  const [searchText, setSearchText] = useState("");
  const { trips, errorMessage } = useTrips(searchText);

  return (
    <main>
      <h1 className="page-title">เที่ยวไหนดี</h1>
      <SearchBar searchText={searchText} onSearchTextChange={setSearchText} />
      {errorMessage && <p>{errorMessage}</p>}
      {trips.map((trip) => (
        <p key={trip.eid}>{trip.title}</p>
      ))}
    </main>
  );
}

export default App;