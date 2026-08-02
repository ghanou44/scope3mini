"use client";

import { useState } from "react";

type Props = {
  report: {
    id?: string;
    report_id: string;

    company_name: string;
    product_name: string;

   payment_status: string;


    industry?: string;
    country: string;

    material?: string;
    weight?: number;
    transport?: string;
    distance?: number;

    rating: string;

    total_emission: number;
    material_emission?: number;
    transport_emission?: number;

    materialType?: string;
    materialWeightGrams?: number;
    materialFactor?: number;

    transportMethod?: string;
    transportDistanceKm?: number;
    transportFactorName?: string;

    assessment: string;
    recommendations: string[];

    created_at: string;
  };
};

export default function DownloadReportButton({ report }: Props) {

  const [loading, setLoading] = useState(false);

 const handleDownload = async () => {
  setLoading(true);


  if (report.payment_status !== "paid") {
  alert("Please unlock this professional report first.");
  setLoading(false);
  return;
}

    console.log(report);
    const res = await fetch("/api/report", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
   body: JSON.stringify({
  reportId: report.report_id,

  companyName: report.company_name,
  productName: report.product_name,

  industrySector: report.industry ?? "Cosmetics",
  countryOrigin: report.country,

  carbonRating: report.rating,

  totalCarbonFootprint: Number(report.total_emission),
  materialTotalCO2: Number(report.material_emission ?? 0),
  transportTotalCO2: Number(report.transport_emission ?? 0),

  materialType: report.materialType ?? report.material ?? "N/A",
  materialWeightGrams: Number(report.materialWeightGrams ?? report.weight ?? 0),
  materialFactor: Number(report.materialFactor ?? 0),

  transportMethod: report.transportMethod ?? report.transport ?? "N/A",
  transportDistanceKm: Number(report.transportDistanceKm ?? report.distance ?? 0),
  transportFactorName:
  report.transportFactorName ??
  `UK DEFRA ${report.transport ?? "Transport"} Freight`,

  aiAssessmentNarrative: report.assessment,
dynamicRecommendations: Array.isArray(report.recommendations)
  ? report.recommendations
  : [],

  dateGenerated: new Date(report.created_at)
    .toISOString()
    .split("T")[0],
})
    });

    

    if (!res.ok) {
  console.error("PDF generation failed");
  setLoading(false);
  return;
}


    const blob = await res.blob();

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Scope3Mini-Report.pdf";

    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(url);
    setLoading(false);
  };


  return (
   <button
  onClick={handleDownload}
  disabled={loading}
  className="
    mt-8
    w-full
    md:w-auto
    px-10
    py-5
    rounded-2xl
    bg-gradient-to-r
    from-emerald-500
    to-green-600
    hover:from-emerald-400
    hover:to-green-500
    text-white
    text-lg
    font-bold
    shadow-xl
    hover:shadow-green-500/30
    transition-all
    duration-300
    hover:scale-105
    disabled:opacity-60
  "
>
  {loading ? "Generating PDF..." : "📄 Download Professional PDF"}
</button>
  );
}