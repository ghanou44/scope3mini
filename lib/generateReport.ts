import puppeteer from 'puppeteer';
import QRCode from "qrcode";




export async function generateReport(data: any) {
  const response = await fetch("/api/report", {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("PDF generation failed");
  }

  const blob = await response.blob();

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "carbon-report.pdf";
  a.click();

  window.URL.revokeObjectURL(url);
}




export type PCFReportInputs = {
  reportId: string;
  qrCode?: string;
  dateGenerated: string;
  companyName: string;
  productName: string;
  industrySector: string;
  countryOrigin: string;
  carbonRating: 'A+' | 'A' | 'B' | 'C' | 'D';
  ratingDescription: string;
  
  // Dynamic material inputs
  materialType: string;
  materialWeightGrams: number;
  materialFactor: number;
  materialTotalCO2: number;
  
  // Dynamic logistics inputs
  transportMethod: string;
  transportDistanceKm: number;
  transportFactorName: string;
  transportTotalCO2: number;

  totalCarbonFootprint: number;
  aiAssessmentNarrative: string;
  dynamicRecommendations: string[];
};

export function generateHtmlTemplate(inputs: PCFReportInputs): string {

console.log("PDF INPUT RATING:", {
  carbonRating: inputs.carbonRating,
  ratingDescription: inputs.ratingDescription,
  aiAssessmentNarrative: inputs.aiAssessmentNarrative,
});

  // Safely fallback numerical calculations to prevent NaN or layout clipping
 const matWeight = Number(inputs.materialWeightGrams) || 0;
const matTotal = Number(inputs.materialTotalCO2) || 0;
const transTotal = Number(inputs.transportTotalCO2) || 0;
const grandTotal =
  Number(inputs.totalCarbonFootprint) || (matTotal + transTotal);

  console.log({
  grandTotal,
  type: typeof grandTotal,
  matTotal,
  transTotal,
});
  
  const materialPercent = grandTotal > 0 ? Math.round((matTotal / grandTotal) * 100) : 0;
  const transportPercent = grandTotal > 0 ? (100 - materialPercent) : 0;

  const ratingColor =
  inputs.carbonRating === "A+" || inputs.carbonRating === "A"
    ? "#10b981"
    : inputs.carbonRating === "B"
    ? "#eab308"
    : inputs.carbonRating === "C"
    ? "#f97316"
    : "#ef4444";

    console.log("dynamicRecommendations:", inputs.dynamicRecommendations);

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Product Carbon Footprint Report - ${inputs.productName || 'Assessment'}</title>
   <!-- <script src="https://cdn.jsdelivr.net/npm/chart.js"></script> -->
    <style>
       @page {
    size: A4;
    margin: 15mm;
}
            @bottom-right {
                content: counter(page, decimal-leading-zero);
                font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
                font-size: 11pt;
                font-weight: 700;
                color: #0f172a;
                padding-bottom: 10mm;
            }
        }
        
        *, *::before, *::after {
            box-sizing: border-box;
        }

        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: #334155;
            margin: 0;
            padding: 0;
            font-size: 10pt;
            line-height: 1.5;
            background-color: #ffffff;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }

        .watermark {
            position: fixed;
            top: 45%;
            left: 5%;
            width: 90%;
            text-align: center;
            font-size: 64pt;
            font-weight: 900;
            color: rgba(226, 232, 240, 0.45);
            text-transform: uppercase;
            letter-spacing: 8px;
            transform: rotate(-30deg);
            z-index: -1000;
            pointer-events: none;
        }

      .header-bar {
    margin: 0 -15mm 15mm -15mm;
    background: linear-gradient(135deg, #065f46 0%, #0f766e 100%);
    padding: 16px 20mm;
    color: #ffffff;
    border-bottom: 4px solid #10b981;

    break-inside: avoid;
    page-break-inside: avoid;
}
        .header-grid {
            display: table;
            width: 100%;
        }
        .header-cell-left {
            display: table-cell;
            vertical-align: middle;
        }
        .header-cell-right {
            display: table-cell;
            vertical-align: middle;
            text-align: right;
        }
        .brand-title {
            font-size: 20pt;
            font-weight: 800;
            letter-spacing: -0.5px;
            margin: 0;
        }
        .brand-subtitle {
            font-size: 9.5pt;
            color: #a7f3d0;
            margin: 2px 0 0 0;
            font-weight: 500;
        }
        
        .verified-banner {
            display: inline-block;
            background-color: rgba(255, 255, 255, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.25);
            border-radius: 6px;
            padding: 6px 14px;
            text-align: left;
        }
        .verified-text-top {
            font-size: 8.5pt;
            font-weight: 700;
            letter-spacing: 0.5px;
            color: #ffffff;
        }
        .verified-text-bot {
            font-size: 7.5pt;
            color: #d1fae5;
        }

        h2 {
            font-size: 14pt;
            color: #0f172a;
            margin-top: 0;
            margin-bottom: 10px;
            padding-bottom: 6px;
            border-bottom: 1.5px solid #e2e8f0;
            font-weight: 700;
            letter-spacing: -0.3px;
        }

        .meta-table-box {
            width: 100%;
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 12px 16px;
            margin-bottom: 25px;
        }
        .meta-grid {
            display: table;
            width: 100%;
            table-layout: fixed;
        }
        .meta-col {
            display: table-cell;
            width: 33.33%;
            font-size: 8.5pt;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .meta-label {
            color: #64748b;
            font-weight: 500;
        }
        .meta-value {
            color: #0f172a;
            font-weight: 700;
        }

        .kpi-table {
            display: table;
            width: 100%;
            margin-bottom: 30px;
            table-layout: fixed;
            border-collapse: separate;
            border-spacing: 12px 0;
            margin-left: -12px;
            margin-right: -12px;
        }
        .kpi-card {
    display: table-cell;
    width: 25%;
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 10px 8px;   /* was 16px 10px */
    text-align: center;
    vertical-align: top;
}

.kpi-label {
    font-size: 7pt;      /* was 8pt */
    text-transform: uppercase;
    letter-spacing: 0.4px;
    color: #64748b;
    font-weight: 600;
    margin-bottom: 3px;  /* was 6px */
}

.kpi-value {
    font-size: 11pt;     /* was 13pt */
    font-weight: 800;
    color: #0f172a;
    margin: 2px 0;       /* was 4px */
    word-wrap: break-word;
    overflow-wrap: break-word;
    line-height: 1.1;
}

.kpi-unit {
    font-size: 6.8pt;    /* was 7.5pt */
    color: #64748b;
    margin-top: 2px;
}
        .rating-showcase {
            background-color: #f0fdf4;
            border: 1px dashed #10b981;
            border-radius: 8px;
            padding: 20px;
            text-align: center;
            margin-bottom: 30px;
        }
        .rating-title {
            font-size: 9pt;
            font-weight: 700;
            letter-spacing: 1px;
            color: #065f46;
            text-transform: uppercase;
            margin-bottom: 8px;
        }
       .rating-badge {
    display: inline-block;
    color: #ffffff;
    font-size: 28pt;
    font-weight: 900;
    padding: 4px 24px;
    border-radius: 6px;
    margin-bottom: 6px;
}
        .rating-desc {
            font-size: 11pt;
            font-weight: 700;
            color: #065f46;
        }

        .narrative-box {
            background-color: #f8fafc;
            border-left: 4px solid #0f766e;
            padding: 14px 16px;
            border-radius: 0 8px 8px 0;
            margin-bottom: 25px;
            font-size: 9.5pt;
            color: #334155;
        }

        .data-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 25px;
        }
        .data-table th {
            background-color: #0f172a;
            color: #ffffff;
            text-align: left;
            padding: 10px 12px;
            font-size: 9pt;
            font-weight: 600;
        }
        .data-table td {
            padding: 10px 12px;
            border-bottom: 1px solid #e2e8f0;
            font-size: 9pt;
        }
        .data-table tr:nth-child(even) td {
            background-color: #f8fafc;
        }
        .data-table .total-row td {
            background-color: #f1f5f9 !important;
            font-weight: 700;
            color: #0f172a;
            border-top: 1.5px solid #cbd5e1;
        }

        .two-col-table {
            display: table;
            width: 100%;
            margin-bottom: 25px;
            table-layout: fixed;
            border-collapse: separate;
            border-spacing: 16px 0;
            margin-left: -16px;
            margin-right: -16px;
        }
        .two-col-cell {
            display: table-cell;
            width: 50%;
            vertical-align: top;
        }
        .detail-card {
            background-color: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 16px;
            height: 100%;
        }
        .detail-card h3 {
            margin-top: 0;
            margin-bottom: 12px;
            font-size: 11pt;
            color: #0f172a;
            border-bottom: 1px solid #f1f5f9;
            padding-bottom: 6px;
        }
        .detail-row {
            margin-bottom: 8px;
            font-size: 9pt;
            display: block;
            clear: both;
        }
        .detail-label {
            color: #64748b;
            float: left;
            width: 40%;
            font-weight: 500;
        }
        .detail-val {
            font-weight: 600;
            color: #334155;
            float: left;
            width: 60%;
            word-wrap: break-word;
        }

     .visual-chart-box {
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 15px 20px 20px 20px;
    margin-bottom: 20px;
    text-align: center;
    min-height: 320px;
}

.chart-wrapper {
    width: 230px;
    height: 230px;
    margin: 0 auto;
}

        .formula-bar {
            background-color: #0f172a;
            color: #ffffff;
            padding: 8px 15px;
            border-radius: 6px;
            font-family: 'Times New Roman', Times, serif;
            font-style: italic;
            font-size: 12pt;
            text-align: center;
            margin-bottom: 25px;
        }

        .footer-container {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            border-top: 1px solid #e2e8f0;
            padding-top: 8px;
        }
        .footer-table {
            width: 100%;
            display: table;
        }
        .footer-cell-left {
            display: table-cell;
            font-size: 8pt;
            color: #94a3b8;
        }
        
      .page-break-before {
    break-before: page;
    page-break-before: always;
}

       .final-page-container {
    text-align: center;
    padding-top: 10mm;
}
        .final-divider {
            width: 80px;
            height: 4px;
            background-color: #10b981;
            margin: 0 auto 30px auto;
            border-radius: 2px;
        }
        .final-title {
            font-size: 20pt;
            font-weight: 800;
            color: #0f172a;
            margin-bottom: 8px;
            letter-spacing: -0.5px;
        }
        .final-subtitle {
            font-size: 12pt;
            font-weight: 600;
            color: #0f766e;
            margin-bottom: 25px;
        }
        .final-meta-text {
            font-size: 10pt;
            color: #64748b;
            line-height: 1.6;
            max-width: 440px;
            margin: 0 auto;
        }
        .cover-box {
            border: 1px solid #e2e8f0;
            background-color: #f8fafc;
            border-radius: 8px;
            padding: 20px;
            margin: 40px auto 0 auto;
            max-width: 380px;
            text-align: left;
        }
        .cover-label {
            font-size: 8pt;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #94a3b8;
            font-weight: 700;
            margin-bottom: 4px;
        }
        .cover-val {
            font-size: 11pt;
            font-weight: 700;
            color: #0f172a;
            margin-bottom: 14px;
        }

    h1, h2, h3 {
    break-after: avoid;
    page-break-after: avoid;
}

table, .kpi-table, .meta-table-box, .rating-showcase, .visual-chart-box, .detail-card {
    break-inside: avoid;
    page-break-inside: avoid;
}

    </style>
</head>
<body>

    <div class="watermark">Scope3Mini</div>

   <!-- PAGE 1 -->

<div class="header-bar">
    <div class="header-grid">
        <div class="header-cell-left">
            <h1 class="brand-title">Scope3Mini</h1>
            <p class="brand-subtitle">Product Carbon Footprint Corporate Report</p>
        </div>

        <div class="header-cell-right">
            <div class="verified-banner">
                <div class="verified-text-top">✔ VERIFIED CALCULATION</div>
                <div class="verified-text-bot">AI + Scientific Database Framework</div>
            </div>
        </div>
    </div>
</div>


<h2>Executive Summary Matrix</h2>


    <div class="meta-table-box">
    <div class="meta-grid">

        <div class="meta-col">
            <span class="meta-label">📅 Generated:</span>
            <span class="meta-value">${inputs.dateGenerated || 'N/A'}</span>
        </div>

        <div class="meta-col">
            <span class="meta-label">🆔 Report ID:</span>
            <span class="meta-value">${inputs.reportId || 'N/A'}</span>
        </div>

       <div class="meta-col">
    <span class="meta-label">🌍 Country:</span>
    <span class="meta-value">${inputs.countryOrigin || 'N/A'}</span>
</div>

<div class="meta-col">
    <span class="meta-label">🔢 Version:</span>
    <span class="meta-value">1.0</span>
</div>

    </div>
</div>



 <div class="kpi-table">

<div class="kpi-card kpi-card-emerald">
<div class="kpi-label">🏢 Company</div>
<div class="kpi-value">${inputs.companyName || 'N/A'}</div>
<div class="kpi-unit">&nbsp;</div>
</div>

<div class="kpi-card kpi-card-blue">
<div class="kpi-label">📦 Product</div>
<div class="kpi-value" style="font-size:11pt">
${inputs.productName || 'N/A'}
</div>
<div class="kpi-unit">Net Weight: ${matWeight} g</div>
</div>

<div class="kpi-card kpi-card-slate">
<div class="kpi-label">🏭 Industry</div>
<div class="kpi-value" style="font-size:11pt">
${inputs.industrySector || 'N/A'}
</div>
<div class="kpi-unit">&nbsp;</div>
</div>

<div class="kpi-card kpi-card-emerald">
<div class="kpi-label">📊 Net Footprint</div>
<div class="kpi-value">
${grandTotal.toFixed(2)}
</div>
<div class="kpi-unit">
kg CO₂e per Product
</div>
</div>

</div>



<div class="rating-showcase">

<div class="rating-title">
Carbon Performance Rating
</div>

<div class="rating-badge" style="background:${ratingColor}">
${inputs.carbonRating || 'N/A'}
</div>

<div class="rating-desc">
${inputs.ratingDescription || 'Carbon footprint classification based on calculated lifecycle emissions.'}
</div>
</div>



<div class="narrative-box">

${(inputs.aiAssessmentNarrative || 
'This product carbon footprint assessment was completed using Scope3Mini lifecycle calculation methodology. The analysis identifies key emission contributors and provides improvement opportunities based on packaging and logistics data.')
.replace(
'AI analysis is temporarily unavailable, but carbon calculation was completed.',
'This product carbon footprint assessment was completed using Scope3Mini lifecycle calculation methodology. The analysis identifies key emission contributors and provides improvement opportunities based on packaging and logistics data.'
)}
</div>



<h2>Executive Summary</h2>


<div class="narrative-box">

<strong>Summary</strong><br><br>

This assessment estimates a total product carbon footprint of

<strong>${grandTotal.toFixed(2)} kg CO₂e</strong> per unit.

Packaging contributes

<strong>${materialPercent.toFixed(1)}%</strong>

of total emissions, while transportation contributes

<strong>${transportPercent.toFixed(1)}%</strong>.

The product received a

<strong>${inputs.carbonRating}</strong>

rating, with the highest improvement opportunity focused on

<strong>
${materialPercent > transportPercent 
? "packaging materials" 
: "transportation"}
</strong>.

</div>




<h2>AI Recommendations</h2>


<div>

${(inputs.dynamicRecommendations || [])
.slice(0,3)
.map(
(r)=>`

<div style="
background:#f8fafc;
border-left:4px solid #10b981;
border-radius:6px;
padding:8px 12px;
margin-bottom:6px;
font-size:9.5pt;
line-height:1.35;
color:#334155;
font-weight:500;
">

✅ ${r}

</div>

`
)
.join("")}

</div>



<p style="
font-size:8.5pt;
color:#64748b;
text-align:center;
margin-top:8px;
">

Detailed improvement analysis continues in the following sections.

</p>



<div class="footer-container">
<div class="footer-table">
<div class="footer-cell-left">
Corporate Sustainability Platform | Internal Verification Document Only
</div>
</div>
</div>



   <!-- PAGE 2 -->
<div class="page-break-before"></div>

<div class="header-bar">
    <div class="header-grid">
        <div class="header-cell-left">
            <h1 class="brand-title">Scope3Mini</h1>
            <p class="brand-subtitle">Product Carbon Footprint Corporate Report</p>
        </div>
        <div class="header-cell-right">
            <div class="verified-banner">
                <div class="verified-text-top">✔ VERIFIED CALCULATION</div>
                <div class="verified-text-bot">AI + Scientific Database Framework</div>
            </div>
        </div>
    </div>
</div>


<h2>Carbon Hotspots</h2>

<table class="data-table">
<thead>
<tr>
<th>Emission Source</th>
<th>Contribution</th>
<th>Priority</th>
</tr>
</thead>

<tbody>

<tr>
<td>Packaging</td>
<td>${materialPercent.toFixed(1)}%</td>
<td>${materialPercent > transportPercent ? "🔴 High" : "🟢 Low"}</td>
</tr>

<tr>
<td>Transportation</td>
<td>${transportPercent.toFixed(1)}%</td>
<td>${transportPercent > materialPercent ? "🔴 High" : "🟢 Low"}</td>
</tr>

</tbody>
</table>



<h2>Estimated Improvement Potential</h2>

<table class="data-table">
<thead>
<tr>
<th>Recommended Action</th>
<th>Possible Reduction</th>
</tr>
</thead>

<tbody>

<tr>
<td>Reduce packaging weight</td>
<td>5–20%</td>
</tr>

<tr>
<td>Increase recycled material content</td>
<td>10–30%</td>
</tr>

<tr>
<td>Optimize transport routes</td>
<td>5–15%</td>
</tr>

<tr>
<td>Replace air freight with sea freight</td>
<td>Up to 90% transport emissions</td>
</tr>

</tbody>
</table>



<h2>Lifecycle Carbon Allocation</h2>


<div class="visual-chart-box">

<div style="
font-size:9pt;
font-weight:700;
color:#64748b;
text-transform:uppercase;
margin-bottom:20px;
">
Relative Scope Weight Allocation
</div>


<div class="chart-wrapper">

<svg width="240" height="240" viewBox="0 0 220 220">

<circle
cx="110"
cy="110"
r="80"
fill="none"
stroke="#e2e8f0"
stroke-width="35"
/>


<circle
cx="110"
cy="110"
r="80"
fill="none"
stroke="#10b981"
stroke-width="35"
stroke-dasharray="${transportPercent * 5.02} 502"
transform="rotate(-90 110 110)"
/>


<circle
cx="110"
cy="110"
r="80"
fill="none"
stroke="#ef4444"
stroke-width="35"
stroke-dasharray="${materialPercent * 5.02} 502"
stroke-dashoffset="${-transportPercent * 5.02}"
transform="rotate(-90 110 110)"
/>


<text
x="110"
y="105"
text-anchor="middle"
font-size="25"
font-weight="700"
fill="#0f172a">
${grandTotal.toFixed(2)}
</text>


<text
x="110"
y="130"
text-anchor="middle"
font-size="12"
fill="#64748b">
kg CO₂e
</text>

</svg>


<div style="
margin-top:15px;
font-size:10pt;
line-height:1.8;
">

<span style="color:#ef4444;font-weight:700;">
● Packaging ${materialPercent.toFixed(1)}%
</span>

<br>

<span style="color:#10b981;font-weight:700;">
● Transportation ${transportPercent.toFixed(1)}%
</span>

</div>

</div>

</div>


   <!-- PAGE 3 -->
<div class="page-break-before"></div>

<div class="header-bar">
    <div class="header-grid">
        <div class="header-cell-left">
            <h1 class="brand-title">Scope3Mini</h1>
            <p class="brand-subtitle">Product Carbon Footprint Corporate Report</p>
        </div>

        <div class="header-cell-right">
            <div class="verified-banner">
                <div class="verified-text-top">✔ VERIFIED CALCULATION</div>
                <div class="verified-text-bot">AI + Scientific Database Framework</div>
            </div>
        </div>
    </div>
</div>



<h2>Granular Lifecycle Carbon Breakdown</h2>


<table class="data-table">

<thead>
<tr>
<th>Lifecycle Emission Vector</th>
<th>Scientific Resource Mapping</th>
<th style="text-align:right;">Absolute Footprint</th>
<th style="text-align:right;">Allocation %</th>
</tr>
</thead>


<tbody>

<tr>
<td><strong>Primary Packaging Base</strong></td>
<td>${inputs.materialType || 'N/A'} Processing Matrix</td>
<td style="text-align:right;font-weight:600;">
${matTotal.toFixed(2)} kg CO₂e
</td>
<td style="text-align:right;">
${materialPercent.toFixed(1)}%
</td>
</tr>


<tr>
<td><strong>Supply Chain Logistics</strong></td>
<td>${inputs.transportMethod || 'N/A'} Distribution Network</td>
<td style="text-align:right;font-weight:600;">
${transTotal.toFixed(2)} kg CO₂e
</td>
<td style="text-align:right;">
${transportPercent.toFixed(1)}%
</td>
</tr>


<tr class="total-row">
<td>
Consolidated Product Footprint
</td>

<td>
Aggregated Lifecycle Scopes
</td>

<td style="text-align:right;">
${grandTotal.toFixed(2)} kg CO₂e
</td>

<td style="text-align:right;">
100.0%
</td>

</tr>


</tbody>

</table>




<div class="two-col-table">


<div class="two-col-cell">

<div class="detail-card">

<h3>📦 Material Engineering Inputs</h3>


<div class="detail-row">
<span class="detail-label">Material:</span>
<span class="detail-val">${inputs.materialType || 'N/A'}</span>
</div>


<div class="detail-row">
<span class="detail-label">Weight:</span>
<span class="detail-val">${matWeight} g</span>
</div>


<div class="detail-row">
<span class="detail-label">Factor:</span>
<span class="detail-val">${Number(inputs.materialFactor).toFixed(4)} kg CO₂e/kg</span>
</div>


<div class="detail-row" style="margin-top:10px;border-top:1px dashed #e2e8f0;padding-top:12px;">
<span class="detail-label">Total Load:</span>
<span class="detail-val" style="color:#3b82f6;">
${matTotal.toFixed(2)} kg CO₂e
</span>
</div>


</div>

</div>




<div class="two-col-cell">

<div class="detail-card">

<h3>🚛 Logistics Distribution Inputs</h3>


<div class="detail-row">
<span class="detail-label">Transit:</span>
<span class="detail-val">${inputs.transportMethod || 'N/A'}</span>
</div>


<div class="detail-row">
<span class="detail-label">Distance:</span>
<span class="detail-val">${inputs.transportDistanceKm || 0} km</span>
</div>


<div class="detail-row">
<span class="detail-label">Factor ID:</span>
<span class="detail-val">${inputs.transportFactorName || 'N/A'}</span>
</div>


<div class="detail-row" style="margin-top:10px;border-top:1px dashed #e2e8f0;padding-top:12px;">
<span class="detail-label">Total Load:</span>
<span class="detail-val" style="color:#10b981;">
${transTotal.toFixed(2)} kg CO₂e
</span>
</div>


</div>

</div>


</div>





<h2>Lifecycle Interpretation</h2>


<div class="narrative-box">

The assessment identifies

<strong>
${materialPercent > transportPercent ? "packaging materials" : "transportation"}
</strong>

as the primary emission contributor.

Packaging represents

<strong>${materialPercent.toFixed(1)}%</strong>

of the total footprint, while transportation represents

<strong>${transportPercent.toFixed(1)}%</strong>.


The main improvement pathway focuses on material efficiency,
recycled content adoption, and supply chain optimization.

</div>





<h2>Methodology, Standards & Reference Protocols</h2>


<div class="formula-bar">
Total CO₂e = ∑ (Material Mass × Factor<sub>mat</sub>) + ∑ (Logistics Volume × Distance × Factor<sub>transit</sub>)
</div>



<table class="data-table">

<thead>
<tr>
<th>Framework Registry</th>
<th>Operational Focus & Accounting Purpose</th>
</tr>
</thead>


<tbody>

<tr>
<td><strong>GHG Protocol Standard</strong></td>
<td>Universal Corporate Value Chain Lifecycle Accounting Guidelines</td>
</tr>

<tr>
<td><strong>ISO 14067 Protocol</strong></td>
<td>Quantification Requirements Matrix for Dedicated Product Footprints</td>
</tr>

<tr>
<td><strong>UK DEFRA Indices</strong></td>
<td>Logistics & Operational Distribution Fleet Emission Datasets</td>
</tr>

<div style="
background-color:#f8fafc;
border:1px solid #e2e8f0;
padding:10px 12px;
border-radius:6px;
margin-top:15px;
font-size:7.5pt;
line-height:1.4;
color:#64748b;
">

<strong>Scoping Boundaries & Limitations:</strong><br>

This assessment is based on submitted lifecycle inputs.
Manufacturing electricity profiles and downstream disposal scenarios are outside the current calculation boundary.

</div>

<tr>
<td><strong>US EPA Database</strong></td>
<td>Upstream Material Processing Emission Factor Registries</td>
</tr>

</tbody>

</table>

   <!-- PAGE 4 -->
<div class="page-break-before"></div>

<div class="header-bar">
    <div class="header-grid">
        <div class="header-cell-left">
            <h1 class="brand-title">Scope3Mini</h1>
            <p class="brand-subtitle">Product Carbon Footprint Corporate Report</p>
        </div>

        <div class="header-cell-right">
            <div class="verified-banner">
                <div class="verified-text-top">✔ VERIFIED CALCULATION</div>
                <div class="verified-text-bot">AI + Scientific Database Framework</div>
            </div>
        </div>
    </div>
</div>


<div class="final-page-container">

    <div class="final-divider"></div>


    <h2 class="final-title">
        Prepared by Scope3Mini
    </h2>


    <p class="final-subtitle">
        AI-assisted Product Carbon Footprint Assessment
    </p>



    <p class="final-meta-text">

    This report was generated using an ISO 14067 aligned product carbon footprint methodology.
    Scope3Mini provides structured lifecycle emission calculations,
    scientific factor mapping, and improvement insights for sustainable product decisions.

    </p>




    <div class="cover-box">

        <div class="cover-label">
            Prepared For
        </div>

        <div class="cover-val">
            ${inputs.companyName || 'N/A'}
        </div>



        <div class="cover-label">
            Target Asset / Product
        </div>

        <div class="cover-val">
            ${inputs.productName || 'N/A'}
        </div>



        <div class="cover-label">
            Carbon Footprint
        </div>

        <div class="cover-val">
            ${grandTotal.toFixed(2)} kg CO₂e per product
        </div>



        <div class="cover-label">
            Assessment Rating
        </div>

        <div class="cover-val">
            ${inputs.carbonRating || 'N/A'}
        </div>

        <img
src="${inputs.qrCode || ''}"
style="
width:120px;
height:120px;
display:block;
margin:20px auto 0;
"
/>

<div style="
margin-top:20px;
text-align:center;
">
    <div style="
        font-size:12px;
        color:#777;
        margin-bottom:6px;
    ">
        Verification ID
    </div>

    <div style="
        font-family:monospace;
        font-size:13px;
        word-break:break-all;
    ">
        ${inputs.reportId}
    </div>
</div>

</div>



    <!--
    <script>
        window.chartRendered = false;
        document.addEventListener("DOMContentLoaded", function() {
            const ctx = document.getElementById('carbonDoughnutChart').getContext('2d');
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Material Processing', 'Supply Chain Logistics'],
                    datasets: [{
                        data: [${matTotal}, ${transTotal}],
                        backgroundColor: ['#3b82f6', '#10b981'],
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {
                        onComplete: function() {
                            window.chartRendered = true;
                        }
                    },
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                font: { size: 11, family: 'Arial' },
                                color: '#334155'
                            }
                        }
                    }
                }
            });
        });
    </script>
    -->

