import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white pt-32">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
  className="absolute inset-0"
  style={{
    background:
  "radial-gradient(circle at 50% 35%, rgba(34,197,94,0.18), transparent 50%)",
  }}
></div>
        <div className="absolute left-1/2 top-24 h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-gradient-to-r from-green-500/20 via-cyan-400/15 to-blue-500/20 blur-[180px] animate-pulse"></div>
        <div className="absolute left-1/2 top-40 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-green-500/10 via-cyan-400/10 to-blue-500/10 blur-[140px]" />
  <div className="absolute top-[-150px] left-[-150px] h-[450px] w-[450px] rounded-full bg-green-500/20 blur-[120px] animate-pulse"></div>
  <div className="absolute bottom-[-180px] right-[-180px] h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[120px] animate-pulse"></div>
<div className="absolute top-[120px] left-[12%] h-2 w-2 rounded-full bg-green-400 opacity-70 animate-pulse"></div>

<div className="absolute top-[260px] right-[18%] h-1.5 w-1.5 rounded-full bg-cyan-400 opacity-60 animate-pulse"></div>

<div className="absolute top-[520px] left-[22%] h-2 w-2 rounded-full bg-blue-400 opacity-70 animate-pulse"></div>

<div className="absolute top-[680px] right-[30%] h-1.5 w-1.5 rounded-full bg-green-300 opacity-60 animate-pulse"></div>

<div className="absolute top-[900px] left-[70%] h-2 w-2 rounded-full bg-cyan-300 opacity-70 animate-pulse"></div>
<div className="absolute right-1/3 bottom-20 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[120px] animate-pulse"></div>
  <div className="grid-bg"></div>
    </div>
      <Navbar />

     <section className="relative max-w-7xl mx-auto px-6 pt-32 pb-28 text-center">
<div className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-5 py-2 mb-8 backdrop-blur-md">
  <span>✨</span>
  <span className="text-green-300 font-medium">
    AI-Powered Sustainability
  </span>
</div>
       <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">

  <span className="block">
    🌍 Scope3
  </span>

  <span className="block bg-gradient-to-r from-green-400 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
    Mini
  </span>

</h1>

        <p className="text-2xl md:text-4xl font-bold leading-tight text-green-400 max-w-6xl mx-auto mb-8">
  Professional Carbon Footprint Assessments for Physical & Digital Products
</p>

      <p className="text-gray-400 max-w-3xl mx-auto text-xl leading-9 mb-14">
  Measure, understand and reduce your product's environmental impact with
  professional carbon footprint assessments, intelligent sustainability
  insights and export-ready reports for customers, partners and compliance.
</p>

       <div className="flex flex-col sm:flex-row justify-center gap-4">

  <Link
    href="/assessment"
    className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-green-500/40"
  >
    🚀 Start Free Assessment →
  </Link>

  <a
    href="#features"
    className="border border-slate-600 hover:border-green-400 hover:text-green-400 px-8 py-4 rounded-xl text-lg transition"
  >
    Learn More
  </a>

</div>
<div className="mt-12">

  <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-6">
    Trusted Technologies
  </p>

  <div className="flex flex-wrap justify-center gap-4">

    <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-gray-300 backdrop-blur transition-all duration-300 hover:scale-105 hover:border-green-400 hover:text-green-400">
      🌍 ISO 14067
    </div>

    <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-gray-300 backdrop-blur transition-all duration-300 hover:scale-105 hover:border-green-400 hover:text-green-400">
      ♻️ GHG Protocol
    </div>

    <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-gray-300 backdrop-blur transition-all duration-300 hover:scale-105 hover:border-green-400 hover:text-green-400">
      🤖 AI Powered
    </div>

    <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-gray-300 backdrop-blur transition-all duration-300 hover:scale-105 hover:border-green-400 hover:text-green-400">
      📄 Export Ready
    </div>

  </div>

</div>
<div className="mt-20 max-w-5xl mx-auto">

 <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_0_60px_rgba(...)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_80px_rgba(34,197,94,0.25)]">
    <div className="flex justify-between items-center px-6 py-4 border-b border-slate-700">

      <h3 className="text-xl font-bold">
        🌍 Scope3 Mini Dashboard
      </h3>

      <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm font-semibold">
        Live Preview
      </span>

    </div>

    <div className="grid md:grid-cols-2 gap-8 p-8">

      <div>

        <div className="mb-8">

          <p className="text-gray-400 text-sm">
            Carbon Rating
          </p>

          <h2 className="text-5xl font-bold text-green-400">
            A+
          </h2>

        </div>

        <div className="mb-8">

          <p className="text-gray-400 text-sm">
            Total Emissions
          </p>

          <h2 className="text-4xl font-bold">
            0.42 kg CO₂e
          </h2>

        </div>

        <div className="space-y-3">

          <div className="flex justify-between">
            <span>Packaging</span>
            <span>72%</span>
          </div>

          <div className="w-full h-3 bg-slate-700 rounded-full">
            <div className="h-3 bg-green-500 rounded-full w-[72%]"></div>
          </div>

          <div className="flex justify-between mt-6">
            <span>Transport</span>
            <span>28%</span>
          </div>

          <div className="w-full h-3 bg-slate-700 rounded-full">
            <div className="h-3 bg-blue-500 rounded-full w-[28%]"></div>
          </div>

        </div>

      </div>

      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">

  <div className="flex justify-between mb-6">
    <span className="text-gray-400">Packaging</span>
    <span className="text-green-400">0.30 kg</span>
  </div>

  <div className="h-3 bg-slate-700 rounded-full overflow-hidden mb-6">
    <div className="h-full w-[72%] bg-green-500 rounded-full"></div>
  </div>

  <div className="flex justify-between mb-6">
    <span className="text-gray-400">Transport</span>
    <span className="text-blue-400">0.12 kg</span>
  </div>

  <div className="h-3 bg-slate-700 rounded-full overflow-hidden mb-8">
    <div className="h-full w-[28%] bg-blue-500 rounded-full"></div>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-green-400 font-semibold mb-2">
      AI Recommendation
    </p>

    <p className="text-sm text-gray-300">
      Switching to recycled cardboard could reduce emissions by approximately 18%.
    </p>
  </div>

