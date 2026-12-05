import { test } from "node:test";
import assert from "node:assert/strict";
import { generateTeams } from "./teamGenerator.js";

test("splits an even roster into two equal teams", () => {
  const players = ["A", "B", "C", "D"];
  const { teamA, teamB } = generateTeams(players);

  assert.equal(teamA.length, 2);
  assert.equal(teamB.length, 2);
  assert.deepEqual([...teamA, ...teamB].sort(), players.sort());
});

test("gives the odd player out to team A", () => {
  const players = ["A", "B", "C"];
  const { teamA, teamB } = generateTeams(players);

  assert.equal(teamA.length, 2);
  assert.equal(teamB.length, 1);
});

test("every player appears exactly once across both teams", () => {
  const players = Array.from({ length: 11 }, (_, i) => `P${i}`);
  const { teamA, teamB } = generateTeams(players);
  const combined = [...teamA, ...teamB];

  assert.equal(combined.length, players.length);
  assert.equal(new Set(combined).size, players.length);
});

test("regenerating can reshuffle the split (statistically, not always identical)", () => {
  const players = Array.from({ length: 10 }, (_, i) => `P${i}`);
  const results = new Set();

  for (let i = 0; i < 20; i++) {
    results.add(generateTeams(players).teamA.join(","));
  }

  assert.ok(results.size > 1, "expected at least two different shuffles across 20 tries");
});
