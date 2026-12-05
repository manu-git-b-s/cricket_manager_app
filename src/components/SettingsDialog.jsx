import { Settings } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const PRESET_COLORS = [
  { label: "Pitch Green", value: "#1f8a4c" },
  { label: "Sky Blue", value: "#0284c7" },
  { label: "Sunset Orange", value: "#ea580c" },
  { label: "Berry", value: "#db2777" },
  { label: "Violet", value: "#7c3aed" },
  { label: "Slate", value: "#334155" },
];

function SettingsDialog({ color, setColor }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/15" aria-label="Settings">
          <Settings className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Pick an accent color for the app.</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-3">
          {PRESET_COLORS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              aria-label={preset.label}
              onClick={() => setColor(preset.value)}
              className={cn(
                "h-10 w-10 rounded-full border-2 transition-transform active:scale-90",
                color.toLowerCase() === preset.value.toLowerCase()
                  ? "border-foreground"
                  : "border-transparent"
              )}
              style={{ backgroundColor: preset.value }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <Label htmlFor="custom-color">Custom color</Label>
          <input
            id="custom-color"
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="h-10 w-14 cursor-pointer rounded-md border border-input bg-card p-1"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default SettingsDialog;
