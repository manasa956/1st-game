import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';
import GlitchText from './GlitchText';

const TRACKS = [
  {
    id: 1,
    title: "CYBER_PULSE_01",
    artist: "NEURAL_LINK",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "var(--color-neon-cyan)"
  },
  {
    id: 2,
    title: "SYNTH_VOID_X",
    artist: "VOID_WALKER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "var(--color-neon-magenta)"
  },
  {
    id: 3,
    title: "GLITCH_CORE_V3",
    artist: "ERROR_404",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "var(--color-neon-yellow)"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="h-full flex items-center px-8 gap-10">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      {/* Playback Info */}
      <div className="w-[250px] flex items-center gap-4">
        <div className="w-[60px] h-[60px] bg-gradient-to-br from-neon-cyan to-neon-pink rounded-[4px] flex items-center justify-center shadow-[0_0_15px_rgba(0,255,255,0.2)]">
          <Music className="text-white" size={24} />
        </div>
        <div className="overflow-hidden">
          <h3 className="text-[14px] font-bold text-white truncate">{currentTrack.title}</h3>
          <p className="text-[12px] text-text-dim truncate uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Main Controls */}
      <div className="flex-1 flex flex-col items-center gap-2">
        <div className="flex items-center gap-6">
          <button 
            onClick={prevTrack}
            className="text-white hover:text-neon-cyan transition-colors"
          >
            <SkipBack size={20} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-[44px] h-[44px] bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>
          <button 
            onClick={nextTrack}
            className="text-white hover:text-neon-cyan transition-colors"
          >
            <SkipForward size={20} />
          </button>
        </div>
        
        <div className="w-full max-w-[500px] h-[4px] bg-[#333] rounded-[2px] relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-cyan shadow-[0_0_10px_#00FFFF]"
            style={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
          />
        </div>
      </div>

      {/* Visualizer */}
      <div className="w-[150px] h-[40px] flex items-end gap-[3px]">
        {[40, 70, 90, 60, 30, 80, 50, 100].map((h, i) => (
          <motion.div 
            key={i}
            className="w-[4px] bg-neon-pink rounded-t-[2px]"
            animate={{ height: isPlaying ? [`${h}%`, `${Math.random() * 100}%`, `${h}%`] : `${h}%` }}
            transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
}
