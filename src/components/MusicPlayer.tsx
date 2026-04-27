import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  cover: string;
}

const TRACKS: Track[] = [
  { id: 1, title: 'CYBER_PULSE_01', artist: 'NEON_GHOST', cover: 'https://picsum.photos/seed/cyber1/300/300' },
  { id: 2, title: 'DIGITAL_RAIN', artist: 'NULL_POINTER', cover: 'https://picsum.photos/seed/cyber2/300/300' },
  { id: 3, title: 'BINARY_SUNSET', artist: 'VOID_WALKER', cover: 'https://picsum.photos/seed/cyber3/300/300' },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentTrack = TRACKS[currentTrackIndex];

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="w-full max-w-sm glitch-border p-6 bg-black/80 backdrop-blur-md">
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-48 h-48 group">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 1.1, x: -20 }}
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="w-full h-full object-cover rounded-none grayscale group-hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 border border-cyan-500/30 pointer-events-none group-hover:border-cyan-500/60 transition-colors" />
          {isPlaying && (
            <motion.div 
              animate={{ height: [4, 16, 8, 20, 4] }} 
              transition={{ repeat: Infinity, duration: 0.5 }}
              className="absolute bottom-2 left-2 flex gap-1 items-end"
            >
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-1 bg-cyan-500 h-full" style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </motion.div>
          )}
        </div>

        <div className="text-center w-full overflow-hidden">
          <motion.h2 
            key={currentTrack.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl font-bold tracking-tighter text-glitch truncate"
          >
            {currentTrack.title}
          </motion.h2>
          <motion.p 
            key={currentTrack.artist}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            className="text-xs uppercase tracking-widest text-cyan-300 mt-1"
          >
            {currentTrack.artist}
          </motion.p>
        </div>

        <div className="flex items-center gap-8">
          <button 
            onClick={prevTrack}
            className="p-2 text-cyan-500 hover:text-magenta-500 transition-colors hover:scale-110 active:scale-95"
            id="prev-btn"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-4 bg-cyan-500 text-black hover:bg-magenta-500 transition-all duration-300 rounded-none shadow-[0_0_15px_rgba(6,182,212,0.4)]"
            id="play-pause-btn"
          >
            {isPlaying ? <Pause size={32} /> : <Play size={32} fill="currentColor" />}
          </button>

          <button 
            onClick={nextTrack}
            className="p-2 text-cyan-500 hover:text-magenta-500 transition-colors hover:scale-110 active:scale-95"
            id="next-btn"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <div className="w-full space-y-2 mt-4">
          <div className="flex justify-between text-[10px] tracking-tighter opacity-50 uppercase">
            <span>00:42</span>
            <span>03:14</span>
          </div>
          <div className="h-1 w-full bg-cyan-950 relative overflow-hidden group cursor-pointer">
             <div className="absolute top-0 left-0 h-full bg-cyan-500 w-1/3 group-hover:bg-magenta-500 transition-colors shadow-[0_0_8px_cyan]" />
          </div>
        </div>
      </div>
    </div>
  );
};
