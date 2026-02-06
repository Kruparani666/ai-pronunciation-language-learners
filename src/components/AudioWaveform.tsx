import { useEffect, useRef } from "react";

interface AudioWaveformProps {
  isActive: boolean;
  audioData?: number[];
}

export function AudioWaveform({ isActive, audioData }: AudioWaveformProps) {
  const barsCount = 40;
  
  return (
    <div className="flex items-center justify-center gap-1 h-16">
      {Array.from({ length: barsCount }).map((_, i) => {
        const delay = i * 0.05;
        const baseHeight = audioData?.[i % audioData.length] ?? Math.random();
        const height = isActive ? 20 + baseHeight * 40 : 8;
        
        return (
          <div
            key={i}
            className="w-1 rounded-full bg-primary transition-all duration-150"
            style={{
              height: `${height}px`,
              opacity: isActive ? 0.7 + baseHeight * 0.3 : 0.3,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
