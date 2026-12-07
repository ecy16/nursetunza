export default function Marquee({ items, label, seconds = 40 }) {
  const row = items.map(i => <span className="mq-item" key={i}>{i}</span>);
  return (
    <div className="mq" role="group" aria-label={label}>
      <div className="mq-track" style={{ animationDuration: seconds + 's' }}>
        <div className="mq-row">{row}</div>
        <div className="mq-row" aria-hidden="true">{row}</div>
      </div>
    </div>
  );
}