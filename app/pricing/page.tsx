"use client";
import Background from "@/components/Background";

const plans = [
  {
    name: "Starter",
    price: "$49",
    credits: 1,
    variantId: "1933281",
    popular: false,
  },
  {
    name: "Growth",
    price: "$129",
    credits: 3,
    variantId: "1936469",
    popular: true,
  },
  {
    name: "Business",
    price: "$349",
    credits: 10,
    variantId: "1936472",
    popular: false,
  },
];

export default function PricingPage() {

const handleCheckout = async (variantId: string) => {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      variantId,
    }),
  });

  const data = await res.json();

  window.location.href = data.url;
};

  return (
   <main className="relative min-h-screen overflow-hidden text-white">
  <Background />

  <div className="relative z-10 py-20 px-6">
    <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">

          <h1 className="text-5xl font-bold">
            Buy Report Credits
          </h1>

          <p className="text-slate-400 mt-4 text-lg">
            Generate unlimited assessments for free.
            Purchase credits only when you need professional PDF reports.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-6 py-3">
  <span className="text-2xl">🌱</span>

  <p className="text-emerald-300 font-semibold">
    Unlimited Assessments • Pay only for Professional PDF Reports
  </p>
</div>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 relative ${
                plan.popular
                  ? "border-emerald-500 bg-slate-900 scale-105"
                  : "border-slate-800 bg-slate-900"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-4 py-1 text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              <h2 className="text-3xl font-bold">
                {plan.name}
              </h2>

              <p className="text-5xl font-extrabold mt-6">
                {plan.price}
              </p>

              <p className="text-slate-400 mt-2">
                {plan.credits} Report Credit{plan.credits > 1 ? "s" : ""}
              </p>

              <ul className="mt-8 space-y-4 text-slate-300">

  <li>✅ Professional Carbon Footprint PDF</li>

  <li>✅ QR Verification Certificate</li>

  <li>✅ AI Sustainability Recommendations</li>

  <li>✅ Retail-ready Documentation</li>

  <li>✅ Lifetime Credits (Never Expire)</li>

</ul>

             <button
  onClick={() => handleCheckout(plan.variantId)}
  className="mt-10 w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 py-4 font-bold transition"
>
  Buy Now
</button>

            </div>
          ))}

        </div>
   </div>
      </div>
    </main>
  );
}