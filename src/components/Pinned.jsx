function Pinned({ messages }) {
  const pinned = messages.filter(m => m.pinned);

  if (pinned.length === 0) return null;

  return (
    <div className="pinned-box">
      <h4>📌 Pinned</h4>
      {pinned.map(m => (
        <div key={m._id} className="pinned-item">
          {m.content}
        </div>
      ))}
    </div>
  );
}

export default Pinned;