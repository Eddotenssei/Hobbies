export default function FavoriteHobbies({ hobby }) {
  if (hobby.length === 0) {
    return (
      <div className="favorite-hobbies empty-state">
        <p>No favorite hobbies yet.</p>
      </div>
    );
  }

  return (
    <div className="favorite-hobbies">
      <h2>Favorite Hobbies</h2>
      <ul>
        {hobby.map((h, index) => (
          <li key={index} className="hobby-item favorite">
            <span className="hobby-name">{h}</span>
            <span className="favorite-star">⭐</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
