import { describe, expect, it } from "vitest";
import { createHttpClient } from "../../src/core/http.js";
import { horrd } from "../../src/providers/horrd.js";

describe.runIf(process.env.LIVE)("horrd (live)", () => {
  it("searches and resolves a measured CC0 prop without downloading it", async () => {
    const ctx = { fetch: createHttpClient() };
    const { assets } = await horrd.search({ query: "chair", limit: 3 }, ctx);
    expect(assets.length).toBeGreaterThan(0);
    const detail = await horrd.getAsset!(assets[0]!.nativeId, ctx);
    expect(detail?.url).toBe(assets[0]!.url);
    expect(detail?.license?.name).toBe("CC0");
    expect(detail?.files).toEqual([]);
    expect((await horrd.census!(ctx)).total).toBeGreaterThan(0);
  });
});
