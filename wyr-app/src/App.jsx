import { useEffect, useMemo, useRef, useState } from "react";
import {
  advanceRound,
  backToLobby,
  cleanCode,
  createRoom,
  endGame,
  joinRoom,
  loadRoom,
  loadUser,
  lockPick,
  login,
  now,
  patchMeta,
  beginReveal,
  finalizeReveal,
  readRound,
  saveRoom,
  signOutLocal,
  startGame,
  watchRoom,
  writeRoundPublic,
} from "./firebase.js";
import { promptsFor, RATINGS } from "./prompts.js";
import { applyAwards, rankPlayers, scoreHotSeat, scoreMajority, superlatives } from "./scoring.js";
import { sfx } from "./sounds.js";

const ROUND_CHOICES = [8, 12, 16, 0];
const TIMER_CHOICES = [15, 20, 30];

function previewSnap(kind) {
  const players = {
    p1: { id: "p1", name: "Charlie", joinedAt: 1 },
    p2: { id: "p2", name: "Riley", joinedAt: 2 },
    p3: { id: "p3", name: "Sam", joinedAt: 3 },
    p4: { id: "p4", name: "Jules", joinedAt: 4 },
  };
  const prompt = promptsFor("NC-17")[2];
  const meta = {
    code: "WOLF",
    hostId: "p1",
    phase: kind === "reveal" || kind === "hotreveal" ? "reveal" : kind === "lobby" ? "lobby" : "pick",
    round: 3,
    totalRounds: 8,
    rating: "NC-17",
    mode: kind.startsWith("hot") ? "hotseat" : "majority",
    timerSec: 20,
    roundEndsAt: Date.now() + 14000,
    revealEndsAt: Date.now() + 8000,
    order: [0, 1, 2, 3, 4, 5, 6, 7],
    seatOrder: ["p1", "p2", "p3", "p4"],
    roster: Object.fromEntries(Object.values(players).map((p) => [p.id, { name: p.name }])),
    revealed: { r3: kind.includes("reveal") },
    scores: { p1: 7, p2: 5, p3: 9, p4: 4 },
    stats: {},
    lastResult: kind.includes("reveal")
      ? {
          round: 3,
          mode: kind.startsWith("hot") ? "hotseat" : "majority",
          prompt,
          votes: { p1: "A", p2: "A", p3: "B", p4: "A" },
          hotSeatId: "p2",
          hotPick: kind.startsWith("hot") ? "B" : null,
          split: { a: 3, b: 1, total: 4, pctA: 75, pctB: 25 },
          awards: {
            p1: { pts: 3, reasons: ["Majority +2", "Speed +1"] },
            p2: { pts: 2, reasons: ["Majority +2"] },
            p3: { pts: 3, reasons: ["Lone Wolf +3"], loneWolf: true },
            p4: { pts: 2, reasons: ["Majority +2"] },
          },
          loneWolfId: "p3",
        }
      : null,
  };
  if (kind.startsWith("hot") && meta.lastResult) {
    meta.lastResult.votes = { p1: "B", p2: "B", p3: "A", p4: "B" };
    meta.lastResult.split = { a: 1, b: 2, total: 3, pctA: 33, pctB: 67 };
    meta.lastResult.awards = {
      p1: { pts: 3, reasons: ["Read them +2", "Speed +1"] },
      p2: { pts: 2, reasons: ["Fooled 2 · +2"] },
      p3: { pts: 0, reasons: [] },
      p4: { pts: 2, reasons: ["Read them +2"] },
    };
    meta.lastResult.loneWolfId = null;
  }
  return {
    meta,
    players,
    presence: {},
    rounds: {
      r3: {
        picks: kind.includes("reveal") ? meta.lastResult.votes : {},
        locked: kind.includes("reveal") ? { p1: true, p2: true, p3: true, p4: true } : {},
      },
    },
  };
}

function useNow(active) {
  const [t, setT] = useState(() => now());
  useEffect(() => {
    if (!active) return undefined;
    const id = window.setInterval(() => setT(now()), 200);
    return () => window.clearInterval(id);
  }, [active]);
  return t;
}

function currentPrompt(meta) {
  const bank = promptsFor(meta.rating);
  const idx = meta.order?.[meta.round - 1] ?? 0;
  return bank[idx % bank.length];
}

