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

// Most subscribed Workshop items, read at build time (each Vercel build refreshes them). With a Steam Web API key in
// STEAM_WEB_API_KEY (Vercel > Settings > Environment Variables) the official query is used; without one, the ids come
// from the public Workshop page and their details from GetPublishedFileDetails, which needs no key.
const WORKSHOP_COUNT = 8;
let workshopCache: Promise<WorkshopItem[]> | null = null;
export function getWorkshopItems(): Promise<WorkshopItem[]> {
  workshopCache ??= fetchWorkshop();
  return workshopCache;
}

async function fetchWorkshop(): Promise<WorkshopItem[]> {
  const key = import.meta.env.STEAM_WEB_API_KEY ?? process.env.STEAM_WEB_API_KEY;
  try {
    const items = key ? await queryWithKey(key) : await queryWithoutKey();
    if (!items.length) console.warn('[steam] No Workshop items found.');
    return items;
  } catch (e) {
    console.warn('[steam] Workshop not reachable:', (e as Error).message);
    return [];
  }
}

const toItem = (f: any): WorkshopItem => ({
  id: String(f.publishedfileid),
  title: f.title ?? '',
  preview: f.preview_url ?? '',
  description: f.short_description ?? '',
  subscriptions: Number(f.lifetime_subscriptions ?? f.subscriptions ?? 0),
});

async function queryWithKey(key: string): Promise<WorkshopItem[]> {
  const params = new URLSearchParams({
    key, appid: String(STEAM_APP_ID), query_type: '9', numperpage: String(WORKSHOP_COUNT), // 9 = most subscribed
    return_previews: 'true', return_short_description: 'true',
  });
  const res = await fetch(`https://api.steampowered.com/IPublishedFileService/QueryFiles/v1/?${params}`, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`QueryFiles ${res.status}`);
  const json = await res.json();
  return (json?.response?.publishedfiledetails ?? []).filter((f: any) => f.result === 1 || f.result === undefined).map(toItem);
}

async function queryWithoutKey(): Promise<WorkshopItem[]> {
  const page = `https://steamcommunity.com/workshop/browse/?appid=${STEAM_APP_ID}&browsesort=totaluniquesubscribers&section=readytouseitems&actualsort=totaluniquesubscribers&p=1`;
  const html = await (await fetch(page, { signal: AbortSignal.timeout(10000), headers: { 'Accept-Language': 'en' } })).text();
  const ids: string[] = [];
  for (const m of html.matchAll(/sharedfiles\/filedetails\/\?id=(\d+)/g)) {
    if (!ids.includes(m[1])) ids.push(m[1]);
    if (ids.length >= WORKSHOP_COUNT) break;
  }
  if (!ids.length) return [];

  const body = new URLSearchParams({ itemcount: String(ids.length) });
  ids.forEach((id, i) => body.append(`publishedfileids[${i}]`, id));
  const res = await fetch('https://api.steampowered.com/ISteamRemoteStorage/GetPublishedFileDetails/v1/', {
    method: 'POST', body, signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`GetPublishedFileDetails ${res.status}`);
  const json = await res.json();
  const details = (json?.response?.publishedfiledetails ?? []).filter((f: any) => f.result === 1);
  // The page's order is the ranking; the details come back in the same order, but sort to be safe
  return details.map(toItem).sort((a: WorkshopItem, b: WorkshopItem) => ids.indexOf(a.id) - ids.indexOf(b.id));
}
