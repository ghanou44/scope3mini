
import { NextResponse } from "next/server";
import { materialFactors, transportFactors } from "@/lib/emissionFactors";
import { getCarbonRating } from "@/lib/carbonRating";



export async function POST(req: Request) {
  try {
    const {
      companyName,
      country,
      industry,
      material,
      weight,
      transport,
      distance,
      employees,
      description,
    } = await req.json();

    // Carbon calculations

    const weightKg = Number(weight) / 1000;

    const materialFactor =
      materialFactors[material as keyof typeof materialFactors] || 0;

    const transportFactor =
      transportFactors[transport as keyof typeof transportFactors] || 0;

    const materialEmission = weightKg * materialFactor;

    const transportEmission =
      (Number(weight) / 1000000) *
      Number(distance) *
      transportFactor;

    const totalEmission = materialEmission + transportEmission;

    const rating = getCarbonRating(totalEmission);




   


  const aiResult = {
  assessment:
    "This product carbon footprint assessment was completed using Scope3Mini lifecycle methodology. Packaging and transportation were evaluated to estimate the product's total carbon footprint.",

  recommendations: [
    "Reduce packaging weight where possible.",
    "Increase recycled material content.",
    "Optimize transportation routes.",
  ],
};


  return NextResponse.json({
  report: {
    rating: rating.grade,
    assessment: aiResult.assessment,
    recommendations: aiResult.recommendations,
  },

  carbonRating: rating.grade,

  ratingDescription:
    "Carbon footprint classification based on calculated lifecycle emissions.",

  aiAssessmentNarrative:
    aiResult.assessment,

  totalEmission: totalEmission.toFixed(3),
  materialEmission: materialEmission.toFixed(3),
  transportEmission: transportEmission.toFixed(3),



materialType: material,
materialWeightGrams: Number(weight),
materialFactor: materialFactor,

transportMethod: transport,
transportDistanceKm: Number(distance),
transportFactorName: `${transportFactor} kg CO₂e/t·km`,


});


 } catch (error) {
  console.error("Analysis Error:", error);

  return NextResponse.json(
    {
      error: "Analysis failed",
    },
    {
      status: 500,
    }
  );
}
}



