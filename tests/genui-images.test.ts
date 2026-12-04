import { describe, expect, test } from "bun:test";
import { createSerperResolver } from "../src/lib/genui-images";

describe("GenUI image search fallback", () => {
  test("retries a failed visual query using the subject name", async () => {
    const queries: string[] = [];
    const resolve = createSerperResolver(async ({ data }) => {
      queries.push(data.query);
      return { originals: [], thumbs: [] };
    });

    const result = await resolve("Minecraft official game cover art", 0.75);

    expect(queries).toEqual(["Minecraft official game cover art", "Minecraft"]);
    expect(result).toBeNull();
  });

  test("adds a useful image hint when the original query is only a subject name", async () => {
    const queries: string[] = [];
    const resolve = createSerperResolver(async ({ data }) => {
      queries.push(data.query);
      return { originals: [], thumbs: [] };
    });

    await resolve("Minecraft", 0.75);

    expect(queries).toEqual(["Minecraft", "Minecraft official cover artwork"]);
  });
});