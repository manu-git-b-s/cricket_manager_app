import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES = [
  { key: "roster", label: "Players" },
  { key: "teams", label: "Teams" },
  { key: "setup", label: "Setup" },
];

function StageIndicator({ stage }) {
  const activeIndex = STAGES.findIndex((s) => s.key === stage);

  return (
    <div className="flex justify-center gap-1.5 px-4 pt-4">
      {STAGES.map((s, index) => (
        <div key={s.key} className="flex items-center gap-1.5">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "flex h-[22px] w-[22px] items-center justify-center rounded-full text-[11px] font-bold",
                index === activeIndex
                  ? "bg-primary text-primary-foreground"
                  : index < activeIndex
                    ? "bg-primary/20 text-primary"
                    : "bg-muted text-muted-foreground"
              )}
            >
              {index < activeIndex ? <Check className="h-3 w-3" /> : index + 1}
            </span>
            <span
              className={cn(
                "text-xs font-semibold",
                index === activeIndex ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {s.label}
            </span>
          </div>
          {index < STAGES.length - 1 && <span className="h-px w-5 bg-border" />}
        </div>
      ))}
    </div>
  );
}

export default StageIndicator;
