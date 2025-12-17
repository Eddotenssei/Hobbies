export default function HobbyList({ hobby }) {
  if (hobby.length === 0) {
    return (
      <div className="hobby-list empty-state">
        <p>No hobbies added yet.</p>
      </div>
    );
  }

  return (
    <div className="hobby-list">
      <h2>Hobby List</h2>
      <ul>
        {hobby.map((h, index) => (
          <li key={index} className="hobby-item">
            <span className="hobby-name">{h}</span>
            <button className="">⭐</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