</div>

    </div>

  </div>

</div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-20 mb-20">

  <div>
    <h3 className="text-5xl font-bold text-green-400">
  &lt;10s
</h3>

<p className="text-gray-400 mt-2">
  Average Assessment
</p>
  </div>

  <div>
    <h3 className="text-5xl font-bold text-green-400">
  AI
</h3>

<p className="text-gray-400 mt-2">
  Sustainability Insights
</p>
  </div>

  <div>
    <h3 className="text-5xl font-bold text-green-400">
  PDF
</h3>

<p className="text-gray-400 mt-2">
  Export Ready
</p>
  </div>

  <div>
   <h3 className="text-5xl font-bold text-green-400">
  24/7
</h3>

<p className="text-gray-400 mt-2">
  Available
</p>
  </div>

</div>
        <div
  id="features"
  className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
>

  <div className="bg-slate-800 rounded-xl p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-green-500/20 hover:border hover:border-green-400/30">
   <div className="text-4xl mb-4">🌍</div>

<h3 className="text-xl font-bold text-white mb-2">
  Professional Assessments
</h3>

<p className="text-gray-400">
  Generate carbon footprint assessments with actionable sustainability insights in seconds.
</p>
  </div>

  <div className="bg-slate-800 rounded-xl p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-green-500/20 hover:border hover:border-green-400/30">
   <div className="text-4xl mb-4">📦</div>

<h3 className="text-xl font-bold text-white mb-2">
  Physical Products
</h3>

<p className="text-gray-400">
  Analyze packaging materials, transportation and product emissions using internationally recognized factors.
</p>
  </div>

  <div className="bg-slate-800 rounded-xl p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-green-500/20 hover:border hover:border-green-400/30">
    <div className="text-4xl mb-4">💻</div>

<h3 className="text-xl font-bold text-white mb-2">
  Digital Products
</h3>

<p className="text-gray-400">
  Assess the environmental impact of SaaS platforms, websites and digital services.
</p>
  </div>
  <div className="bg-slate-800 rounded-xl p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-green-500/20 hover:border hover:border-green-400/30">
  <div className="text-4xl mb-4">📄</div>

<h3 className="text-xl font-bold text-white mb-2">
  Shareable Reports
</h3>

<p className="text-gray-400">
  Export professional sustainability reports with ratings, charts and recommendations ready to share.
</p>
</div>

</div>
<section className="mt-28">

  <h2 className="text-4xl font-bold text-center mb-4">
    How Scope3 Mini Works
  </h2>

  <p className="text-gray-400 text-center max-w-3xl mx-auto mb-14">
    Complete your sustainability assessment in four simple steps.
  </p>

  <div className="grid md:grid-cols-4 gap-8">

    <div className="bg-slate-800 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="text-5xl mb-4">1️⃣</div>

      <h3 className="font-bold text-xl mb-3">
        Enter Product Details
      </h3>

      <p className="text-gray-400">
        Add your company, packaging material, transportation and product information.
      </p>
    </div>

    <div className="bg-slate-800 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="text-5xl mb-4">2️⃣</div>

      <h3 className="font-bold text-xl mb-3">
        Calculate Emissions
      </h3>

      <p className="text-gray-400">
        Scope3 Mini instantly calculates your product's carbon footprint using recognized emission factors.
      </p>
    </div>

    <div className="bg-slate-800 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="text-5xl mb-4">3️⃣</div>

      <h3 className="font-bold text-xl mb-3">
        Receive Insights
      </h3>

      <p className="text-gray-400">
        Get sustainability recommendations and a professional carbon rating for your product.
      </p>
    </div>

    <div className="bg-slate-800 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="text-5xl mb-4">4️⃣</div>

      <h3 className="font-bold text-xl mb-3">
        Export Your Report
      </h3>

      <p className="text-gray-400">
        Download and share a professional sustainability report with your team or customers.
      </p>
    </div>

  </div>

</section>
     
      <section className="py-28 text-center">

  <h2 className="text-5xl font-bold mb-6">
    Ready to Measure Your Product?
  </h2>

  <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-10">
    Generate a professional sustainability assessment in less than 10 seconds.
  </p>

  <Link
    href="/assessment"
    className="inline-block bg-green-500 hover:bg-green-600 px-10 py-5 rounded-xl font-bold text-xl transition"
  >
    🚀 Start Free Assessment
  </Link>

</section>
<footer className="border-t border-slate-700 py-10 text-center">

  <h3 className="text-2xl font-bold text-green-400">
    🌍 Scope3 Mini
  </h3>

  <p className="text-gray-400 mt-3">
    Professional Product Carbon Footprint Assessments
  </p>

  <div className="flex justify-center gap-8 mt-6 text-gray-300">

    <Link href="/">Home</Link>

    <Link href="/assessment">Assessment</Link>

    <Link href="/contact">Contact</Link>

  </div>

  <p className="text-gray-500 mt-8 text-sm">
    © 2026 Scope3 Mini. All rights reserved.
  </p>

</footer>
</section>
    </main>
  );
}