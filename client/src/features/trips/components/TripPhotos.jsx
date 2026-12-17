function TripPhotos({ photos, title }) {
    return (
      <div className="trip-card__thumbnails">
        {photos.map((photo) => (
          <img key={photo} src={photo} alt={title} className="trip-card__thumbnail" />
        ))}
      </div>
    );
  }
  
  export default TripPhotos;