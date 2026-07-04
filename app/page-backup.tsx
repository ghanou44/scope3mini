"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  function handleClick() {
  if (message.trim() === "") {
    setResult("Please describe your company first.");
    return;
  }

  setLoading(true);
  setResult("");

setTimeout(() => {
  setResult(`
🌱 Sustainability Analysis

Company description:

${message}

Sustainability Score: 72/100

Recommendations:
• Reduce electricity consumption
• Use recyclable packaging
• Improve waste management
• Consider renewable energy
`);

  setLoading(false);
}, 2000);
} 
  
  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="text-center max-w-xl">

        <h1 className="text-6xl font-bold text-white mb-4">
          Scope3 Mini
        </h1>

        <p className="text-xl text-gray-400 mb-8">
          AI Sustainability Assistant
        </p>

        <textarea
          placeholder="Describe your company's activity..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full h-40 rounded-lg p-4 bg-slate-100 text-black placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleClick}
          disabled={loading}
          className={`mt-6 px-8 py-4 rounded-lg text-white ${
  loading
    ? "bg-gray-500 cursor-not-allowed"
    : "bg-blue-600 hover:bg-blue-700"
}`}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
        {loading && (
  <p className="mt-6 text-gray-300">
    ⏳ Analyzing...
  </p>
)}
{result && (
  <div className="mt-6 rounded-lg bg-slate-800 p-4 text-left text-white whitespace-pre-wrap">
    {result}
  </div>
)}
      </div>
    </main>
  );
}