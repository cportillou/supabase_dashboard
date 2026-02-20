import { supabase } from "../database/supabase";

export async function fetchData() {
  const { data, error } = await supabase.from("Posts").select("*");

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getTopWebsites() {
  const { data, error } = await supabase
    .from("top_websites_by_links")
    .select("*");

  if (error) throw new Error(error.message);

  return data;
}
