import { useState, useRef, useCallback } from "react";
import { Mic, MicOff, Volume2, RefreshCw, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AudioWaveform } from "./AudioWaveform";

interface PracticeCardProps {
  phrase: string;
  phonetic?: string;
  translation?: string;
}

export function PracticeCard({ phrase, phonetic, translation }: PracticeCardProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [audioData, setAudioData] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{
    score: number;
    message: string;
    details?: string;
  } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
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

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        simulateFeedback();
      };

      mediaRecorder.start();
      setIsRecording(true);
      setFeedback(null);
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

  const simulateFeedback = () => {
    // Simulated feedback - in real app, this would come from AI analysis
    setTimeout(() => {
      const score = Math.floor(Math.random() * 30) + 70;
      const feedbackOptions = [
        { score: 95, message: "Excellent!", details: "Your pronunciation is nearly perfect. Great job!" },
        { score: 85, message: "Very Good!", details: "Minor improvements possible on the vowel sounds." },
        { score: 75, message: "Good Progress!", details: "Focus on the stress pattern and try again." },
        { score: 65, message: "Keep Practicing!", details: "Try slowing down and emphasizing each syllable." },
      ];
      const feedback = feedbackOptions.find(f => score >= f.score - 10) || feedbackOptions[3];
      setFeedback({ ...feedback, score });
      setIsProcessing(false);
    }, 1500);
  };

  const playReference = () => {
    // In real app, this would play the reference pronunciation
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  };

  const reset = () => {
    setFeedback(null);
    setAudioData([]);
  };

  return (
    <div className="gradient-card rounded-2xl p-8 shadow-elevated border border-border/50 animate-fade-in">
      {/* Phrase Display */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">{phrase}</h2>
        {phonetic && (
          <p className="text-muted-foreground text-lg mb-1">{phonetic}</p>
        )}
        {translation && (
          <p className="text-muted-foreground/70 text-sm">{translation}</p>
        )}
      </div>

      {/* Reference Audio Button */}
      <div className="flex justify-center mb-6">
        <Button
          variant="secondary"
          size="lg"
          onClick={playReference}
          className="gap-2"
        >
          <Volume2 className="w-5 h-5" />
          Listen to Reference
        </Button>
      </div>

      {/* Waveform Visualization */}
      <div className="mb-8">
        <AudioWaveform isActive={isRecording} audioData={audioData} />
      </div>

      {/* Recording Controls */}
      <div className="flex justify-center mb-8">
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

      <p className="text-center text-muted-foreground text-sm mb-6">
        {isRecording ? "Recording... Click to stop" : isProcessing ? "Analyzing your pronunciation..." : "Click to start recording"}
      </p>

      {/* Feedback Display */}
      {feedback && (
        <div className="animate-scale-in">
          <div className={`rounded-xl p-6 ${feedback.score >= 80 ? 'bg-accent/10 border border-accent/30' : 'bg-primary/10 border border-primary/30'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                {feedback.score >= 80 ? (
                  <CheckCircle2 className="w-8 h-8 text-accent" />
                ) : (
                  <XCircle className="w-8 h-8 text-primary" />
                )}
                <span className="text-2xl font-bold">{feedback.message}</span>
              </div>
              <div className={`text-4xl font-bold ${feedback.score >= 80 ? 'text-accent' : 'text-primary'}`}>
                {feedback.score}%
              </div>
            </div>
            <p className="text-muted-foreground">{feedback.details}</p>
          </div>
          
          <div className="flex justify-center mt-6">
            <Button variant="ghost" onClick={reset} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Try Again
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