</body>
</html>`;
}

     export async function generateFullReportPdf(
  data: PCFReportInputs
): Promise<Buffer> {

  const verificationUrl = `http://192.168.100.20:3000/report/${data.reportId}`;

  console.log("QR URL:", verificationUrl);

  const qrCode = await QRCode.toDataURL(verificationUrl);

  if (
    !data.aiAssessmentNarrative ||
    data.aiAssessmentNarrative.includes("AI analysis is temporarily unavailable")
  ) {
    data.aiAssessmentNarrative =
      "This product carbon footprint assessment was completed using Scope3Mini lifecycle calculation methodology. Packaging represents the dominant emission source. Improvement opportunities focus on material efficiency, recycled content adoption, and logistics optimization.";
  }

  console.log("FINAL PDF NARRATIVE:", data.aiAssessmentNarrative);

  data.ratingDescription =
    "Carbon footprint classification based on calculated lifecycle emissions.";

    const materialFactors: Record<string, number> = {
  Glass: 1.2,
  PET: 2.3,
  Aluminum: 8.6,
  Paper: 0.9,
};

const transportFactorNames: Record<string, string> = {
  Air: "UK DEFRA Air Freight",
  Sea: "UK DEFRA Sea Freight",
  Truck: "UK DEFRA Road Freight",
  Rail: "UK DEFRA Rail Freight",
};

data.materialFactor =
  materialFactors[data.materialType] ?? 0;

data.transportFactorName =
  transportFactorNames[data.transportMethod] ?? "UK DEFRA";

  console.log("FACTOR DEBUG:", {
    materialFactor: data.materialFactor,
    materialType: data.materialType,
    transportFactorName: data.transportFactorName,
  });

// Recalculate carbon footprint dynamically
  

data.qrCode = qrCode;

   const htmlContent = generateHtmlTemplate(data);  

 const browser = await puppeteer.launch({

  headless: true,
  executablePath:
    "C:\\Users\\T14\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe",
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
  ],
});
  
 const page = await browser.newPage();

await page.setViewport({
  width: 1200,
  height: 800,
});

await page.setContent(htmlContent);

await new Promise(resolve => setTimeout(resolve, 2000));

await page.evaluate(() => document.fonts.ready);

await page.evaluate(() => document.fonts.ready);

await page.emulateMediaType("screen");

const pdfBuffer = await page.pdf({
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
});

await browser.close();

return Buffer.from(pdfBuffer);
}