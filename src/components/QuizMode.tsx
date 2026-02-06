import { useState, useRef, useCallback, useEffect } from "react";
import { Mic, MicOff, Volume2, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AudioWaveform } from "./AudioWaveform";
import { QuizResults } from "./QuizResults";
import { phrases, type Phrase } from "./PhraseSelector";
import { cn } from "@/lib/utils";

interface QuizModeProps {
  onExit: () => void;
}

interface QuizResult {
  phrase: string;
  score: number;
  passed: boolean;
}

export function QuizMode({ onExit }: QuizModeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [audioData, setAudioData] = useState<number[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentScore, setCurrentScore] = useState<number | null>(null);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const quizPhrases = phrases.slice(0, 5); // Use first 5 phrases for quiz
  const currentPhrase = quizPhrases[currentIndex];
  const passingScore = 70;

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number | null>(null);

  const updateAudioData = useCallback(() => {
    if (analyserRef.current) {
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(dataArray);
      const normalized = Array.from(dataArray.slice(0, 40)).map(v => v / 255);
      setAudioData(normalized);
    }
    if (isRecording) {
      animationRef.current = requestAnimationFrame(updateAudioData);
    }
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new AudioContext();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = () => {};
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        simulateScoring();
      };

      mediaRecorder.start();
      setIsRecording(true);
      setCurrentScore(null);
      animationRef.current = requestAnimationFrame(updateAudioData);
    } catch (err) {
      console.error("Error accessing microphone:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsProcessing(true);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
  };

  const simulateScoring = () => {
    setTimeout(() => {
      const score = Math.floor(Math.random() * 40) + 60; // 60-100 range
      setCurrentScore(score);
      setIsProcessing(false);
    }, 1500);
  };

  const handleNext = () => {
    if (currentScore !== null) {
      const newResult: QuizResult = {
        phrase: currentPhrase.text,
        score: currentScore,
        passed: currentScore >= passingScore,
      };
      setResults(prev => [...prev, newResult]);

      if (currentIndex < quizPhrases.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setCurrentScore(null);
        setAudioData([]);
      } else {
        setQuizComplete(true);
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setResults([]);
    setQuizComplete(false);
    setCurrentScore(null);
    setAudioData([]);
  };

  const playReference = () => {
    const utterance = new SpeechSynthesisUtterance(currentPhrase.text);
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  };

  // Countdown before quiz starts
  useEffect(() => {
    if (countdown === null) {
      setCountdown(3);
    }
    if (countdown !== null && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  if (countdown !== null && countdown > 0) {
    return (
      <div className="gradient-card rounded-2xl p-8 shadow-elevated border border-border/50 min-h-[500px] flex items-center justify-center">
        <div className="text-center animate-scale-in">
          <p className="text-muted-foreground mb-4">Get Ready!</p>
          <div className="text-8xl font-extrabold text-gradient-primary">{countdown}</div>
        </div>
      </div>
    );
  }

  if (quizComplete) {
    return (
      <QuizResults
        results={results}
        onRestart={handleRestart}
        onBackToPractice={onExit}
      />
    );
  }

  const progress = ((currentIndex) / quizPhrases.length) * 100;

  return (
    <div className="gradient-card rounded-2xl p-8 shadow-elevated border border-border/50 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
            Question {currentIndex + 1} of {quizPhrases.length}
          </span>
          <span className={cn(
            "px-3 py-1 rounded-full text-xs font-medium border capitalize",
            currentPhrase.difficulty === "easy" ? "bg-accent/20 text-accent border-accent/30" :
            currentPhrase.difficulty === "medium" ? "bg-primary/20 text-primary border-primary/30" :
            "bg-destructive/20 text-destructive border-destructive/30"
          )}>
            {currentPhrase.difficulty}
          </span>
        </div>
        <Button variant="ghost" size="icon" onClick={onExit}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-secondary rounded-full mb-8 overflow-hidden">
        <div
          className="h-full gradient-primary transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Phrase Display */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">{currentPhrase.text}</h2>
        <p className="text-muted-foreground text-lg">{currentPhrase.phonetic}</p>
      </div>

      {/* Reference Audio */}
      <div className="flex justify-center mb-6">
        <Button variant="secondary" size="lg" onClick={playReference} className="gap-2">
          <Volume2 className="w-5 h-5" />
          Listen First
        </Button>
      </div>

      {/* Waveform */}
      <div className="mb-8">
        <AudioWaveform isActive={isRecording} audioData={audioData} />
      </div>

      {/* Recording/Score Area */}
      {currentScore === null ? (
        <>
          <div className="flex justify-center mb-6">
            <div className="relative">
              {isRecording && (
                <>
                  <div className="absolute inset-0 rounded-full gradient-primary animate-pulse-ring" />
                  <div className="absolute inset-0 rounded-full gradient-primary animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
                </>
              )}
              <Button
                variant={isRecording ? "record-active" : "record"}
                size="icon-xl"
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isProcessing}
                className="relative z-10"
              >
                {isRecording ? (
                  <MicOff className="w-8 h-8" />
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </Button>
            </div>
          </div>
          <p className="text-center text-muted-foreground text-sm">
            {isRecording ? "Recording... Click to stop" : isProcessing ? "Analyzing..." : "Record your pronunciation"}
          </p>
        </>
      ) : (
        <div className="text-center animate-scale-in">
          <div className={cn(
            "inline-flex items-center justify-center w-24 h-24 rounded-full mb-4",
            currentScore >= passingScore ? "bg-accent/20" : "bg-destructive/20"
          )}>
            <span className={cn(
              "text-4xl font-extrabold",
              currentScore >= passingScore ? "text-accent" : "text-destructive"
            )}>
              {currentScore}%
            </span>
          </div>
          <p className={cn(
            "text-lg font-semibold mb-6",
            currentScore >= passingScore ? "text-accent" : "text-destructive"
          )}>
            {currentScore >= 90 ? "Perfect!" :
             currentScore >= passingScore ? "Great job!" :
             "Keep practicing!"}
          </p>
          <Button variant="hero" size="lg" onClick={handleNext} className="gap-2">
            {currentIndex < quizPhrases.length - 1 ? "Next Question" : "See Results"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
