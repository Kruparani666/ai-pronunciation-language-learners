import { cn } from "@/lib/utils";

interface Phrase {
  id: string;
  text: string;
  phonetic: string;
  translation: string;
  difficulty: "easy" | "medium" | "hard";
}

const phrases: Phrase[] = [
  {
    id: "1",
    text: "The quick brown fox",
    phonetic: "/ðə kwɪk braʊn fɒks/",
    translation: "A common English pangram",
    difficulty: "easy",
  },
  {
    id: "2",
    text: "She sells seashells",
    phonetic: "/ʃiː selz ˈsiːʃelz/",
    translation: "Famous tongue twister",
    difficulty: "medium",
  },
  {
    id: "3",
    text: "Unique New York",
    phonetic: "/juːˈniːk njuː jɔːk/",
    translation: "Pronunciation challenge",
    difficulty: "medium",
  },
  {
    id: "4",
    text: "Rural brewery",
    phonetic: "/ˈrʊərəl ˈbruːəri/",
    translation: "R-sound practice",
    difficulty: "hard",
  },
  {
    id: "5",
    text: "Thoroughly thoughtful",
    phonetic: "/ˈθʌrəli ˈθɔːtfʊl/",
    translation: "Th-sound mastery",
    difficulty: "hard",
  },
];

interface PhraseSelectorProps {
  selectedId: string;
  onSelect: (phrase: Phrase) => void;
}

export function PhraseSelector({ selectedId, onSelect }: PhraseSelectorProps) {
  const difficultyColors = {
    easy: "bg-accent/20 text-accent border-accent/30",
    medium: "bg-primary/20 text-primary border-primary/30",
    hard: "bg-destructive/20 text-destructive border-destructive/30",
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-muted-foreground mb-4">Choose a phrase to practice</h3>
      <div className="grid gap-3">
        {phrases.map((phrase) => (
          <button
            key={phrase.id}
            onClick={() => onSelect(phrase)}
            className={cn(
              "w-full text-left p-4 rounded-xl border transition-all duration-200",
              "hover:scale-[1.02] hover:shadow-lg",
              selectedId === phrase.id
                ? "gradient-card border-primary/50 shadow-lg"
                : "bg-secondary/50 border-border/50 hover:border-primary/30"
            )}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-lg">{phrase.text}</p>
                <p className="text-muted-foreground text-sm">{phrase.phonetic}</p>
              </div>
              <span
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium border capitalize",
                  difficultyColors[phrase.difficulty]
                )}
              >
                {phrase.difficulty}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export type { Phrase };
export { phrases };
