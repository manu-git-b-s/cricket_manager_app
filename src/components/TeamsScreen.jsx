import { Shuffle } from "lucide-react";
import TeamCard from "./TeamCard";
import { Button } from "@/components/ui/button";

function TeamsScreen({ teamA, teamB, onShuffle, onConfirm, onBack }) {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-90px)] w-full max-w-md flex-col px-4 pb-8 pt-5">
      <h2 className="mb-4 text-lg font-bold text-foreground">Teams</h2>

      <div className="grid grid-cols-2 gap-2.5">
        <TeamCard title="Team 1" players={teamA} accent="one" />
        <TeamCard title="Team 2" players={teamB} accent="two" />
      </div>

      <div className="mt-4 flex gap-2.5">
        <Button variant="outline" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button variant="outline" className="flex-1" onClick={onShuffle}>
          <Shuffle className="h-4 w-4" /> Shuffle Again
        </Button>
      </div>

      <div className="mt-auto pt-8">
        <Button size="lg" className="w-full" onClick={onConfirm}>
          Confirm Teams
        </Button>
      </div>
    </div>
  );
}

export default TeamsScreen;
