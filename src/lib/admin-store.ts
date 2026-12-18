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

const PROJECTS_KEY = "buildicy_admin_projects";
const REELS_KEY = "buildicy_admin_reels";
const DISPATCH = "buildicy_admin_update";

export function getAdminProjects(): AdminProject[] {
  try {
    return JSON.parse(localStorage.getItem(PROJECTS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveAdminProjects(projects: AdminProject[]) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  window.dispatchEvent(new Event(DISPATCH));
}

export function getAdminReels(): AdminReel[] {
  try {
    return JSON.parse(localStorage.getItem(REELS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveAdminReels(reels: AdminReel[]) {
  localStorage.setItem(REELS_KEY, JSON.stringify(reels));
  window.dispatchEvent(new Event(DISPATCH));
}

export function extractReelId(input: string): string {
  const match = input.match(/reel\/([A-Za-z0-9_-]+)/);
  return match ? match[1] : input.trim();
}

export const ADMIN_UPDATE_EVENT = DISPATCH;
