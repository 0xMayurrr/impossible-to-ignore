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
  const { data, error } = await supabase.from("admin_projects").select("*").order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function addAdminProject(project: Omit<AdminProject, "id">): Promise<void> {
  const { error } = await supabase.from("admin_projects").insert([project]);
  if (error) throw new Error(error.message);
}

export async function deleteAdminProject(id: string): Promise<void> {
  const { error } = await supabase.from("admin_projects").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function getAdminReels(): Promise<AdminReel[]> {
  const { data, error } = await supabase.from("admin_reels").select("*").order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function addAdminReel(reel: AdminReel): Promise<void> {
  const { error } = await supabase.from("admin_reels").insert([reel]);
  if (error) throw new Error(error.message);
}

export async function deleteAdminReel(id: string): Promise<void> {
  const { error } = await supabase.from("admin_reels").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export function extractReelId(input: string): string {
  const match = input.match(/reel\/([A-Za-z0-9_-]+)/);
  return match ? match[1] : input.trim().split(/[/?]/)[0];
}
