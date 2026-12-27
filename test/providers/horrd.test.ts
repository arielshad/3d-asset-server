import { describe, expect, it } from "vitest";
import { horrd } from "../../src/providers/horrd.js";
import { fixtureCtx } from "../helpers.js";

const url = "https://horrd.com/models/models.json";
const context = () => fixtureCtx([[url, "horrd/models.json"]]);

describe("horrd", () => {
  it("searches the manifest locally and paginates eligible models", async () => {
    const ctx = context();
    const result = await horrd.search({ query: "chair", limit: 1 }, ctx);
    expect(ctx.fetch.requests).toEqual([url]);
    expect(result.total).toBe(2);
    expect(result.assets).toHaveLength(1);
    expect(result.assets[0]).toMatchObject({
      id: "horrd:universal-city-h002-stackable-guest-chair-cc0", url: "https://horrd.com/asset/universal-city-h002-stackable-guest-chair-cc0",
      thumbnailUrl: "https://horrd.com/models/images/universal-city-h002-stackable-guest-chair-cc0.webp",
      description: "578.9 × 662.66 × 802.53 mm (width × depth × height)",
      license: { name: "CC0" }, polyCount: 26752, formats: ["glb"], downloadable: false,
    });
    const next = await horrd.search({ query: "chair", limit: 1, offset: 1 }, ctx);
    expect(next.assets[0]?.id).toBe("horrd:universal-city-h054-event-folding-chair-cc0");
    expect(next.assets[0]?.polyCount).toBe(29296);
    expect(await horrd.census!(ctx)).toMatchObject({ total: 2, free: 2 });
  });

  it("avoids unrelated requests and never offers direct files", async () => {
    const ctx = context();
    expect((await horrd.search({ query: "", types: ["texture"], limit: 5 }, ctx)).assets).toEqual([]);
    expect(await horrd.getAsset!("../bad", ctx)).toBeNull();
    expect(ctx.fetch.requests).toEqual([]);
    expect(await horrd.getAsset!("third-chair", ctx)).toBeNull();
    expect(await horrd.getAsset!("universal-city-h002-stackable-guest-chair-cc0", ctx)).toMatchObject({ files: [], downloadable: false });
    expect(ctx.fetch.requests).toEqual([url, url]);
  });
});
