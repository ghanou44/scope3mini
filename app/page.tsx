import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-24 text-center">

        <h1 className="text-6xl font-extrabold mb-6">
          🌍 Scope3 Mini
        </h1>

        <p className="text-2xl text-gray-300 mb-6">
          Product Carbon Footprint Calculator
        </p>

        <p className="text-gray-400 max-w-3xl mx-auto mb-12 text-lg">
          Estimate the environmental impact of your product packaging and
          transportation in seconds. Receive a professional sustainability
          report with carbon emissions, rating, charts and recommendations.
        </p>

        <Link
          href="/assessment"
          className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition"
        >
          Start Assessment →
        </Link>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">

  <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
    <div className="text-4xl mb-4">⚡</div>

    <h3 className="text-xl font-bold text-white mb-2">
      AI Powered
    </h3>

    <p className="text-gray-400">
      Generate an intelligent sustainability assessment with practical recommendations.
    </p>
  </div>

  <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
    <div className="text-4xl mb-4">📦</div>

    <h3 className="text-xl font-bold text-white mb-2">
      Packaging Analysis
    </h3>

    <p className="text-gray-400">
      Calculate carbon emissions based on packaging material and product weight.
    </p>
  </div>

  <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
    <div className="text-4xl mb-4">🚚</div>

    <h3 className="text-xl font-bold text-white mb-2">
      Transport Impact
    </h3>

    <p className="text-gray-400">
      Estimate transportation emissions using distance and shipping method.
    </p>
  </div>
  <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
  <div className="text-4xl mb-4">📊</div>

  <h3 className="text-xl font-bold text-white mb-2">
    Professional Report
  </h3>

  <p className="text-gray-400">
    Receive a detailed sustainability report with charts, ratings and AI recommendations.
  </p>
</div>

</div>

      </section>
    </main>
  );
}