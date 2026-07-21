import { currentUser } from "@clerk/nextjs/server";
import Background from "@/components/Background";
import { supabase } from "@/lib/supabase";
import { saveProfile } from "./actions";
import CountrySelect from "@/components/CountrySelect";

export default async function ProfilePage() {
  const user = await currentUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", user?.id)
    .single();

    console.log(profile);

  return (
    <main className="relative min-h-screen text-white">
      <Background />

      <header className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <h1 className="text-4xl font-bold">
            Company Profile
          </h1>

          <p className="text-slate-400 mt-2">
            Manage your company information.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-8">

        <form
          action={saveProfile}
          className="rounded-2xl bg-slate-900 border border-slate-800 p-8"
        >

          <h2 className="text-2xl font-bold mb-6">
            Company Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
  <label className="block text-sm text-slate-400 mb-2">
    Company Name
  </label>

  <input
    name="company_name"
    defaultValue={profile?.company_name ?? ""}
    placeholder="PureGlow Cosmetics"
    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
  />
</div>

            <div>
  <label className="block text-sm text-slate-400 mb-2">
    Contact Name
  </label>

  <input
    name="contact_name"
    defaultValue={profile?.contact_name ?? ""}
    placeholder="Sarah Martin"
    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
  />
</div>

           <div>
  <label className="block text-sm text-slate-400 mb-2">
    Business Email
  </label>

  <input
    type="email"
    name="email"
    defaultValue={profile?.email ?? ""}
    placeholder="company@example.com"
    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
  />
</div>

           <div>
  <label className="block text-sm text-slate-400 mb-2">
    Website
  </label>

  <input
    name="website"
    defaultValue={profile?.website ?? ""}
    placeholder="https://company.com"
    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
  />
</div>

           <div>
  
  <label className="block text-sm text-slate-400 mb-2">
    Industry
  </label>

  <input
    name="industry"
    defaultValue={profile?.industry ?? ""}
    placeholder="Clean Cosmetics"
    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
  />
</div>


<div>
  <label className="block text-sm text-slate-400 mb-2">
    Country
  </label>

  <CountrySelect
    defaultValue={profile?.country ?? ""}
  />
</div>
<div>
  <label className="block text-sm text-slate-400 mb-2">
    Employees
  </label>

  <input
    name="employees"
    defaultValue={profile?.employees ?? ""}
    placeholder="50"
    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
  />
</div>


<div className="md:col-span-2">
  <label className="block text-sm text-slate-400 mb-2">
    Company Description
  </label>

  <textarea
    name="description"
    defaultValue={profile?.description ?? ""}
    placeholder="Describe your company..."
    rows={4}
    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
  />
</div>

          </div>

          <button
            type="submit"
            className="mt-8 rounded-xl bg-emerald-600 px-8 py-2.5 font-semibold hover:bg-emerald-500 transition"
          >
            Save Profile
          </button>

        </form>

      </div>
    </main>
  );
}