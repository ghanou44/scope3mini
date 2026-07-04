import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { materialFactors, transportFactors } from "@/lib/emissionFactors";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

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
// Convert grams to kilograms
const weightKg = Number(weight) / 1000;

// Packaging emissions
const materialFactor =
  materialFactors[material as keyof typeof materialFactors] || 0;

const packagingCO2 = weightKg * materialFactor;
  
const transportFactor =
  transportFactors[transport as keyof typeof transportFactors] || 0;

const materialEmission = packagingCO2;

const transportEmission =
  (Number(weight) / 1000000) *
  Number(distance) *
  transportFactor;

const totalEmission = materialEmission + transportEmission;

const prompt = `
You are a sustainability expert.

Analyze the following packaging carbon footprint.

Company:
- Name: ${companyName}
- Country: ${country}
- Industry: ${industry}
- Employees: ${employees}

Packaging
- Material: ${material}
- Weight: ${weight} g
- Packaging Emissions: ${materialEmission.toFixed(3)} kg CO₂e

Transport
- Method: ${transport}
- Distance: ${distance} km
- Transport Emissions: ${transportEmission.toFixed(3)} kg CO₂e

Total Carbon Footprint:
${totalEmission.toFixed(3)} kg CO₂e

Carbon Rating:
A+ : <0.20
A  : 0.20-0.30
B  : 0.30-0.50
C  : 0.50-0.80
D  : >0.80

Return ONLY valid JSON.

Example:

{
  "company":"EcoPack",
  "country":"Germany",
  "industry":"Food",
  "employees":120,
  "rating":"A+",
  "assessment":"One professional paragraph...",
  "recommendations":[
    "Recommendation 1",
    "Recommendation 2",
    "Recommendation 3",
    "Recommendation 4",
    "Recommendation 5"
  ]
}

Do not wrap the JSON in markdown.
Do not write anything before or after it.
`;

   const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: prompt,
});

if (!response.text) {
  throw new Error("Gemini returned an empty response.");
}

const aiResult = JSON.parse(response.text);

    return NextResponse.json({
  report: aiResult,
  totalEmission: totalEmission.toFixed(3),
  materialEmission: materialEmission.toFixed(3),
  transportEmission: transportEmission.toFixed(3),
});
 }catch (error) {
  console.error("Gemini Error:", error);

  return NextResponse.json({
  result: `Assessment:
The AI service is temporarily unavailable.

Recommendations:
- Please try again in a few moments.
- Retry the calculation.
- Google Gemini returned a temporary 503 error.
`,
  totalEmission: "0.000",
  materialEmission: "0.000",
  transportEmission: "0.000",
});
}
}
