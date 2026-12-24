/** Pure scoring for Would You Rather. */

export function emptyAward() {
  return { pts: 0, reasons: [], loneWolf: false, speed: false, majority: false, crowd: false };
}

function votersOf(votes, playerIds) {
  return playerIds.filter((id) => votes[id] === "A" || votes[id] === "B");
}

function fastestId(ids, times) {
  if (!ids.length) return null;
  return ids.slice().sort((a, b) => {
    const ta = Number(times[a] ?? Infinity);
    const tb = Number(times[b] ?? Infinity);
    if (ta !== tb) return ta - tb;
    return String(a).localeCompare(String(b));
  })[0];
}

/**
 * Mode 1: Majority + Lone Wolf
 * votes: { playerId: "A"|"B" }
 * times: { playerId: number }
 */
export function scoreMajority({ votes, times = {}, playerIds }) {
  const awards = Object.fromEntries(playerIds.map((id) => [id, emptyAward()]));
  const voters = votersOf(votes, playerIds);
  const sideA = voters.filter((id) => votes[id] === "A");
  const sideB = voters.filter((id) => votes[id] === "B");
  const nPlayers = playerIds.length;
  const split = {
    a: sideA.length,
    b: sideB.length,
    total: voters.length,
    pctA: voters.length ? Math.round((sideA.length / voters.length) * 100) : 50,
    pctB: voters.length ? Math.round((sideB.length / voters.length) * 100) : 50,
  };

  if (nPlayers === 2) {
    if (voters.length === 2 && votes[voters[0]] === votes[voters[1]]) {
      for (const id of voters) {
        awards[id].pts += 2;
        awards[id].majority = true;
        awards[id].crowd = true;
        awards[id].reasons.push("Match +2");
      }
    } else if (voters.length === 2) {
      for (const id of voters) {
        awards[id].pts += 1;
        awards[id].reasons.push("Split +1");
      }
    } else if (voters.length === 1) {
      awards[voters[0]].pts += 1;
      awards[voters[0]].reasons.push("Only vote +1");
    }
    return { awards, split, tie: sideA.length === sideB.length && voters.length === 2, loneWolfId: null, majoritySide: null };
  }

  if (!voters.length) {
    return { awards, split, tie: false, loneWolfId: null, majoritySide: null };
  }

  if (sideA.length === sideB.length) {
    for (const id of voters) {
      awards[id].pts += 1;
      awards[id].reasons.push("Tie +1");
    }
    return { awards, split, tie: true, loneWolfId: null, majoritySide: null };
  }

  const majoritySide = sideA.length > sideB.length ? "A" : "B";
  const majority = majoritySide === "A" ? sideA : sideB;
  const minority = majoritySide === "A" ? sideB : sideA;

  for (const id of majority) {
    awards[id].pts += 2;
    awards[id].majority = true;
    awards[id].crowd = true;
    awards[id].reasons.push("Majority +2");
  }

  const speedy = fastestId(majority, times);
  if (speedy) {
    awards[speedy].pts += 1;
    awards[speedy].speed = true;
    awards[speedy].reasons.push("Speed +1");
  }

  let loneWolfId = null;
  if (nPlayers >= 3 && minority.length === 1) {
    loneWolfId = minority[0];
    awards[loneWolfId].pts += 3;
    awards[loneWolfId].loneWolf = true;
    awards[loneWolfId].reasons.push("Lone Wolf +3");
  }

  return { awards, split, tie: false, loneWolfId, majoritySide };
}

/**
 * Mode 2: Hot Seat
 * hotPick: "A"|"B"|null
 * guesses: { playerId: "A"|"B" } excluding hot seat
 */
export function scoreHotSeat({ hotSeatId, hotPick, guesses, times = {}, playerIds }) {
  const awards = Object.fromEntries(playerIds.map((id) => [id, emptyAward()]));
  const guessers = playerIds.filter((id) => id !== hotSeatId);
  const validGuessers = guessers.filter((id) => guesses[id] === "A" || guesses[id] === "B");
  const correct = hotPick === "A" || hotPick === "B"
    ? validGuessers.filter((id) => guesses[id] === hotPick)
    : [];
  const sideA = validGuessers.filter((id) => guesses[id] === "A");
  const sideB = validGuessers.filter((id) => guesses[id] === "B");
  const split = {
    a: sideA.length,
    b: sideB.length,
    total: validGuessers.length,
    pctA: validGuessers.length ? Math.round((sideA.length / validGuessers.length) * 100) : 50,
    pctB: validGuessers.length ? Math.round((sideB.length / validGuessers.length) * 100) : 50,
  };

  if (hotPick !== "A" && hotPick !== "B") {
    return { awards, split, correctIds: [], chaos: false, hotPick: null };
  }

  if (correct.length === 0) {
    if (playerIds.includes(hotSeatId)) {
      awards[hotSeatId].pts += 3;
      awards[hotSeatId].reasons.push("Chaos +3");
    }
    return { awards, split, correctIds: [], chaos: true, hotPick };
  }

  for (const id of correct) {
    awards[id].pts += 2;
    awards[id].reasons.push("Read them +2");
  }
  const speedy = fastestId(correct, times);
  if (speedy) {
    awards[speedy].pts += 1;
    awards[speedy].speed = true;
    awards[speedy].reasons.push("Speed +1");
  }
  if (playerIds.includes(hotSeatId)) {
    awards[hotSeatId].pts += correct.length;
    awards[hotSeatId].reasons.push(`Fooled ${correct.length} · +${correct.length}`);
  }
  return { awards, split, correctIds: correct, chaos: false, hotPick };
}

export function applyAwards(scores, awards) {
  const next = { ...scores };
  for (const [id, award] of Object.entries(awards)) {
    next[id] = (Number(next[id]) || 0) + (award.pts || 0);
  }
  return next;
}

export function rankPlayers(players, scores) {
  return players
    .slice()
    .sort((a, b) => (scores[b.id] || 0) - (scores[a.id] || 0) || a.name.localeCompare(b.name));
}

export function superlatives({ players, stats, mode }) {
  const named = (id) => players.find((p) => p.id === id)?.name || "Nobody";
  const best = (key, fallback = 0) => {
    let winner = null;
    let value = fallback;
    for (const p of players) {
      const v = Number(stats[p.id]?.[key] || 0);
      if (winner == null || v > value || (v === value && p.name.localeCompare(named(winner)) < 0)) {
        winner = p.id;
        value = v;
      }
    }
    return { id: winner, name: named(winner), value };
  };

  const lone = best("loneWolves");
  const crowd = best("crowdFollows");
  const speed = best("speedBonuses");
  const chaos = best("chaos");
  const reads = best("correctGuesses");

  if (mode === "hotseat") {
    return [
      { title: "Mind Reader", detail: `${reads.name} · ${reads.value} correct reads` },
      { title: "Chaos Agent", detail: `${chaos.name} · ${chaos.value} unreadable rounds` },
      { title: "Fastest Trigger", detail: `${speed.name} · ${speed.value} speed bonuses` },
    ];
  }
  return [
    { title: "Biggest Psychopath", detail: `${lone.name} · ${lone.value} Lone Wolf rounds` },
    { title: "Crowd Follower", detail: `${crowd.name} · ${crowd.value} majority picks` },
    { title: "Fastest Trigger", detail: `${speed.name} · ${speed.value} speed bonuses` },
  ];
}
