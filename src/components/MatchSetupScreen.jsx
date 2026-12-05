import { useState } from "react";
import { Minus, Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function MatchSetupScreen({ teamA, teamB, onBack, onStart }) {
  const [overs, setOvers] = useState(5);
  const [battingFirst, setBattingFirst] = useState("A");

  const adjustOvers = (delta) => setOvers((prev) => Math.min(50, Math.max(1, prev + delta)));

  return (
    <div className="mx-auto flex min-h-[calc(100vh-90px)] w-full max-w-md flex-col px-4 pb-8 pt-5">
      <h2 className="mb-4 text-lg font-bold text-foreground">Match Setup</h2>

      <label className="mb-2 block text-sm font-semibold text-foreground/80">Overs per innings</label>
      <div className="flex items-center justify-center gap-6 rounded-xl border border-border bg-card p-3">
        <button
          type="button"
          onClick={() => adjustOvers(-1)}
          aria-label="Decrease overs"
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary active:scale-95"
        >
          <Minus className="h-5 w-5" />
        </button>
        <span className="min-w-[60px] text-center text-2xl font-extrabold text-foreground">{overs}</span>
        <button
          type="button"
          onClick={() => adjustOvers(1)}
          aria-label="Increase overs"
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary active:scale-95"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <label className="mb-2 mt-4 block text-sm font-semibold text-foreground/80">Who bats first?</label>
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={() => setBattingFirst("A")}
          className={cn(
            "flex-1 rounded-xl border-2 p-3.5 font-bold transition active:scale-[0.98]",
            battingFirst === "A" ? "border-primary bg-primary/10 text-primary" : "border-border bg-card"
          )}
        >
          <Users className="mr-1.5 inline h-4 w-4" /> Team 1
        </button>
        <button
          type="button"
          onClick={() => setBattingFirst("B")}
          className={cn(
            "flex-1 rounded-xl border-2 p-3.5 font-bold transition active:scale-[0.98]",
            battingFirst === "B" ? "border-primary bg-primary/10 text-primary" : "border-border bg-card"
          )}
        >
          <Users className="mr-1.5 inline h-4 w-4" /> Team 2
        </button>
      </div>

      <Button variant="outline" className="mt-5" onClick={onBack}>
        Back
      </Button>

      <div className="mt-auto pt-8">
        <Button size="lg" className="w-full" onClick={() => onStart({ teamA, teamB, overs, battingFirst })}>
          Start Match
        </Button>
      </div>
    </div>
  );
}

export default MatchSetupScreen;
