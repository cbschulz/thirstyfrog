import test from "node:test";
import assert from "node:assert/strict";
import { PROMPTS, RATINGS, promptsFor } from "./prompts.js";

test("each rating has at least 45 unique dilemmas", () => {
  const seen = new Set();
  for (const rating of RATINGS) {
    const list = promptsFor(rating);
    assert.ok(list.length >= 45, `${rating} only has ${list.length}`);
    for (const item of list) {
      assert.equal(item.a && item.b && item.a !== item.b, true);
      const key = `${item.a}||${item.b}`;
      assert.equal(seen.has(key), false, `duplicate dilemma: ${key}`);
      seen.add(key);
    }
  }
  assert.ok(seen.size >= 135);
  assert.equal(PROMPTS["PG-13"].length >= 45, true);
});
