export default function Confirmation({ message, onNavigate }) {
  return (
    <div className="panel">
      <div className="card center">
        <div className="seal" aria-hidden="true">✓</div>
        <h2 className="display">All done</h2>
        <p className="lede">{message}</p>
        <button className="btn btn-primary" onClick={() => onNavigate("home")}>
          Back to home
        </button>
      </div>
    </div>
  );
}
