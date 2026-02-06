import { Header } from "@/components/Header";
import { Mic2, Target, Brain, TrendingUp } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Mic2,
      title: "Real-time Recording",
      description: "Capture your pronunciation with high-quality audio recording and instant visual feedback through our waveform display.",
    },
    {
      icon: Target,
      title: "Accurate Analysis",
      description: "Get detailed feedback on your pronunciation accuracy with scores and specific suggestions for improvement.",
    },
    {
      icon: Brain,
      title: "AI-Powered Learning",
      description: "Our advanced AI analyzes your speech patterns and provides personalized recommendations to accelerate your learning.",
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      description: "Monitor your improvement over time with detailed progress tracking and achievement milestones.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">SpeakPerfect</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Master pronunciation through practice, feedback, and persistence. Our AI-powered coach helps you speak with confidence.
          </p>
        </div>

        <div className="gradient-card rounded-2xl p-8 md:p-12 border border-border/50 mb-12">
          <h2 className="text-2xl font-bold mb-6">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            SpeakPerfect was created with a simple mission: to make pronunciation practice accessible, 
            effective, and engaging for everyone. Whether you're learning a new language, preparing 
            for a presentation, or working on speech clarity, we're here to help.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Using cutting-edge speech recognition technology, we provide instant, accurate feedback 
            that helps you identify areas for improvement and track your progress over time. 
            Our practice and quiz modes ensure you stay motivated while building real skills.
          </p>
        </div>

        <h2 className="text-2xl font-bold mb-8 text-center">Key Features</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="gradient-card rounded-xl p-6 border border-border/50 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
