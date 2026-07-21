import { generateFullReportPdf } from "@/lib/generateReport";

export async function POST(req: Request) {
  try {

    console.log("1. API called");

    

    const data = await req.json();

console.log("REPORT RECEIVED:", data);
console.log("dynamicRecommendations:", data.dynamicRecommendations);
console.log("recommendations:", data.recommendations);

console.log("REPORT RECEIVED:", data);


    console.log("2. Data received:", data);

    console.log("Generating PDF...");
 const pdfData = {
  reportId: data.reportId,

  dateGenerated: data.dateGenerated,

 companyName: data.companyName,
productName: data.productName,
industrySector: data.industrySector,
countryOrigin: data.countryOrigin,

carbonRating: data.carbonRating,

  ratingDescription: "",

 materialType: data.materialType,
materialWeightGrams: Number(data.materialWeightGrams ?? 0),
materialTotalCO2: Number(data.materialTotalCO2 ?? 0),

  materialFactor: Number(data.materialFactor ?? 0),

transportMethod: data.transportMethod,
transportDistanceKm: Number(data.transportDistanceKm ?? 0),
transportTotalCO2: Number(data.transportTotalCO2 ?? 0),

  transportFactorName: data.transportFactorName,

totalCarbonFootprint: Number(data.totalCarbonFootprint ?? 0),

  aiAssessmentNarrative: data.assessment,
 dynamicRecommendations: data.dynamicRecommendations ?? [],
};

  const pdf = await generateFullReportPdf(pdfData);
console.log("PDF generated successfully");
    console.log("3. PDF generated");

    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=report.pdf",
      },
    });

  } catch (error) {
    console.error("PDF ERROR:", error);

    return Response.json(
      { error: String(error) },
      { status: 500 }
    );
  }
}