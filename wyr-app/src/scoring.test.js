import test from "node:test";
import assert from "node:assert/strict";
import { scoreMajority, scoreHotSeat } from "./scoring.js";

test("2-player match awards +2 each", () => {
  const { awards } = scoreMajority({
    playerIds: ["a", "b"],
    votes: { a: "A", b: "A" },
    times: { a: 1, b: 2 },
  });
  assert.equal(awards.a.pts, 2);
  assert.equal(awards.b.pts, 2);
});

test("2-player split awards +1 each", () => {
  const { awards } = scoreMajority({
    playerIds: ["a", "b"],
    votes: { a: "A", b: "B" },
    times: { a: 1, b: 2 },
  });
  assert.equal(awards.a.pts, 1);
  assert.equal(awards.b.pts, 1);
});

test("majority + speed + lone wolf", () => {
  const { awards, loneWolfId } = scoreMajority({
    playerIds: ["a", "b", "c"],
    votes: { a: "A", b: "A", c: "B" },
    times: { a: 30, b: 10, c: 5 },
  });
  assert.equal(loneWolfId, "c");
  assert.equal(awards.a.pts, 2);
  assert.equal(awards.b.pts, 3);
  assert.equal(awards.c.pts, 3);
  assert.equal(awards.b.speed, true);
  assert.equal(awards.c.loneWolf, true);
});

test("50/50 tie awards +1 to voters", () => {
  const { awards, tie } = scoreMajority({
    playerIds: ["a", "b", "c", "d"],
    votes: { a: "A", b: "A", c: "B", d: "B" },
    times: { a: 1, b: 2, c: 3, d: 4 },
  });
  assert.equal(tie, true);
  assert.equal(awards.a.pts, 1);
  assert.equal(awards.d.pts, 1);
});

test("hot seat chaos when nobody guesses right", () => {
  const { awards, chaos } = scoreHotSeat({
    hotSeatId: "h",
    hotPick: "A",
    playerIds: ["h", "a", "b"],
    guesses: { a: "B", b: "B" },
    times: { a: 1, b: 2 },
  });
  assert.equal(chaos, true);
  assert.equal(awards.h.pts, 3);
  assert.equal(awards.a.pts, 0);
});

test("hot seat correct guessers and speed", () => {
  const { awards } = scoreHotSeat({
    hotSeatId: "h",
    hotPick: "B",
    playerIds: ["h", "a", "b"],
    guesses: { a: "B", b: "A" },
    times: { a: 4, b: 1 },
  });
  assert.equal(awards.a.pts, 3);
  assert.equal(awards.b.pts, 0);
  assert.equal(awards.h.pts, 1);
});
