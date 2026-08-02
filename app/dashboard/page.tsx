
import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import Background from "@/components/Background";
import DeleteReportButton from "@/components/DeleteReportButton";

export default async function DashboardPage({
  searchParams,
}: {
searchParams: Promise<{
  search?: string;
  rating?: string;
  sort?: string;
}>;
}) {
  const user = await currentUser();

  const { data: profile } = await supabase
  .from("profiles")
  .select("credits")
  .eq("user_id", user?.id)
  .single();

 const {
  search = "",
  rating = "",
  sort = "newest",
} = await searchParams;

const query = supabase
  .from("reports")
  .select("*")
  .eq("user_id", user?.id);

if (search) {
  query.or(
    `company_name.ilike.%${search}%,product_name.ilike.%${search}%`
  );
}

if (rating) {
  query.eq("rating", rating);
}

const { data: reports, error } = await query
  .order("created_at", {
    ascending: sort === "oldest",
  });
const totalReports = reports?.length ?? 0;

const averageEmission =
  reports && reports.length > 0
    ? reports.reduce(
        (sum, report) => sum + Number(report.total_emission),
        0
      ) / reports.length
    : 0;

    const lowestEmissionReport =
  reports && reports.length > 0
    ? reports.reduce((lowest, current) =>
        Number(current.total_emission) < Number(lowest.total_emission)
          ? current
          : lowest
      )
    : null;

    const highestEmissionReport =
  reports && reports.length > 0
    ? reports.reduce((highest, current) =>
        Number(current.total_emission) > Number(highest.total_emission)
          ? current
          : highest
      )
    : null;

const ratings =
  reports
    ?.map((r) => r.rating)
    .filter((rating) => rating && rating !== "N/A") ?? [];

const ratingValues = {
  "A+": 5,
  "A": 4,
  "B": 3,
  "C": 2,
  "D": 1,
  "N/A": 0,
};

const averageScore =
  ratings.length > 0
    ? ratings.reduce(
        (sum, rating) => sum + (ratingValues[rating as keyof typeof ratingValues] ?? 0),
        0
      ) / ratings.length
    : 0;

let averageRating = "N/A";

if (averageScore >= 4.5) averageRating = "A+";
else if (averageScore >= 3.5) averageRating = "A";
else if (averageScore >= 2.5) averageRating = "B";
else if (averageScore >= 1.5) averageRating = "C";
else if (averageScore > 0) averageRating = "D";

  return (
    <main className="relative min-h-screen text-white">
  <Background />

  {/* Everything else stays here */}

     
      {/* Header */}
    <header className="border-b border-slate-800">
  <div className="max-w-7xl mx-auto px-8 py-8 flex items-center justify-between">

    <div>
      <h1 className="text-4xl font-bold">
        Reports
      </h1>

      <p className="text-slate-400 mt-2">
        Manage all your carbon footprint reports. {user?.firstName || "User"}
      </p>
    </div>

    <div className="rounded-2xl border border-emerald-500/30 bg-slate-900 px-6 py-4">
      <p className="text-slate-400 text-sm">
        Available Credits
      </p>

      <h2 className="text-3xl font-bold text-emerald-400">
        🪙 {profile?.credits ?? 0}
      </h2>
    </div>

  </div>
</header>

      <div className="max-w-7xl mx-auto p-8">

        {/* New Assessment */}
        <Link
          href="/assessment"
          className="block rounded-2xl bg-emerald-500 hover:bg-emerald-400 transition p-8 mb-10"
        >
          <h2 className="text-3xl font-bold text-slate-950">
            + New Assessment
          </h2>

          <p className="text-slate-900 mt-2">
            Start a new carbon footprint analysis.
          </p>
        </Link>

        {/* Stats */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
  <p className="text-slate-400">
    Average CO₂e
  </p>

  <h2 className="text-4xl font-bold mt-3 text-emerald-400">
    {averageEmission.toFixed(2)}
  </h2>

  <p className="text-slate-500 mt-2">
    kg CO₂e per product
  </p>
</div>

         <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
  <p className="text-slate-400">
    🏆 Lowest Carbon Product
  </p>

  <h2 className="text-2xl font-bold mt-3">
    {lowestEmissionReport?.product_name ?? "No reports"}
  </h2>

  <p className="text-emerald-400 mt-2 font-semibold">
    {lowestEmissionReport
      ? `${Number(lowestEmissionReport.total_emission).toFixed(2)} kg CO₂e`
      : "--"}
  </p>
</div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
  <p className="text-slate-400">
    ⚠ Highest Carbon Product
  </p>

  <h2 className="text-2xl font-bold mt-3">
    {highestEmissionReport?.product_name ?? "No reports"}
  </h2>

  <p className="text-red-400 mt-2 font-semibold">
    {highestEmissionReport
      ? `${Number(highestEmissionReport.total_emission).toFixed(2)} kg CO₂e`
      : "--"}
  </p>
</div>

<div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
  <p className="text-slate-400">
    ⭐ Average Rating
  </p>

  <h2 className="text-4xl font-bold mt-3 text-emerald-400">
    {averageRating}
  </h2>

  <p className="text-slate-500 mt-2">
    Overall portfolio rating
  </p>
</div>

        </div>

      {/* Recent */}
<div className="mt-10 rounded-2xl bg-slate-900 border border-slate-800 p-8">
  <h2 className="text-2xl font-bold mb-4">
    Recent Reports
  </h2>

  <form className="mb-8">

<div className="mb-8 flex flex-col gap-3 md:flex-row md:justify-start md:ml-0">

      <input
        type="text"
        name="search"
        defaultValue={search}
        placeholder="🔍 Search company or product..."
        className="
          flex-1
          rounded-xl
          border
          border-slate-700
          bg-slate-900
          px-5
          py-3
          text-white
          placeholder:text-slate-500
          focus:border-emerald-500
          focus:outline-none
        "
      />

      <select
        name="rating"
        defaultValue={rating}
        className="
          rounded-xl
          border
          border-slate-700
          bg-slate-900
          pl-4 pr-8
          py-3
          text-white
          focus:border-emerald-500
          focus:outline-none
        "
      >
        <option value="">⭐ All Ratings</option>
        <option value="A+">A+</option>
        <option value="A">A</option>
        <option value="B">B</option>
        <option value="C">C</option>
        <option value="D">D</option>
        <option value="N/A">N/A</option>
      </select>

      <select
        name="sort"
        defaultValue={sort}
        className="
          rounded-xl
          border
          border-slate-700
          bg-slate-900
          pl-4 pr-8
          py-3
          text-white
          focus:border-emerald-500
          focus:outline-none
        "
      >
        <option value="newest">🆕 Newest First</option>
        <option value="oldest">📜 Oldest First</option>
      </select>

      <button
        type="submit"
        className="
          rounded-xl
          bg-emerald-600
          px-6
          py-3
          font-semibold
          hover:bg-emerald-500
          transition
        "
      >
        Apply
      </button>

    </div>
  </form>

  {reports && reports.length > 0 ? (
    <div className="space-y-4">
      {reports.map((report) => (
        <div
          key={report.id}
          className="rounded-xl border border-slate-800 bg-slate-950 p-4 hover:border-emerald-400 transition"
        >
          <h3 className="text-lg font-semibold text-white">
            {report.product_name}
          </h3>

          <p className="text-slate-400">
            {report.company_name}
          </p>

         <p className="text-slate-500 text-sm mt-1">
  Created: {new Date(report.created_at).toLocaleString()}
</p>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-emerald-400 font-bold">
              {report.total_emission} kg CO₂e
            </span>

            <span className="rounded-lg bg-emerald-500/20 px-3 py-1 text-sm text-emerald-400">
              {report.rating}
            </span>
          </div>

          <div className="mt-5 flex gap-3">
            <Link
              href={`/dashboard/${report.id}`}
              className="flex-1 rounded-lg bg-emerald-600 py-2 text-center font-semibold hover:bg-emerald-500 transition"
            >
              View Report
            </Link>

            <DeleteReportButton reportId={report.id} />
          </div>
        </div>
      ))}
    </div>
  ) : (
    <p className="text-slate-400">
      No reports yet.
    </p>
  )}
</div>

</div>

</main>
);
}