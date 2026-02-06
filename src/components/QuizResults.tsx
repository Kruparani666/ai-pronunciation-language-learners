import { useState } from "react";
import { Trophy, Star, RotateCcw, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuizResult {
  phrase: string;
  score: number;
  passed: boolean;
}

interface QuizResultsProps {
  results: QuizResult[];
  onRestart: () => void;
  onBackToPractice: () => void;
}

export function QuizResults({ results, onRestart, onBackToPractice }: QuizResultsProps) {
  const totalScore = Math.round(results.reduce((acc, r) => acc + r.score, 0) / results.length);
  const passedCount = results.filter(r => r.passed).length;
  
  const getGrade = (score: number) => {
    if (score >= 90) return { grade: "A+", color: "text-accent", message: "Outstanding!" };
    if (score >= 80) return { grade: "A", color: "text-accent", message: "Excellent work!" };
    if (score >= 70) return { grade: "B", color: "text-primary", message: "Great progress!" };
    if (score >= 60) return { grade: "C", color: "text-primary", message: "Keep practicing!" };
    return { grade: "D", color: "text-muted-foreground", message: "More practice needed" };
  };

  const { grade, color, message } = getGrade(totalScore);

  return (
    <div className="gradient-card rounded-2xl p-8 shadow-elevated border border-border/50 animate-fade-in">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full gradient-primary glow-primary mb-4">
          <Trophy className="w-10 h-10 text-primary-foreground" />
        </div>
        <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
        <p className="text-muted-foreground">{message}</p>
      </div>

      <div className="flex justify-center gap-8 mb-8">
        <div className="text-center">
          <div className={cn("text-6xl font-extrabold", color)}>{grade}</div>
          <p className="text-muted-foreground text-sm mt-1">Grade</p>
        </div>
        <div className="text-center">
          <div className="text-6xl font-extrabold text-foreground">{totalScore}%</div>
          <p className="text-muted-foreground text-sm mt-1">Average Score</p>
        </div>
        <div className="text-center">
          <div className="text-6xl font-extrabold text-foreground">{passedCount}/{results.length}</div>
          <p className="text-muted-foreground text-sm mt-1">Passed</p>
        </div>
      </div>

      <div className="space-y-3 mb-8">
        <h3 className="font-semibold text-muted-foreground mb-3">Results Breakdown</h3>
        {results.map((result, index) => (
          <div
            key={index}
            className={cn(
              "flex items-center justify-between p-4 rounded-xl border",
              result.passed ? "bg-accent/10 border-accent/30" : "bg-destructive/10 border-destructive/30"
            )}
          >
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground text-sm">#{index + 1}</span>
              <span className="font-medium">{result.phrase}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={cn("font-bold", result.passed ? "text-accent" : "text-destructive")}>
                {result.score}%
              </span>
              {result.passed && <Star className="w-4 h-4 text-accent fill-accent" />}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-4 justify-center">
        <Button variant="secondary" size="lg" onClick={onBackToPractice} className="gap-2">
          Back to Practice
        </Button>
        <Button variant="hero" size="lg" onClick={onRestart} className="gap-2">
          <RotateCcw className="w-4 h-4" />
          Try Again
        </Button>
      </div>
    </div>
  );
}
