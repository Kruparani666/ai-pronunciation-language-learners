import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PracticeCard } from "@/components/PracticeCard";
import { PhraseSelector, phrases, type Phrase } from "@/components/PhraseSelector";
import { ModeSwitcher, type Mode } from "@/components/ModeSwitcher";
import { QuizMode } from "@/components/QuizMode";

const Index = () => {
  const [selectedPhrase, setSelectedPhrase] = useState<Phrase>(phrases[0]);
  const [mode, setMode] = useState<Mode>("practice");

  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      
      <main className="container max-w-6xl mx-auto px-4 pb-16">
        {/* Mode Switcher */}
        <div className="flex justify-center mb-8">
          <ModeSwitcher mode={mode} onModeChange={setMode} />
        </div>

        {mode === "practice" ? (
          <div className="grid lg:grid-cols-[350px_1fr] gap-8">
            <aside className="order-2 lg:order-1">
              <PhraseSelector
                selectedId={selectedPhrase.id}
                onSelect={setSelectedPhrase}
              />
            </aside>
            
            <div className="order-1 lg:order-2">
              <PracticeCard
                key={selectedPhrase.id}
                phrase={selectedPhrase.text}
                phonetic={selectedPhrase.phonetic}
                translation={selectedPhrase.translation}
              />
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <QuizMode onExit={() => setMode("practice")} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