function hotSeatId(meta) {
  const seats = meta.seatOrder || Object.keys(meta.roster || {});
  if (!seats.length) return null;
  return seats[(Math.max(1, meta.round) - 1) % seats.length];
}

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const preview = params.get("preview");
  const [user, setUser] = useState(() => (preview ? { id: "p1", displayName: "Charlie" } : loadUser()));
  const [code, setCode] = useState(() => {
    if (preview) return "WOLF";
    const q = cleanCode(params.get("room") || "");
    return q.length >= 3 ? q : loadRoom();
  });
  const [snap, setSnap] = useState(() => (preview ? previewSnap(preview) : null));
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [muted, setMuted] = useState(sfx.muted);
  const [choice, setChoice] = useState(null);
  const [previewPatch, setPreviewPatch] = useState({});
  const clock = useNow(!!snap && (snap.meta.phase === "pick" || snap.meta.phase === "reveal"));
  const revealOnce = useRef("");
  const scoredOnce = useRef("");
  const tickOnce = useRef(0);

  useEffect(() => {
    sfx.install();
    return sfx.onChange(() => setMuted(sfx.muted));
  }, []);

  useEffect(() => {
    const onPatch = (e) => setPreviewPatch((cur) => ({ ...cur, ...(e.detail || {}) }));
    window.addEventListener("wyr-preview-patch", onPatch);
    return () => window.removeEventListener("wyr-preview-patch", onPatch);
  }, []);

  useEffect(() => {
    if (preview || !user || !code) {
      if (!preview) setSnap(null);
      return undefined;
    }
    let stop = null;
    let dead = false;
    (async () => {
      try {
        stop = watchRoom(code, user, (next) => {
          if (dead) return;
          if (!next) {
            saveRoom(null);
            setCode(null);
            setSnap(null);
            return;
          }
          setSnap(next);
        });
      } catch (e) {
        if (!dead) setErr(e instanceof Error ? e.message : "Could not connect.");
      }
    })();
    return () => {
      dead = true;
      if (stop) stop();
    };
  }, [user, code, preview]);

  const players = useMemo(() => {
    if (!snap) return [];
    return Object.values(snap.players).sort((a, b) => a.joinedAt - b.joinedAt || a.name.localeCompare(b.name));
  }, [snap]);

  const isHost = !!(user && snap && snap.meta.hostId === user.id);
  const phase = snap?.meta.phase;
  const roundKey = snap ? "r" + snap.meta.round : "";
  const myPick = snap?.rounds?.[roundKey]?.picks?.[user?.id] || null;
  const locked = snap?.rounds?.[roundKey]?.locked || {};

  useEffect(() => {
    setChoice(myPick);
  }, [myPick, roundKey, phase]);

  useEffect(() => {
    if (preview || !snap || !code || snap.meta.phase !== "pick") return;
    const ids = snap.meta.seatOrder || Object.keys(snap.players);
    const allLocked = ids.length >= 2 && ids.every((id) => locked[id]);
    const timedOut = snap.meta.roundEndsAt && clock >= snap.meta.roundEndsAt;
    const stamp = code + ":" + snap.meta.round;
    if ((allLocked || timedOut) && revealOnce.current !== stamp) {
      revealOnce.current = stamp;
      beginReveal(code, snap.meta.round).catch(() => {
        revealOnce.current = "";
      });
    }
  }, [snap, code, clock, locked, preview]);

  useEffect(() => {
    if (preview || !snap || !code || snap.meta.phase !== "reveal") return;
    const stamp = code + ":score:" + snap.meta.round;
    if (scoredOnce.current === stamp) return;
    if (snap.meta.lastResult && snap.meta.lastResult.round === snap.meta.round) {
      scoredOnce.current = stamp;
      return;
    }
    scoredOnce.current = stamp;
    (async () => {
      try {
        const round = await readRound(code, snap.meta.round);
        const prompt = currentPrompt(snap.meta);
        const ids = snap.meta.seatOrder || Object.keys(snap.players);
        const votes = round.picks || {};
        const times = round.times || {};
        let result;
        const stats = JSON.parse(JSON.stringify(snap.meta.stats || {}));
        for (const id of ids) {
          stats[id] = stats[id] || { loneWolves: 0, crowdFollows: 0, speedBonuses: 0, chaos: 0, correctGuesses: 0 };
        }
        if (snap.meta.mode === "hotseat") {
          const hid = hotSeatId(snap.meta);
          const hotPick = votes[hid] || null;
          const guesses = { ...votes };
          delete guesses[hid];
          result = scoreHotSeat({ hotSeatId: hid, hotPick, guesses, times, playerIds: ids });
          for (const id of result.correctIds) stats[id].correctGuesses += 1;
          if (result.chaos && hid) stats[hid].chaos += 1;
          for (const id of ids) if (result.awards[id]?.speed) stats[id].speedBonuses += 1;
        } else {
          result = scoreMajority({ votes, times, playerIds: ids });
          for (const id of ids) {
            if (result.awards[id]?.loneWolf) stats[id].loneWolves += 1;
            if (result.awards[id]?.crowd) stats[id].crowdFollows += 1;
            if (result.awards[id]?.speed) stats[id].speedBonuses += 1;
          }
        }
        await writeRoundPublic(code, snap.meta.round, { picks: votes, times, locked: round.locked || {} });
        const scores = applyAwards(snap.meta.scores || {}, result.awards);
        const lastResult = {
          round: snap.meta.round,
          mode: snap.meta.mode,
          prompt,
          votes,
          hotSeatId: snap.meta.mode === "hotseat" ? hotSeatId(snap.meta) : null,
          hotPick: snap.meta.mode === "hotseat" ? votes[hotSeatId(snap.meta)] || null : null,
          split: result.split,
          awards: result.awards,
          chaos: !!result.chaos,
          loneWolfId: result.loneWolfId || null,
        };
        await finalizeReveal(code, snap.meta.round, { scores, stats, lastResult });
      } catch {
        scoredOnce.current = "";
      }
    })();
  }, [snap, code, preview]);

  useEffect(() => {
    if (preview || !snap || !code || snap.meta.phase !== "reveal") return;
    if (snap.meta.revealEndsAt && clock >= snap.meta.revealEndsAt) {
      advanceRound(code, snap.meta, players.length).catch(() => {});
    }
  }, [snap, code, clock, players.length, preview]);

  useEffect(() => {
    if (!snap || snap.meta.phase !== "pick" || !snap.meta.roundEndsAt) return;
    const left = Math.ceil((snap.meta.roundEndsAt - clock) / 1000);
    if (left <= 5 && left > 0 && tickOnce.current !== left) {
      tickOnce.current = left;
      sfx.play("tick");
    }
  }, [snap, clock]);

  useEffect(() => {
    if (!snap) return;
    if (snap.meta.phase === "reveal" && snap.meta.lastResult?.round === snap.meta.round) {
      sfx.play(snap.meta.lastResult.loneWolfId || snap.meta.lastResult.chaos ? "wolf" : "reveal");
    }
    if (snap.meta.phase === "over") sfx.play("win");
  }, [snap?.meta.phase, snap?.meta.round, snap?.meta.lastResult?.round]);

  async function onLogin(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      sfx.unlock();
      const next = await login(name, pin);
      setUser(next);
      sfx.play("pop");
      const q = cleanCode(new URLSearchParams(window.location.search).get("room") || "");
      if (q.length >= 3) {
        const joined = await joinRoom(q, next);
        setCode(joined);
      }
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Could not sign in.");
    } finally {
      setBusy(false);
    }
  }

  async function onCreate() {
    setErr("");
    setBusy(true);
    try {
      const next = await createRoom(user);
      setCode(next);
      sfx.play("join");
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Could not create a room.");
    } finally {
      setBusy(false);
    }
  }

  async function onJoin(e) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const next = await joinRoom(joinCode, user);
      setCode(next);
      setJoinCode("");
      sfx.play("join");
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Could not join.");
    } finally {
      setBusy(false);
    }
  }

  async function onLock() {
    if (!choice || !snap || !user) return;
    sfx.play("lock");
    if (preview) return;
    try {
      await lockPick(code, snap.meta.round, user.id, choice);
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Could not lock in.");
    }
  }

  const remaining = snap?.meta.roundEndsAt ? Math.max(0, Math.ceil((snap.meta.roundEndsAt - clock) / 1000)) : 0;
  const revealLeft = snap?.meta.revealEndsAt ? Math.max(0, Math.ceil((snap.meta.revealEndsAt - clock) / 1000)) : 0;
  const prompt = snap && snap.meta.phase !== "lobby" && snap.meta.phase !== "over" ? currentPrompt(snap.meta) : null;
  const hid = snap ? hotSeatId(snap.meta) : null;
  const iAmHot = !!(user && hid === user.id);
  const result = snap?.meta.lastResult && snap.meta.lastResult.round === snap.meta.round ? snap.meta.lastResult : null;

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand-wrap">
          <span className="brand-icon" aria-hidden="true">?</span>
          <span className="brand">Would You Rather</span>
        </div>
        <div className="top-actions">
          <a className="pill-btn" href="/games/">Games</a>
          <button type="button" className="pill-btn" data-testid="mute-btn" onClick={() => sfx.setMuted(!sfx.muted)}>
            {muted ? "Muted" : "Sound"}
          </button>
        </div>
      </header>

      {!user ? (
        <main className="content" data-testid="login-screen">
          <div className="hero">
            <p className="eyebrow">Party game</p>
            <h1>Would You Rather</h1>
            <p className="sub">Two terrible options. One honest tap. Then the roast begins.</p>
          </div>
          {err && <div className="err">{err}</div>}
          <form className="card" onSubmit={onLogin}>
            <div className="field">
              <label htmlFor="wyr-name">Your name</label>
              <input id="wyr-name" data-testid="name-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Charlie" autoComplete="nickname" />
            </div>
            <div className="field">
              <label htmlFor="wyr-pin">PIN</label>
              <input id="wyr-pin" data-testid="pin-input" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="Same PIN as Game Night" type="password" inputMode="numeric" />
            </div>
            <button className="btn" data-testid="login-btn" disabled={busy} type="submit">{busy ? "Checking…" : "Play"}</button>
            <p className="hint">Uses your same name and PIN from Game Night and the other party games.</p>
          </form>
          <HowTo compact={false} />
        </main>
      ) : !snap ? (
        <main className="content" data-testid="home-screen">
          <div className="hero">
            <p className="eyebrow">Hey, {user.displayName}</p>
            <h1>Pick a room</h1>
            <p className="sub">Host a table or join with a code. 2–12 players.</p>
          </div>
          {err && <div className="err">{err}</div>}
          <div className="card">
            <button className="btn" data-testid="create-room-btn" disabled={busy} onClick={onCreate}>{busy ? "Opening…" : "Create room"}</button>
          </div>
          <form className="card" onSubmit={onJoin}>
            <div className="field" style={{ marginBottom: 6 }}>
              <label htmlFor="wyr-join">Join with a code</label>
            </div>
            <div className="join-row">
              <input id="wyr-join" data-testid="join-code-input" value={joinCode} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} placeholder="RATHER" maxLength={8} />
              <button className="btn gold" data-testid="join-room-btn" disabled={busy || !joinCode.trim()} type="submit">Join</button>
            </div>
          </form>
          <HowTo compact />
          <button type="button" className="linkish" data-testid="sign-out-btn" onClick={() => { signOutLocal(); setUser(null); setCode(null); }}>
            Not {user.displayName}? Sign out
          </button>
        </main>
      ) : phase === "lobby" ? (
        <Lobby
          snap={preview ? { ...snap, meta: { ...snap.meta, ...previewPatch } } : snap}
          user={user}
          players={players}
          isHost={isHost}
          err={err}
          busy={busy}
          onStart={async () => {
            setBusy(true);
            try {
              if (preview) return;
              await startGame(code, snap.meta, snap.players, promptsFor(snap.meta.rating).length);
            } catch (ex) {
              setErr(ex instanceof Error ? ex.message : "Could not start.");
            } finally {
              setBusy(false);
            }
          }}
          onLeave={() => { saveRoom(null); setCode(null); setSnap(null); }}
        />
      ) : phase === "pick" ? (
        <main className="content play" data-testid="play-screen">
          <div className="round-row">
            <span className="kicker">
              Round {snap.meta.round}{snap.meta.totalRounds ? " / " + snap.meta.totalRounds : ""}
              <span className={"rating-pill r-" + snap.meta.rating.replace("-", "")}>{snap.meta.rating}</span>
            </span>
            <span className={"timer-num" + (remaining <= 5 ? " urgent" : "")} data-testid="timer">{remaining}s</span>
          </div>
          {snap.meta.mode === "hotseat" && (
            <div className={"role-banner " + (iAmHot ? "hot" : "guess")} data-testid="hotseat-banner">
              {iAmHot ? "You are in the Hot Seat. Pick your real answer." : (snap.players[hid]?.name || snap.meta.roster?.[hid]?.name || "Someone") + " is in the Hot Seat. Guess their pick."}
            </div>
          )}
          <div className="prompt-card">
            <p className="prompt-lead">Would you rather…</p>
            <p className="prompt-text">Pick A or B. No fence-sitting.</p>
          </div>
          <div className="options">
            <button type="button" data-testid="option-a" className={"opt a" + (choice === "A" ? " picked" : "")} disabled={!!myPick} onClick={() => setChoice("A")}>
              <span className="opt-badge">A</span>
              <span className="opt-label">{prompt?.a}</span>
            </button>
            <button type="button" data-testid="option-b" className={"opt b" + (choice === "B" ? " picked" : "")} disabled={!!myPick} onClick={() => setChoice("B")}>
              <span className="opt-badge">B</span>
              <span className="opt-label">{prompt?.b}</span>
            </button>
          </div>
          <div className="status-bar">
            <span className={"status-pill" + (myPick ? " locked" : "")}>{myPick ? "Locked in" : "Tap A or B, then lock"}</span>
            <span className="status-pill">{Object.keys(locked).length}/{players.length} ready</span>
          </div>
          <button className="btn" data-testid="lock-btn" disabled={!choice || !!myPick} onClick={onLock}>{myPick ? "Waiting for the others…" : "Lock it in"}</button>
        </main>
      ) : phase === "reveal" ? (
        <main className="content reveal" data-testid="reveal-screen">
          <div className="round-row">
            <span className="kicker">Reveal · {revealLeft}s</span>
            {result?.loneWolfId && <span className="wolf-pill">Lone Wolf</span>}
            {result?.chaos && <span className="wolf-pill">Chaos</span>}
          </div>
          <div className="prompt-card compact">
            <p className="prompt-text">{result?.prompt ? result.prompt.a + "  ·  or  ·  " + result.prompt.b : "Results"}</p>
          </div>
          <SplitBar result={result} prompt={result?.prompt || prompt} />
          <div className="chip-cols">
            <ChipCol label="A" ids={players.filter((p) => (result?.votes || {})[p.id] === "A")} awards={result?.awards} hot={snap.meta.mode === "hotseat" && result?.hotPick === "A"} />
            <ChipCol label="B" ids={players.filter((p) => (result?.votes || {})[p.id] === "B")} awards={result?.awards} hot={snap.meta.mode === "hotseat" && result?.hotPick === "B"} />
          </div>
          <ol className="score-strip" data-testid="scoreboard">
            {rankPlayers(players, snap.meta.scores || {}).slice(0, 6).map((p) => (
              <li key={p.id}><span>{p.name}</span><strong>{snap.meta.scores?.[p.id] || 0}</strong></li>
            ))}
          </ol>
          {isHost && (
            <div className="host-row">
              <button className="btn gold sm" data-testid="next-round-btn" onClick={() => advanceRound(code, snap.meta, players.length)}>Next</button>
              {(!snap.meta.totalRounds) && <button className="btn sm" onClick={() => endGame(code, snap.meta.rating, players.length)}>End game</button>}
            </div>
          )}
        </main>
      ) : (
        <Over snap={snap} players={players} isHost={isHost} onAgain={() => backToLobby(code, snap.meta.rating, players.length)} onLeave={() => { saveRoom(null); setCode(null); setSnap(null); }} />
      )}
    </div>
  );
}

