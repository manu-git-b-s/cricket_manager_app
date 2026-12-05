import { useEffect, useState } from "react";
import {
  createMatch,
  recordBall as recordBallInState,
  undoLastBall,
  startSecondInnings as startSecondInningsInState,
} from "../utils/matchEngine";
import { getJSON, setJSON, remove } from "../utils/storage";

const STORAGE_KEY = "cricket_match";

export function useMatch() {
  const [match, setMatch] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getJSON(STORAGE_KEY, null).then((saved) => {
      if (!cancelled) {
        setMatch(saved);
        setLoaded(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (match) {
      setJSON(STORAGE_KEY, match);
    } else {
      remove(STORAGE_KEY);
    }
  }, [match, loaded]);

  const startMatch = (config) => setMatch(createMatch(config));
  const recordBall = (ballType) => setMatch((current) => recordBallInState(current, ballType));
  const undo = () => setMatch((current) => undoLastBall(current));
  const startSecondInnings = () => setMatch((current) => startSecondInningsInState(current));
  const endMatch = () => setMatch(null);

  return { match, startMatch, recordBall, undo, startSecondInnings, endMatch, loaded };
}
