import Link from "next/link";
import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
export default function ContactPage() {
  return (
    <main className="relative min-h-screen pt-32">
       <Navbar />
  <Background />

  <div className="relative z-10 flex justify-center px-6">
    <div className="max-w-xl w-full bg-slate-900 rounded-2xl shadow-xl p-8">
        
        <h1 className="text-4xl font-bold mb-4">
  Contact Us
    </h1>

        <p className="text-gray-400 mb-8">
         Have questions about Scope3 Mini, interested in collaborating, or looking for enterprise solutions?

We're always happy to hear from you.
        </p>

        <div className="rounded-xl border border-slate-700 p-5 hover:border-green-500 hover:bg-slate-800 transition">
  <h2 className="text-lg font-semibold text-green-400 mb-2">
    📧 Email
  </h2>

  <p className="text-gray-400 mb-3">
    For partnerships, support or business inquiries.
  </p>

  <a
    href="mailto:kherachighanou@gmail.com"
    className="text-blue-400 hover:underline break-all"
  >
    kherachighanou@gmail.com
  </a>
</div>

          <div className="rounded-xl border border-slate-700 p-5 hover:border-green-500 hover:bg-slate-800 transition">
  <h2 className="text-lg font-semibold text-green-400 mb-2">
    💬 Telegram
  </h2>

  <p className="text-gray-400 mb-3">
    Send me a direct message anytime.
  </p>

  <a
    href="https://t.me/ghanou44"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-400 hover:underline"
  >
    @ghanou44
  </a>
</div>
<div className="mt-10 pt-6 border-t border-slate-700 text-center">
  <p className="text-gray-400">
    🌍 Together, we can build more sustainable products.
  </p>

  <p className="text-sm text-gray-500 mt-2">
    Thanks for visiting Scope3 Mini.
  </p>
</div>
        </div>
         </div>
    </main>
  );
}