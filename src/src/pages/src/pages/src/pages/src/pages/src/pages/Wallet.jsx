import { TonConnectButton, useTonAddress } from "@tonconnect/ui-react";

export default function Wallet({ user }) {
  const address = useTonAddress();

  return (
    <>
      <div className="eyebrow">Your account</div>
      <h1 className="title">My <span className="grad">wallet.</span></h1>

      <div className="card">
        <div className="row">
          <div className="left">
            {user.photo ? (
              <img src={user.photo} alt="" style={{ width: 52, height: 52, borderRadius: "50%" }} />
            ) : (
              <img src="/logo.svg" alt="" style={{ width: 52, height: 52 }} />
            )}
            <div>
              <b>{user.name || "Guest"}</b>
              <div className="muted">{user.username ? "@" + user.username : "No username"}</div>
              <div className="muted mono">ID: {user.id}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card glow">
        <div className="label">Terminal balance</div>
        <div className="big-number">0.0000<span className="unit">HOT</span></div>
        <br />
        <button className="btn" disabled>Withdraw HOT</button>
        <p className="muted center" style={{ marginTop: 8 }}>Withdrawals open once your wallet is connected and verified.</p>
      </div>

      <div className="card">
        <div className="label">TON connection</div>
        <br />
        <TonConnectButton />
        {address && <div className="copybox mono">{address}</div>}
      </div>
    </>
  );
}
