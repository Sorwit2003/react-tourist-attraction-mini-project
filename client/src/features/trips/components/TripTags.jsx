function TripTags({ tags, onTagClick }) {
    return (
      <div className="trip-card__tags">
        <span>หมวด</span>
        {tags.map((tag, index) => (
          <span key={tag}>
            {index > 0 && index === tags.length - 1 && "และ "}
            <button type="button" className="trip-card__tag" onClick={() => onTagClick(tag)}>
              {tag}
            </button>
          </span>
        ))}
      </div>
    );
  }
  
  export default TripTags;