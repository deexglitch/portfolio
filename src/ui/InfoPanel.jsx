import './InfoPanel.css';

// The HTML panel that appears when a trinket is clicked.
export default function InfoPanel({ trinket, onClose }) {
  if (!trinket) return null;

  return (
    <aside className="info-panel">
      <h2>{trinket.title}</h2>
      <p>{trinket.text}</p>
      <button onClick={onClose}>Close</button>
    </aside>
  );
}
