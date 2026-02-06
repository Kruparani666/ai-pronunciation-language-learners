import { BookOpen, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Mode = "practice" | "quiz";

interface ModeSwitcherProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

export function ModeSwitcher({ mode, onModeChange }: ModeSwitcherProps) {
  return (
    <div className="flex gap-2 p-1 rounded-xl bg-secondary/50 border border-border/50">
      <button
        onClick={() => onModeChange("practice")}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200",
          mode === "practice"
            ? "gradient-primary text-primary-foreground glow-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <BookOpen className="w-4 h-4" />
        Practice
      </button>
      <button
        onClick={() => onModeChange("quiz")}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200",
          mode === "quiz"
            ? "gradient-primary text-primary-foreground glow-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <Trophy className="w-4 h-4" />
        Quiz
      </button>
    </div>
  );
}

export type { Mode };
