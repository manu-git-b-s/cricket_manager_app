import { useEffect, useState } from "react";
import { getJSON, setJSON } from "../utils/storage";
import { hexToHslString, readableForeground } from "../utils/color";

const STORAGE_KEY = "theme_color";
const DEFAULT_COLOR = "#1f8a4c";

function applyThemeColor(hex) {
  const root = document.documentElement.style;
  const hsl = hexToHslString(hex);
  root.setProperty("--primary", hsl);
  root.setProperty("--ring", hsl);
  root.setProperty("--primary-foreground", readableForeground(hex));
}

export function useThemeColor() {
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getJSON(STORAGE_KEY, DEFAULT_COLOR).then((saved) => {
      if (cancelled) return;
      setColor(saved);
      applyThemeColor(saved);
      setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    applyThemeColor(color);
    setJSON(STORAGE_KEY, color);
  }, [color, loaded]);

  return { color, setColor, defaultColor: DEFAULT_COLOR };
}
