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
console.log("Material:", material);
console.log("Transport:", transport);

console.log("Material Factor:", materialFactor);
console.log("Transport Factor:", transportFactor);

console.log(materialFactors);
console.log(transportFactors);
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

Return ONLY valid JSON.

Requirements:
- assessment must be plain text.
- recommendations must be an array of SHORT plain text strings.
- DO NOT use Markdown.
- DO NOT use **bold**.
- DO NOT use bullet symbols.
- DO NOT use numbering.
- Each recommendation should be one simple sentence.

Example:

{
  "company":"EcoPack",
  "country":"Germany",
  "industry":"Food",
  "employees":120,
  "rating":"A+",
  "assessment":"The packaging has a relatively low carbon footprint with opportunities for further improvement.",
  "recommendations":[
    "Use recycled steel to reduce material emissions.",
    "Reduce packaging weight where possible.",
    "Increase recycled content in packaging.",
    "Optimize transport routes.",
    "Review packaging design every year."
  ]
}

Do not wrap the JSON in markdown.
Recommendations must be returned as a JSON array of strings.

Each item must contain ONLY plain text.

Forbidden characters:
*
#
•
-
1.

Do not use bold.
Do not use markdown.
Do not use bullet points.
Do not use numbering.
Do not start any recommendation with symbols.

Example:

"recommendations": [
  "Reduce packaging weight by using thinner steel.",
  "Increase recycled steel content.",
  "Optimize transport routes.",
  "Source materials closer to production.",
  "Conduct a life cycle assessment."
]

Return ONLY valid JSON.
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
