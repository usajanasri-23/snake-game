import { Terminal, Cpu, Database, Activity } from 'lucide-react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-4 lg:p-12 overflow-hidden">
      {/* Background Elements */}
      <div className="crt-overlay" />
      <div className="scanline" />
      
      {/* Background Noise Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      <main className="z-10 w-full max-w-7xl flex flex-col lg:flex-row gap-8 items-start justify-center">
        
        {/* Left Side: System Stats (Decorative) */}
        <aside className="hidden xl:flex flex-col gap-6 w-64 mt-12">
           <div className="glitch-border p-4 bg-black/40 text-[10px] space-y-4">
              <div className="flex items-center gap-2 text-cyan-300">
                <Cpu size={14} /> <span>CPU_RESOURCES: 42%</span>
              </div>
              <div className="w-full h-1 bg-cyan-950">
                 <motion.div animate={{ width: ['40%', '60%', '42%'] }} className="h-full bg-cyan-500" />
              </div>

              <div className="flex items-center gap-2 text-magenta-500">
                <Database size={14} /> <span>BUFFER_STATE: STABLE</span>
              </div>
              <div className="w-full h-1 bg-magenta-950">
                 <motion.div animate={{ width: ['80%', '75%', '85%'] }} className="h-full bg-magenta-500" />
              </div>

              <div className="pt-4 border-t border-cyan-900/50 space-y-2 font-mono text-[9px] opacity-40">
                <p>KERNEL_v4.2.0_booting...</p>
                <p>LOADING_NEON_PROTOCOLS...</p>
                <p>VAPOR_DRIVE_MOUNTED</p>
                <p>ENCRYPTION_LAYER_ACTIVE</p>
              </div>
           </div>

           <div className="glitch-border p-4 bg-black/40">
              <div className="flex items-center gap-2 text-xs mb-2">
                 <Activity size={12} /> <span>FREQ_SCAN</span>
              </div>
              <div className="flex gap-1 items-end h-16">
                 {[1,2,3,4,5,6,7,8,9,0].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ height: [`${Math.random()*100}%`, `${Math.random()*100}%`] }}
                      transition={{ duration: 0.2, repeat: Infinity }}
                      className="w-1 bg-cyan-500/30"
                    />
                 ))}
              </div>
           </div>
        </aside>

        {/* Center: Snake Game */}
        <section className="flex-1 flex flex-col items-center gap-6">
          <div className="text-center mb-4">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-glitch flex items-center gap-4 justify-center">
              <Terminal size={40} className="text-cyan-500" />
              NEON_SNAKE
            </h1>
            <p className="text-[10px] tracking-[0.5em] text-magenta-500 opacity-60 mt-2">VIRTUAL_REALITY_SIMULATION_v1.0</p>
          </div>
          
          <div className="relative">
             <div className="absolute -top-6 -left-6 text-[8px] opacity-20 uppercase tracking-widest">Sector_7G</div>
             <div className="absolute -bottom-6 -right-6 text-[8px] opacity-20 uppercase tracking-widest px-2 py-1 border border-cyan-900">Live_Feed_01</div>
             <SnakeGame />
          </div>
          
          <div className="text-[9px] max-w-md text-center opacity-40 leading-relaxed uppercase tracking-tighter">
            Instructions: Use ARROWS to navigate. [SPACE] to pause or reboot system. Avoid wall collision and internal segment conflict. Collect digital nutrients to scale.
          </div>
        </section>

        {/* Right Side: Music Player */}
        <aside className="w-full lg:w-auto mt-12 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-2 px-2">
             <span className="text-[10px] text-cyan-300 flex items-center gap-2 uppercase">
               <Music size={12} /> Synth_Audio
             </span>
             <span className="text-[10px] text-magenta-500 opacity-60">STEREO_ON</span>
          </div>
          <MusicPlayer />
          
          <div className="mt-8 glitch-border p-4 w-full bg-black/40">
             <div className="text-[10px] space-y-1">
                <div className="flex justify-between">
                   <span>PLAYLIST_QUEUE</span>
                   <span className="text-cyan-500">AUTO</span>
                </div>
                <div className="h-[1px] bg-cyan-900/30 my-2" />
                <div className="text-[9px] space-y-2 opacity-50">
                   <p className="flex justify-between hover:text-cyan-400 cursor-pointer"><span>01 - CHILL_STEP</span><span>3:12</span></p>
                   <p className="flex justify-between hover:text-cyan-400 cursor-pointer"><span>02 - NEON_WAVE</span><span>2:45</span></p>
                   <p className="flex justify-between hover:text-cyan-400 cursor-pointer"><span>03 - DARK_VOID</span><span>4:20</span></p>
                </div>
             </div>
          </div>
        </aside>

      </main>

      {/* Footer Branding */}
      <footer className="fixed bottom-4 left-4 text-[10px] opacity-20 font-bold tracking-widest uppercase">
        Built_For_Cyber_Grid // 2026
      </footer>
      <footer className="fixed bottom-4 right-4 text-[10px] opacity-20 font-bold tracking-widest uppercase">
        Encrypted_Stream_v4.2
      </footer>
    </div>
  );
}

