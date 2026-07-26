
import { currentUser } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Link from "next/link";
import Background from "@/components/Background";
import DownloadReportButton from "@/components/DownloadReportButton";
import UnlockReportButton from "@/components/UnlockReportButton";

export default async function ReportPage({
  params,
}: {
  params: { id: string };
}) {

  const user = await currentUser();

  const { id } = await params;

  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  if (!uuidRegex.test(id)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">
          Invalid verification link
        </h1>
      </div>
    );
  }

  // Supabase query starts here

  const { data: report, error } = await supabase 
  .from("reports")
  .select("*")
  .eq("id", id)
  .maybeSingle();

  const { data: profile } = await supabase
  .from("profiles")
  .select("credits, plan")
  .eq("user_id", user?.id)
  .single();

console.log(profile);
console.log("PROFILE:", profile);

if (error || !report) {
  return (
    <div className="min-h-screen bg-red-500 flex items-center justify-center">
      <h1 className="text-4xl font-bold">
        TEST NOT FOUND PAGE
      </h1>
    </div>
  );
}

console.log("REPORT OBJECT:", JSON.stringify(report, null, 2));

console.log({
  id: report.id,
  report_id: report.report_id,
});


  return (
  <main className="relative min-h-screen text-white p-8">
  <Background />
      <h1 className="text-4xl font-bold mb-8">
        {report.product_name}
      </h1>

    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8">

  <div className="flex items-center justify-between">

    <div>
      <h2 className="text-3xl font-bold">
        {report.product_name}
      </h2>

      <p className="text-slate-400 mt-2">
        {report.company_name}
      </p>

      <p className="text-slate-500">
        {report.country}
      </p>
    </div>

    <div className="rounded-xl bg-emerald-500/20 px-6 py-3">
      <p className="text-sm text-slate-300">
        Sustainability Rating
      </p>

      <h2 className="text-4xl font-bold text-emerald-400">
        {report.rating}
      </h2>
    </div>

  </div>

  <div className="mt-8 border-t border-slate-800 pt-8">

  <p className="text-slate-400">
    Total Carbon Footprint
  </p>

  <h1 className="text-5xl font-bold text-emerald-400 mt-2">
    {report.total_emission} kg CO₂e
  </h1>

  <div className="grid md:grid-cols-2 gap-6 mt-10">

    <div className="rounded-xl bg-slate-950 border border-slate-800 p-6">
      <h3 className="font-semibold mb-4">
        Packaging
      </h3>

      <p>Material: {report.material}</p>
      <p>Weight: {report.weight} g</p>
    </div>

    <div className="rounded-xl bg-slate-950 border border-slate-800 p-6">
      <h3 className="font-semibold mb-4">
        Transport
      </h3>

      <p>Method: {report.transport}</p>
      <p>Distance: {report.distance} km</p>
    </div>

  </div>

  <div className="mt-10 rounded-xl bg-slate-950 border border-slate-800 p-6">

    <h3 className="font-semibold text-xl mb-4">
      AI Assessment
    </h3>

    <p className="text-slate-300 whitespace-pre-wrap">
      {report.assessment}
    </p>

  </div>

  <div className="mt-8 rounded-xl bg-slate-950 border border-slate-800 p-6">

    <h3 className="font-semibold text-xl mb-4">
      Recommendations
    </h3>

    <ul className="space-y-3">

      {report.recommendations?.map(
        (item: string, index: number) => (
          <li key={index}>
            • {item}
          </li>
        )
      )}

    </ul>

  </div>

<div className="mt-8 flex justify-center">
  {profile?.credits > 0 ? (
    <DownloadReportButton report={report} />
  ) : (
    <Link href="/pricing">
      <button className="rounded-xl bg-emerald-500 hover:bg-emerald-600 px-8 py-4 font-bold text-white transition">
        💳 Buy Report Credits
      </button>
    </Link>
  )}
</div>

</div>
</div>
    </main>
  );
}