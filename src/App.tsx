import React, { useState, useEffect } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import GlitchText from './components/GlitchText';
import { motion } from 'motion/react';
import { Terminal, Cpu, Zap, Radio } from 'lucide-react';

export default function App() {
  const [bootSequence, setBootSequence] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(5200);

  useEffect(() => {
    const timer = setTimeout(() => setBootSequence(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleScoreUpdate = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) setHighScore(newScore);
  };

  if (bootSequence) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 p-8">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-4 text-neon-cyan">
            <Terminal size={16} />
            <span className="text-xs tracking-[0.3em]">INITIALIZING_SYSTEM...</span>
          </div>
          <div className="h-1 w-full bg-white/10 relative overflow-hidden mb-8">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-neon-cyan"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>
          <div className="space-y-1">
            <div className="text-[10px] text-neon-pink/60 tracking-widest uppercase">Loading Kernel... OK</div>
            <div className="text-[10px] text-neon-pink/60 tracking-widest uppercase">Mounting File Systems... OK</div>
            <div className="text-[10px] text-neon-pink/60 tracking-widest uppercase">Establishing Neural Link... OK</div>
            <div className="text-[10px] text-neon-pink/60 tracking-widest uppercase">Bypassing Firewall... OK</div>
            <div className="text-[10px] text-neon-pink/60 tracking-widest uppercase">Injecting Glitch Protocol... OK</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full grid grid-cols-[280px_1fr_220px] grid-rows-[60px_1fr_100px] gap-[1px] bg-[#1a1a1a] overflow-hidden font-sans">
      {/* Header */}
      <header className="col-span-full bg-surface flex items-center justify-between px-6 border-b border-border-color">
        <div className="flex items-center gap-2">
          <div className="font-black text-xl tracking-widest text-neon-cyan neon-text-cyan">
            SYNTH-SNAKE
            <span className="text-[10px] text-text-dim ml-2 font-normal tracking-normal">V1.0.4</span>
          </div>
        </div>
        <div className="text-text-dim text-xs tracking-widest uppercase">
          System Status: <span className="text-neon-green">Optimal</span>
        </div>
      </header>

      {/* Left Sidebar: System Logs & Hardware */}
      <aside className="bg-surface p-6 border-r border-border-color overflow-y-auto">
        <h2 className="text-[12px] uppercase tracking-[1px] text-text-dim mb-5">System Diagnostics</h2>
        <div className="space-y-6">
          <div className="space-y-2 text-[10px] font-mono text-text-dim">
            <p><span className="text-neon-pink">[12:04]</span> Snake_Process initialized.</p>
            <p><span className="text-neon-pink">[12:05]</span> Audio_Stream connected.</p>
            <p><span className="text-neon-pink">[12:07]</span> High_Score buffer cleared.</p>
            <p><span className="text-neon-pink">[12:09]</span> Glitch_Filter applied.</p>
            <p className="animate-pulse text-neon-cyan">[LIVE] Monitoring inputs...</p>
          </div>
          
          <div className="pt-4 border-t border-border-color">
            <h3 className="text-[10px] uppercase tracking-widest text-text-dim mb-3">Hardware_Status</h3>
            <div className="grid grid-cols-2 gap-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-6 bg-white/5 border border-border-color flex items-center px-1">
                  <div className="w-full h-1 bg-neon-cyan/10 overflow-hidden">
                    <motion.div 
                      className="h-full bg-neon-cyan"
                      animate={{ width: [Math.random()*100 + '%', Math.random()*100 + '%'] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Center: Game Viewport */}
      <main className="bg-bg-dark flex flex-col items-center justify-center relative overflow-hidden">
        <SnakeGame onScoreUpdate={handleScoreUpdate} />
        <p className="mt-5 text-text-dim text-[12px] tracking-widest uppercase">
          Use Arrow Keys to Navigate the Grid
        </p>
      </main>

      {/* Right Sidebar: Stats Panel */}
      <aside className="bg-surface p-6 border-l border-border-color flex flex-col gap-8">
        <div className="stat-box">
          <h4 className="text-[11px] text-text-dim uppercase mb-2 tracking-widest">Current Score</h4>
          <p className="text-3xl font-light font-mono text-neon-green">{score.toString().padStart(5, '0').replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
        </div>
        <div className="stat-box">
          <h4 className="text-[11px] text-text-dim uppercase mb-2 tracking-widest">High Score</h4>
          <p className="text-3xl font-light font-mono text-neon-green">{highScore.toString().padStart(5, '0').replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
        </div>
        <div className="stat-box">
          <h4 className="text-[11px] text-text-dim uppercase mb-2 tracking-widest">Game Multiplier</h4>
          <p className="text-3xl font-light font-mono text-neon-pink">x1.5</p>
        </div>
        
        <div className="mt-auto pt-4 border-t border-border-color">
          <h3 className="text-[10px] uppercase tracking-widest text-text-dim mb-3">Neural_Interface</h3>
          <div className="flex flex-wrap gap-2">
            {['SYNC', 'VOID', 'CORE', 'LINK', 'GRID', 'WAVE'].map(tag => (
              <span key={tag} className="px-2 py-1 text-[8px] border border-border-color text-neon-cyan hover:bg-neon-cyan hover:text-black transition-colors cursor-crosshair">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </aside>

      {/* Footer: Music Player */}
      <footer className="col-span-full bg-surface border-t border-border-color">
        <MusicPlayer />
      </footer>
    </div>
  );
}
