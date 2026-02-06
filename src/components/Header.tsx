import { Mic2 } from "lucide-react";

export function Header() {
  return (
    <header className="py-6 px-4">
      <div className="container max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-primary">
            <Mic2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">SpeakPerfect</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
            Practice
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
            Progress
          </a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
            Settings
          </a>
        </nav>
      </div>
    </header>
  );
}
