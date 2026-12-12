import "./Display.css";

function Display({ history, value }) {
  return (
    <section className="display" aria-label="Calculator display">
      <div className="display-history">{history}</div>
      <div className="display-value">{value}</div>
    </section>
  );
}

export default Display;
