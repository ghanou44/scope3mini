"use client";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import Select from "react-select";
import { countriesList } from "@/lib/countries";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { Pie } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { useUser, SignInButton } from "@clerk/nextjs";
import { generateReport } from "@/lib/generateReport";
import Background from "@/components/Background";
import EmissionChart from "@/components/EmissionChart";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  Title,
);

const industryOptions = [
  { value: "Cosmetics", label: "Cosmetics" },
  { value: "Food & Beverage", label: "Food & Beverage" },
  { value: "Fashion & Apparel", label: "Fashion & Apparel" },
  { value: "Furniture", label: "Furniture" },
  { value: "Electronics", label: "Electronics" },
  { value: "Consumer Goods", label: "Consumer Goods" },
  { value: "Packaging", label: "Packaging" },
  { value: "Manufacturing", label: "Manufacturing" },
  { value: "Retail", label: "Retail" },
  { value: "E-commerce", label: "E-commerce" },
  { value: "Construction", label: "Construction" },
  { value: "Automotive", label: "Automotive" },
  { value: "Agriculture", label: "Agriculture" },
  { value: "Chemical Products", label: "Chemical Products" },
  { value: "Other", label: "Other" },
];

const materialOptions = [
  { value: "Glass", label: "Glass" },
  { value: "PET Plastic", label: "PET Plastic" },
  { value: "HDPE Plastic", label: "HDPE Plastic" },
  { value: "PP Plastic", label: "PP Plastic" },
  { value: "Cardboard", label: "Cardboard" },
  { value: "Paper", label: "Paper" },
  { value: "Aluminium", label: "Aluminium" },
  { value: "Steel", label: "Steel" },
  { value: "Wood", label: "Wood" },
];

const transportOptions = [
  { value: "Truck", label: "🚚 Truck" },
  { value: "Ship", label: "🚢 Ship" },
  { value: "Air", label: "✈️ Air" },
  { value: "Rail", label: "🚆 Rail" },
];
export default function Home() {
  const [companyName, setCompanyName] = useState("");
  const [productName, setProductName] = useState("");
const [industry, setIndustry] = useState("");
const [employees, setEmployees] = useState("");
const [description, setDescription] = useState("");
const [country, setCountry] = useState("");

const [material, setMaterial] = useState("");
const [weight, setWeight] = useState("");
const [transport, setTransport] = useState("");
const [distance, setDistance] = useState("");

const [result, setResult] = useState<any>(null);
const [report, setReport] = useState<any>(null);
const [totalEmission, setTotalEmission] = useState("");
const [materialEmission, setMaterialEmission] = useState("");
const [transportEmission, setTransportEmission] = useState("");
const { isSignedIn } = useUser();
const packagingPercentage =
  Number(totalEmission) > 0
    ? ((Number(materialEmission) / Number(totalEmission)) * 100).toFixed(1)
    : "0";

const transportPercentage =
  Number(totalEmission) > 0
    ? ((Number(transportEmission) / Number(totalEmission)) * 100).toFixed(1)
    : "0";
const [loading, setLoading] = useState(false);
const [errors, setErrors] = useState({
  companyName: "",
  productName: "",
  country: "",
  industry: "",
  employees: "",
  description: "",
  material: "",
  weight: "",
  transport: "",
  distance: "",
});
  async function handleClick() {
  const newErrors = {
    companyName: "",
    productName: "",
    country: "",
    industry: "",
    employees: "",
    description: "",
    material: "",
    weight: "",
    transport: "",
    distance: "",
  };

  // Validation
  if (!companyName.trim())
    newErrors.companyName = "Company name is required.";

  if (!productName.trim())
  newErrors.productName = "Product name is required.";

  if (!country.trim())
    newErrors.country = "Country is required.";

  if (!industry.trim())
    newErrors.industry = "Industry is required.";

  if (!employees.trim())
    newErrors.employees = "Employees are required.";

  if (!description.trim())
    newErrors.description = "Description is required.";

  if (!material.trim())
    newErrors.material = "Material is required.";

  if (!weight.trim())
    newErrors.weight = "Weight is required.";

  if (!transport.trim())
    newErrors.transport = "Transport is required.";

  if (!distance.trim())
    newErrors.distance = "Distance is required.";

  setErrors(newErrors);

  if (
    newErrors.companyName ||
    newErrors.country ||
    newErrors.industry ||
    newErrors.employees ||
    newErrors.description ||
    newErrors.material ||
    newErrors.weight ||
    newErrors.transport ||
    newErrors.distance
  ) {
    return;
  }

setLoading(true);
setResult("");

try {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
  companyName,
  country,
  industry,
  material,
  weight,
  transport,
  distance,
  employees,
  description,
}),
  });

 const data = await response.json();

