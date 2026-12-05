import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import StageIndicator from "./components/StageIndicator";
import RosterScreen from "./components/RosterScreen";
import TeamsScreen from "./components/TeamsScreen";
import MatchSetupScreen from "./components/MatchSetupScreen";
import ScoreboardScreen from "./components/ScoreboardScreen";
import SettingsDialog from "./components/SettingsDialog";
import { useRoster } from "./hooks/useRoster";
import { useMatch } from "./hooks/useMatch";
import { useThemeColor } from "./hooks/useThemeColor";
import { generateTeams } from "./utils/teamGenerator";

function App() {
  const { players, addPlayer, removePlayer, loaded: rosterLoaded } = useRoster();
  const { match, startMatch, recordBall, undo, startSecondInnings, endMatch, loaded: matchLoaded } = useMatch();
  const { color, setColor } = useThemeColor();

  const [stage, setStage] = useState("roster");
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [teams, setTeams] = useState(null);

  // once the persisted match finishes loading, resume straight into it
  // (so backgrounding/killing the app mid-match doesn't lose the game)
  useEffect(() => {
    if (matchLoaded && match) setStage("match");
  }, [matchLoaded, match]);

  const toggleSelected = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectedNames = () =>
    players.filter((player) => selectedIds.has(player.id)).map((player) => player.name);

  const handleGenerateTeams = () => {
    setTeams(generateTeams(selectedNames()));
    setStage("teams");
  };

  const handleShuffle = () => {
    setTeams(generateTeams(selectedNames()));
  };

  const handleNewMatch = () => {
    endMatch();
    setTeams(null);
    setSelectedIds(new Set());
    setStage("roster");
  };

  if (!rosterLoaded || !matchLoaded) {
    return <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">Loading…</div>;
  }

  if (stage === "match" && match) {
    return (
      <div className="min-h-screen bg-background">
        <ScoreboardScreen
          match={match}
          recordBall={recordBall}
          undo={undo}
          startSecondInnings={startSecondInnings}
          onNewMatch={handleNewMatch}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between rounded-b-3xl bg-primary px-5 py-6 text-primary-foreground shadow-lg">
        <div className="flex items-center gap-2.5">
          <Trophy className="h-6 w-6 shrink-0" />
          <h1 className="text-xl font-bold">Cricket Manager</h1>
        </div>
        <SettingsDialog color={color} setColor={setColor} />
      </header>

      <StageIndicator stage={stage} />

      {stage === "roster" && (
        <RosterScreen
          players={players}
          addPlayer={addPlayer}
          removePlayer={removePlayer}
          selectedIds={selectedIds}
          toggleSelected={toggleSelected}
          onGenerateTeams={handleGenerateTeams}
        />
      )}

      {stage === "teams" && teams && (
        <TeamsScreen
          teamA={teams.teamA}
          teamB={teams.teamB}
          onShuffle={handleShuffle}
          onConfirm={() => setStage("setup")}
          onBack={() => setStage("roster")}
        />
      )}

      {stage === "setup" && teams && (
        <MatchSetupScreen
          teamA={teams.teamA}
          teamB={teams.teamB}
          onBack={() => setStage("teams")}
          onStart={(config) => {
            startMatch(config);
            setStage("match");
          }}
        />
      )}
    </div>
  );
}

export default App;
