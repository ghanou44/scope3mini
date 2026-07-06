import jsPDF from "jspdf";

type ReportData = {
  company: string;
  industry: string;
  country: string;
  product: string;
  totalEmission: number;
  materialEmission: number;
  transportEmission: number;
  recommendations: string[];
  dateGenerated: string;
};

export function generateReport(data: ReportData) {
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // Global Design System Color Tokens
  const startX = 15;
  const contentWidth = 180;
  const cSlate900 = [15, 23, 42];
  const cSlate600 = [71, 85, 105];
  const cSlate500 = [100, 116, 139];
  const cSlate400 = [148, 163, 184];
  const cSlate100 = [241, 245, 249];
  const cSlate50 = [248, 250, 252];
  const cEmerald = [16, 185, 129];
  const cBlue = [37, 99, 235];

  // Percentages Calculation
  const total = data.totalEmission || 1;
  const matPct = (data.materialEmission / total) * 100;
  const transPct = (data.transportEmission / total) * 100;

  // ==========================================
  // 1. HEADER SECTION
  // ==========================================
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(28);
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Scope3 Mini", startX, 24);

  // 💡 FIXED: Scaled down the leaf icon and added clean spacing padding
  const titleWidth = pdf.getTextWidth("Scope3 Mini");
  const iconX = startX + titleWidth + 7; // Increased spacing gap
  
  pdf.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.setDrawColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.setLineWidth(0.35);
  pdf.ellipse(iconX, 20, 1.8, 2.8, "FD"); // Scaled down proportions
  pdf.line(iconX, 15.5, iconX, 24.5); // Proportional center stem line

  // Subtitle
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(cSlate500[0], cSlate500[1], cSlate500[2]);
  pdf.text("Professional Product Carbon Footprint Assessment", startX, 30);

  // Top Accent Bar
  pdf.setDrawColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.setLineWidth(0.5);
  pdf.line(startX, 35, startX + contentWidth, 35);

  // ==========================================
  // 2. COMPANY INFORMATION CARD
  // ==========================================
  let currentY = 42;
  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.setFillColor(cSlate50[0], cSlate50[1], cSlate50[2]);
  pdf.roundedRect(startX, currentY, contentWidth, 34, 3, 3, "FD");

  // Emblem: Building block
  pdf.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.rect(startX + 6, currentY + 5.5, 4, 5, "F");
  
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Company Information", startX + 13, currentY + 9.5);

  // Content
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9.5);
  pdf.setTextColor(cSlate600[0], cSlate600[1], cSlate600[2]);
  pdf.text("Company:", startX + 6, currentY + 18);
  pdf.text("Industry:", startX + 6, currentY + 24);
  pdf.text("Country:", startX + 6, currentY + 30);

  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text(data.company, startX + 30, currentY + 18);
  pdf.text(data.industry, startX + 30, currentY + 24);
  pdf.text(data.country, startX + 30, currentY + 30);

  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.line(startX + 90, currentY + 14, startX + 90, currentY + 31);

  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(cSlate600[0], cSlate600[1], cSlate600[2]);
  pdf.text("Product:", startX + 96, currentY + 18);

  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  const splitProduct = pdf.splitTextToSize(data.product, 75);
  pdf.text(splitProduct, startX + 114, currentY + 18);

  // ==========================================
  // 3. TWO-COLUMN: RESULTS & RATING BADGE
  // ==========================================
  currentY = 82;
  const colW = 87;

  // Left Column Box: Assessment Results
  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.setFillColor(255, 255, 255);
  pdf.roundedRect(startX, currentY, colW, 56, 3, 3, "S");

  // Emblem: Bar Chart
  pdf.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.rect(startX + 6, currentY + 6, 1.5, 4, "F");
  pdf.rect(startX + 9, currentY + 4, 1.5, 6, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Assessment Results", startX + 13, currentY + 9.5);

  const metricLabels = ["Total Footprint", "Packaging Material", "Transport"];
  const metricValues = [data.totalEmission, data.materialEmission, data.transportEmission];
  
  metricLabels.forEach((label, i) => {
    const rowY = currentY + 21 + (i * 14);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.setTextColor(cSlate600[0], cSlate600[1], cSlate600[2]);
    pdf.text(label, startX + 6, rowY);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(15);
    pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
    pdf.text(metricValues[i].toFixed(3), startX + 54, rowY, { align: "right" });

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8.5);
    pdf.setTextColor(cSlate400[0], cSlate400[1], cSlate400[2]);
    pdf.text("kg CO2e", startX + 56, rowY - 0.2);

    if (i < 2) {
      pdf.setDrawColor(cSlate50[0], cSlate50[1], cSlate50[2]);
      pdf.line(startX + 6, rowY + 4, startX + colW - 6, rowY + 4);
    }
  });

  // Right Column Box: Carbon Rating
  const rightX = startX + colW + 6;
  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.roundedRect(rightX, currentY, colW, 56, 3, 3, "S");

  // Emblem: Eco Node
  pdf.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.ellipse(rightX + 8, currentY + 7.5, 2, 3, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Carbon Rating", rightX + 13, currentY + 9.5);

  const circleCenterX = rightX + (colW / 2);
  pdf.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.circle(circleCenterX, currentY + 26, 12, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(26);
  pdf.text("A", circleCenterX, currentY + 29.5, { align: "center" });

  pdf.setFontSize(15);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.text("Excellent", circleCenterX, currentY + 44, { align: "center" });

  pdf.setFontSize(9.5);
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(cSlate500[0], cSlate500[1], cSlate500[2]);
  pdf.text("Low Carbon Footprint", circleCenterX, currentY + 49, { align: "center" });

  // ==========================================
  // 4. EMISSION BREAKDOWN
  // ==========================================
  currentY = 144;
  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.roundedRect(startX, currentY, contentWidth, 30, 3, 3, "S");

  // Emblem: Diagnostic Circle Indicator
  pdf.setDrawColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.setLineWidth(0.4);
  pdf.circle(startX + 8, currentY + 7.5, 2.5, "S");
  pdf.line(startX + 8, currentY + 7.5, startX + 8, currentY + 6);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Emission Breakdown", startX + 14, currentY + 10);

  // Distribution Progress Bar
  const barX = startX + 6;
  const barY = currentY + 14;
  const barW = contentWidth - 12;
  const barH = 6;

  const matW = (matPct / 100) * barW;
  const transW = (transPct / 100) * barW;

  pdf.setFillColor(cBlue[0], cBlue[1], cBlue[2]);
  pdf.roundedRect(barX, barY, matW, barH, 1, 1, "F");

  pdf.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.roundedRect(barX + matW, barY, transW, barH, 1, 1, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(8.5);
  if (matW > 12) pdf.text(`${matPct.toFixed(1)}%`, barX + (matW / 2), barY + 4.2, { align: "center" });
  // 💡 FIXED: Resolved textual value conversion rendering typo
  if (transW > 12) pdf.text(`${transPct.toFixed(1)}%`, barX + matW + (transW / 2), barY + 4.2, { align: "center" });

  pdf.setFontSize(9);
  pdf.setTextColor(cSlate600[0], cSlate600[1], cSlate600[2]);
  
  pdf.setFillColor(cBlue[0], cBlue[1], cBlue[2]);
  pdf.circle(startX + 8, currentY + 25, 1.2, "F");
  pdf.text("Packaging Material", startX + 12, currentY + 26);

  pdf.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.circle(startX + 100, currentY + 25, 1.2, "F");
  pdf.text("Logistics & Transport", startX + 104, currentY + 26);

  // ==========================================
  // 5. SUMMARY PROFILE CARD
  // ==========================================
  currentY = 180;
  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.roundedRect(startX, currentY, contentWidth, 26, 3, 3, "S");

  // Document/Page Emblem
  pdf.setDrawColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.setLineWidth(0.4);
  pdf.rect(startX + 6, currentY + 5.5, 4, 5, "S");
  pdf.line(startX + 8, currentY + 7.5, startX + 9, currentY + 7.5);
  pdf.line(startX + 8, currentY + 9, startX + 9, currentY + 9);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Summary", startX + 13, currentY + 9.5);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9.5);
  pdf.setTextColor(cSlate600[0], cSlate600[1], cSlate600[2]);
  pdf.text("Carbon Rating:", startX + 6, currentY + 16);
  
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.text("A (Excellent)", startX + 32, currentY + 16);

  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.line(startX + 62, currentY + 12, startX + 62, currentY + 18);

  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(cSlate600[0], cSlate600[1], cSlate600[2]);
  pdf.text("Primary Contributor:", startX + 67, currentY + 16);

  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Packaging Material", startX + 101, currentY + 16);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(cSlate500[0], cSlate500[1], cSlate500[2]);
  pdf.text("The primary contributor to this product's footprint is Material processing.", startX + 6, currentY + 22);

  // ==========================================
  // 6. TARGET DECARBONIZATION RECOMMENDATIONS
  // ==========================================
  currentY = 212;
  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.roundedRect(startX, currentY, contentWidth, 48, 3, 3, "S");

  // Emblem: Suggestion Spark Node
  pdf.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.circle(startX + 8, currentY + 7.5, 2, "F");
  pdf.rect(startX + 7.2, currentY + 9.2, 1.6, 0.8, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Recommendations", startX + 13, currentY + 10);

  let recRowY = currentY + 17;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9.5);
  pdf.setTextColor(cSlate600[0], cSlate600[1], cSlate600[2]);

  data.recommendations.slice(0, 5).forEach((rec) => {
    pdf.setDrawColor(cEmerald[0], cEmerald[1], cEmerald[2]);
    pdf.setFillColor(255, 255, 255);
    pdf.circle(startX + 8, recRowY - 1, 1.4, "FD");
    pdf.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
    pdf.circle(startX + 8, recRowY - 1, 0.6, "F");

    const wrappedText = pdf.splitTextToSize(rec, contentWidth - 16);
    pdf.text(wrappedText, startX + 13, recRowY);
    recRowY += wrappedText.length * 4.2 + 1.2;
  });

  // ==========================================
  // 7. EXECUTIVE FOOTER ARCHITECTURE
  // ==========================================
  const footerY = 266;
  pdf.setDrawColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  pdf.setLineWidth(0.4);
  pdf.line(startX, footerY, startX + contentWidth, footerY);

  const colWidth = contentWidth / 3;
  pdf.setFontSize(8.5);

  // Column 1: Identity Icon + Labels
  const c1X = startX + (colWidth / 2);
  pdf.setDrawColor(cSlate500[0], cSlate500[1], cSlate500[2]);
  pdf.setLineWidth(0.3);
  pdf.rect(c1X - 22, footerY + 5.5, 3.5, 2.5, "S");
  pdf.line(c1X - 21, footerY + 8, c1X - 20, footerY + 8);
  
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Generated by Scope3 Mini", c1X + 2, footerY + 8, { align: "center" });
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(cSlate500[0], cSlate500[1], cSlate500[2]);
  pdf.text("Product Carbon Footprint Calculator", c1X, footerY + 12, { align: "center" });

  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.line(startX + colWidth, footerY + 5, startX + colWidth, footerY + 14);

  // Column 2: Date Icon + Labels
  const c2X = startX + colWidth + (colWidth / 2);
  pdf.setDrawColor(cSlate500[0], cSlate500[1], cSlate500[2]);
  pdf.rect(c2X - 16, footerY + 5.5, 3, 3, "S");
  pdf.line(c2X - 16, footerY + 6.5, c2X - 13, footerY + 6.5);
  
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Date Generated", c2X + 2, footerY + 8, { align: "center" });
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(cSlate500[0], cSlate500[1], cSlate500[2]);
  pdf.text(data.dateGenerated, c2X, footerY + 12, { align: "center" });

  pdf.setDrawColor(cSlate100[0], cSlate100[1], cSlate100[2]);
  pdf.line(startX + (colWidth * 2), footerY + 5, startX + (colWidth * 2), footerY + 14);

  // Column 3: Methodology Icon + Labels
  const c3X = startX + (colWidth * 2) + (colWidth / 2);
  pdf.setDrawColor(cSlate500[0], cSlate500[1], cSlate500[2]);
  pdf.circle(c3X - 14, footerY + 7, 1.5, "S");
  
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(cSlate900[0], cSlate900[1], cSlate900[2]);
  pdf.text("Methodology", c3X + 2, footerY + 8, { align: "center" });
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(cSlate500[0], cSlate500[1], cSlate500[2]);
  pdf.text("GHG Protocol Standard", c3X, footerY + 12, { align: "center" });
  pdf.text("DEFRA Emission Factors", c3X, footerY + 15.5, { align: "center" });

  pdf.save(`${data.company.replace(/\s+/g, "_")}_Scope3_Document.pdf`);
}