console.log(data.report);

setReport(data.report);
setResult(true);
setTotalEmission(data.totalEmission);
setMaterialEmission(data.materialEmission);
setTransportEmission(data.transportEmission);
} catch (error) {
  setResult("Something went wrong.");
} finally {
  setLoading(false);
  }

  }
  const selectStyles = {
  control: (base: any, state: any) => ({
    ...base,
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
    minHeight: 58,
    borderColor: state.isFocused ? "#2563eb" : "#cbd5e1",
    boxShadow: "none",
    "&:hover": {
      borderColor: "#2563eb",
    },
  }),

 menu: (base: any) => ({
  ...base,
  borderRadius: 12,
  overflow: "hidden",
  zIndex: 9999,
  position: "absolute",
}),
menuPortal: (base: any) => ({
  ...base,
  zIndex: 99999,
}),

  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isFocused ? "#2563eb" : "#ffffff",
    color: state.isFocused ? "#ffffff" : "#111827",
    cursor: "pointer",
  }),

  singleValue: (base: any) => ({
    ...base,
    color: "#111827",
  }),

  input: (base: any) => ({
    ...base,
    color: "#111827",
  }),

  placeholder: (base: any) => ({
    ...base,
    color: "#6b7280",
  }),
};
const pieData = {
  labels: ["Packaging", "Transport"],
  datasets: [
    {
      data: [
        Number(materialEmission),
        Number(transportEmission),
      ],
      backgroundColor: [
        "#22c55e",
        "#3b82f6",
      ],
      borderWidth: 0,
    },
  ],
};
const getCarbonRating = (emission: number) => {
  if (emission <= 0.20) {
    return {
      grade: "A",
      color: "text-green-400",
      text: "Excellent",
    };
  }

  if (emission <= 0.50) {
    return {
      grade: "B",
      color: "text-lime-400",
      text: "Good",
    };
  }

  if (emission <= 1) {
    return {
      grade: "C",
      color: "text-yellow-400",
      text: "Average",
    };
  }

  if (emission <= 2) {
    return {
      grade: "D",
      color: "text-orange-400",
      text: "High",
    };
  }

  return {
    grade: "E",
    color: "text-red-500",
    text: "Very High",
  };
};

