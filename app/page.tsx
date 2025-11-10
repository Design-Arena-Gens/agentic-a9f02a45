'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Scene {
  id: number;
  duration: number;
  title: string;
  mood: string;
  voiceover: string;
  dialogue?: string;
  visualDescription: string;
  bgColor: string;
  textColor: string;
}

const scenes: Scene[] = [
  {
    id: 1,
    duration: 8,
    title: 'INTRO',
    mood: 'Nostalgic, warm tone',
    voiceover: 'In the lanes of Allahabad, where love met sacrifice, lived a man — Chander.',
    visualDescription: 'Allahabad University campus at sunrise',
    bgColor: 'from-amber-900 via-orange-800 to-rose-900',
    textColor: 'text-amber-100'
  },
  {
    id: 2,
    duration: 9,
    title: 'LOVE BLOOMS',
    mood: 'Tender',
    voiceover: 'He loved her — deeply, silently, purely…',
    dialogue: 'Chander… tum itne chup kyu rehte ho?',
    visualDescription: 'College corridor - Chander helping Sudha',
    bgColor: 'from-pink-900 via-rose-800 to-red-900',
    textColor: 'text-pink-100'
  },
  {
    id: 3,
    duration: 13,
    title: 'CONFLICT',
    mood: 'Tension, sadness',
    voiceover: 'But fate had other plans…',
    visualDescription: 'Rain pouring - Chander writing an unsent letter',
    bgColor: 'from-slate-900 via-gray-800 to-zinc-900',
    textColor: 'text-slate-300'
  },
  {
    id: 4,
    duration: 11,
    title: 'SACRIFICE',
    mood: 'Heartbreaking',
    voiceover: 'He became the God of Sins — loving her meant losing himself.',
    visualDescription: 'Empty train station - lone figure in distance',
    bgColor: 'from-neutral-900 via-stone-900 to-black',
    textColor: 'text-neutral-400'
  },
  {
    id: 5,
    duration: 8,
    title: 'LEGEND',
    mood: 'Reflective, eternal',
    voiceover: 'Some loves are never forgotten. They become legends.',
    visualDescription: 'Book pages turning - "Gunahon Ka Devta" title reveal',
    bgColor: 'from-yellow-900 via-amber-900 to-orange-950',
    textColor: 'text-yellow-100'
  }
];

export default function GunahonKaDevta() {
  const [currentScene, setCurrentScene] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const scene = scenes[currentScene];
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (100 / (scene.duration * 10));
        if (next >= 100) {
          if (currentScene < scenes.length - 1) {
            setCurrentScene((prev) => prev + 1);
            return 0;
          } else {
            setIsPlaying(false);
            return 100;
          }
        }
        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [currentScene, isPlaying]);

  const handleStart = () => {
    setIsPlaying(true);
    setCurrentScene(0);
    setProgress(0);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentScene(0);
    setProgress(0);
  };

  const scene = scenes[currentScene];

  return (
    <main className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${scene.bgColor} transition-all duration-1000`} />

      {/* Overlay Pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-md mx-auto px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            {/* Scene Title */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className={`${scene.textColor} opacity-80 text-sm tracking-widest font-light`}
            >
              {scene.title}
            </motion.div>

            {/* Visual Description */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className={`${scene.textColor} text-xs opacity-60 italic tracking-wide`}
            >
              {scene.visualDescription}
            </motion.div>

            {/* Dialogue */}
            {scene.dialogue && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.7 }}
                className={`${scene.textColor} text-lg font-serif italic px-4 py-3 border-l-2 border-current opacity-90`}
              >
                "{scene.dialogue}"
              </motion.div>
            )}

            {/* Voiceover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className={`${scene.textColor} text-xl md:text-2xl font-serif leading-relaxed px-4`}
            >
              {scene.voiceover}
            </motion.div>

            {/* Mood Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className={`${scene.textColor} opacity-50 text-xs tracking-wider`}
            >
              {scene.mood}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Progress Bar */}
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-8 left-6 right-6"
          >
            <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white/80 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-white/60">
              <span>Scene {currentScene + 1}/{scenes.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
          </motion.div>
        )}

        {/* Controls */}
        {!isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-8 left-6 right-6 flex gap-4"
          >
            <button
              onClick={handleStart}
              className="flex-1 px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg text-white font-medium transition-all duration-300 border border-white/30"
            >
              {currentScene === 0 && progress === 0 ? 'Start' : 'Resume'}
            </button>
            {currentScene > 0 && (
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg text-white font-medium transition-all duration-300 border border-white/20"
              >
                Reset
              </button>
            )}
          </motion.div>
        )}

        {isPlaying && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setIsPlaying(false)}
            className="absolute top-8 right-6 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg text-white text-sm font-medium transition-all duration-300 border border-white/30"
          >
            Pause
          </motion.button>
        )}
      </div>

      {/* Title Overlay - Always Visible */}
      <div className="absolute top-8 left-6 right-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl font-serif text-white/90 tracking-wide"
        >
          Gunahon Ka Devta
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-sm text-white/60 tracking-widest mt-2"
        >
          THE GOD OF SINS
        </motion.p>
      </div>
    </main>
  );
}
