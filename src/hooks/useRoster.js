import { useEffect, useState } from "react";
import { getJSON, setJSON } from "../utils/storage";

const STORAGE_KEY = "cricket_roster";

export function useRoster() {
  const [players, setPlayers] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getJSON(STORAGE_KEY, []).then((saved) => {
      if (!cancelled) {
        setPlayers(saved);
        setLoaded(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return; // don't overwrite stored data before the initial load lands
    setJSON(STORAGE_KEY, players);
  }, [players, loaded]);

  const addPlayer = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setPlayers((prev) => [...prev, { id: Date.now(), name: trimmed }]);
  };

  const removePlayer = (id) => {
    setPlayers((prev) => prev.filter((player) => player.id !== id));
  };

  return { players, addPlayer, removePlayer, loaded };
}
