import { LEVELS, levelForHolding } from "../levels.js";

export default function Level() {
  const holding = 0;
  const current = levelForHolding(holding);

  return (
    <>
      <div className="eyebrow">Holding based</div>
      <h1 className="title">Mining <span className="grad">levels.</span></h1>
      <p className="sub">Level 1 is free. Hold more HOT in your wallet to unlock higher daily mining.</p>

      <div className="card">
        {LEVELS.map((l) => (
          <div key={l.level} className={"row" + (l.level === current.level ? " tier current" : "")}>
            <div className="left">
              <div className="badge">{l.level}</div>
              <div>
                <b>Level {l.level}</b>
                <div className="muted">{l.hold === 0 ? "Free" : `Hold ${l.hold.toLocaleString()} HOT`}</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <b className="grad">{l.daily.toLocaleString()}</b>
              <div className="muted">HOT / day</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
