import { useState } from "react";
import { X, Check, Users } from "lucide-react";
import { initials, avatarColor } from "../utils/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function RosterScreen({ players, addPlayer, removePlayer, selectedIds, toggleSelected, onGenerateTeams }) {
  const [name, setName] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    addPlayer(name);
    setName("");
  };

  const selectedCount = selectedIds.size;

  return (
    <div className="mx-auto flex min-h-[calc(100vh-90px)] w-full max-w-md flex-col px-4 pb-8 pt-5">
      <h2 className="mb-4 text-lg font-bold text-foreground">Who&rsquo;s playing?</h2>

      <form className="mb-4 flex gap-2" onSubmit={handleAdd}>
        <Input
          type="text"
          placeholder="Add a player"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="submit">Add</Button>
      </form>

      {players.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-9 text-center">
          <Users className="mx-auto mb-2 h-8 w-8 text-primary" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Add your regular squad above, then tick who showed up today.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-3 text-sm text-muted-foreground">Tap everyone who&rsquo;s here today</p>

          <ul className="mb-2 flex flex-col gap-2">
            {players.map((player) => {
              const selected = selectedIds.has(player.id);
              return (
                <li key={player.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleSelected(player.id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex flex-1 items-center gap-3 rounded-xl border bg-card px-3.5 py-2.5 text-left transition active:scale-[0.98]",
                      selected ? "border-primary bg-primary/10 shadow-sm" : "border-border"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white",
                        avatarColor(player.name)
                      )}
                    >
                      {initials(player.name)}
                    </span>
                    <span className="flex-1 font-semibold text-foreground">{player.name}</span>
                    {selected && <Check className="h-5 w-5 shrink-0 text-primary" />}
                  </button>

                  <button
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive"
                    onClick={() => removePlayer(player.id)}
                    aria-label={`Remove ${player.name}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <div className="mt-auto pt-5">
        <Button size="lg" className="w-full" disabled={selectedCount < 2} onClick={onGenerateTeams}>
          {selectedCount < 2 ? "Select at least 2 players" : `Generate Teams · ${selectedCount} selected`}
        </Button>
      </div>
    </div>
  );
}

export default RosterScreen;
