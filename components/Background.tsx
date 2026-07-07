import React from 'react';

export default function Background() {
  return (
    <div className="absolute inset-0 -z-10 min-h-full w-full overflow-hidden bg-[#131B2E]">
      {/* ☀️ Base premium canvas color (No square lines grid anymore!) */}
      
      {/* 🌟 ----------------- GRADUAL COLORFUL NEBULA GLOWS ----------------- */}
      
      {/* 1. High-Intensity Emerald Top Center Glow */}
      <div 
        className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-emerald-500/[0.14] rounded-full blur-[140px] pointer-events-none mix-blend-screen" 
        aria-hidden="true"
      />

      {/* 2. Vivid Electric Cyan/Teal Upper Left Glow */}
      <div 
        className="absolute top-[8%] left-[-5%] w-[700px] h-[700px] bg-cyan-400/[0.10] rounded-full blur-[130px] pointer-events-none" 
        aria-hidden="true"
      />

      {/* 3. Deep Royal Violet Mid-Right Glow */}
      <div 
        className="absolute top-[22%] right-[-10%] w-[850px] h-[850px] bg-violet-600/[0.11] rounded-full blur-[160px] pointer-events-none mix-blend-screen" 
        aria-hidden="true"
      />

      {/* 4. Cyberpunk Neon Rose Lower-Left Glow */}
      <div 
        className="absolute top-[50%] left-[-10%] w-[800px] h-[800px] bg-rose-500/[0.07] rounded-full blur-[150px] pointer-events-none mix-blend-screen" 
        aria-hidden="true"
      />

      {/* 5. Warm Sunset Amber Bottom-Right Glow */}
      <div 
        className="absolute bottom-[-5%] right-[-5%] w-[750px] h-[750px] bg-amber-500/[0.08] rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true"
      />


      {/* 🛠️ FEATURE 1: MULTI-COLORED GRID INTERSECTION TECH CROSSHAIRS */}
      <div className="absolute top-[15%] left-[25%] text-teal-400/30 font-mono text-sm pointer-events-none select-none">+</div>
      <div className="absolute top-[45%] left-[45%] text-rose-400/30 font-mono text-sm pointer-events-none select-none">+</div>
      <div className="absolute top-[28%] right-[35%] text-indigo-400/40 font-mono text-sm pointer-events-none select-none">+</div>
      <div className="absolute bottom-[25%] left-[18%] text-amber-400/30 font-mono text-sm pointer-events-none select-none">+</div>
      <div className="absolute bottom-[35%] right-[22%] text-emerald-400/40 font-mono text-sm pointer-events-none select-none">+</div>


      {/* 🪐 FEATURE 2: HIGH-CONTRAST GEOMETRIC CIRCLES */}
      
      {/* Shape A: Electric Violet Translucent Ring (Top Left) */}
      <div 
        className="absolute top-[10%] left-[5%] w-80 h-80 rounded-full bg-gradient-to-br from-violet-500/10 to-purple-500/0 border border-violet-400/20 backdrop-blur-[2px] pointer-events-none shadow-2xl shadow-violet-500/5"
        aria-hidden="true"
      />

      {/* Shape B: Cyber Concentric Emerald & Cyan Radar Target (Mid Right) */}
      <div 
        className="absolute top-[32%] right-[5%] w-[450px] h-[450px] rounded-full border border-emerald-400/20 pointer-events-none hidden sm:block shadow-inner"
        aria-hidden="true"
      >
        <div className="absolute inset-10 rounded-full border border-dashed border-cyan-400/20 flex items-center justify-center">
          <div className="absolute inset-20 rounded-full border border-emerald-500/10 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-500/10 to-cyan-500/5" />
          </div>
        </div>
      </div>

      {/* Shape C: Bright Sapphire Blue Geometric Outline (Lower Left) */}
      <div 
        className="absolute top-[62%] left-[3%] w-72 h-72 rounded-full border border-blue-400/30 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-20 h-20 rounded-full border border-dashed border-pink-400/20" />
      </div>

      {/* Shape D: Cyberpunk Neon Rose Accent Ring (Bottom Center-Right) */}
      <div 
        className="absolute bottom-[12%] right-[20%] w-64 h-64 rounded-full bg-rose-500/[0.02] border border-rose-400/25 pointer-events-none shadow-lg shadow-rose-500/5"
        aria-hidden="true"
      />


      {/* 📐 FEATURE 3: ABSTRACT COLORFUL VECTOR STRIPS */}
      {/* Emerald Support Vector Laser Line */}
      <div 
        className="absolute top-[-5%] right-[25%] w-[1px] h-[500px] bg-gradient-to-b from-transparent via-emerald-400/30 to-transparent rotate-[40deg] transform-gpu pointer-events-none"
        aria-hidden="true"
      />
      {/* Rose Support Vector Laser Line */}
      <div 
        className="absolute top-[5%] right-[28%] w-[1px] h-[350px] bg-gradient-to-b from-transparent via-rose-400/20 to-transparent rotate-[40deg] transform-gpu pointer-events-none"
        aria-hidden="true"
      />
      
      {/* Colorful Gradient Slanted Panel (Left Middle Backdrop) */}
      <div 
        className="absolute top-[42%] left-[-5%] w-96 h-64 bg-gradient-to-r from-blue-500/[0.03] to-purple-500/[0.01] border-y border-r border-blue-400/10 -rotate-12 rounded-r-3xl transform-gpu pointer-events-none"
        aria-hidden="true"
      />


      {/* 🌌 FEATURE 4: NEON MATRIX DATA MICRO-PARTICLES */}
      <div className="absolute top-[18%] left-[12%] w-1.5 h-1.5 bg-violet-400/50 rounded-full shadow-lg shadow-violet-400 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-[22%] right-[18%] w-2 h-2 bg-emerald-400/40 rounded-full shadow-lg shadow-emerald-400 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-[55%] left-[32%] w-1.5 h-1.5 bg-rose-400/60 rounded-full shadow-lg shadow-rose-400 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-[75%] right-[28%] w-1.5 h-1.5 bg-cyan-400/50 rounded-full shadow-lg shadow-cyan-400 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-[14%] left-[40%] w-2 h-2 bg-amber-400/40 rounded-full shadow-lg shadow-amber-400 pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-[20%] right-[6%] w-1.5 h-1.5 bg-blue-400/50 rounded-full shadow-lg shadow-blue-400 pointer-events-none" aria-hidden="true" />

    </div>
  );
}