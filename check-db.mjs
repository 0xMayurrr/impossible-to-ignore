import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://vjoidsvqghfviiqluhcq.supabase.co",
  "sb_publishable_ej0zYqQqayLZA-cKafW2hQ_Wh81NmwT"
);

const { data: projects, error: pe } = await supabase.from("admin_projects").select("*");
const { data: reels, error: re } = await supabase.from("admin_reels").select("*");

console.log("PROJECTS:", JSON.stringify(projects, null, 2));
console.log("PROJECT ERROR:", pe);
console.log("REELS:", JSON.stringify(reels, null, 2));
console.log("REELS ERROR:", re);
