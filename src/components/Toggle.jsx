export default function Toggle({ compact, onToggle }) {
  return (
    <button className="toggle-btn" onClick={onToggle}>
      Режим: {compact ? "Compact" : "Normal"}
    </button>
  );
}
