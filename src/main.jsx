// src/main.jsx
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client"; // PERBAIKAN: Pastikan ini benar
import SplashScreen from "./components/splash/SplashScreen";
import App from "./App";
import "./index.css";

function AppRoot() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return <App />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>
);
