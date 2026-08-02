import { currentUser } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import EmissionChart from "@/components/EmissionChart";

import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import DownloadReportButton from "@/components/DownloadReportButton";

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await currentUser();

  if (!user) {
  throw new Error("NO USER");
}

  const { data: report } = await supabase
    .from("reports")
    .select("*")
    .eq("report_id", id)
    .eq("user_id", user.id)
    .single();

 if (!report) {
  throw new Error("REPORT NOT FOUND");
}

  return (
    <main className="relative min-h-screen">
      <Background />
      <Navbar />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 space-y-8">


      

        {/* HEADER */}

        <div className="bg-slate-800 rounded-2xl p-10 text-center shadow-xl">
          <h1 className="text-5xl font-bold text-white">
            Professional Carbon Report
          </h1>
          <p className="text-2xl text-white font-semibold mt-6">
  {report.company_name}
</p>

<p className="text-gray-400 text-lg mt-1">
  {report.product_name}
</p>

          <p className="text-gray-400 mt-3 text-xl">
            Product Carbon Footprint Assessment
          </p>

          <div className="mt-10 grid md:grid-cols-2 gap-8">

  <div className="bg-slate-900 rounded-2xl p-8 border border-emerald-500/20">

    <p className="text-gray-400 uppercase tracking-widest text-sm">
      Sustainability Rating
    </p>

    <div className="mt-4 text-7xl font-black text-emerald-400">
      {report.rating}
    </div>

  </div>

  <div className="bg-slate-900 rounded-2xl p-8 border border-green-500/20">

    <p className="text-gray-400 uppercase tracking-widest text-sm">
      Product Carbon Footprint
    </p>

    <div className="mt-4 text-6xl font-black text-green-400">
      {report.total_emission} kg CO₂e
    </div>

  </div>

</div>

          <div className="mt-10">
            <DownloadReportButton report={report} />
          </div>
        </div>



   {/* COMPANY */}

        <div className="bg-slate-800 rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Product Information
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div>
              <p className="text-gray-400">Company</p>
              <p className="text-xl text-white">
                {report.company_name}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Product</p>
              <p className="text-xl text-white">
                {report.product_name}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Country</p>
              <p className="text-xl text-white">
                {report.country}
              </p>
            </div>

           <div>
  <p className="text-gray-400">Assessment Date</p>

  <p className="text-xl text-white">
    {new Date(report.created_at).toLocaleDateString()}
  </p>
</div>

          </div>
        </div>



<div className="bg-slate-800 rounded-2xl p-8 shadow-xl">

  <h2 className="text-2xl font-bold text-white mb-6">
    Executive Summary
  </h2>

  <p className="text-gray-300 leading-8">
    This Product Carbon Footprint (PCF) assessment was generated using
    Scope3Mini's carbon estimation methodology based on packaging
    materials and transportation emissions.

    The calculated footprint for this product is

    <span className="font-bold text-green-400">
      {" "} {report.total_emission} kg CO₂e
    </span>

    , resulting in an overall sustainability rating of

    <span className="font-bold text-emerald-400">
      {" "} {report.rating}
    </span>.

    This report helps organizations understand their environmental impact
    and identify practical opportunities to reduce lifecycle emissions.
  </p>

</div>



{/* METHODOLOGY */}

<div className="bg-slate-800 rounded-2xl p-8 shadow-xl">

  <h2 className="text-2xl font-bold text-white mb-6">
    Assessment Methodology
  </h2>

  <div className="space-y-5 text-gray-300 leading-8">

    <p>
      This assessment estimates the Product Carbon Footprint (PCF)
      by evaluating packaging material emissions together with
      transportation emissions across the product supply chain.
    </p>

    <p>
      Packaging emissions are calculated using material-specific
      emission factors, while transportation emissions are estimated
      using transport method and shipping distance.
    </p>

    <p>
      Results are expressed as kilograms of carbon dioxide equivalent
      (kg CO₂e) following internationally recognized carbon accounting
      practices.
    </p>

  </div>

</div>


{/* STANDARDS */}

<div className="bg-slate-800 rounded-2xl p-8 shadow-xl">

  <h2 className="text-2xl font-bold text-white mb-6">
    Standards & References
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-slate-900 rounded-xl p-8">
      <h3 className="text-green-400 font-bold text-lg">
        GHG Protocol
      </h3>

      <p className="text-gray-400 mt-3">
        Product Carbon Footprint accounting methodology.
      </p>
    </div>

    <div className="bg-slate-900 rounded-xl p-8">
      <h3 className="text-blue-400 font-bold text-lg">
        DEFRA
      </h3>

      <p className="text-gray-400 mt-3">
        Government greenhouse gas conversion factors.
      </p>
    </div>

    <div className="bg-slate-900 rounded-xl p-8">
      <h3 className="text-yellow-400 font-bold text-lg">
        EPA
      </h3>

      <p className="text-gray-400 mt-3">
        Environmental Protection Agency emission datasets.
      </p>
    </div>

  </div>

</div>


      {/* EMISSIONS */}

<div className="bg-slate-800 rounded-2xl p-8 shadow-xl">
  <EmissionChart
    materialEmission={report.material_emission}
    transportEmission={report.transport_emission}
    totalEmission={report.total_emission}
  />
</div>

        {/* AI ASSESSMENT */}

        <div className="bg-slate-800 rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            AI Sustainability Assessment
          </h2>

          <p className="text-gray-300 whitespace-pre-line leading-8">
            {report.assessment}
          </p>
        </div>

        {/* RECOMMENDATIONS */}

        <div className="bg-slate-800 rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Recommendations
          </h2>

          <ul className="space-y-4">
            {report.recommendations?.map(
              (item: string, index: number) => (
                <li
                  key={index}
                  className="bg-slate-900 rounded-xl p-5 text-gray-200"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>


       <div className="bg-slate-800 rounded-2xl p-8 shadow-xl">

  <h2 className="text-2xl font-bold text-white mb-6">
    Report Information
  </h2>

  <div className="grid md:grid-cols-3 gap-6 mb-8">

    <div>
      <p className="text-gray-400">Report ID</p>
      <p className="font-mono text-sm">
        {report.report_id}
      </p>
    </div>

    <div>
      <p className="text-gray-400">Generated</p>
      <p>
        {new Date(report.created_at).toLocaleDateString()}
      </p>
    </div>

    <div>
      <p className="text-gray-400">Version</p>
      <p>Scope3Mini v1.0</p>
    </div>

  </div>

  <div className="border-t border-slate-700 pt-6">

    <p className="text-gray-400 text-sm leading-7">
      This Product Carbon Footprint assessment was generated
      automatically by the Scope3Mini Sustainability Platform
      using internationally recognized carbon accounting
      methodologies including GHG Protocol, DEFRA emission
      factors and EPA environmental datasets.
    </p>

    <p className="text-center text-gray-500 text-xs mt-8">
      © 2026 Scope3Mini • All Rights Reserved
    </p>

  </div>

</div>
<div className="bg-slate-800 rounded-2xl p-8 shadow-xl">

  <h2 className="text-2xl font-bold text-white mb-6">
    Report Information
  </h2>

  <div className="grid md:grid-cols-3 gap-6 mb-8">

    <div>
      <p className="text-gray-400">Report ID</p>
      <p className="font-mono text-sm">
        {report.report_id}
      </p>
    </div>

    <div>
      <p className="text-gray-400">Generated</p>
      <p>
        {new Date(report.created_at).toLocaleDateString()}
      </p>
    </div>

    <div>
      <p className="text-gray-400">Version</p>
      <p>Scope3Mini v1.0</p>
    </div>

  </div>

  <div className="border-t border-slate-700 pt-6">

    <p className="text-gray-400 text-sm leading-7">
      This Product Carbon Footprint assessment was generated
      automatically by the Scope3Mini Sustainability Platform
      using internationally recognized carbon accounting
      methodologies including GHG Protocol, DEFRA emission
      factors and EPA environmental datasets.
    </p>

    <p className="text-center text-gray-500 text-xs mt-8">
      © 2026 Scope3Mini • All Rights Reserved
    </p>

  </div>

</div>

      </div>
    </main>
  );
}