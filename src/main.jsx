import React from "react";
import ReactDOM from "react-dom/client";
import { TonConnectUIProvider } from "@tonconnect/ui-react";
import App from "./src/App.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <TonConnectUIProvider manifestUrl={window.location.origin + "/tonconnect-manifest.json"}>
    <App />
  </TonConnectUIProvider>
);