function HowTo({ compact }) {
  return (
    <section className={"card how-card" + (compact ? " compact" : "")} data-testid="howto">
      <h3>How to Play</h3>
      <ol className="how-list">
        <li>Host picks PG-13, R, or NC-17, then a scoring mode.</li>
        <li>Everyone secretly taps A or B before the timer.</li>
        <li>Majority scores, a lone wolf can steal the round, or guess the Hot Seat.</li>
      </ol>
    </section>
  );
}

function Lobby({ snap, user, players, isHost, err, busy, onStart, onLeave }) {
  const meta = snap.meta;
  async function setField(patch) {
    if (!isHost) return;
    if (new URLSearchParams(window.location.search).get("preview")) {
      window.dispatchEvent(new CustomEvent("wyr-preview-patch", { detail: patch }));
      return;
    }
    await patchMeta(meta.code, patch);
  }
  return (
    <main className="content lobby" data-testid="lobby-screen">
      <div className="lobby-head">
        <div>
          <p className="code-label">Room code</p>
          <p className="code-big" data-testid="room-code">{meta.code}</p>
        </div>
        <span className={"rating-pill r-" + String(meta.rating).replace("-", "")}>{meta.rating}</span>
      </div>
      {err && <div className="err">{err}</div>}
      <div className="card compact">
        <div className="player-grid">
          {players.map((p) => (
            <div className="player-chip" key={p.id}>{p.name}{p.id === meta.hostId ? " · host" : ""}{p.id === user.id ? " · you" : ""}</div>
          ))}
        </div>
      </div>
      <div className="card compact settings">
        <p className="setting-label">Rating</p>
        <div className="seg-row" data-testid="rating-picker">
          {RATINGS.map((r) => (
            <button key={r} type="button" data-testid={"rating-" + r} className={"seg-btn" + (meta.rating === r ? " active r-" + r.replace("-", "") : "")} disabled={!isHost} onClick={() => setField({ rating: r })}>{r}</button>
          ))}
        </div>
        <p className="setting-label">Scoring</p>
        <div className="seg-row two" data-testid="mode-picker">
          <button type="button" data-testid="mode-majority" className={"seg-btn" + (meta.mode !== "hotseat" ? " active" : "")} disabled={!isHost} onClick={() => setField({ mode: "majority" })}>Majority + Lone Wolf</button>
          <button type="button" data-testid="mode-hotseat" className={"seg-btn" + (meta.mode === "hotseat" ? " active" : "")} disabled={!isHost} onClick={() => setField({ mode: "hotseat" })}>Hot Seat</button>
        </div>
        <p className="setting-label">Rounds · Timer</p>
        <div className="seg-row four">
          {ROUND_CHOICES.map((n) => (
            <button key={n} type="button" className={"seg-btn" + ((meta.totalRounds || 0) === n ? " active" : "")} disabled={!isHost} onClick={() => setField({ totalRounds: n })}>{n === 0 ? "∞" : n}</button>
          ))}
        </div>
        <div className="seg-row three">
          {TIMER_CHOICES.map((n) => (
            <button key={n} type="button" className={"seg-btn" + ((meta.timerSec || 20) === n ? " active" : "")} disabled={!isHost} onClick={() => setField({ timerSec: n })}>{n}s</button>
          ))}
        </div>
      </div>
      <HowTo compact />
      {isHost ? (
        <button className="btn" data-testid="start-btn" disabled={busy || players.length < 2} onClick={onStart}>{players.length < 2 ? "Need 2 players" : "Start game"}</button>
      ) : (
        <p className="hint light">Waiting for the host to start…</p>
      )}
      <button type="button" className="linkish" onClick={onLeave}>Leave room</button>
    </main>
  );
}

