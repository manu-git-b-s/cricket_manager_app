export const BALL = {
  DOT: "DOT",
  ONE: "ONE",
  TWO: "TWO",
  THREE: "THREE",
  FOUR: "FOUR",
  FIVE: "FIVE",
  SIX: "SIX",
  WIDE: "WIDE",
  NO_BALL: "NO_BALL",
  WICKET: "WICKET",
};

const RUNS = {
  [BALL.DOT]: 0,
  [BALL.ONE]: 1,
  [BALL.TWO]: 2,
  [BALL.THREE]: 3,
  [BALL.FOUR]: 4,
  [BALL.FIVE]: 5,
  [BALL.SIX]: 6,
  [BALL.WIDE]: 1,
  [BALL.NO_BALL]: 1,
  [BALL.WICKET]: 0,
};

// wide/no-ball don't consume a legal delivery — the over isn't complete
// until 6 balls that could have been faced are bowled
const LEGAL_BALL = new Set([
  BALL.DOT,
  BALL.ONE,
  BALL.TWO,
  BALL.THREE,
  BALL.FOUR,
  BALL.FIVE,
  BALL.SIX,
  BALL.WICKET,
]);

export const BALL_LABEL = {
  [BALL.DOT]: "0",
  [BALL.ONE]: "1",
  [BALL.TWO]: "2",
  [BALL.THREE]: "3",
  [BALL.FOUR]: "4",
  [BALL.FIVE]: "5",
  [BALL.SIX]: "6",
  [BALL.WIDE]: "Wd",
  [BALL.NO_BALL]: "Nb",
  [BALL.WICKET]: "W",
};

export function oversLabel(legalBalls) {
  return `${Math.floor(legalBalls / 6)}.${legalBalls % 6}`;
}

export function createMatch({ teamA, teamB, overs, battingFirst }) {
  return {
    teams: { A: teamA, B: teamB },
    overLimit: overs,
    battingFirst,
    innings: 1,
    battingTeam: battingFirst,
    runs: 0,
    wickets: 0,
    legalBalls: 0,
    thisOver: [],
    firstInnings: null,
    target: null,
    status: "in_progress", // 'in_progress' | 'innings_break' | 'complete'
    result: null,
    history: [],
  };
}

function battingTeamSize(state) {
  return state.teams[state.battingTeam].length;
}

// last man standing is allowed: the final batsman keeps batting alone
// rather than the innings ending one wicket early for lack of a partner
export function maxWickets(state) {
  return battingTeamSize(state);
}

function inningsShouldEnd(state) {
  if (state.wickets >= maxWickets(state)) return true;
  if (state.legalBalls >= state.overLimit * 6) return true;
  if (state.innings === 2 && state.target !== null && state.runs >= state.target) return true;
  return false;
}

function finishFirstInnings(state) {
  const otherTeam = state.battingTeam === "A" ? "B" : "A";
  return {
    ...state,
    innings: 2,
    battingTeam: otherTeam,
    status: "innings_break",
    firstInnings: {
      team: state.battingTeam,
      runs: state.runs,
      wickets: state.wickets,
      legalBalls: state.legalBalls,
    },
    target: state.runs + 1,
    runs: 0,
    wickets: 0,
    legalBalls: 0,
    thisOver: [],
  };
}

// team display names ("Team 1" vs "Team A" etc.) belong to the UI, so the
// result is plain data — { winner: 'A' | 'B' | null, by: { type, value } }
function finishMatch(state) {
  const first = state.firstInnings;
  const second = { team: state.battingTeam, runs: state.runs, wickets: state.wickets };

  let result;
  if (second.runs > first.runs) {
    const wicketsInHand = maxWickets(state) - second.wickets;
    result = { winner: second.team, by: { type: "wickets", value: wicketsInHand } };
  } else if (second.runs === first.runs) {
    result = { winner: null, by: null };
  } else {
    result = { winner: first.team, by: { type: "runs", value: first.runs - second.runs } };
  }

  return { ...state, status: "complete", result };
}

export function recordBall(state, ballType) {
  if (state.status !== "in_progress") return state;

  const snapshot = { ...state, history: undefined };
  const legalBalls = state.legalBalls + (LEGAL_BALL.has(ballType) ? 1 : 0);
  const overJustCompleted = LEGAL_BALL.has(ballType) && legalBalls % 6 === 0;
  const next = {
    ...state,
    runs: state.runs + RUNS[ballType],
    wickets: state.wickets + (ballType === BALL.WICKET ? 1 : 0),
    legalBalls,
    thisOver: overJustCompleted ? [] : [...state.thisOver, BALL_LABEL[ballType]],
    history: [...state.history, snapshot],
  };

  if (!inningsShouldEnd(next)) return next;
  return next.innings === 1 ? finishFirstInnings(next) : finishMatch(next);
}

export function undoLastBall(state) {
  if (state.history.length === 0) return state;
  const previous = state.history[state.history.length - 1];
  return { ...previous, history: state.history.slice(0, -1) };
}

export function startSecondInnings(state) {
  if (state.status !== "innings_break") return state;
  return { ...state, status: "in_progress" };
}
