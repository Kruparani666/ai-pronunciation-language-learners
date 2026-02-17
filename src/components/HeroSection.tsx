import { Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="py-12 px-4 text-center">
      <div className="container max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-fade-in">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">AI Pronunciation Coach with Real-Time Feedback and Progress Analytics</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          Master Your
          <span className="text-gradient-primary"> Pronunciation</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Practice speaking with instant AI feedback. Record yourself, compare with native speakers, 
          and track your improvement over time.
        </p>
      </div>
    </section>
  );
}