const carbonRating = getCarbonRating(Number(totalEmission));
  return (
    <main className="relative min-h-screen pt-32">
  <Background />

  <div className="relative z-10">

   

    <Navbar />
      <div className="max-w-5xl mx-auto px-6 pt-40 pb-16">

        <h1 className="text-6xl font-bold text-white mb-4">
          Scope3 Mini
        </h1>

        <p className="text-xl text-gray-300 mb-2">
  Packaging Carbon Footprint Calculator
</p>


<p className="text-gray-500 mb-8">
  Estimate CO₂ emissions using packaging materials and transport data.
</p>

        <div className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8 shadow-2xl mb-8">
  <h2 className="text-xl font-bold text-white mb-5">
    🏢 Company Information
Basic information about your business.
  </h2>
  <label className="block text-left text-white font-medium mb-2">
  Company Name
</label>
       <input
    type="text"
    placeholder="Company Name"
    value={companyName}
    onChange={(e) => setCompanyName(e.target.value)}
    className="w-full p-4 rounded-lg bg-slate-100 text-black mb-4"
/>

{errors.companyName && (
  <p className="text-red-500 text-sm text-left mt-1 mb-3">
    {errors.companyName}
  </p>

)}
<label className="block text-left text-white font-medium mb-2">
  Product Name
</label>

<input
  type="text"
  placeholder="Product Name"
  value={productName}
  onChange={(e) => setProductName(e.target.value)}
  className="w-full p-4 rounded-lg bg-slate-100 text-black mb-4"
/>
{errors.productName && (
  <p className="text-red-500 text-sm text-left mt-1 mb-3">
    {errors.productName}
  </p>
)}
<label className="block text-left text-white font-medium mb-2">
  Country
</label>

<Select
  instanceId="country-select"
  options={countriesList}
value={countriesList.find(c => c.value === country)}
  onChange={(selected) => setCountry(selected?.value || "")}
  placeholder="Search country..."
  isSearchable
  styles={{
    control: (base, state) => ({
      ...base,
      backgroundColor: "#f1f5f9",
      borderRadius: 12,
      minHeight: 58,
      borderColor: state.isFocused ? "#2563eb" : "#cbd5e1",
      boxShadow: "none",
      "&:hover": {
        borderColor: "#2563eb",
      },
    }),

    menu: (base) => ({
      ...base,
      borderRadius: 12,
      overflow: "hidden",
      zIndex: 9999,
    }),

    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#2563eb" : "#ffffff",
      color: state.isFocused ? "#ffffff" : "#111827",
      cursor: "pointer",
    }),

    singleValue: (base) => ({
      ...base,
      color: "#111827",
    }),

    input: (base) => ({
      ...base,
      color: "#111827",
    }),

    placeholder: (base) => ({
      ...base,
      color: "#6b7280",
    }),
  }}
/>
{errors.country && (
  <p className="text-red-500 text-sm text-left mb-3">
    {errors.country}
  </p>
)}
<label className="block text-left text-white font-medium mb-2">
  Industry
</label>

<Select
 instanceId="industry-select"
menuPortalTarget={typeof window !== "undefined" ? document.body : null}
  options={[
    { value: "Cosmetics", label: "Cosmetics" },
    { value: "Food & Beverage", label: "Food & Beverage" },
    { value: "Fashion & Apparel", label: "Fashion & Apparel" },
    { value: "Furniture", label: "Furniture" },
    { value: "Electronics", label: "Electronics" },
    { value: "Consumer Goods", label: "Consumer Goods" },
    { value: "Packaging", label: "Packaging" },
    { value: "Manufacturing", label: "Manufacturing" },
    { value: "Retail", label: "Retail" },
    { value: "E-commerce", label: "E-commerce" },
    { value: "Construction", label: "Construction" },
    { value: "Automotive", label: "Automotive" },
    { value: "Agriculture", label: "Agriculture" },
    { value: "Chemical Products", label: "Chemical Products" },
    { value: "Other", label: "Other" },
  ]}
  value={
    industry
      ? { value: industry, label: industry }
      : null
  }
  onChange={(selected) => setIndustry(selected?.value || "")}
  placeholder="Select Industry"
  styles={selectStyles}
/>
{errors.industry && (
  <p className="text-red-500 text-sm text-left mb-3">
    {errors.industry}
  </p>
)}
<label className="block text-left text-white font-medium mb-2">
  Employees
</label>
<input
    type="number"
    placeholder="Number of Employees *"
    value={employees}
    onChange={(e) => setEmployees(e.target.value)}
    className="w-full p-4 rounded-lg bg-slate-100 text-black mb-4"
/>
{errors.employees && (
  <p className="text-red-500 text-sm text-left mt-1 mb-3">
    {errors.employees}
  </p>
)}
</div>
<div className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8 shadow-2xl mb-8">
  <h2 className="text-xl font-bold text-white mb-5">
  📦 Product Information
</h2>
<label className="block text-gray-300 font-medium mb-2">
  Packaging Material
</label>

