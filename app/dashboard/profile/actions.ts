"use server";

import { currentUser } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";

export async function saveProfile(formData: FormData) {
  const user = await currentUser();

  if (!user) {
    throw new Error("Not authenticated");
  }

 const profile = {
  user_id: user.id,

  company_name: formData.get("company_name"),
  contact_name: formData.get("contact_name"),
  email: formData.get("email"),
  website: formData.get("website"),
  country: formData.get("country"),
  industry: formData.get("industry"),

  employees: formData.get("employees"),
  description: formData.get("description"),
};

  const { error } = await supabase
    .from("profiles")
    .upsert(profile, {
      onConflict: "user_id",
    });

 if (error) {
  console.log("SUPABASE ERROR:", error);
  throw new Error(error.message);
}

  return;
}