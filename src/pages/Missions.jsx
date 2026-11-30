const MISSIONS = [
  { id: 1, title: "Join HOT Mining Official Channel", reward: 100, link: "https://t.me/" },
  { id: 2, title: "Verify your TON wallet", reward: 80, link: "" },
  { id: 3, title: "Follow us on X", reward: 60, link: "https://x.com/" },
];

export default function Missions() {
  return (
    <>
      <div className="eyebrow">Earn more</div>
      <h1 className="title">Mission <span className="grad">center.</span></h1>
      <p className="sub">Complete tasks to earn extra HOT.</p>

      <div className="card glow">
        <div className="label">Earned from missions</div>
        <div className="big-number">0<span className="unit">HOT</span></div>
      </div>

      <div className="card">
        {MISSIONS.map((m) => (
          <div className="row" key={m.id}>
            <div>
              <b>{m.title}</b>
              <div className="muted">+{m.reward} HOT</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {m.link && <a className="btn small ghost" href={m.link} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>Join</a>}
              <button className="btn small">Verify</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
