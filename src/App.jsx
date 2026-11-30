import { useEffect, useState } from "react";
import Home from "./pages/Home.jsx";
import Level from "./pages/Level.jsx";
import Missions from "./pages/Missions.jsx";
import Refer from "./pages/Refer.jsx";
import Wallet from "./pages/Wallet.jsx";

const TABS = [
  { id: "home", label: "Home", icon: "🔥" },
  { id: "level", label: "Level", icon: "🏆" },
  { id: "missions", label: "Missions", icon: "🎯" },
  { id: "refer", label: "Refer", icon: "👥" },
  { id: "wallet", label: "Wallet", icon: "👛" },
];

export default function App() {
  const [tab, setTab] = useState("home");
  const [user, setUser] = useState({ id: "guest", name: "Guest", username: "", photo: "" });

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      const u = tg.initDataUnsafe?.user;
      if (u) {
        setUser({
          id: String(u.id),
          name: [u.first_name, u.last_name].filter(Boolean).join(" "),
          username: u.username || "",
          photo: u.photo_url || "",
        });
      }
    }
  }, []);

  const props = { user };

  return (
    <div className="app">
      {tab === "home" && <Home {...props} />}
      {tab === "level" && <Level {...props} />}
      {tab === "missions" && <Missions {...props} />}
      {tab === "refer" && <Refer {...props} />}
      {tab === "wallet" && <Wallet {...props} />}

      <nav className="tabs">
        {TABS.map((t) => (
          <button key={t.id} className={"tab" + (tab === t.id ? " active" : "")} onClick={() => setTab(t.id)}>
            <span className="ic">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
      }