function SplitBar({ result, prompt }) {
  const pctA = result?.split?.pctA ?? 50;
  const pctB = result?.split?.pctB ?? 50;
  return (
    <div className="split" data-testid="split-bar">
      <div className="split-labels">
        <span>A {pctA}%</span>
        <span>B {pctB}%</span>
      </div>
      <div className="split-track">
        <div className="split-a" style={{ width: pctA + "%" }} />
        <div className="split-b" style={{ width: pctB + "%" }} />
      </div>
      <p className="split-copy">{prompt ? prompt.a : ""}</p>
    </div>
  );
}

function ChipCol({ label, ids, awards, hot }) {
  return (
    <div className={"chip-col" + (hot ? " hot" : "")}>
      <p className="chip-head">{label}{hot ? " · Hot Seat" : ""}</p>
      <div className="chips">
        {ids.length ? ids.map((p) => (
          <span className="name-chip" key={p.id}>{p.name}{awards?.[p.id]?.pts ? " +" + awards[p.id].pts : ""}</span>
        )) : <span className="name-chip empty">Nobody</span>}
      </div>
    </div>
  );
}

function Over({ snap, players, isHost, onAgain, onLeave }) {
  const ranked = rankPlayers(players, snap.meta.scores || {});
  const titles = superlatives({ players, stats: snap.meta.stats || {}, mode: snap.meta.mode });
  const podium = [ranked[1], ranked[0], ranked[2]].filter(Boolean);
  return (
    <main className="content over" data-testid="over-screen">
      <p className="eyebrow">That's a wrap</p>
      <h2 className="winner-title">{ranked[0] ? ranked[0].name + " wins" : "Game over"}</h2>
      <div className="podium">
        {podium.map((p) => (
          <div key={p.id} className={"podium-card" + (p.id === ranked[0]?.id ? " first" : "")}>
            <strong>{p.name}</strong>
            <span>{snap.meta.scores?.[p.id] || 0}</span>
          </div>
        ))}
      </div>
      <div className="card compact">
        {titles.map((t) => (
          <p className="super" key={t.title}><b>{t.title}</b> · {t.detail}</p>
        ))}
      </div>
      {isHost && <button className="btn" onClick={onAgain}>Play again</button>}
      <button type="button" className="linkish" onClick={onLeave}>Leave room</button>
    </main>
  );
}
