export type Title = {
  id: string; name: string; my: string; type: string; genre: string;
  year: number; dur: string; mins: number; rating: string; age: string;
  lang: string; eps?: number; grad: string; glyph: string; desc: string;
};
// Empty for now — real titles will come from the backend/database later.
export const titles: Title[] = [];
export const byId = (id: string) => titles.find((t) => t.id === id);
export const continueWatching: { id: string; left: string; pct: number; ep?: string }[] = [];
export const heroIds: string[] = [];
export const trendingIds: string[] = [];
export const recentIds: string[] = [];
export const top10Ids: string[] = [];
export const myanmarIds: string[] = [];
