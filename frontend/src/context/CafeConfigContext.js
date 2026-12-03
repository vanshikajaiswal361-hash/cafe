import React, { createContext, useContext, useEffect, useState } from "react";
import api from "@/lib/api";

const FALLBACK = {
  cafe_name: "Café Lunaire",
  tagline: "Coffee, bread & confection composed under a waxing moon.",
  show_locations: true,
  currency: "€",
};

const CafeConfigContext = createContext(null);

export function useCafeConfig() {
  return useContext(CafeConfigContext);
}

export function CafeConfigProvider({ children }) {
  const [settings, setSettings] = useState(FALLBACK);
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("lunaire-theme") || "espresso");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("lunaire-theme", theme);
  }, [theme]);

  const fetchSettings = () => {
    api.get("/settings")
      .then((r) => setSettings({ ...FALLBACK, ...r.data }))
      .catch(() => {})
      .finally(() => setReady(true));
  };

  useEffect(() => {
    fetchSettings();
    window.addEventListener("cafe-settings-updated", fetchSettings);
    return () => window.removeEventListener("cafe-settings-updated", fetchSettings);
  }, []);

  useEffect(() => {
    if (settings.cafe_name) document.title = settings.cafe_name;
  }, [settings.cafe_name]);

  return (
    <CafeConfigContext.Provider value={{ settings, ready, theme, setTheme }}>
      {children}
    </CafeConfigContext.Provider>
  );
}

export default CafeConfigContext;