<Select
  instanceId="industry-select"
  menuPortalTarget={
    typeof document !== "undefined" ? document.body : undefined
  }
  styles={{
    ...selectStyles,
    menuPortal: (base) => ({
      ...base,
      zIndex: 9999,
    }),
  }}
  options={[
    { value: "Glass", label: "Glass" },
    { value: "PET Plastic", label: "PET Plastic" },
    { value: "HDPE Plastic", label: "HDPE Plastic" },
    { value: "PP Plastic", label: "PP Plastic" },
    { value: "Cardboard", label: "Cardboard" },
    { value: "Paper", label: "Paper" },
    { value: "Aluminium", label: "Aluminium" },
    { value: "Steel", label: "Steel" },
    { value: "Wood", label: "Wood" },
  ]}
  value={
    material
      ? { value: material, label: material }
      : null
  }
  onChange={(selected) => setMaterial(selected?.value || "")}
  placeholder="Select Packaging Material"
/>
{errors.material && (
  <p className="text-red-500 text-sm mb-3">
    {errors.material}
  </p>
)}

<label className="block text-gray-300 font-medium mb-2">
  Package Weight (grams)
</label>

<input
  type="number"
  placeholder="Package Weight (grams)"
  value={weight}
  onChange={(e) => setWeight(e.target.value)}
  className="w-full p-4 rounded-lg bg-slate-100 text-black mb-1"
/>

{errors.weight && (
  <p className="text-red-500 text-sm">
    {errors.weight}
  </p>
)}
  
</div>
<div className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8 shadow-2xl mb-8">
  <h2 className="text-xl font-bold text-white mb-2">
    🚚 Transportation
Shipping method and distance.
  </h2>

  <p className="text-gray-400 text-sm mb-5">
    Tell us how the product reaches the customer.
  </p>
 <Select
  instanceId="industry-select"
  menuPortalTarget={
  typeof document !== "undefined" ? document.body : undefined
}
  options={[
    { value: "Truck", label: "🚚 Truck" },
    { value: "Ship", label: "🚢 Ship" },
    { value: "Air", label: "✈️ Air" },
    { value: "Rail", label: "🚆 Rail" },
  ]}
  value={
    transport
      ? {
          value: transport,
          label:
            transport === "Truck"
              ? "🚚 Truck"
              : transport === "Ship"
              ? "🚢 Ship"
              : transport === "Air"
              ? "✈️ Air"
              : "🚆 Rail",
        }
      : null
  }
  onChange={(selected) => setTransport(selected?.value || "")}
  placeholder="Select Transport Method"
  styles={selectStyles}
/>

{errors.transport && (
  <p className="text-red-500 text-sm text-left mb-3">
    {errors.transport}
  </p>
)}

<input
  type="number"
  placeholder="Transport Distance (km)"
  value={distance}
  onChange={(e) => setDistance(e.target.value)}
className="w-full p-4 rounded-lg bg-slate-100 text-black mb-4"
/>
{errors.distance && (
  <p className="text-red-500 text-sm text-left mt-1 mb-3">
    {errors.distance}
  </p>
)}
</div>
<div className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-8 shadow-2xl mb-8">
  <h2 className="text-xl font-bold text-white mb-2">
   📝 Additional Information
Anything else we should know.
  </h2>

 <p className="text-gray-400 text-sm mb-5">
  Describe your product and add any additional information that could affect its sustainability.
</p>
  <textarea

  placeholder={`Describe your company's activities...

Example:
We manufacture office furniture, employ 25 people, and deliver products across France.`}
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  className="w-full h-40 rounded-lg p-4 bg-slate-100 text-black"
/>
{errors.description && (
  <p className="text-red-500 text-sm text-left mt-1">
    {errors.description}
  </p>
)}
</div>

  

        <button
  onClick={handleClick}
  disabled={loading}
  className={`
    w-full
    py-4
    rounded-xl
    text-white
    font-bold
    text-lg
    shadow-lg
    transition-all
    duration-300
    hover:scale-[1.02]
    mt-6
    ${
      loading
        ? "bg-gray-500 cursor-not-allowed"
        : "bg-blue-600 hover:bg-blue-700"
    }
  `}
>
  {loading ? "Analyzing..." : "Analyze Sustainability"}
