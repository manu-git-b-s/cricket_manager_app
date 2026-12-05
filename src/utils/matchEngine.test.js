import { test } from "node:test";
import assert from "node:assert/strict";
import { createMatch, recordBall, undoLastBall, startSecondInnings, oversLabel, BALL } from "./matchEngine.js";

const teamA = ["A1", "A2", "A3"];
const teamB = ["B1", "B2", "B3"];

function newMatch(overs = 2) {
  return createMatch({ teamA, teamB, overs, battingFirst: "A" });
}

test("dot ball adds no runs and counts as a legal delivery", () => {
  const state = recordBall(newMatch(), BALL.DOT);
  assert.equal(state.runs, 0);
  assert.equal(state.legalBalls, 1);
});

test("wide adds a run but does not count toward the over", () => {
  const state = recordBall(newMatch(), BALL.WIDE);
  assert.equal(state.runs, 1);
  assert.equal(state.legalBalls, 0);
});

test("no ball adds a run and does not count toward the over", () => {
  const state = recordBall(newMatch(), BALL.NO_BALL);
  assert.equal(state.runs, 1);
  assert.equal(state.legalBalls, 0);
});

test("six legal balls complete an over", () => {
  let state = newMatch();
  for (let i = 0; i < 6; i++) state = recordBall(state, BALL.ONE);
  assert.equal(oversLabel(state.legalBalls), "1.0");
});

test("thisOver tracks the current over's balls and resets when it completes", () => {
  let state = newMatch(20);
  state = recordBall(state, BALL.FOUR);
  state = recordBall(state, BALL.WIDE);
  state = recordBall(state, BALL.WICKET);
  assert.deepEqual(state.thisOver, ["4", "Wd", "W"]);

  for (let i = 0; i < 4; i++) state = recordBall(state, BALL.DOT); // completes the over (2 legal so far + 4 = 6)
  assert.deepEqual(state.thisOver, []);
});

test("last man standing: innings continues after teamSize - 1 wickets", () => {
  let state = newMatch(20); // plenty of overs so wickets end it, not overs
  state = recordBall(state, BALL.WICKET);
  state = recordBall(state, BALL.WICKET); // teamSize 3, only 2 down — last man should keep batting

  assert.equal(state.status, "in_progress");
  assert.equal(state.wickets, 2);
});

test("the last man can score runs while batting alone", () => {
  let state = newMatch(20);
  state = recordBall(state, BALL.WICKET);
  state = recordBall(state, BALL.WICKET); // teamSize 3, 2 down — last man now batting alone
  state = recordBall(state, BALL.SIX);

  assert.equal(state.status, "in_progress");
  assert.equal(state.runs, 6);
  assert.equal(state.wickets, 2);
});

test("innings ends only once every player is out (last man given out too)", () => {
  let state = newMatch(20); // plenty of overs so wickets end it, not overs
  state = recordBall(state, BALL.WICKET);
  state = recordBall(state, BALL.WICKET);
  state = recordBall(state, BALL.WICKET); // teamSize 3 -> truly all out after 3 wickets

  assert.equal(state.status, "innings_break");
  assert.equal(state.innings, 2);
  assert.equal(state.battingTeam, "B");
  assert.equal(state.target, 1); // 0 runs scored, target = runs + 1
});

test("innings ends when overs run out", () => {
  let state = newMatch(1);
  for (let i = 0; i < 6; i++) state = recordBall(state, BALL.ONE);

  assert.equal(state.status, "innings_break");
  assert.equal(state.firstInnings.runs, 6);
});

test("chasing team winning mid-over ends the match immediately, by wickets", () => {
  let state = newMatch(1);
  for (let i = 0; i < 6; i++) state = recordBall(state, BALL.ONE); // team A: 6 runs, target 7
  state = startSecondInnings(state);

  state = recordBall(state, BALL.SIX);
  state = recordBall(state, BALL.SIX); // team B: 12 >= target 7, match should end now

  assert.equal(state.status, "complete");
  assert.equal(state.result.winner, "B");
  assert.equal(state.result.by.type, "wickets");
});

test("team batting first wins when the chase falls short", () => {
  let state = newMatch(1);
  for (let i = 0; i < 6; i++) state = recordBall(state, BALL.FOUR); // team A: 24 runs
  state = startSecondInnings(state);
  for (let i = 0; i < 6; i++) state = recordBall(state, BALL.ONE); // team B: 6 runs, overs used up

  assert.equal(state.status, "complete");
  assert.equal(state.result.winner, "A");
  assert.equal(state.result.by.type, "runs");
});

test("equal scores after both innings is a tie", () => {
  let state = newMatch(1);
  for (let i = 0; i < 6; i++) state = recordBall(state, BALL.ONE); // team A: 6
  state = startSecondInnings(state);
  for (let i = 0; i < 6; i++) state = recordBall(state, BALL.ONE); // team B: 6

  assert.equal(state.status, "complete");
  assert.equal(state.result.winner, null);
});

test("undo restores the exact previous state, including across an innings transition", () => {
  let state = newMatch(20);
  state = recordBall(state, BALL.FOUR);
  state = recordBall(state, BALL.WICKET);
  const beforeThirdWicket = state;
  state = recordBall(state, BALL.WICKET);
  state = recordBall(state, BALL.WICKET); // teamSize 3 -> all out, innings break begins

  assert.equal(state.status, "innings_break");

  state = undoLastBall(state);
  assert.equal(state.status, "in_progress");
  assert.equal(state.wickets, beforeThirdWicket.wickets + 1);
  assert.equal(state.runs, 4);
});
