export default function VerificationBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950">
      
      <div className="
        absolute
        top-20
        left-1/2
        -translate-x-1/2
        w-[500px]
        h-[500px]
        bg-emerald-500/10
        rounded-full
        blur-3xl
      "/>

      <div className="
        absolute
        bottom-20
        right-20
        w-[350px]
        h-[350px]
        bg-green-400/10
        rounded-full
        blur-3xl
      "/>

    </div>
  );
}