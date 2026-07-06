import Link from "next/link";
import Navbar from "@/components/Navbar";
import Background from "@/components/Background";

export default function Home() {
  return (
   <main className="relative min-h-screen overflow-hidden">
  <Background />
  <Navbar />
<section className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-40 text-center">
<div className="absolute inset-0 pointer-events-none">
  <div className="absolute left-1/2 top-44 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-green-500/10 blur-[180px]" />
</div>

<div className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-5 py-2 mb-10 backdrop-blur-md"></div>

<span>✨</span>
  <span className="text-green-300 font-medium">
    AI-Powered Sustainability
  </span>

       <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-12">

   <span className="flex justify-center items-center gap-4">

  <div className="relative">

    <div className="absolute inset-0 bg-green-400/30 blur-3xl rounded-full">
    </div>

    <span className="relative text-7xl">
      🌍
    </span>

  </div>

  Scope3

</span>

  <span className="block mt-3 bg-gradient-to-r from-green-400 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
    Mini
  </span>

</h1>

        <p className="text-2xl md:text-4xl font-bold leading-tight text-green-400 max-w-6xl mx-auto mb-12">
  Professional Carbon Footprint Assessments for Physical & Digital Products
</p>

      <p className="text-slate-300 leading-9 max-w-4xl max-w-3xl mx-auto text-xl leading-9 mb-16">
  Measure, understand and reduce your product's environmental impact with
  professional carbon footprint assessments, intelligent sustainability
  insights and export-ready reports for customers, partners and compliance.
</p>

       <div className="flex flex-col sm:flex-row justify-center gap-6">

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

     <h3 className="text-xl font-bold text-white flex items-center gap-2">
  🌍 Scope3 Mini Dashboard
</h3>

    <span className="flex items-center gap-2 bg-green-500/20 border border-green-500/30 text-green-300 px-4 py-1 rounded-full text-sm font-semibold">
        🟢 Live Preview
      </span>

    </div>

    <div className="grid md:grid-cols-2 gap-8 p-8">

      <div className="flex flex-col justify-center">

        <div className="mb-8">

          <p className="text-gray-400 text-sm">
            Carbon Rating
          </p>

         <h2 className="text-7xl font-extrabold text-green-400 tracking-tight">
            A+
          </h2>

        </div>

        <div className="mb-8">

          <p className="text-gray-400 text-sm">
            Total Emissions
          </p>

          <h2 className="text-5xl font-extrabold text-white">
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

  <div className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-slate-900 to-slate-800 p-6 shadow-xl">
    <p className="text-green-400 font-semibold mb-2">
     💡 AI Sustainability Insight
    </p>

    <p className="text-sm leading-7 text-slate-300">
      Packaging contributes the majority of your product's carbon footprint. Switching to recycled cardboard could reduce overall emissions by approximately 18%.
    </p>
  </div>

   </div>

    </div>

  </div>

</div>

<div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mt-14">

  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 text-center transition-all duration-300 hover:-translate-y-2 hover:border-green-400/40 hover:shadow-[0_20px_60px_rgba(34,197,94,.2)]">
    <div className="text-5xl mb-6">⚡</div>

    <h3 className="text-2xl font-bold text-white mb-3">
      Fast Assessment
    </h3>

    <p className="text-gray-400 leading-7">
      Complete a professional carbon footprint analysis in under 10 seconds.
    </p>
  </div>

  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 text-center transition-all duration-300 hover:-translate-y-2 hover:border-green-400/40 hover:shadow-[0_20px_60px_rgba(34,197,94,.2)]">
    <div className="text-5xl mb-6">🌍</div>

    <p className="text-gray-400 text-sm">
      Carbon Rating
    </p>

    <h3 className="text-2xl font-bold text-green-400 mt-2">
      A+
    </h3>
  </div>

  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 text-center transition-all duration-300 hover:-translate-y-2 hover:border-green-400/40 hover:shadow-[0_20px_60px_rgba(34,197,94,.2)]">
    <div className="text-5xl mb-6">♻️</div>

    <p className="text-gray-400 text-sm">
      Reduction Potential
    </p>

    <h3 className="text-2xl font-bold text-green-400 mt-2">
      18%
    </h3>
  </div>

  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 text-center transition-all duration-300 hover:-translate-y-2 hover:border-green-400/40 hover:shadow-[0_20px_60px_rgba(34,197,94,.2)]">
    <div className="text-5xl mb-6">📄</div>

    <p className="text-gray-400 text-sm">
      Export Ready
    </p>

    <h3 className="text-2xl font-bold text-white mt-2">
      PDF
    </h3>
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