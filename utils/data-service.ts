import { cookies } from "next/headers";
import { createClient } from "./supabase/server";

export async function getAllStills() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("stills")
    .select()
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
  }

  return data;
}

export async function getLatestStills() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("stills")
    .select()
    .order("created_at", { ascending: false })
    .limit(12);

  if (error) {
    console.error(error);
  }

  return data;
}

export async function getStillById(id: string) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("stills")
    .select()
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
  }

  return data;
}