</button>
        {loading && (
  <p className="mt-6 text-gray-300">
    ⏳ Analyzing...
  </p>
)}
{result && (() => {

  return (
    <div className="mt-8 rounded-xl bg-slate-800 p-6 text-white shadow-lg">
    

     <div className="text-center mb-12">
  <div className="text-6xl mb-4">🌍</div>

  <h1 className="text-4xl font-extrabold text-white">
    Product Carbon Footprint Report
  </h1>

  <p className="text-gray-400 mt-2 text-lg">
    Sustainability Assessment
  </p>

  <div className="mt-4 inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold">
    ✅ Generated by Scope3 Mini
  </div>
       
  <div className="bg-slate-700 rounded-xl p-6 mt-10 shadow-lg">
  <h3 className="text-xl font-bold text-white mb-5">
    🏢 Company Information
  </h3>

  <div className="space-y-3 text-lg">
    <p>
      <span className="font-bold text-white">Company:</span>{" "}
      <span className="text-gray-300">{companyName}</span>
    </p>

    <p>
      <span className="font-bold text-white">Country:</span>{" "}
      <span className="text-gray-300">{country}</span>
    </p>

    <p>
      <span className="font-bold text-white">Industry:</span>{" "}
      <span className="text-gray-300">{industry}</span>
    </p>

    <p>
      <span className="font-bold text-white">Employees:</span>{" "}
      <span className="text-gray-300">{employees}</span>
    </p>
   </div> 
 </div>

 </div>

      <div className="mb-8 rounded-xl bg-slate-700 p-6 text-center">
  <p className="text-gray-300 text-lg mb-2">
    🌍 Total Carbon Footprint
  </p>

  <p className="text-4xl font-bold text-green-400">
    {totalEmission} kg CO2e
  </p>
<div className="mt-8 max-w-md mx-auto bg-gradient-to-r from-slate-700 to-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-600">
  <p className="text-gray-400 uppercase tracking-[4px] text-sm">
  Sustainability Rating
</p>

  <div className="mt-4 flex items-center justify-center gap-5">

    <div
  className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl font-extrabold shadow-lg
      ${
        carbonRating.grade === "A"
          ? "bg-green-600"
          : carbonRating.grade === "B"
          ? "bg-green-500"
          : carbonRating.grade === "C"
          ? "bg-yellow-500"
          : carbonRating.grade === "D"
          ? "bg-orange-500"
          : "bg-red-600"
      }`}
    >
      {carbonRating.grade}
    </div>

    <div className="text-left">
      <p className={`text-3xl font-bold ${carbonRating.color}`}>
  {carbonRating.text}
</p>

<p className="text-gray-400 mt-2">
  {carbonRating.grade === "A"
    ? "Excellent environmental performance"
    : carbonRating.grade === "B"
    ? "Low carbon footprint"
    : carbonRating.grade === "C"
    ? "Average emissions"
    : carbonRating.grade === "D"
    ? "Needs improvement"
    : "High carbon footprint"}
</p>

    </div>

  </div>
</div>
  {/* CHART GOES HERE */}

  <div className="bg-slate-700 rounded-xl p-6 my-8">
    <h3 className="text-xl font-bold text-white mb-5 text-center">
      📊 Emissions Breakdown
    </h3>

    <div className="max-w-xs mx-auto">

<EmissionChart
  materialEmission={Number(materialEmission)}
  transportEmission={Number(transportEmission)}
  totalEmission={Number(totalEmission)}
/>
    </div>
  </div>

</div>

<div className="grid md:grid-cols-2 grid-cols-1 gap-4 my-6">

  {/* Packaging */}
  <div className="bg-slate-700 rounded-xl p-5 text-center">
    <p className="text-gray-400">📦 Packaging</p>

    <h2 className="text-2xl font-bold text-white mt-2">
     📦 {materialEmission} kg CO2e
    </h2>

    <p className="text-green-400 font-semibold mt-2">
      {packagingPercentage}% of total emissions
    </p>

    <div className="w-full bg-slate-600 rounded-full h-3 mt-3">
      <div
        className="bg-green-500 h-3 rounded-full transition-all duration-700"
        style={{ width: `${packagingPercentage}%` }}
      />
    </div>
  </div>

  {/* Transport */}
  <div className="bg-slate-700 rounded-xl p-5 text-center">
    <p className="text-gray-400">🚚 Transport</p>

    <h2 className="text-2xl font-bold text-white mt-2">
      🚚{transportEmission} kg CO2e
    </h2>

    <p className="text-blue-400 font-semibold mt-2">
      {transportPercentage}% of total emissions
    </p>

    <div className="w-full bg-slate-600 rounded-full h-3 mt-3">
      <div
        className="bg-blue-500 h-3 rounded-full transition-all duration-700"
        style={{ width: `${transportPercentage}%` }}
      />
    </div>
  </div>

</div>

      <div className="border-t border-slate-700 pt-6 text-left">
       
    
      <div className="mb-8">
       <div className="bg-slate-700 rounded-xl p-6 border-l-4 border-green-500">
  <p className="text-gray-300 leading-8 text-lg">
    {report?.assessment}
  </p>
</div>
<div className="mt-8">
  <h3 className="text-xl font-bold text-blue-400 mb-3">
    🎯 Recommended Actions
  </h3>

  <ul className="space-y-3">
  {report?.recommendations?.map((item: string, index: number) => (
    <li
      key={index}
      className="flex items-start gap-3 bg-slate-700 rounded-xl p-4"
    >
      <span className="text-green-400 text-xl">✓</span>

      <span className="text-gray-300 break-words leading-7">
  {item.replace(/\*\*/g, "")}
</span>
    </li>
  ))}
</ul>
</div>
    </div>
    <div className="mt-10 rounded-2xl border border-yellow-500 bg-slate-900 p-8 text-center">

  <h2 className="text-3xl font-bold text-white mb-4">
    📄 Professional Carbon Footprint Report
  </h2>

  <p className="text-gray-400 max-w-xl mx-auto mb-8">
    Download a professionally formatted PDF report with your company branding,
    emissions breakdown, sustainability assessment, recommendations and a
    shareable verification page.
  </p>

  <div className="bg-slate-800 rounded-xl p-6 mb-8">

    <div className="flex justify-between py-2 border-b border-slate-700">
      <span>Professional PDF Report</span>
      <span>✅</span>
    </div>

    <div className="flex justify-between py-2 border-b border-slate-700">
      <span>Company Branding</span>
      <span>✅</span>
    </div>

    <div className="flex justify-between py-2 border-b border-slate-700">
      <span>AI Sustainability Analysis</span>
      <span>✅</span>
    </div>

    <div className="flex justify-between py-2 border-b border-slate-700">
      <span>Shareable Report Link</span>
      <span>✅</span>
    </div>

    <div className="flex justify-between py-2">
      <span>Official Scope3 Mini Certificate</span>
      <span>✅</span>
    </div>

  </div>

 {isSignedIn ? (
  <>
      <button
  onClick={() => {
  generateReport({
    company: companyName,
    industry,
    country,
    product: productName,
    // 💡 Convert strings to numbers to clear the red lines and stop the crash
    totalEmission: Number(totalEmission) || 0,
    materialEmission: Number(materialEmission) || 0,
    transportEmission: Number(transportEmission) || 0,
    recommendations: report?.recommendations ?? [],
    // 💡 Pass the missing required date field
    dateGenerated: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }),
  });
}}
  className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl font-bold text-lg transition"
>
  Download Professional Report
</button>

    <p className="text-gray-500 text-sm mt-4">
      You're signed in and can unlock the professional report.
    </p>
  </>
) : (
  <>
    <SignInButton mode="modal">
      <button
        className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl font-bold text-lg transition"
      >
        Sign in to Unlock Report
      </button>
    </SignInButton>

    <p className="text-gray-500 text-sm mt-4">
      Create an account to download your professional report.
    </p>
  </>
)}

</div>
      </div>

      <div className="mt-8 border-t border-slate-700 pt-6 text-center text-gray-400 text-sm">
  © 2026 <strong>Scope3 Mini</strong> • product Carbon Footprint Assessment
</div>

    </div>
  );
})()}
        </div>
      </div>
    </main>
  );
}