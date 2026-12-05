function shuffle(list) {
  const shuffled = [...list];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// splits into two teams as equal as possible; the odd player out lands on
// team A (arbitrary but consistent — the shuffle is what makes it "random")
export function generateTeams(players) {
  const shuffled = shuffle(players);
  const half = Math.ceil(shuffled.length / 2);

  return {
    teamA: shuffled.slice(0, half),
    teamB: shuffled.slice(half),
  };
}
