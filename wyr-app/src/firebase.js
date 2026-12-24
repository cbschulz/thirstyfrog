import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import {
  getDatabase,
  ref,
  get,
  set,
  update,
  onValue,
  runTransaction,
} from "firebase/database";
import { scrypt } from "@noble/hashes/scrypt";
import { bytesToHex, hexToBytes, utf8ToBytes } from "@noble/hashes/utils";

const firebaseConfig = {
  apiKey: "AIzaSyALDF-z2uZONruRz2EXbJAfWKHnW4FS5qA",
  authDomain: "thirstyfrog-e2aed.firebaseapp.com",
  databaseURL: "https://thirstyfrog-e2aed-default-rtdb.firebaseio.com",
  projectId: "thirstyfrog-e2aed",
  appId: "1:656084503103:web:aca5e6473fd2b920ec868a",
};

export const GAME = "wyr";
const USER_KEY = "wyr-user";
const ROOM_KEY = "wyr-room";
const NAME_RE = /^[\p{L}\p{N}][\p{L}\p{N} '’-]*$/u;
const WORDS = ["RATHER", "WOULD", "DILEMMA", "PICK", "SPLIT", "WOLF", "CHAOS", "SPICY", "PARTY", "MAYBE", "BOTH", "NEITHER", "WILD", "MESSY", "ROAST", "JUICY", "DARE", "FORK", "CHOOSE", "ORNOT"];

let app;
let auth;
let db;
let offset = 0;
let signing = null;

function boot() {
  if (app) return;
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getDatabase(app);
  onValue(ref(db, ".info/serverTimeOffset"), (snap) => {
    const v = snap.val();
    if (typeof v === "number") offset = v;
  });
}

export function now() {
  return Date.now() + offset;
}

export async function ensureAuth() {
  boot();
  if (auth.currentUser) return auth.currentUser;
  if (!signing) {
    signing = signInAnonymously(auth)
      .then((cred) => cred.user)
      .catch((err) => {
        signing = null;
        throw err;
      });
  }
  return signing;
}

export function loadUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    const user = JSON.parse(raw);
    return user?.id && user?.displayName ? user : null;
  } catch {
    return null;
  }
}

export function saveRoom(code) {
  if (code) localStorage.setItem(ROOM_KEY, code);
  else localStorage.removeItem(ROOM_KEY);
}

export function loadRoom() {
  return localStorage.getItem(ROOM_KEY);
}

export function signOutLocal() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(ROOM_KEY);
}

function nameNorm(name) {
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}

export function cleanCode(code) {
  return String(code || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 8);
}

function hashPin(pin, saltHex) {
  return bytesToHex(scrypt(utf8ToBytes(pin), hexToBytes(saltHex), { N: 16384, r: 8, p: 1, dkLen: 32 }));
}

function randomHex(bytes) {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  return bytesToHex(buf);
}

export async function login(name, pin) {
  const displayName = name.trim().replace(/\s+/g, " ");
  const norm = nameNorm(displayName);
  const secret = String(pin || "");
  if (displayName.length < 2 || displayName.length > 16) throw new Error("Use a name between 2 and 16 characters.");
  if (!NAME_RE.test(displayName)) throw new Error("Use letters, numbers, spaces, or hyphens in your name.");
  if (secret.length < 4 || secret.length > 32) throw new Error("Use a PIN or password of at least 4 characters.");
  await ensureAuth();
  const snap = await get(ref(db, "gamenight/users/" + norm));
  let user;
  if (snap.exists()) {
    const row = snap.val();
    if (hashPin(secret, row.pinSalt) !== row.pinHash) throw new Error("That PIN doesn't match this name. Try again.");
    user = { id: row.id, nameNorm: row.nameNorm, displayName: row.displayName };
  } else {
    const pinSalt = randomHex(16);
    const id = crypto.randomUUID();
    const row = {
      id,
      nameNorm: norm,
      displayName,
      pinSalt,
      pinHash: hashPin(secret, pinSalt),
      createdAt: now(),
    };
    await set(ref(db, "gamenight/users/" + norm), row);
    user = { id, nameNorm: norm, displayName };
  }
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

function roomPath(code, extra = "") {
  return GAME + "/rooms/" + code + (extra ? "/" + extra : "");
}

export async function publishLive(code, phase, players, rating) {
  try {
    await set(ref(db, "gamesLive/wyr/" + code), {
      phase,
      players,
      updatedAt: now(),
      rating: rating || "R",
    });
  } catch {
    /* hub badge is best-effort until rules are applied */
  }
}

async function freeCode() {
  const words = WORDS.slice().sort(() => Math.random() - 0.5);
  const t = now();
  for (const code of words) {
    const snap = await get(ref(db, roomPath(code, "meta")));
    if (!snap.exists()) return code;
    const meta = snap.val();
    if (meta?.phase === "over" && t - (meta.createdAt || 0) > 4 * 60 * 60 * 1000) return code;
  }
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 4; i += 1) code += alphabet[Math.floor(Math.random() * alphabet.length)];
  return code;
}

