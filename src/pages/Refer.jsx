const BOT = "YOUR_BOT_NAME";

export default function Refer({ user }) {
  const link = `https://t.me/${BOT}?startapp=${user.id}`;
  const copy = () => navigator.clipboard?.writeText(link);
  const share = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent("Mine HOT coins with me!")}`;
    window.Telegram?.WebApp?.openTelegramLink ? window.Telegram.WebApp.openTelegramLink(url) : window.open(url, "_blank");
  };

  return (
    <>
      <div className="eyebrow">Referral network</div>
      <h1 className="title">Invite <span className="grad">friends.</span></h1>
      <p className="sub">Get 100 HOT instantly for every verified friend, plus 5% of what they earn.</p>

      <div className="card glow">
        <div className="label">Your invite link</div>
        <div className="copybox mono">{link}</div>
        <button className="btn" onClick={share}>Share Invite</button>
        <br /><br />
        <button className="btn ghost" onClick={copy}>Copy Link</button>
      </div>

      <div className="card">
        <div className="stats">
          <div className="stat"><span className="label">Qualified</span><b>0</b></div>
          <div className="stat"><span className="label">Pending</span><b>0</b></div>
          <div className="stat"><span className="label">Commission</span><b>0.00 HOT</b></div>
        </div>
      </div>
    </>
  );
}
