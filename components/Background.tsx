export default function Background() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">

      {/* Base */}
      <div className="absolute inset-0 bg-[#050816]" />

      {/* Soft gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-950/70 via-[#050816] to-cyan-950/40" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Large green glow */}
      <div className="absolute -top-72 -left-72 w-[900px] h-[900px] rounded-full bg-green-500/10 blur-[280px]" />

      {/* Large cyan glow */}
      <div className="absolute -bottom-72 -right-72 w-[900px] h-[900px] rounded-full bg-cyan-500/15 blur-[280px]" />

      {/* Middle glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-emerald-400/8 blur-[180px]" />

      {/* Small glowing orbs */}
      <div className="absolute top-[18%] left-[15%] w-3 h-3 rounded-full bg-green-400 shadow-[0_0_20px_#4ade80] animate-pulse" />

      <div className="absolute top-[32%] right-[18%] w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee] animate-pulse" />

      <div className="absolute bottom-[22%] left-[28%] w-3 h-3 rounded-full bg-green-300 shadow-[0_0_20px_#86efac] animate-pulse" />

      <div className="absolute bottom-[16%] right-[12%] w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_18px_#67e8f9] animate-pulse" />

      <div className="absolute top-[62%] left-[75%] w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_20px_#34d399] animate-pulse" />

      <div className="absolute top-[78%] left-[10%] w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_18px_#67e8f9] animate-pulse" />

      <div className="absolute top-[10%] right-[35%] w-2 h-2 rounded-full bg-green-300 shadow-[0_0_18px_#86efac] animate-pulse" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

    </div>
  );
}