export async function createRoom(user) {
  const cred = await ensureAuth();
  const code = await freeCode();
  const t = now();
  const meta = {
    code,
    hostId: user.id,
    phase: "lobby",
    round: 0,
    totalRounds: 8,
    rating: "R",
    mode: "majority",
    timerSec: 20,
    createdAt: t,
    startedAt: null,
    roundEndsAt: null,
    revealEndsAt: null,
    order: [],
    seatOrder: [],
    roster: {},
    revealed: {},
    scores: {},
    stats: {},
  };
  await set(ref(db, roomPath(code, "meta")), meta);
  await set(ref(db, roomPath(code, "members/" + cred.uid)), user.id);
  await set(ref(db, roomPath(code, "players/" + user.id)), {
    id: user.id,
    name: user.displayName,
    uid: cred.uid,
    joinedAt: t,
  });
  await set(ref(db, roomPath(code, "presence/" + user.id)), { online: true, at: t });
  await publishLive(code, "lobby", 1, "R");
  saveRoom(code);
  return code;
}

export async function joinRoom(codeRaw, user) {
  const code = cleanCode(codeRaw);
  if (code.length < 3) throw new Error("Enter a room code (e.g. RATHER).");
  const cred = await ensureAuth();
  const metaSnap = await get(ref(db, roomPath(code, "meta")));
  if (!metaSnap.exists()) throw new Error("No Would You Rather room with code " + code + ".");
  const meta = metaSnap.val();
  const players = (await get(ref(db, roomPath(code, "players")))).val() || {};
  const already = !!players[user.id];
  if (!already) {
    if (meta.phase !== "lobby") throw new Error("That game already started.");
    if (Object.keys(players).length >= 12) throw new Error("This room is full (12 players max).");
  }
  const t = now();
  await set(ref(db, roomPath(code, "members/" + cred.uid)), user.id);
  await set(ref(db, roomPath(code, "players/" + user.id)), {
    id: user.id,
    name: user.displayName,
    uid: cred.uid,
    joinedAt: players[user.id]?.joinedAt || t,
  });
  await set(ref(db, roomPath(code, "presence/" + user.id)), { online: true, at: t });
  const count = already ? Object.keys(players).length : Object.keys(players).length + 1;
  await publishLive(code, meta.phase, count, meta.rating);
  saveRoom(code);
  return code;
}

export function watchRoom(code, user, cb) {
  boot();
  let meta = null;
  let players = {};
  let presence = {};
  const rounds = {};
  const unsubs = [];
  const roundUnsubs = {};
  let dead = false;

  const emit = () => {
    if (!dead) cb(meta ? { meta, players, presence, rounds: { ...rounds } } : null);
  };

  const clearRound = (key) => {
    if (roundUnsubs[key]) {
      roundUnsubs[key]();
      delete roundUnsubs[key];
    }
  };

  const watchRound = () => {
    if (!meta || meta.phase === "lobby") return;
    const total = meta.totalRounds === 0 ? Math.max(meta.round || 1, 1) + 8 : meta.totalRounds;
    for (let n = 1; n <= Math.max(total, meta.round || 1); n += 1) {
      const key = "r" + n;
      const revealed = !!(meta.revealed && meta.revealed[key]) || meta.phase === "over";
      if (revealed) {
        if (!roundUnsubs[key + ":all"]) {
          roundUnsubs[key + ":all"] = onValue(ref(db, roomPath(code, "rounds/" + key)), (snap) => {
            rounds[key] = snap.val() || {};
            emit();
          });
        }
      } else if (n === meta.round && (meta.phase === "pick" || meta.phase === "reveal")) {
        if (!roundUnsubs[key + ":mine"]) {
          roundUnsubs[key + ":mine"] = onValue(ref(db, roomPath(code, "rounds/" + key + "/picks/" + user.id)), (snap) => {
            const cur = rounds[key] || {};
            const picks = { ...(cur.picks || {}) };
            const val = snap.val();
            if (val === "A" || val === "B") picks[user.id] = val;
            rounds[key] = { ...cur, picks };
            emit();
          });
        }
        if (!roundUnsubs[key + ":locked"]) {
          roundUnsubs[key + ":locked"] = onValue(ref(db, roomPath(code, "rounds/" + key + "/locked")), (snap) => {
            const cur = rounds[key] || {};
            rounds[key] = { ...cur, locked: snap.val() || {} };
            emit();
          });
        }
      }
    }
  };

  unsubs.push(
    onValue(ref(db, roomPath(code, "meta")), (snap) => {
      meta = snap.exists() ? snap.val() : null;
      if (!meta) {
        emit();
        return;
      }
      if (meta.phase === "lobby") {
        for (const k of Object.keys(roundUnsubs)) clearRound(k);
        for (const k of Object.keys(rounds)) delete rounds[k];
      }
      watchRound();
      emit();
    })
  );
  unsubs.push(
    onValue(ref(db, roomPath(code, "players")), (snap) => {
      players = snap.val() || {};
      emit();
    })
  );
  unsubs.push(
    onValue(ref(db, roomPath(code, "presence")), (snap) => {
      presence = snap.val() || {};
      emit();
    })
  );

  return () => {
    dead = true;
    unsubs.forEach((fn) => fn());
    Object.keys(roundUnsubs).forEach(clearRound);
  };
}

