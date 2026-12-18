import { supabase } from "./supabase";

export interface AdminProject {
  id: string;
  number: string;
  name: string;
  kind: string;
  url: string;
  image: string;
  color: string;
}

export interface AdminReel {
  id: string;
  creator: string;
  title: string;
  category: string;
  cover: string;
  video: string | null;
}

export async function getAdminProjects(): Promise<AdminProject[]> {
  const { data } = await supabase.from("admin_projects").select("*").order("created_at", { ascending: true });
  return data ?? [];
}

export async function addAdminProject(project: Omit<AdminProject, "id">): Promise<void> {
  await supabase.from("admin_projects").insert([project]);
}

export async function deleteAdminProject(id: string): Promise<void> {
  await supabase.from("admin_projects").delete().eq("id", id);
}

export async function getAdminReels(): Promise<AdminReel[]> {
  const { data } = await supabase.from("admin_reels").select("*").order("created_at", { ascending: true });
  return data ?? [];
}

export async function addAdminReel(reel: AdminReel): Promise<void> {
  await supabase.from("admin_reels").insert([reel]);
}

export async function deleteAdminReel(id: string): Promise<void> {
  await supabase.from("admin_reels").delete().eq("id", id);
}

export function extractReelId(input: string): string {
  const match = input.match(/reel\/([A-Za-z0-9_-]+)/);
  return match ? match[1] : input.trim();
}
