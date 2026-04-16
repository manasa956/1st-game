import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export default function GlitchText({ text, className = "" }: { text: string; className?: string }) {
  const [glitchText, setGlitchText] = useState(text);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        const chars = "!@#$%^&*()_+{}|:<>?ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        const newText = text.split('').map(char => 
          Math.random() > 0.8 ? chars[Math.floor(Math.random() * chars.length)] : char
        ).join('');
        setGlitchText(newText);
        setTimeout(() => setGlitchText(text), 100);
      }
    }, 200);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{glitchText}</span>
      <span className="absolute top-0 left-0 -z-10 text-neon-pink opacity-50 translate-x-[1px] translate-y-[1px] pointer-events-none">
        {glitchText}
      </span>
      <span className="absolute top-0 left-0 -z-10 text-neon-cyan opacity-50 -translate-x-[1px] -translate-y-[1px] pointer-events-none">
        {glitchText}
      </span>
    </span>
  );
}
