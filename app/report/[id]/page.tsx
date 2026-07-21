import { notFound } from "next/navigation";

import { createClient } from "@supabase/supabase-js";
import VerificationBackground from "@/components/VerificationBackground";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: report, error } = await supabase
    .from("reports")
    .select("*")
    .eq("report_id", id)
    .single();

 console.log("Supabase error:", error);
console.log("Report:", report);

if (error || !report) {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="max-w-md text-center">

        <div className="text-6xl mb-6">
          ❌
        </div>

        <h1 className="text-3xl font-bold text-white mb-3">
          Certificate Not Found
        </h1>

        <p className="text-gray-400">
          This verification link does not match any
          Scope3Mini certificate stored in our database.
        </p>

        <p className="text-gray-500 text-sm mt-6">
          Please check the QR code or contact the certificate owner.
        </p>

      </div>
    </main>
  );
}

 return (
  <main className="relative min-h-screen overflow-hidden">

    <VerificationBackground />

    <div className="relative z-10 max-w-4xl mx-auto px-6 py-16">

      <div className="text-center mb-10">

        <h1 className="text-5xl font-bold text-white">
          Scope3Mini
        </h1>

        <p className="text-gray-300 mt-3 text-lg">
          Product Carbon Footprint Verification
        </p>

      </div>


      <div className="
        bg-slate-900/70
        backdrop-blur-xl
        border border-white/10
        rounded-3xl
        p-10
        shadow-2xl
        text-white
      ">


       <div className="text-center mb-10">

  <div
    className="
      inline-flex
      items-center
      gap-2
      bg-green-500/20
      border
      border-green-400/30
      text-green-400
      px-6
      py-3
      rounded-full
      font-bold
      text-lg
    "
  >
    <div className="flex justify-center mb-8">
  <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-emerald-500/20 border border-emerald-500/40">

    <div className="w-4 h-4 rounded-full bg-emerald-400 animate-pulse"></div>

    <span className="text-emerald-300 font-bold tracking-wider">
      VERIFIED CERTIFICATE
    </span>

  </div>

</div>

  </div>

  <h2 className="text-4xl font-bold mt-8">
    {report.product_name}
  </h2>

 <p className="text-gray-400 mt-3">
  Product Carbon Footprint Verification
</p>

<div className="mt-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-5">

  <p className="text-emerald-300 font-semibold">
    ✔ This certificate matches a report stored in the Scope3Mini verification database.
  </p>

</div>

</div>



        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">


          <div className="bg-slate-800 rounded-xl p-5">
            <p className="text-gray-400">
              Company
            </p>
            <p className="text-xl font-bold mt-2">
              {report.company_name}
            </p>
          </div>


          <div className="bg-slate-800 rounded-xl p-5">
            <p className="text-gray-400">
              Country
            </p>
            <p className="text-xl font-bold mt-2">
              {report.country}
            </p>
          </div>


          <div className="bg-slate-800 rounded-xl p-5">
            <p className="text-gray-400">
              Carbon Footprint
            </p>

            <p className="text-3xl font-bold text-green-400 mt-2">
              {report.total_emission} kg CO₂e
            </p>
          </div>


         <div className="bg-slate-800 rounded-xl p-8 text-center">

    <p className="text-gray-400 uppercase tracking-widest">
        Sustainability Rating
    </p>

    <div
  className={`mt-5 text-7xl font-extrabold
    ${
      report.rating === "A+"
        ? "text-emerald-400"
        : report.rating === "A"
        ? "text-green-400"
        : report.rating === "B"
        ? "text-lime-400"
        : report.rating === "C"
        ? "text-yellow-400"
        : report.rating === "D"
        ? "text-orange-400"
        : "text-red-500"
    }
  `}
>
  {report.rating}
</div>

</div>


<div className="mt-10 col-span-2">
  <h3 className="text-2xl font-bold text-center mb-6">
    Emissions Breakdown
  </h3>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    <div className="bg-slate-800 rounded-xl p-8 text-center w-full">
      <p className="text-gray-400">
        📦 Packaging
      </p>

      <p className="text-3xl font-bold text-green-400 mt-2">
        {report.material} • {report.weight} g
      </p>
    </div>

    <div className="bg-slate-800 rounded-xl p-6 text-center">
      <p className="text-gray-400">
        🚚 Transport
      </p>

      <p className="text-3xl font-bold text-blue-400 mt-2">
        {report.transport} • {report.distance} km
      </p>
    </div>

  </div>
</div>


        </div>


        <div className="mt-8 bg-slate-800 rounded-xl p-6">

          <h3 className="text-xl font-bold mb-3">
            Carbon Assessment
          </h3>

          <p className="text-gray-300 leading-7">
            {report.assessment}
          </p>

        </div>


        <div className="mt-8 bg-slate-800 rounded-xl p-6">

  <h3 className="text-xl font-bold mb-5">
    🎯 Recommended Actions
  </h3>

  <ul className="space-y-4">
    {report.recommendations?.map((item: string, index: number) => (
      <li
        key={index}
        className="flex gap-3 items-start"
      >
        <span className="text-green-400 text-xl">
          ✓
        </span>

        <span className="text-gray-300 leading-7">
          {item}
        </span>
      </li>
    ))}
  </ul>

</div>


<div className="mt-10 bg-slate-800 rounded-xl p-6">

  <h3 className="text-xl font-bold mb-5">
    🔍 Verification Details
  </h3>

  <div className="space-y-4">

    <div className="flex justify-between border-b border-slate-700 pb-3">
      <span className="text-gray-400">Verification Status</span>
      <span className="text-green-400 font-semibold">
        ✅ Verified
      </span>
    </div>

    <div className="flex justify-between border-b border-slate-700 pb-3">
      <span className="text-gray-400">Verification Method</span>
      <span>Scope3Mini Database</span>
    </div>

    <div className="flex justify-between border-b border-slate-700 pb-3">
      <span className="text-gray-400">Generated On</span>
      <span>{new Date(report.created_at).toLocaleDateString()}</span>
    </div>

  </div>

</div>


        <div className="mt-8 pt-6 border-t border-slate-700 text-center">

          <p className="text-gray-400 text-sm">
            Verification ID
          </p>

          <p className="font-mono mt-2 text-sm">
            {report.report_id}
          </p>


          <p className="text-green-400 mt-6">
            ✓ This report matches the data stored in Scope3Mini.
          </p>

        </div>


      </div>

    </div>

  </main>
);
}