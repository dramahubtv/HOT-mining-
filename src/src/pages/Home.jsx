import { useEffect, useState } from "react";
import { LEVELS } from "../levels.js";

const LANGS = [
  ["en", "English"], ["hi", "हिन्दी"], ["bn", "বাংলা"], ["ur", "اردو"], ["ar", "العربية"],
  ["es", "Español"], ["fr", "Français"], ["de", "Deutsch"], ["pt", "Português"], ["ru", "Русский"],
  ["tr", "Türkçe"], ["id", "Indonesia"], ["vi", "Tiếng Việt"], ["th", "ไทย"], ["zh", "中文"],
  ["ja", "日本語"], ["ko", "한국어"], ["it", "Italiano"], ["fa", "فارسی"], ["ta", "தமிழ்"],
  ["te", "తెలుగు"], ["mr", "मराठी"], ["gu", "ગુજરાતી"], ["pa", "ਪੰਜਾਬੀ"], ["ne", "नेपाली"],
];

const CYCLE_MS = 24 * 60 * 60 * 1000;
const fmt = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(s / 3600)).padStart(2, "0");
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const sec = String(s % 60).padStart(2, "0");
  return `${h}:${m}:${sec}`;
};

export default function Home({ user }) {
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");
  const [start, setStart] = useState(Number(localStorage.getItem("mineStart")) || Date.now());
  const [now, setNow] = useState(Date.now());
  const level = LEVELS[0];

  useEffect(() => {
    if (!localStorage.getItem("mineStart")) localStorage.setItem("mineStart", String(start));
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const elapsed = Math.min(now - start, CYCLE_MS);
  const pct = (elapsed / CYCLE_MS) * 100;
  const mined = (elapsed / CYCLE_MS) * level.daily;
  const done = elapsed >= CYCLE_MS;

  const claim = () => {
    const s = Date.now();
    localStorage.setItem("mineStart", String(s));
    setStart(s);
  };

  return (
    <>
      <div className="topbar">
        <div className="brand">
          <img src="/logo.svg" alt="HOT" />
          HOT Mining
        </div>
        <div className="pills">
          <select className="lang" value={lang} onChange={(e) => { setLang(e.target.value); localStorage.setItem("lang", e.target.value); }}>
            {LANGS.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
          </select>
          <span className="pill">Lv.{level.level}</span>
        </div>
      </div>

      <div className="eyebrow">ID: {user.id}</div>
      <h1 className="title">Mining <span className="grad">terminal.</span></h1>
      <p className="sub">Hello {user.name || "Miner"}, mine {level.daily} HOT every 24 hours.</p>

      <div className="card glow">
        <div className="balance-row">
          <div>
            <div className="label">Unclaimed balance</div>
            <div className="big-number">{mined.toFixed(4)}<span className="unit">HOT</span></div>
          </div>
          <img className="coin-big" src="/logo.svg" alt="HOT coin" />
        </div>
        <div className="stats">
          <div className="stat"><span className="label">Daily output</span><b>{level.daily} HOT</b></div>
          <div className="stat"><span className="label">Multiplier</span><b>1.00x</b></div>
        </div>
      </div>

      <div className="card">
        <div className="label">24-hour mining cycle</div>
        <div className="timer">{done ? "00:00:00" : fmt(CYCLE_MS - elapsed)}</div>
        <div className="progress"><div style={{ width: pct + "%" }} /></div>
        <div className="muted center">{pct.toFixed(0)}% complete</div>
        <br />
        <button className="btn" disabled={!done} onClick={claim}>
          {done ? `Claim ${level.daily} HOT` : "Mining in progress..."}
        </button>
      </div>
    </>
  );
}
