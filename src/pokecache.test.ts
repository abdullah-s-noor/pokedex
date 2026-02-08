import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("stores and retrieves a value", () => {
    const cache = new Cache(1000);
    const key = "test-key";
    const value = { name: "pikachu" };

    cache.add(key, value);
    const result = cache.get<typeof value>(key);

    expect(result).toEqual(value);

    cache.stopReapLoop();
  });

  test.concurrent.each([
    { interval: 10, wait: 20 },
    { interval: 50, wait: 100 },
  ])(
    "expires entries after interval (interval=%i, wait=%i)",
    async ({ interval, wait }) => {
      const cache = new Cache(interval);
      const key = "expire-key";
      const value = "bulbasaur";

      cache.add(key, value);

      await new Promise((resolve) => setTimeout(resolve, wait));

      const result = cache.get<string>(key);
      expect(result).toBeUndefined();

      cache.stopReapLoop();
    }
  );
});

