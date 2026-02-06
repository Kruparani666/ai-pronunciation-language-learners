import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PracticeCard } from "@/components/PracticeCard";
import { PhraseSelector, phrases, type Phrase } from "@/components/PhraseSelector";

const Index = () => {
  const [selectedPhrase, setSelectedPhrase] = useState<Phrase>(phrases[0]);

  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      
      <main className="container max-w-6xl mx-auto px-4 pb-16">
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
      </main>
    </div>
  );
};

export default Index;