export async function patchMeta(code, patch) {
  await update(ref(db, roomPath(code, "meta")), patch);
}

export async function startGame(code, meta, players, promptCount) {
  const list = Object.values(players).sort((a, b) => a.joinedAt - b.joinedAt || a.name.localeCompare(b.name));
  if (list.length < 2) throw new Error("Need at least 2 players to start.");
  const total = meta.totalRounds === 0 ? 0 : [8, 12, 16].includes(meta.totalRounds) ? meta.totalRounds : 8;
  const need = total === 0 ? promptCount : Math.min(total, promptCount);
  const order = [];
  const pool = Array.from({ length: promptCount }, (_, i) => i);
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  order.push(...pool.slice(0, Math.max(need, 1)));
  if (total === 0) {
    while (order.length < promptCount) order.push(pool[order.length % pool.length]);
  }
  const seatOrder = list.map((p) => p.id);
  const roster = {};
  const scores = {};
  const stats = {};
  for (const p of list) {
    roster[p.id] = { name: p.name, joinedAt: p.joinedAt };
    scores[p.id] = 0;
    stats[p.id] = { loneWolves: 0, crowdFollows: 0, speedBonuses: 0, chaos: 0, correctGuesses: 0 };
  }
  const t = now();
  await set(ref(db, roomPath(code, "rounds")), null);
  await update(ref(db, roomPath(code, "meta")), {
    phase: "pick",
    round: 1,
    totalRounds: total,
    order,
    seatOrder,
    roster,
    revealed: {},
    scores,
    stats,
    startedAt: t,
    roundEndsAt: t + (meta.timerSec || 20) * 1000,
    revealEndsAt: null,
  });
  await publishLive(code, "pick", list.length, meta.rating);
}

export async function lockPick(code, round, playerId, choice) {
  const key = "r" + round;
  const t = now();
  await set(ref(db, roomPath(code, "rounds/" + key + "/picks/" + playerId)), choice);
  await set(ref(db, roomPath(code, "rounds/" + key + "/times/" + playerId)), t);
  await set(ref(db, roomPath(code, "rounds/" + key + "/locked/" + playerId)), true);
}

export async function beginReveal(code, round) {
  const key = "r" + round;
  const t = now();
  await runTransaction(ref(db, roomPath(code, "meta")), (meta) => {
    if (!meta || meta.phase !== "pick" || meta.round !== round) return meta;
    return {
      ...meta,
      phase: "reveal",
      revealed: { ...(meta.revealed || {}), [key]: true },
      revealEndsAt: t + 9000,
    };
  });
}

export async function finalizeReveal(code, round, payload) {
  await runTransaction(ref(db, roomPath(code, "meta")), (meta) => {
    if (!meta || meta.phase !== "reveal" || meta.round !== round) return meta;
    if (meta.lastResult && meta.lastResult.round === round) return meta;
    return {
      ...meta,
      scores: payload.scores,
      stats: payload.stats,
      lastResult: payload.lastResult,
    };
  });
}

export async function writeRoundPublic(code, round, data) {
  await update(ref(db, roomPath(code, "rounds/r" + round)), data);
}

export async function advanceRound(code, meta, playerCount) {
  const t = now();
  const endless = !meta.totalRounds;
  const last = !endless && meta.round >= meta.totalRounds;
  if (last) {
    await update(ref(db, roomPath(code, "meta")), { phase: "over", revealEndsAt: null });
    await publishLive(code, "over", playerCount, meta.rating);
    return;
  }
  const nextRound = meta.round + 1;
  let order = meta.order || [];
  if (endless && nextRound > order.length) {
    order = order.concat(order);
  }
  await update(ref(db, roomPath(code, "meta")), {
    phase: "pick",
    round: nextRound,
    order,
    roundEndsAt: t + (meta.timerSec || 20) * 1000,
    revealEndsAt: null,
  });
  await publishLive(code, "pick", playerCount, meta.rating);
}

export async function endGame(code, rating, playerCount) {
  await update(ref(db, roomPath(code, "meta")), { phase: "over", revealEndsAt: null });
  await publishLive(code, "over", playerCount, rating);
}

export async function backToLobby(code, rating, playerCount) {
  await set(ref(db, roomPath(code, "rounds")), null);
  await update(ref(db, roomPath(code, "meta")), {
    phase: "lobby",
    round: 0,
    revealed: {},
    order: [],
    roundEndsAt: null,
    revealEndsAt: null,
    lastResult: null,
  });
  await publishLive(code, "lobby", playerCount, rating);
}

export async function readRound(code, round) {
  const snap = await get(ref(db, roomPath(code, "rounds/r" + round)));
  return snap.val() || {};
}
