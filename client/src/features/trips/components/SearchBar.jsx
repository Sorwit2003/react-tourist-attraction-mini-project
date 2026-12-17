import "./SearchBar.css";

function SearchBar({ searchText, onSearchTextChange }) {
  return (
    <label className="search-bar">
      ค้นหาที่เที่ยว
      <input
        className="search-bar__input"
        value={searchText}
        onChange={(event) => onSearchTextChange(event.target.value)}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
      />
    </label>
  );
}

export default SearchBar;