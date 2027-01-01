import type { Asset, Provider, ProviderContext } from "../core/types.js";
import { LICENSES, filterLocal, makeAsset, paginate, qs, wantsType } from "../core/util.js";

const SITE = "https://horrd.com";
const ID = /^[a-z0-9][a-z0-9_-]{0,62}$/;

interface Model {
  id: string;
  name: string;
  license: string;
  category: string;
  group: string;
  triangles: number;
  measurementsMm: { width: number; depth: number; height: number };
}

// The measured model manifest excludes third-party search results. Search it locally
// so the query stays private and each search needs at most one metadata request.
async function models(ctx: ProviderContext): Promise<Asset[]> {
  const data = await ctx.fetch.json<{ models: Model[] }>(SITE + "/models/models.json", {
    cacheTtlMs: 30 * 60_000,
    signal: ctx.signal,
  });
  const assets: Asset[] = [];
  for (const m of data.models) {
    if (m?.license !== "CC0-1.0" || typeof m.id !== "string" || !ID.test(m.id)) continue;
    if (![m.name, m.category, m.group].every((s) => typeof s === "string" && s.trim())) continue;
    const { width, depth, height } = m.measurementsMm ?? {};
    const dimensions = [width, depth, height];
    assets.push(makeAsset({
      provider: "horrd",
      nativeId: m.id,
      title: m.name,
      type: "model",
      tags: [m.group],
      categories: [m.category],
      description: dimensions.every((v) => Number.isFinite(v) && v > 0)
        ? dimensions.join(" × ") + " mm (width × depth × height)" : undefined,
      polyCount: Number.isSafeInteger(m.triangles) && m.triangles > 0 ? m.triangles : undefined,
      url: SITE + "/asset/" + m.id,
      thumbnailUrl: SITE + "/models/images/" + m.id + ".webp",
      author: "Horrd",
      license: LICENSES.CC0,
      price: { free: true },
      formats: ["glb"],
      downloadable: false,
    }));
  }
  return assets;
}

export const horrd: Provider = {
  id: "horrd",
  name: "Horrd",
  homepage: SITE + "/models/",
  description: "CC0 Blender props with measured dimensions and GLB files. Download on the source site due to a shared daily file quota.",
  assetTypes: ["model"],
  access: "api",
  pricing: "free",
  license: LICENSES.CC0,
  supportsDownload: false,

  buildSearchUrl(q) {
    return SITE + "/assets/" + qs({ provider: "horrd", kind: "Model", q: q.query.trim() });
  },
  async search(q, ctx) {
    if (!wantsType(q, "model")) return { assets: [] };
    const hits = filterLocal(await models(ctx), q);
    return { assets: paginate(hits, q), total: hits.length, searchUrl: this.buildSearchUrl(q) };
  },
  async getAsset(nativeId, ctx) {
    if (!ID.test(nativeId)) return null;
    const asset = (await models(ctx)).find((m) => m.nativeId === nativeId);
    return asset ? { ...asset, files: [] } : null;
  },
  async census(ctx) {
    const total = (await models(ctx)).length;
    return { total, free: total, byType: { model: total }, method: "CC0 entries in Horrd’s model manifest" };
  },
};
