import { Undo2 } from "lucide-react";
import { BALL, oversLabel, maxWickets } from "../utils/matchEngine";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const BUTTONS = [
  { type: BALL.DOT, label: "0", className: "" },
  { type: BALL.ONE, label: "1", className: "" },
  { type: BALL.TWO, label: "2", className: "" },
  { type: BALL.THREE, label: "3", className: "" },
  { type: BALL.FOUR, label: "4", className: "boundary" },
  { type: BALL.FIVE, label: "5", className: "" },
  { type: BALL.SIX, label: "6", className: "boundary" },
  { type: BALL.WIDE, label: "Wide", className: "extra" },
  { type: BALL.NO_BALL, label: "No Ball", className: "extra" },
  { type: BALL.WICKET, label: "Out", className: "wicket" },
];

const BUTTON_STYLES = {
  "": "bg-card border-border text-foreground",
  boundary: "bg-sky-50 border-sky-200 text-sky-700",
  extra: "bg-amber-50 border-amber-200 text-amber-700",
  wicket: "bg-red-50 border-red-200 text-red-700",
};

const PILL_STYLES = {
  "": "bg-muted text-foreground/80",
  boundary: "bg-sky-100 text-sky-700",
  extra: "bg-amber-100 text-amber-700",
  wicket: "bg-red-100 text-red-700",
};

function teamName(team) {
  return team === "A" ? "Team 1" : "Team 2";
}

function resultText(result) {
  if (!result.winner) return "Match tied";
  const unit = result.by.value === 1 ? result.by.type.slice(0, -1) : result.by.type;
  return `${teamName(result.winner)} won by ${result.by.value} ${unit}`;
}

function pillClass(label) {
  if (label === "W") return "wicket";
  if (label === "Wd" || label === "Nb") return "extra";
  if (label === "4" || label === "6") return "boundary";
  return "";
}

function ScoreboardScreen({ match, recordBall, undo, startSecondInnings, onNewMatch }) {
  const wicketsAvailable = maxWickets(match);

  if (match.status === "innings_break") {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-8 pt-6">
        <h2 className="mb-4 text-lg font-bold text-foreground">Innings Break</h2>
        <div className="rounded-xl border border-border bg-card p-6 text-center leading-relaxed">
          <p>
            <strong>{teamName(match.firstInnings.team)}</strong> scored{" "}
            <strong>
              {match.firstInnings.runs}/{match.firstInnings.wickets}
            </strong>{" "}
            in {oversLabel(match.firstInnings.legalBalls)} overs
          </p>
          <p className="mt-2">
            {teamName(match.battingTeam)} need <strong>{match.target}</strong> runs to win.
          </p>
        </div>
        <Button size="lg" className="mt-4" onClick={startSecondInnings}>
          Start 2nd Innings
        </Button>
      </div>
    );
  }

  if (match.status === "complete") {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-8 pt-6">
        <h2 className="mb-4 text-lg font-bold text-foreground">Match Complete</h2>
        <div className="rounded-xl border border-border bg-card p-6 text-center leading-relaxed">
          <p className="text-lg font-extrabold text-primary">{resultText(match.result)}</p>
          <p className="mt-2 text-sm">
            {teamName(match.firstInnings.team)}: {match.firstInnings.runs}/{match.firstInnings.wickets} (
            {oversLabel(match.firstInnings.legalBalls)})
          </p>
          <p className="text-sm">
            {teamName(match.battingTeam)}: {match.runs}/{match.wickets} ({oversLabel(match.legalBalls)})
          </p>
        </div>
        <Button size="lg" className="mt-4" onClick={onNewMatch}>
          New Match
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-8 pt-4">
      <div className="mb-3.5 rounded-2xl bg-primary p-5 text-primary-foreground shadow-lg">
        <div className="flex items-baseline justify-between">
          <span className="font-bold">{teamName(match.battingTeam)}</span>
          <span className="text-3xl font-extrabold tracking-tight">
            {match.runs}/{match.wickets}
          </span>
        </div>
        <div className="mt-1.5 text-xs text-primary-foreground/85">
          Overs {oversLabel(match.legalBalls)} / {match.overLimit} · Wickets left {wicketsAvailable - match.wickets}
        </div>
        {match.innings === 2 && (
          <div className="mt-1 text-xs font-bold text-amber-300">
            Target {match.target} · need {Math.max(match.target - match.runs, 0)} more
          </div>
        )}
      </div>

      <div className="mb-3.5 flex items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 py-2.5">
        <span className="shrink-0 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
          This over
        </span>
        <div className="flex flex-wrap gap-1.5">
          {match.thisOver.length === 0 ? (
            <span className="text-xs text-muted-foreground">— no balls yet —</span>
          ) : (
            match.thisOver.map((label, i) => (
              <span
                key={i}
                className={cn(
                  "flex h-6 min-w-6 items-center justify-center rounded-lg px-1.5 text-xs font-bold",
                  PILL_STYLES[pillClass(label)]
                )}
              >
                {label}
              </span>
            ))
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {BUTTONS.map((button) => (
          <button
            key={button.type}
            onClick={() => recordBall(button.type)}
            className={cn(
              "flex min-h-[68px] items-center justify-center rounded-2xl border text-xl font-bold shadow-sm transition active:scale-[0.93]",
              button.className === "extra" ? "text-sm" : button.className === "wicket" ? "text-base" : "",
              BUTTON_STYLES[button.className]
            )}
          >
            {button.label}
          </button>
        ))}
      </div>

      <Button
        variant="outline"
        className="mt-4"
        onClick={undo}
        disabled={match.history.length === 0}
      >
        <Undo2 className="h-4 w-4" /> Undo
      </Button>
    </div>
  );
}

export default ScoreboardScreen;
