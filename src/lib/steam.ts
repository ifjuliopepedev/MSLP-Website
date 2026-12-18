import { STEAM_APP_ID } from '../config';

export interface SteamShot { thumb: string; full: string; }
export interface SteamApp { name: string; shortDescription: string; header: string; screenshots: SteamShot[]; }
export interface WorkshopItem { id: string; title: string; preview: string; description: string; subscriptions: number; }

const cache = new Map<string, Promise<SteamApp | null>>();

// Store data, read at build time (each Vercel build refreshes it). Null when Steam can't be reached: the pages hide that part.
export function getSteamApp(lang: 'en' | 'pt'): Promise<SteamApp | null> {
  const key = lang;
  if (!cache.has(key)) cache.set(key, fetchApp(lang));
  return cache.get(key)!;
}

async function fetchApp(lang: 'en' | 'pt'): Promise<SteamApp | null> {
  const l = lang === 'pt' ? 'brazilian' : 'english';
  try {
    const res = await fetch(`https://store.steampowered.com/api/appdetails?appids=${STEAM_APP_ID}&l=${l}`, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) return null;
    const json = await res.json();
    const data = json?.[STEAM_APP_ID]?.data;
    if (!data) return null;
    return {
      name: data.name,
      shortDescription: data.short_description ?? '',
      header: data.header_image ?? '',
      screenshots: (data.screenshots ?? []).map((s: any) => ({ thumb: s.path_thumbnail, full: s.path_full })),
    };
  } catch {
    console.warn('[steam] Store data not reachable: screenshots hidden in this build.');
    return null;
  }
}

// Most popular Workshop items. Needs a Steam Web API key in STEAM_WEB_API_KEY (Vercel > Settings > Environment Variables).
let workshopCache: Promise<WorkshopItem[]> | null = null;
export function getWorkshopItems(): Promise<WorkshopItem[]> {
  workshopCache ??= fetchWorkshop();
  return workshopCache;
}

async function fetchWorkshop(): Promise<WorkshopItem[]> {
  const key = import.meta.env.STEAM_WEB_API_KEY ?? process.env.STEAM_WEB_API_KEY;
  if (!key) return [];
  const params = new URLSearchParams({
    key, appid: String(STEAM_APP_ID), query_type: '0', numperpage: '12',
    return_previews: 'true', return_short_description: 'true', return_metadata: 'true',
  });
  try {
    const res = await fetch(`https://api.steampowered.com/IPublishedFileService/QueryFiles/v1/?${params}`, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.response?.publishedfiledetails ?? []).map((f: any) => ({
      id: f.publishedfileid,
      title: f.title,
      preview: f.preview_url,
      description: f.short_description ?? '',
      subscriptions: f.subscriptions ?? 0,
    }));
  } catch {
    console.warn('[steam] Workshop not reachable.');
    return [];
  }
}
