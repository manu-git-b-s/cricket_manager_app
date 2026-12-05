import { initials, avatarColor } from "../utils/avatar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function TeamCard({ title, players, accent }) {
  return (
    <Card className={cn("border-t-4", accent === "two" ? "border-t-sky-500" : "border-t-primary")}>
      <CardHeader className="pb-2">
        <CardTitle className={cn("text-sm", accent === "two" ? "text-sky-600" : "text-primary")}>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 pt-0">
        {players.map((name) => (
          <div key={name} className="flex items-center gap-2 text-sm font-medium text-foreground">
            <span
              className={cn(
                "flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-white",
                avatarColor(name)
              )}
            >
              {initials(name)}
            </span>
            {name}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default TeamCard;
