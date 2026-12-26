// =========================================================================
// IMPOSTOR — PWA Logic v2
// Dica específica da palavra + Votação secreta + Quadro de pontuação
// =========================================================================

const WORD_BANK = window.WORD_BANK || {};

const STORAGE_KEY = "impostor_pwa_state_v3";
const MIN_PLAYERS = 3;
const MAX_PLAYERS = 15;

const state = {
  players: ["Ana", "Bruno", "Carla", "Diego", "Elena"],
  impostorCount: 1,
  hintMode: "word", // "word" | "category" | "none"
  voteMode: "secret", // "secret" | "open"
  impostorsKnowEachOther: true,
  allowBonusGuess: true,
  bonusPoints: 2,
  timerDuration: 300,
  selectedCategories: Object.keys(WORD_BANK),
  customCategoryName: "",
  customWordsRaw: "",
  soundEnabled: true,
  theme: "auto",
  installDismissed: false,

  screen: "setup",
  usedWordKeys: [],
  usedStarters: [],
  lastStarterName: "",
  round: null,
  scores: { crew: 0, impostors: 0 },
  // { [name]: { total, hits, impWins, bonuses } }
  playerStats: {}
};

let timerInterval = null;
let audioCtx = null;
let deferredInstallPrompt = null;
let resetConfirmTimer = null;

// =========================================================================
// PERSISTÊNCIA
// =========================================================================
function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("impostor_pwa_state_v2");
    if (!raw) return;
    const p = JSON.parse(raw);
    if (Array.isArray(p.players) && p.players.length >= MIN_PLAYERS && p.players.length <= MAX_PLAYERS) {
      state.players = p.players.map((x) => String(x));
    }
    if (typeof p.impostorCount === "number") {
      state.impostorCount = clampImpostors(p.impostorCount, state.players.length);
    }
    if (["word", "category", "none"].includes(p.hintMode)) {
      state.hintMode = p.hintMode;
    } else if (typeof p.showCategoryHint === "boolean") {
      state.hintMode = p.showCategoryHint ? "word" : "none";
    }
    if (["secret", "open"].includes(p.voteMode)) state.voteMode = p.voteMode;
    if (typeof p.impostorsKnowEachOther === "boolean") state.impostorsKnowEachOther = p.impostorsKnowEachOther;
    if (typeof p.allowBonusGuess === "boolean") state.allowBonusGuess = p.allowBonusGuess;
    if ([1, 2, 3].includes(p.bonusPoints)) state.bonusPoints = p.bonusPoints;
    if (typeof p.timerDuration === "number") state.timerDuration = p.timerDuration;
    if (Array.isArray(p.selectedCategories)) {
      const valid = p.selectedCategories.filter((k) => Boolean(WORD_BANK[k]));
      if (valid.length > 0) state.selectedCategories = valid;
    }
    if (typeof p.customCategoryName === "string") state.customCategoryName = p.customCategoryName;
    if (typeof p.customWordsRaw === "string") state.customWordsRaw = p.customWordsRaw;
    if (typeof p.soundEnabled === "boolean") state.soundEnabled = p.soundEnabled;
    if (["auto", "light", "dark"].includes(p.theme)) state.theme = p.theme;
    if (Array.isArray(p.usedStarters)) state.usedStarters = p.usedStarters.map(String);
    if (typeof p.lastStarterName === "string") state.lastStarterName = p.lastStarterName;
    if (p.scores && typeof p.scores.crew === "number" && typeof p.scores.impostors === "number") {
      state.scores = p.scores;
    }
    if (p.playerStats && typeof p.playerStats === "object") {
      state.playerStats = p.playerStats;
    } else if (p.playerScores && typeof p.playerScores === "object") {
      // Migração suave do formato v2
      for (const [k, v] of Object.entries(p.playerScores)) {
        if (typeof v === "number" && v > 0) {
          state.playerStats[k] = { total: v, hits: 0, impWins: 0, bonuses: 0 };
        }
      }
    }
  } catch {
    // Sem acesso a localStorage
  }
}

function savePersisted() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      players: state.players,
      impostorCount: state.impostorCount,
      hintMode: state.hintMode,
      voteMode: state.voteMode,
      impostorsKnowEachOther: state.impostorsKnowEachOther,
      allowBonusGuess: state.allowBonusGuess,
      bonusPoints: state.bonusPoints,
      timerDuration: state.timerDuration,
      selectedCategories: state.selectedCategories,
      customCategoryName: state.customCategoryName,
      customWordsRaw: state.customWordsRaw,
      soundEnabled: state.soundEnabled,
      theme: state.theme,
      usedStarters: state.usedStarters,
      lastStarterName: state.lastStarterName,
      scores: state.scores,
      playerStats: state.playerStats
    }));
  } catch {
    // Ignora
  }
}

// =========================================================================
// TEMA
// =========================================================================
function isDarkActive() {
  if (state.theme === "dark") return true;
  if (state.theme === "light") return false;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyTheme() {
  if (state.theme === "auto") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", state.theme);
  }
  const dark = isDarkActive();
  document.getElementById("icon-sun").classList.toggle("hidden", !dark);
  document.getElementById("icon-moon").classList.toggle("hidden", dark);
  const meta = document.getElementById("meta-theme-color");
  if (meta) meta.setAttribute("content", dark ? "#0e1015" : "#f6f6f8");
}

// =========================================================================
// ÁUDIO (Web Audio API)
// =========================================================================
function playTone(freq, duration = 0.09, type = "sine", volume = 0.08, delay = 0) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, audioCtx.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + duration + 0.02);
  } catch {
    // Ignora
  }
}

const sfx = {
  tap: () => playTone(520, 0.055, "triangle", 0.05),
  vote: () => {
    playTone(480, 0.07, "triangle", 0.06, 0);
    playTone(620, 0.09, "triangle", 0.06, 0.05);
  },
  flipCrew: () => {
    playTone(440, 0.1, "sine", 0.07, 0);
    playTone(660, 0.16, "sine", 0.07, 0.07);
  },
  flipImpostor: () => {
    playTone(230, 0.16, "sawtooth", 0.045, 0);
    playTone(196, 0.24, "triangle", 0.065, 0.1);
  },
  hide: () => playTone(360, 0.06, "triangle", 0.045),
  tick: () => playTone(880, 0.05, "sine", 0.05),
  alarm: () => {
    playTone(580, 0.16, "triangle", 0.09, 0);
    playTone(440, 0.22, "triangle", 0.09, 0.18);
    playTone(580, 0.24, "triangle", 0.09, 0.4);
  },
  win: () => {
    playTone(523.25, 0.12, "triangle", 0.07, 0);
    playTone(659.25, 0.12, "triangle", 0.07, 0.09);
    playTone(783.99, 0.28, "triangle", 0.08, 0.18);
  },
  bonus: () => {
    playTone(587.33, 0.1, "triangle", 0.08, 0);
    playTone(783.99, 0.1, "triangle", 0.08, 0.08);
    playTone(1046.5, 0.28, "triangle", 0.09, 0.16);
  },
  lose: () => {
    playTone(311.13, 0.16, "triangle", 0.07, 0);
    playTone(277.18, 0.16, "triangle", 0.07, 0.14);
    playTone(233.08, 0.3, "triangle", 0.075, 0.28);
  },
  suspense: () => {
    playTone(220, 0.18, "triangle", 0.06, 0);
    playTone(261.63, 0.18, "triangle", 0.065, 0.16);
    playTone(329.63, 0.28, "triangle", 0.075, 0.32);
  }
};

// =========================================================================
// HELPERS
// =========================================================================
function maxImpostorsFor(count) {
  return Math.max(1, Math.floor((count - 1) / 2));
}

function clampImpostors(val, playerCount) {
  return Math.min(Math.max(1, val), maxImpostorsFor(playerCount));
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalizeWord(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[-_]/g, " ")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseCustomEntries() {
  const catLabel = state.customCategoryName.trim() || "Personalizada";
  return state.customWordsRaw
    .split(/[,;\n]+/)
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0)
    .map((entry) => {
      const parts = entry.split("|");
      const word = parts[0].trim();
      const hint = parts.length > 1 ? parts.slice(1).join("|").trim() : "";
      return { word, hint, categoryLabel: catLabel };
    })
    .filter((item) => item.word.length > 0);
}

function getActiveWordPool() {
  const pool = [];
  for (const catKey of state.selectedCategories) {
    const cat = WORD_BANK[catKey];
    if (!cat) continue;
    for (const [word, hint] of cat.items) {
      pool.push({
        key: `${catKey}:${word}`,
        word,
        hint,
        categoryLabel: cat.label
      });
    }
  }
  const customEntries = parseCustomEntries();
  for (const item of customEntries) {
    pool.push({
      key: `custom:${item.word}`,
      word: item.word,
      hint: item.hint || `Tema: ${item.categoryLabel}`,
      categoryLabel: item.categoryLabel
    });
  }
  return pool;
}

function pickNextWord(pool) {
  let available = pool.filter((item) => !state.usedWordKeys.includes(item.key));
  if (available.length === 0) {
    state.usedWordKeys = [];
    available = pool;
  }
  const chosen = available[Math.floor(Math.random() * available.length)];
  state.usedWordKeys.push(chosen.key);
  return chosen;
}

function pickNextStarter(namedPlayers) {
  // Mantém apenas nomes que ainda existem no grupo atual
  const activeSet = new Set(namedPlayers);
  state.usedStarters = state.usedStarters.filter((name) => activeSet.has(name));

  let available = namedPlayers
    .map((name, idx) => ({ name, idx }))
    .filter((item) => !state.usedStarters.includes(item.name));

  // Quando todos já foram sorteados, reinicia o ciclo (evitando repetir o último imediato)
  if (available.length === 0) {
    state.usedStarters = [];
    available = namedPlayers.map((name, idx) => ({ name, idx }));
    if (namedPlayers.length >= 2 && state.lastStarterName) {
      const withoutLast = available.filter((item) => item.name !== state.lastStarterName);
      if (withoutLast.length > 0) available = withoutLast;
    }
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  state.usedStarters.push(chosen.name);
  state.lastStarterName = chosen.name;
  savePersisted();
  return chosen.idx;
}

function updateStarterCycleBadge(totalPlayers) {
  const badge = document.getElementById("starter-cycle-badge");
  if (!badge) return;
  const count = Math.min(state.usedStarters.length, totalPlayers);
  badge.textContent = count === totalPlayers
    ? `Ciclo completo (${count}/${totalPlayers}) · próximo reinicia`
    : `Sorteado ${count} de ${totalPlayers} neste ciclo`;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function formatListPt(names) {
  if (names.length <= 1) return names[0] || "";
  if (names.length === 2) return `${names[0]} e ${names[1]}`;
  return `${names.slice(0, -1).join(", ")} e ${names[names.length - 1]}`;
}

function getDisplayPlayerName(raw, index) {
  const trimmed = (raw || "").trim();
  return trimmed || `Jogador ${index + 1}`;
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function ensureStat(name) {
  if (!state.playerStats[name]) {
    state.playerStats[name] = { total: 0, hits: 0, impWins: 0, bonuses: 0 };
  }
  return state.playerStats[name];
}

function formatPts(n) {
  return `${n} ${n === 1 ? "pt" : "pts"}`;
}

// =========================================================================
// NAVEGAÇÃO
// =========================================================================
const screens = {
  setup: document.getElementById("screen-setup"),
  reveal: document.getElementById("screen-reveal"),
  play: document.getElementById("screen-play"),
  voteSecret: document.getElementById("screen-vote-secret"),
  preReveal: document.getElementById("screen-pre-reveal"),
  guess: document.getElementById("screen-guess"),
  result: document.getElementById("screen-result")
};

function showScreen(name) {
  if (name !== "play") stopTimer();
  state.screen = name;
  Object.entries(screens).forEach(([k, el]) => {
    el.classList.toggle("active", k === name);
  });

  const btnHome = document.getElementById("btn-home");
  const subtitle = document.getElementById("header-subtitle");
  if (name === "setup") {
    btnHome.classList.add("hidden");
    subtitle.textContent = "Jogo de palavras em grupo";
    renderSetupScorePreview();
  } else {
    btnHome.classList.remove("hidden");
    if (name === "reveal") subtitle.textContent = "Distribuindo cartas em segredo";
    if (name === "play") subtitle.textContent = "Discussão em andamento";
    if (name === "voteSecret") subtitle.textContent = "Votação secreta";
    if (name === "preReveal") subtitle.textContent = "Aguardando revelação";
    if (name === "guess") subtitle.textContent = "Chance extra do impostor";
    if (name === "result") subtitle.textContent = "Resultado e pontuação";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================================
// TELA 1: CONFIGURAÇÃO
// =========================================================================
const playerListEl = document.getElementById("player-list");
const playerCountDisplay = document.getElementById("player-count-display");
const impostorCountDisplay = document.getElementById("impostor-count-display");
const impostorHintText = document.getElementById("impostor-hint-text");
const btnPlayersMinus = document.getElementById("btn-players-minus");
const btnPlayersPlus = document.getElementById("btn-players-plus");
const btnImpostorsMinus = document.getElementById("btn-impostors-minus");
const btnImpostorsPlus = document.getElementById("btn-impostors-plus");
const btnAddPlayerInline = document.getElementById("btn-add-player-inline");
const rowImpostorsKnow = document.getElementById("row-impostors-know");
const rowBonusPoints = document.getElementById("row-bonus-points");
const categoryGridEl = document.getElementById("category-grid");
const wordPoolCountEl = document.getElementById("word-pool-count");
const btnToggleAllCats = document.getElementById("btn-toggle-all-cats");
const customCountBadge = document.getElementById("custom-count-badge");
const setupErrorEl = document.getElementById("setup-error");

function renderPlayers() {
  playerListEl.innerHTML = "";
  state.players.forEach((name, idx) => {
    const row = document.createElement("div");
    row.className = "player-row";

    const badge = document.createElement("span");
    badge.className = "player-index tabular-nums";
    badge.textContent = String(idx + 1);

    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 24;
    input.value = name;
    input.placeholder = `Jogador ${idx + 1}`;
    input.className = "text-input";
    input.setAttribute("aria-label", `Nome do jogador ${idx + 1}`);
    input.addEventListener("input", (e) => {
      state.players[idx] = e.target.value;
      savePersisted();
    });

    row.appendChild(badge);
    row.appendChild(input);

    if (state.players.length > MIN_PLAYERS) {
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.setAttribute("aria-label", `Remover jogador ${idx + 1}`);
      removeBtn.textContent = "✕";
      removeBtn.addEventListener("click", () => {
        sfx.tap();
        state.players.splice(idx, 1);
        state.impostorCount = clampImpostors(state.impostorCount, state.players.length);
        savePersisted();
        renderSetupControls();
      });
      row.appendChild(removeBtn);
    }

    playerListEl.appendChild(row);
  });

  btnAddPlayerInline.classList.toggle("hidden", state.players.length >= MAX_PLAYERS);
}

function renderCounts() {
  const n = state.players.length;
  const maxImp = maxImpostorsFor(n);
  state.impostorCount = clampImpostors(state.impostorCount, n);

  playerCountDisplay.textContent = String(n);
  impostorCountDisplay.textContent = String(state.impostorCount);
  impostorHintText.textContent = maxImp === 1
    ? `Máx. 1 impostor para ${n} jogadores`
    : `Máx. ${maxImp} impostores para ${n} jogadores`;

  btnPlayersMinus.disabled = n <= MIN_PLAYERS;
  btnPlayersPlus.disabled = n >= MAX_PLAYERS;
  btnImpostorsMinus.disabled = state.impostorCount <= 1;
  btnImpostorsPlus.disabled = state.impostorCount >= maxImp;

  rowImpostorsKnow.classList.toggle("hidden", state.impostorCount < 2);
  rowBonusPoints.classList.toggle("hidden", !state.allowBonusGuess);

  document.getElementById("toggle-impostors-know").checked = state.impostorsKnowEachOther;
  document.getElementById("toggle-bonus-guess").checked = state.allowBonusGuess;

  document.querySelectorAll(".hint-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.hint === state.hintMode);
  });
  const hintDescMap = {
    word: "Mostra uma única palavra-dica ligada ao tema",
    category: "Mostra apenas a categoria da palavra",
    none: "Modo difícil: impostor não recebe dica"
  };
  document.getElementById("hint-mode-desc").textContent = hintDescMap[state.hintMode];

  document.querySelectorAll(".vote-mode-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.vote === state.voteMode);
  });
  document.getElementById("vote-mode-desc").textContent = state.voteMode === "secret"
    ? "Cada pessoa vota sem ninguém ver"
    : "O grupo acusa junto em uma única tela";

  document.querySelectorAll(".bonus-pill").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.bonus) === state.bonusPoints);
  });

  document.querySelectorAll(".timer-pill").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.time) === state.timerDuration);
  });
}

function renderCategories() {
  const allKeys = Object.keys(WORD_BANK);
  categoryGridEl.innerHTML = "";
  allKeys.forEach((key) => {
    const cat = WORD_BANK[key];
    const selected = state.selectedCategories.includes(key);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = selected ? "cat-btn selected" : "cat-btn";

    const title = document.createElement("span");
    title.className = "cat-btn-name";
    title.textContent = cat.label;

    const sub = document.createElement("span");
    sub.className = "cat-btn-count tabular-nums";
    sub.textContent = `${cat.items.length} palavras`;

    btn.appendChild(title);
    btn.appendChild(sub);

    btn.addEventListener("click", () => {
      sfx.tap();
      const idx = state.selectedCategories.indexOf(key);
      if (idx >= 0) state.selectedCategories.splice(idx, 1);
      else state.selectedCategories.push(key);
      savePersisted();
      renderCategories();
    });

    categoryGridEl.appendChild(btn);
  });

  const customWords = parseCustomEntries();
  if (customWords.length > 0) {
    customCountBadge.classList.remove("hidden");
    customCountBadge.textContent = `${customWords.length} ${customWords.length === 1 ? "palavra" : "palavras"}`;
  } else {
    customCountBadge.classList.add("hidden");
  }

  const pool = getActiveWordPool();
  const allSelected = state.selectedCategories.length === allKeys.length;
  btnToggleAllCats.textContent = allSelected ? "Desmarcar todas" : "Marcar todas";
  wordPoolCountEl.textContent = pool.length === 0
    ? "Nenhuma palavra disponível"
    : `${pool.length} palavras com dicas ativas`;

  if (pool.length > 0) setupErrorEl.classList.add("hidden");
}

function buildRankingRows(container) {
  const entries = Object.entries(state.playerStats)
    .filter(([, s]) => s && s.total > 0)
    .sort((a, b) => b[1].total - a[1].total || b[1].hits - a[1].hits || a[0].localeCompare(b[0], "pt-BR"));

  container.innerHTML = "";
  entries.forEach(([name, stats], idx) => {
    const row = document.createElement("div");
    row.className = "rank-row";

    const left = document.createElement("div");
    left.className = "inline-flex-row";

    const pos = document.createElement("span");
    pos.className = idx === 0 ? "rank-pos gold tabular-nums" : "rank-pos tabular-nums";
    pos.textContent = String(idx + 1);

    const textWrap = document.createElement("div");
    textWrap.style.minWidth = "0";

    const nm = document.createElement("span");
    nm.className = "truncate";
    nm.style.display = "block";
    nm.style.fontWeight = "700";
    nm.textContent = name;

    const details = [];
    if (stats.hits > 0) details.push(`${stats.hits} ${stats.hits === 1 ? "acerto" : "acertos"}`);
    if (stats.impWins > 0) details.push(`${stats.impWins}x escapou`);
    if (stats.bonuses > 0) details.push(`${stats.bonuses}x palavra`);

    textWrap.appendChild(nm);
    if (details.length > 0) {
      const meta = document.createElement("span");
      meta.className = "rank-meta";
      meta.textContent = details.join(" · ");
      textWrap.appendChild(meta);
    }

    left.appendChild(pos);
    left.appendChild(textWrap);

    const val = document.createElement("span");
    val.className = "rank-pts tabular-nums";
    val.textContent = formatPts(stats.total);

    row.appendChild(left);
    row.appendChild(val);
    container.appendChild(row);
  });

  return entries.length;
}

function renderSetupScorePreview() {
  const wrap = document.getElementById("setup-score-preview");
  const list = document.getElementById("setup-ranking-list");
  const count = buildRankingRows(list);
  wrap.classList.toggle("hidden", count === 0);
}

function renderSetupControls() {
  renderPlayers();
  renderCounts();
  renderCategories();
  renderSetupScorePreview();
}

function renderSoundIcon() {
  document.getElementById("icon-sound-on").classList.toggle("hidden", !state.soundEnabled);
  document.getElementById("icon-sound-off").classList.toggle("hidden", state.soundEnabled);
}

// Eventos setup
btnPlayersMinus.addEventListener("click", () => {
  if (state.players.length <= MIN_PLAYERS) return;
  sfx.tap();
  state.players.pop();
  state.impostorCount = clampImpostors(state.impostorCount, state.players.length);
  savePersisted();
  renderSetupControls();
});

function addPlayer() {
  if (state.players.length >= MAX_PLAYERS) return;
  sfx.tap();
  state.players.push("");
  savePersisted();
  renderSetupControls();
  const inputs = playerListEl.querySelectorAll("input");
  if (inputs.length > 0) inputs[inputs.length - 1].focus();
}

btnPlayersPlus.addEventListener("click", addPlayer);
btnAddPlayerInline.addEventListener("click", addPlayer);

btnImpostorsMinus.addEventListener("click", () => {
  if (state.impostorCount <= 1) return;
  sfx.tap();
  state.impostorCount -= 1;
  savePersisted();
  renderCounts();
});

btnImpostorsPlus.addEventListener("click", () => {
  const maxImp = maxImpostorsFor(state.players.length);
  if (state.impostorCount >= maxImp) return;
  sfx.tap();
  state.impostorCount += 1;
  savePersisted();
  renderCounts();
});

document.querySelectorAll(".hint-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    sfx.tap();
    state.hintMode = btn.dataset.hint;
    savePersisted();
    renderCounts();
  });
});

document.querySelectorAll(".vote-mode-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    sfx.tap();
    state.voteMode = btn.dataset.vote;
    savePersisted();
    renderCounts();
  });
});

document.getElementById("toggle-impostors-know").addEventListener("change", (e) => {
  sfx.tap();
  state.impostorsKnowEachOther = e.target.checked;
  savePersisted();
});

document.getElementById("toggle-bonus-guess").addEventListener("change", (e) => {
  sfx.tap();
  state.allowBonusGuess = e.target.checked;
  savePersisted();
  renderCounts();
});

document.querySelectorAll(".bonus-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    sfx.tap();
    state.bonusPoints = Number(btn.dataset.bonus);
    savePersisted();
    renderCounts();
  });
});

document.querySelectorAll(".timer-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    sfx.tap();
    state.timerDuration = Number(btn.dataset.time);
    savePersisted();
    renderCounts();
  });
});

btnToggleAllCats.addEventListener("click", () => {
  sfx.tap();
  const allKeys = Object.keys(WORD_BANK);
  state.selectedCategories = state.selectedCategories.length === allKeys.length ? [] : allKeys;
  savePersisted();
  renderCategories();
});

document.getElementById("btn-custom-toggle").addEventListener("click", () => {
  sfx.tap();
  document.getElementById("custom-words-panel").classList.toggle("hidden");
});

document.getElementById("custom-category-name").addEventListener("input", (e) => {
  state.customCategoryName = e.target.value;
  savePersisted();
});

document.getElementById("custom-words-input").addEventListener("input", (e) => {
  state.customWordsRaw = e.target.value;
  savePersisted();
  renderCategories();
});

// =========================================================================
// TELA 2: PASSAR O CELULAR / REVELAÇÃO
// =========================================================================
const roleCardInner = document.getElementById("role-card-inner");
const roleCardBack = document.getElementById("role-card-back");
const btnNextPlayer = document.getElementById("btn-next-player");

function startRound() {
  const pool = getActiveWordPool();
  if (pool.length === 0) {
    setupErrorEl.textContent = "Selecione pelo menos uma categoria ou adicione palavras personalizadas.";
    setupErrorEl.classList.remove("hidden");
    return;
  }

  setupErrorEl.classList.add("hidden");
  const chosen = pickNextWord(pool);
  const namedPlayers = state.players.map((p, idx) => getDisplayPlayerName(p, idx));
  const indices = shuffle(namedPlayers.map((_, i) => i));
  const impostorSet = new Set(indices.slice(0, state.impostorCount));

  state.round = {
    word: chosen.word,
    hint: chosen.hint,
    categoryLabel: chosen.categoryLabel,
    hintMode: state.hintMode,
    voteMode: state.voteMode,
    bonusValue: state.bonusPoints,
    players: namedPlayers.map((name, i) => ({
      name,
      isImpostor: impostorSet.has(i)
    })),
    revealIndex: 0,
    cardFlipped: false,
    hasSeenCard: false,
    starterIndex: pickNextStarter(namedPlayers),

    // Votação aberta
    selectedVotes: new Set(),

    // Votação secreta: { [voterIdx]: [targetIdx, ...] }
    secretVoterIndex: 0,
    secretBallotSelection: new Set(),
    secretVotes: {},
    voteCounts: [],
    topVotedIndices: [],
    votesDone: false,

    // Cronômetro
    remainingSeconds: state.timerDuration,
    elapsedSeconds: 0,
    timerRunning: true,
    alarmPlayed: false,

    // Pontuação & resultado (idempotente)
    outcome: null, // "crew" | "partial" | "escaped" | "skipped"
    guessAttempted: false,
    guessText: "",
    guessCorrect: false,
    baseScored: false,
    bonusScored: false,
    // [{ votePts, impPts, bonusPts, reasons: [] }]
    roundBreakdown: namedPlayers.map(() => ({ votePts: 0, impPts: 0, bonusPts: 0, reasons: [] }))
  };

  sfx.tap();
  renderRevealStep(true);
  showScreen("reveal");
}

document.getElementById("btn-start-game").addEventListener("click", startRound);

function renderRevealStep(instantReset = false) {
  const r = state.round;
  if (!r) return;

  const idx = r.revealIndex;
  const total = r.players.length;
  const currentPlayer = r.players[idx];

  if (instantReset) {
    roleCardInner.classList.add("instant");
    roleCardInner.classList.remove("flipped");
    void roleCardInner.offsetWidth;
    roleCardInner.classList.remove("instant");
  } else {
    roleCardInner.classList.remove("flipped");
  }
  r.cardFlipped = false;
  r.hasSeenCard = false;
  document.getElementById("role-card-scene").classList.remove("holding");

  const dotsEl = document.getElementById("reveal-dots");
  dotsEl.innerHTML = "";
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("span");
    dot.className = i < idx ? "dot done" : i === idx ? "dot active" : "dot";
    dotsEl.appendChild(dot);
  }

  document.getElementById("reveal-progress-label").textContent = `Jogador ${idx + 1} de ${total}`;
  document.getElementById("reveal-player-name").textContent = currentPlayer.name;

  const badge = document.getElementById("role-badge");
  const iconWrap = document.getElementById("role-icon-wrap");
  const catLabel = document.getElementById("role-category-label");
  const mainText = document.getElementById("role-main-text");
  const hintBox = document.getElementById("role-hint-box");
  const hintBoxLabel = document.getElementById("role-hint-box-label");
  const hintBoxText = document.getElementById("role-hint-box-text");
  const subText = document.getElementById("role-sub-text");
  const partnersBox = document.getElementById("role-partners-box");

  if (currentPlayer.isImpostor) {
    roleCardBack.className = "card-face card-back tint-error";
    badge.className = "role-badge error";
    badge.textContent = "Você é o Impostor";
    iconWrap.innerHTML = `<svg class="text-error" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.75"/><path d="M4 4l16 16"/></svg>`;
    mainText.textContent = "Finja que sabe!";
    mainText.className = "role-word error";
    mainText.style.fontSize = "26px";

    if (r.hintMode === "word") {
      catLabel.textContent = "";
      hintBox.classList.remove("hidden");
      hintBoxLabel.textContent = "Dica do que falar";
      hintBoxText.textContent = r.hint;
      subText.textContent = "Use a dica e ouça as pistas dos outros para disfarçar!";
    } else if (r.hintMode === "category") {
      catLabel.textContent = "";
      hintBox.classList.remove("hidden");
      hintBoxLabel.textContent = "Dica (categoria)";
      hintBoxText.textContent = r.categoryLabel;
      subText.textContent = "Você não sabe a palavra secreta. Tente descobrir e disfarçar!";
    } else {
      catLabel.textContent = "Sem dica nesta rodada";
      hintBox.classList.add("hidden");
      subText.textContent = "Preste atenção no que os outros falarem e improvise!";
    }

    const partners = r.players.filter((p, pIdx) => p.isImpostor && pIdx !== idx).map((p) => p.name);
    if (state.impostorsKnowEachOther && partners.length > 0) {
      partnersBox.classList.remove("hidden");
      document.getElementById("role-partners-label").textContent =
        partners.length === 1 ? "Seu parceiro impostor" : "Seus parceiros impostores";
      document.getElementById("role-partners-names").textContent = partners.join(", ");
    } else {
      partnersBox.classList.add("hidden");
    }
  } else {
    roleCardBack.className = "card-face card-back tint-success";
    badge.className = "role-badge success";
    badge.textContent = "Você sabe a palavra";
    iconWrap.innerHTML = `<svg class="text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    catLabel.textContent = `Categoria: ${r.categoryLabel}`;
    mainText.textContent = r.word;
    mainText.className = "role-word";
    mainText.style.fontSize = "32px";
    hintBox.classList.add("hidden");
    subText.textContent = "Dê uma pista sutil para provar que sabe, sem entregar a palavra ao impostor!";
    partnersBox.classList.add("hidden");
  }

  btnNextPlayer.disabled = true;
  btnNextPlayer.textContent = idx + 1 < total
    ? `Passar para ${r.players[idx + 1].name}`
    : "Começar discussão";
  document.getElementById("reveal-footer-tip").textContent = "Mantenha o dedo pressionado na carta para ver seu papel";
}

const roleCardScene = document.getElementById("role-card-scene");
const flipTriggerEl = document.getElementById("btn-flip-open");

function setCardHeld(isHeld, instant = false) {
  const r = state.round;
  if (!r || state.screen !== "reveal") return;

  if (isHeld) {
    if (r.cardFlipped) return;
    r.cardFlipped = true;
    r.hasSeenCard = true;
    roleCardScene.classList.add("holding");
    roleCardInner.classList.add("flipped");
    if (r.players[r.revealIndex].isImpostor) sfx.flipImpostor();
    else sfx.flipCrew();
    document.getElementById("reveal-footer-tip").textContent = "Solte o dedo quando terminar de ler";
  } else {
    if (!r.cardFlipped && !instant) return;
    r.cardFlipped = false;
    roleCardScene.classList.remove("holding");
    if (instant) {
      roleCardInner.classList.add("instant");
      roleCardInner.classList.remove("flipped");
      void roleCardInner.offsetWidth;
      roleCardInner.classList.remove("instant");
    } else {
      roleCardInner.classList.remove("flipped");
      sfx.hide();
    }
    if (r.hasSeenCard) {
      btnNextPlayer.disabled = false;
      document.getElementById("reveal-footer-tip").textContent = "Pronto! Segure de novo se quiser rever, ou passe adiante";
    }
  }
}

roleCardScene.addEventListener("contextmenu", (e) => e.preventDefault());

roleCardScene.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  e.preventDefault();
  setCardHeld(true);
});

window.addEventListener("pointerup", () => setCardHeld(false));
window.addEventListener("pointercancel", () => setCardHeld(false));
window.addEventListener("blur", () => setCardHeld(false, true));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) setCardHeld(false, true);
});

flipTriggerEl.addEventListener("keydown", (e) => {
  if ((e.key === " " || e.key === "Enter") && !e.repeat) {
    e.preventDefault();
    setCardHeld(true);
  }
});

flipTriggerEl.addEventListener("keyup", (e) => {
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    setCardHeld(false);
  }
});

btnNextPlayer.addEventListener("click", () => {
  const r = state.round;
  if (!r || !r.hasSeenCard) return;
  setCardHeld(false, true);
  sfx.hide();
  if (r.revealIndex + 1 < r.players.length) {
    r.revealIndex += 1;
    renderRevealStep(true);
  } else {
    startPlayScreen();
  }
});

// =========================================================================
// TELA 3: DISCUSSÃO
// =========================================================================
const timerDisplayEl = document.getElementById("timer-display");
const timerLabelEl = document.getElementById("timer-label");
const btnTimerToggle = document.getElementById("btn-timer-toggle");
const btnTimerPlus30 = document.getElementById("btn-timer-plus30");

function startPlayScreen() {
  const r = state.round;
  if (!r) return;
  const totalImp = r.players.filter((p) => p.isImpostor).length;
  document.getElementById("starter-name").textContent = r.players[r.starterIndex].name;
  updateStarterCycleBadge(r.players.length);
  document.getElementById("round-meta-pill").textContent =
    `${totalImp} ${totalImp === 1 ? "impostor" : "impostores"} · ${r.players.length} jogadores`;

  const isSecret = r.voteMode === "secret";
  document.getElementById("play-secret-panel").classList.toggle("hidden", !isSecret);
  document.getElementById("play-open-panel").classList.toggle("hidden", isSecret);

  if (!isSecret) {
    document.getElementById("vote-instruction").textContent = totalImp === 1
      ? "Toque em 1 jogador para acusar (opcional)"
      : `Toque em até ${totalImp} jogadores para acusar (opcional)`;
    renderOpenVoteGrid();
  }

  updateTimerDisplay();
  startTimerLoop();
  showScreen("play");
}

function updateTimerDisplay() {
  const r = state.round;
  if (!r) return;

  if (state.timerDuration === 0) {
    timerLabelEl.textContent = "Tempo decorrido";
    timerDisplayEl.textContent = formatTime(r.elapsedSeconds);
    timerDisplayEl.className = "timer-value tabular-nums";
    btnTimerPlus30.classList.add("hidden");
  } else {
    timerLabelEl.textContent = r.remainingSeconds === 0 ? "Tempo esgotado!" : "Tempo de discussão";
    timerDisplayEl.textContent = formatTime(r.remainingSeconds);
    btnTimerPlus30.classList.remove("hidden");

    let cls = "timer-value tabular-nums";
    if (r.remainingSeconds === 0) cls += " danger";
    else if (r.remainingSeconds <= 15) cls += " danger pulse-warn";
    else if (r.remainingSeconds <= 30) cls += " warn";
    timerDisplayEl.className = cls;
  }

  btnTimerToggle.textContent = r.timerRunning ? "Pausar" : "Continuar";
}

function startTimerLoop() {
  stopTimer();
  timerInterval = setInterval(() => {
    const r = state.round;
    if (!r || !r.timerRunning) return;
    if (state.timerDuration === 0) {
      r.elapsedSeconds += 1;
    } else if (r.remainingSeconds > 0) {
      r.remainingSeconds -= 1;
      if (r.remainingSeconds > 0 && r.remainingSeconds <= 5) sfx.tick();
      if (r.remainingSeconds === 0 && !r.alarmPlayed) {
        r.alarmPlayed = true;
        r.timerRunning = false;
        sfx.alarm();
      }
    }
    updateTimerDisplay();
  }, 1000);
}

btnTimerToggle.addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  sfx.tap();
  if (state.timerDuration > 0 && r.remainingSeconds === 0) {
    r.remainingSeconds = state.timerDuration;
    r.alarmPlayed = false;
    r.timerRunning = true;
  } else {
    r.timerRunning = !r.timerRunning;
  }
  updateTimerDisplay();
});

btnTimerPlus30.addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  sfx.tap();
  r.remainingSeconds += 30;
  r.alarmPlayed = false;
  updateTimerDisplay();
});

document.getElementById("btn-timer-reset").addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  sfx.tap();
  if (state.timerDuration === 0) r.elapsedSeconds = 0;
  else {
    r.remainingSeconds = state.timerDuration;
    r.alarmPlayed = false;
  }
  r.timerRunning = true;
  updateTimerDisplay();
});

document.getElementById("btn-reroll-starter").addEventListener("click", () => {
  const r = state.round;
  if (!r || r.players.length < 2) return;
  sfx.tap();
  const next = pickNextStarter(r.players.map((p) => p.name));
  r.starterIndex = next;
  document.getElementById("starter-name").textContent = r.players[next].name;
  updateStarterCycleBadge(r.players.length);
});

// Votação aberta
function renderOpenVoteGrid() {
  const r = state.round;
  if (!r) return;
  const totalImp = r.players.filter((p) => p.isImpostor).length;
  const grid = document.getElementById("vote-grid");
  grid.innerHTML = "";

  r.players.forEach((p, idx) => {
    const selected = r.selectedVotes.has(idx);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = selected ? "vote-btn selected" : "vote-btn";

    const label = document.createElement("span");
    label.className = "truncate";
    label.textContent = p.name;
    btn.appendChild(label);

    if (selected) {
      const check = document.createElement("span");
      check.className = "vote-tag";
      check.textContent = "Suspeito";
      btn.appendChild(check);
    }

    btn.addEventListener("click", () => {
      sfx.tap();
      if (r.selectedVotes.has(idx)) {
        r.selectedVotes.delete(idx);
      } else if (totalImp === 1) {
        r.selectedVotes.clear();
        r.selectedVotes.add(idx);
      } else if (r.selectedVotes.size < totalImp) {
        r.selectedVotes.add(idx);
      }
      renderOpenVoteGrid();
    });

    grid.appendChild(btn);
  });

  document.getElementById("vote-counter").textContent = `${r.selectedVotes.size}/${totalImp}`;
  document.getElementById("btn-confirm-vote").textContent = r.selectedVotes.size > 0
    ? (state.allowBonusGuess ? "Confirmar acusação" : "Confirmar acusação e revelar")
    : (state.allowBonusGuess ? "Pular votação e ir ao palpite" : "Pular votação e revelar");
}

document.getElementById("btn-confirm-vote").addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  stopTimer();
  r.votesDone = r.selectedVotes.size > 0;
  finalizeVotingAndAdvance();
});

document.getElementById("btn-skip-all-vote").addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  stopTimer();
  r.votesDone = false;
  r.secretVotes = {};
  r.selectedVotes.clear();
  finalizeVotingAndAdvance();
});

// =========================================================================
// TELA 4: VOTAÇÃO SECRETA (PASSAR O CELULAR)
// =========================================================================
const voteCoverEl = document.getElementById("vote-secret-cover");
const voteBallotEl = document.getElementById("vote-secret-ballot");
const btnBallotConfirm = document.getElementById("btn-ballot-confirm");

document.getElementById("btn-start-secret-vote").addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  stopTimer();
  r.secretVoterIndex = 0;
  r.secretVotes = {};
  r.secretBallotSelection.clear();
  sfx.tap();
  renderSecretVoteCover();
  showScreen("voteSecret");
});

function renderSecretVoteCover() {
  const r = state.round;
  if (!r) return;

  const idx = r.secretVoterIndex;
  const total = r.players.length;
  const voter = r.players[idx];

  const dotsEl = document.getElementById("vote-secret-dots");
  dotsEl.innerHTML = "";
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("span");
    dot.className = i < idx ? "dot done" : i === idx ? "dot active" : "dot";
    dotsEl.appendChild(dot);
  }
  document.getElementById("vote-secret-progress").textContent = `Voto ${idx + 1} de ${total}`;
  document.getElementById("vote-cover-name").textContent = voter.name;
  document.getElementById("vote-secret-footer").textContent = "Os votos só serão revelados no final da rodada!";

  // Garante capa visível e cédula escondida antes da próxima pessoa olhar
  voteCoverEl.classList.remove("hidden");
  voteBallotEl.classList.add("hidden");
  r.secretBallotSelection.clear();
}

voteCoverEl.addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  sfx.tap();
  voteCoverEl.classList.add("hidden");
  voteBallotEl.classList.remove("hidden");
  renderSecretBallot();
});

function renderSecretBallot() {
  const r = state.round;
  if (!r) return;
  const voterIdx = r.secretVoterIndex;
  const totalImp = r.players.filter((p) => p.isImpostor).length;
  const voter = r.players[voterIdx];

  document.getElementById("ballot-voter-name").textContent = voter.name;
  document.getElementById("ballot-instruction").textContent = totalImp === 1
    ? "Escolha 1 suspeito (sem votar em si mesmo)"
    : `Escolha até ${totalImp} suspeitos (sem votar em si mesmo)`;
  document.getElementById("ballot-counter").textContent = `${r.secretBallotSelection.size}/${totalImp}`;

  const grid = document.getElementById("ballot-grid");
  grid.innerHTML = "";

  r.players.forEach((p, idx) => {
    if (idx === voterIdx) return; // não pode votar em si mesmo
    const selected = r.secretBallotSelection.has(idx);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = selected ? "ballot-option selected" : "ballot-option";

    const label = document.createElement("span");
    label.className = "truncate";
    label.textContent = p.name;

    const check = document.createElement("span");
    check.className = "ballot-check";
    check.textContent = selected ? "✓" : "";

    btn.appendChild(label);
    btn.appendChild(check);

    btn.addEventListener("click", () => {
      sfx.tap();
      if (r.secretBallotSelection.has(idx)) {
        r.secretBallotSelection.delete(idx);
      } else if (totalImp === 1) {
        r.secretBallotSelection.clear();
        r.secretBallotSelection.add(idx);
      } else if (r.secretBallotSelection.size < totalImp) {
        r.secretBallotSelection.add(idx);
      }
      renderSecretBallot();
    });

    grid.appendChild(btn);
  });

  const nextIdx = voterIdx + 1;
  btnBallotConfirm.disabled = r.secretBallotSelection.size === 0;
  btnBallotConfirm.textContent = nextIdx < r.players.length
    ? `Confirmar voto e passar para ${r.players[nextIdx].name}`
    : "Confirmar último voto e apurar";
}

function advanceSecretVoter(targets) {
  const r = state.round;
  if (!r) return;
  r.secretVotes[r.secretVoterIndex] = targets;
  r.secretBallotSelection.clear();
  sfx.vote();

  if (r.secretVoterIndex + 1 < r.players.length) {
    r.secretVoterIndex += 1;
    renderSecretVoteCover();
  } else {
    r.votesDone = Object.values(r.secretVotes).some((arr) => arr.length > 0);
    finalizeVotingAndAdvance();
  }
}

btnBallotConfirm.addEventListener("click", () => {
  const r = state.round;
  if (!r || r.secretBallotSelection.size === 0) return;
  advanceSecretVoter(Array.from(r.secretBallotSelection));
});

document.getElementById("btn-ballot-abstain").addEventListener("click", () => {
  advanceSecretVoter([]);
});

// =========================================================================
// APURAÇÃO E PONTUAÇÃO (IDEMPOTENTE)
// =========================================================================
function finalizeVotingAndAdvance() {
  const r = state.round;
  if (!r) return;

  computeTallyAndOutcome();
  applyBaseScores();
  openPreRevealScreen();
}

function openPreRevealScreen() {
  const r = state.round;
  if (!r) return;
  const totalImp = r.players.filter((p) => p.isImpostor).length;
  const titleEl = document.getElementById("pre-reveal-title");
  const subEl = document.getElementById("pre-reveal-subtitle");
  const metaEl = document.getElementById("pre-reveal-meta");
  const btnEl = document.getElementById("btn-do-reveal");

  if (!r.votesDone) {
    titleEl.textContent = "Hora de revelar!";
    subEl.textContent = "Reúnam todo mundo para olhar a tela antes de descobrir quem estava fingindo.";
    metaEl.textContent = "Votação pulada";
  } else if (r.voteMode === "secret") {
    const totalBallots = Object.values(r.secretVotes).reduce((sum, arr) => sum + arr.length, 0);
    titleEl.textContent = "Votação encerrada!";
    subEl.textContent = "Todos já votaram em segredo. Reúnam o grupo para olhar a tela!";
    metaEl.textContent = `${totalBallots} ${totalBallots === 1 ? "voto computado" : "votos computados"}`;
  } else {
    titleEl.textContent = "Acusação registrada!";
    subEl.textContent = "Reúnam todo mundo para olhar a tela antes de revelar o resultado.";
    metaEl.textContent = `${r.selectedVotes.size} ${r.selectedVotes.size === 1 ? "suspeito escolhido" : "suspeitos escolhidos"}`;
  }

  btnEl.textContent = totalImp === 1 ? "Revelar o impostor" : "Revelar os impostores";
  sfx.suspense();
  showScreen("preReveal");
}

document.getElementById("btn-do-reveal").addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  if (state.allowBonusGuess) {
    sfx.flipImpostor();
    openGuessScreen();
  } else {
    showResultScreen();
  }
});

function computeTallyAndOutcome() {
  const r = state.round;
  const n = r.players.length;
  const impostorIndices = r.players.map((p, i) => (p.isImpostor ? i : -1)).filter((i) => i >= 0);

  r.voteCounts = new Array(n).fill(0);
  r.topVotedIndices = [];

  if (!r.votesDone) {
    r.outcome = "skipped";
    return;
  }

  if (r.voteMode === "secret") {
    for (let v = 0; v < n; v++) {
      const targets = r.secretVotes[v] || [];
      for (const t of targets) {
        if (t >= 0 && t < n) r.voteCounts[t] += 1;
      }
    }
    const maxVotes = Math.max(...r.voteCounts);
    if (maxVotes === 0) {
      r.outcome = "skipped";
      return;
    }
    r.topVotedIndices = r.voteCounts
      .map((c, i) => (c === maxVotes ? i : -1))
      .filter((i) => i >= 0);

    // Considera "eliminado(s)" quem recebeu o maior número de votos (incluindo empates no topo)
    const caught = impostorIndices.filter((i) => r.topVotedIndices.includes(i));
    if (caught.length === impostorIndices.length) r.outcome = "crew";
    else if (caught.length > 0) r.outcome = "partial";
    else r.outcome = "escaped";
  } else {
    const votes = Array.from(r.selectedVotes);
    for (const idx of votes) r.voteCounts[idx] = 1;
    r.topVotedIndices = votes;
    const caught = votes.filter((i) => r.players[i].isImpostor).length;
    if (caught === impostorIndices.length) r.outcome = "crew";
    else if (caught > 0) r.outcome = "partial";
    else r.outcome = "escaped";
  }
}

function applyBaseScores() {
  const r = state.round;
  if (!r || r.baseScored) return;

  // Placar de equipes
  if (r.outcome === "crew") {
    state.scores.crew += 1;
  } else if (r.outcome === "partial" || r.outcome === "escaped") {
    state.scores.impostors += 1;
  }

  // Pontuação individual
  if (r.votesDone && r.voteMode === "secret") {
    r.players.forEach((p, idx) => {
      const st = ensureStat(p.name);
      const bd = r.roundBreakdown[idx];

      if (!p.isImpostor) {
        // Tripulante: +1 pt por impostor que acertou
        const targets = r.secretVotes[idx] || [];
        const hits = targets.filter((t) => r.players[t] && r.players[t].isImpostor).length;
        if (hits > 0) {
          bd.votePts = hits;
          bd.reasons.push(`acertou ${hits === 1 ? "o impostor" : `${hits} impostores`}`);
          st.total += hits;
          st.hits += hits;
        } else if (targets.length > 0) {
          bd.reasons.push("errou o voto");
        }
      } else {
        // Impostor: +2 se 0 votos (escapou ileso), +1 se não foi o mais votado
        const received = r.voteCounts[idx] || 0;
        const caught = r.topVotedIndices.includes(idx);
        if (received === 0) {
          bd.impPts = 2;
          bd.reasons.push("nenhum voto");
          st.total += 2;
          st.impWins += 1;
        } else if (!caught) {
          bd.impPts = 1;
          bd.reasons.push("escapou da votação");
          st.total += 1;
          st.impWins += 1;
        } else {
          bd.reasons.push("mais votado");
        }
      }
    });
  } else if (r.votesDone && r.voteMode === "open") {
    // Modo aberto (grupo)
    if (r.outcome === "crew") {
      r.players.forEach((p, idx) => {
        if (!p.isImpostor) {
          const st = ensureStat(p.name);
          r.roundBreakdown[idx].votePts = 1;
          r.roundBreakdown[idx].reasons.push("grupo acertou");
          st.total += 1;
          st.hits += 1;
        }
      });
    } else if (r.outcome === "partial" || r.outcome === "escaped") {
      r.players.forEach((p, idx) => {
        if (p.isImpostor && !r.selectedVotes.has(idx)) {
          const st = ensureStat(p.name);
          r.roundBreakdown[idx].impPts = 2;
          r.roundBreakdown[idx].reasons.push("não foi acusado");
          st.total += 2;
          st.impWins += 1;
        }
      });
    }
  }

  r.baseScored = true;
  savePersisted();
}

function setBonusScored(shouldAward) {
  const r = state.round;
  if (!r) return;
  if (shouldAward && !r.bonusScored) {
    state.scores.impostors += r.bonusValue;
    r.players.forEach((p, idx) => {
      if (p.isImpostor) {
        const st = ensureStat(p.name);
        st.total += r.bonusValue;
        st.bonuses += 1;
        r.roundBreakdown[idx].bonusPts = r.bonusValue;
      }
    });
    r.bonusScored = true;
    savePersisted();
  } else if (!shouldAward && r.bonusScored) {
    state.scores.impostors = Math.max(0, state.scores.impostors - r.bonusValue);
    r.players.forEach((p, idx) => {
      if (p.isImpostor) {
        const st = ensureStat(p.name);
        st.total = Math.max(0, st.total - r.bonusValue);
        st.bonuses = Math.max(0, st.bonuses - 1);
        r.roundBreakdown[idx].bonusPts = 0;
      }
    });
    r.bonusScored = false;
    savePersisted();
  }
}

// =========================================================================
// TELA 5: PALPITE BÔNUS DO IMPOSTOR
// =========================================================================
function openGuessScreen() {
  const r = state.round;
  if (!r) return;

  const impNames = r.players.filter((p) => p.isImpostor).map((p) => p.name);
  const plural = impNames.length > 1;
  const namesText = formatListPt(impNames);
  const bonusLabel = `+${formatPts(r.bonusValue)} ${r.bonusValue === 1 ? "extra" : "extras"}`;

  const banner = document.getElementById("guess-banner");
  const eyebrow = document.getElementById("guess-eyebrow");
  const title = document.getElementById("guess-impostors-title");
  const sub = document.getElementById("guess-subtitle");

  document.getElementById("guess-bonus-pill").textContent = `Valendo ${bonusLabel}`;
  document.getElementById("btn-guess-correct-manual").textContent = `Acertou! (+${formatPts(r.bonusValue)})`;

  if (r.outcome === "crew") {
    banner.className = "panel panel-center tint-success";
    eyebrow.className = "eyebrow success";
    eyebrow.textContent = plural ? "Impostores descobertos!" : "Impostor descoberto!";
    title.textContent = plural ? `${namesText} eram impostores!` : `${namesText} era o impostor!`;
    sub.textContent = `Os votos pegaram ${plural ? "eles" : "ele"}, mas ainda há uma chance de adivinhar a palavra!`;
  } else if (r.outcome === "partial") {
    banner.className = "panel panel-center tint-warning";
    eyebrow.className = "eyebrow";
    eyebrow.style.color = "var(--warning)";
    eyebrow.textContent = "Acerto parcial na votação";
    title.textContent = `${namesText} eram impostores!`;
    sub.textContent = "Antes de ver a apuração completa, podem tentar o bônus da palavra!";
  } else if (r.outcome === "escaped") {
    banner.className = "panel panel-center tint-error";
    eyebrow.className = "eyebrow error";
    eyebrow.textContent = plural ? "Os impostores escaparam!" : "O impostor escapou!";
    title.textContent = plural ? `${namesText} escaparam!` : `${namesText} escapou!`;
    sub.textContent = "Antes de revelar a palavra, quer tentar o bônus para somar ainda mais pontos?";
  } else {
    banner.className = "panel panel-center tint-primary";
    eyebrow.className = "eyebrow primary";
    eyebrow.textContent = "Votação pulada";
    title.textContent = plural ? `${namesText} eram impostores!` : `${namesText} era o impostor!`;
    sub.textContent = "Antes de revelar a palavra secreta, tente adivinhar para garantir pontos extras!";
  }

  if (r.hintMode === "word") {
    document.getElementById("guess-hint-line").textContent = `Sua dica: "${r.hint}"`;
  } else if (r.hintMode === "category") {
    document.getElementById("guess-hint-line").textContent = `Categoria: ${r.categoryLabel} · Acentos não fazem diferença.`;
  } else {
    document.getElementById("guess-hint-line").textContent = "Sem dica · Acentos e maiúsculas não fazem diferença.";
  }

  const input = document.getElementById("guess-word-input");
  input.value = "";
  showScreen("guess");
  setTimeout(() => input.focus(), 120);
}

function submitTypedGuess() {
  const r = state.round;
  if (!r) return;
  const raw = document.getElementById("guess-word-input").value.trim();
  if (!raw) {
    r.guessAttempted = false;
    r.guessText = "";
    r.guessCorrect = false;
    showResultScreen();
    return;
  }

  r.guessAttempted = true;
  r.guessText = raw;
  r.guessCorrect = normalizeWord(raw) === normalizeWord(r.word);
  setBonusScored(r.guessCorrect);
  showResultScreen(true);
}

document.getElementById("btn-submit-guess").addEventListener("click", submitTypedGuess);
document.getElementById("guess-word-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") submitTypedGuess();
});

document.getElementById("btn-guess-correct-manual").addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  r.guessAttempted = true;
  r.guessText = "(Confirmado em voz alta)";
  r.guessCorrect = true;
  setBonusScored(true);
  showResultScreen(true);
});

document.getElementById("btn-guess-skip").addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  r.guessAttempted = false;
  r.guessText = "";
  r.guessCorrect = false;
  setBonusScored(false);
  showResultScreen();
});

// =========================================================================
// TELA 6: RESULTADO, APURAÇÃO E QUADRO DE PONTUAÇÃO
// =========================================================================
let showVoteDetails = false;

function showResultScreen(playResultSfx = false) {
  const r = state.round;
  if (!r) return;
  stopTimer();

  const impostorCount = r.players.filter((p) => p.isImpostor).length;
  const banner = document.getElementById("result-banner");
  const iconWrap = document.getElementById("result-icon-wrap");
  const titleEl = document.getElementById("result-title");
  const subtitleEl = document.getElementById("result-subtitle");

  if (r.bonusScored && r.outcome === "crew") {
    banner.className = "panel panel-center tint-warning";
    iconWrap.innerHTML = `<svg class="text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    titleEl.textContent = "Virada do Impostor!";
    subtitleEl.textContent = "Os tripulantes acertaram na votação, mas o impostor adivinhou a palavra e levou o bônus!";
    if (playResultSfx) sfx.bonus();
  } else if (r.bonusScored) {
    banner.className = "panel panel-center tint-error";
    iconWrap.innerHTML = `<svg class="text-error" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    titleEl.textContent = "Impostor acertou tudo!";
    subtitleEl.textContent = "O impostor escapou e ainda descobriu a palavra secreta!";
    if (playResultSfx) sfx.bonus();
  } else if (r.outcome === "skipped") {
    banner.className = "panel panel-center tint-primary";
    iconWrap.innerHTML = `<svg class="text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    titleEl.textContent = impostorCount === 1 ? "Impostor revelado!" : "Impostores revelados!";
    subtitleEl.textContent = r.guessAttempted ? "Sem votação nesta rodada; o impostor errou o palpite." : "Sem votação nesta rodada.";
    sfx.flipCrew();
  } else if (r.outcome === "crew") {
    banner.className = "panel panel-center tint-success";
    iconWrap.innerHTML = `<svg class="text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    titleEl.textContent = impostorCount === 1 ? "Impostor descoberto!" : "Todos descobertos!";
    subtitleEl.textContent = r.guessAttempted
      ? "Vitória dos tripulantes! O impostor também errou o palpite."
      : "Vitória dos tripulantes na votação!";
    sfx.win();
  } else if (r.outcome === "partial") {
    banner.className = "panel panel-center tint-warning";
    iconWrap.innerHTML = `<svg class="text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
    titleEl.textContent = "Acerto parcial!";
    subtitleEl.textContent = "Pelo menos um impostor conseguiu escapar da votação!";
    sfx.lose();
  } else {
    banner.className = "panel panel-center tint-error";
    iconWrap.innerHTML = `<svg class="text-error" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    titleEl.textContent = impostorCount === 1 ? "O impostor escapou!" : "Os impostores escaparam!";
    subtitleEl.textContent = "O impostor conseguiu enganar o grupo e levou a rodada!";
    sfx.lose();
  }

  // Pills resumo
  const breakdownEl = document.getElementById("points-breakdown");
  breakdownEl.innerHTML = "";
  if (r.outcome === "crew") {
    const p = document.createElement("span");
    p.className = "pt-pill success";
    p.textContent = "Tripulantes +1 rodada";
    breakdownEl.appendChild(p);
  } else if (r.outcome === "partial" || r.outcome === "escaped") {
    const p = document.createElement("span");
    p.className = "pt-pill error";
    p.textContent = "Impostores +1 rodada";
    breakdownEl.appendChild(p);
  }
  if (r.bonusScored) {
    const b = document.createElement("span");
    b.className = "pt-pill warning";
    b.textContent = `Bônus palavra +${formatPts(r.bonusValue)}`;
    breakdownEl.appendChild(b);
  }

  // Palavra + Dica que o impostor recebeu
  document.getElementById("result-word").textContent = r.word;
  document.getElementById("result-category").textContent = `Categoria: ${r.categoryLabel}`;
  const recallEl = document.getElementById("result-hint-recall");
  if (r.hintMode === "word") {
    recallEl.classList.remove("hidden");
    recallEl.textContent = `Dica do impostor: "${r.hint}"`;
  } else {
    recallEl.classList.add("hidden");
  }

  // Revisão do palpite
  const reviewBox = document.getElementById("guess-review-box");
  const reviewText = document.getElementById("guess-review-text");
  const overrideBtn = document.getElementById("btn-override-bonus");
  if (r.guessAttempted) {
    reviewBox.classList.remove("hidden");
    if (r.bonusScored) {
      reviewText.textContent = r.guessText === "(Confirmado em voz alta)"
        ? `Palpite certo em voz alta (+${formatPts(r.bonusValue)})`
        : `Palpite: "${r.guessText}" — Acertou! (+${formatPts(r.bonusValue)})`;
      overrideBtn.textContent = "Desfazer bônus";
    } else {
      reviewText.textContent = `Palpite do impostor: "${r.guessText}" — Não bateu exato`;
      overrideBtn.textContent = `Valeu! Considerar acerto (+${formatPts(r.bonusValue)})`;
    }
  } else {
    reviewBox.classList.add("hidden");
  }

  renderTallySection();
  renderResultPlayers();
  renderScores();
  showScreen("result");
}

function renderTallySection() {
  const r = state.round;
  const section = document.getElementById("tally-section");
  if (!r || !r.votesDone || r.voteMode !== "secret") {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");
  const maxVotes = Math.max(1, ...r.voteCounts);
  const totalBallots = Object.values(r.secretVotes).reduce((sum, arr) => sum + arr.length, 0);
  document.getElementById("tally-summary-sub").textContent =
    `${totalBallots} ${totalBallots === 1 ? "voto registrado" : "votos registrados"}`;

  const listEl = document.getElementById("tally-list");
  listEl.innerHTML = "";
  const ordered = r.players
    .map((p, idx) => ({ ...p, idx, votes: r.voteCounts[idx] || 0, isTop: r.topVotedIndices.includes(idx) }))
    .sort((a, b) => b.votes - a.votes || Number(b.isImpostor) - Number(a.isImpostor));

  ordered.forEach((p) => {
    const item = document.createElement("div");
    let cls = "tally-item";
    if (p.isImpostor) cls += " impostor";
    if (p.isTop) cls += " top-voted";
    item.className = cls;

    const topRow = document.createElement("div");
    topRow.className = "row-between";

    const left = document.createElement("div");
    left.className = "inline-flex-row";

    const nm = document.createElement("span");
    nm.className = "truncate";
    nm.style.fontWeight = "700";
    nm.textContent = p.name;
    left.appendChild(nm);

    if (p.isImpostor) {
      const impTag = document.createElement("span");
      impTag.className = "result-role-tag error";
      impTag.textContent = "Impostor";
      left.appendChild(impTag);
    }
    if (p.isTop && p.votes > 0) {
      const topTag = document.createElement("span");
      topTag.className = "tag-muted";
      topTag.textContent = "Mais votado";
      left.appendChild(topTag);
    } else if (p.isImpostor && p.votes === 0) {
      const safeTag = document.createElement("span");
      safeTag.className = "tag-muted";
      safeTag.textContent = "Ileso!";
      left.appendChild(safeTag);
    }

    const cnt = document.createElement("span");
    cnt.className = "tabular-nums";
    cnt.style.fontWeight = "800";
    cnt.style.fontSize = "13px";
    cnt.textContent = `${p.votes} ${p.votes === 1 ? "voto" : "votos"}`;

    topRow.appendChild(left);
    topRow.appendChild(cnt);

    const track = document.createElement("div");
    track.className = "tally-bar-track";
    const fill = document.createElement("div");
    fill.className = p.isImpostor ? "tally-bar-fill impostor" : p.votes === 0 ? "tally-bar-fill safe" : "tally-bar-fill";
    fill.style.width = `${p.votes === 0 ? 0 : Math.max(8, Math.round((p.votes / maxVotes) * 100))}%`;
    track.appendChild(fill);

    item.appendChild(topRow);
    item.appendChild(track);
    listEl.appendChild(item);
  });

  // Quem votou em quem
  const detailBox = document.getElementById("votes-detail-box");
  const toggleBtn = document.getElementById("btn-toggle-vote-details");
  detailBox.innerHTML = "";
  r.players.forEach((voter, vIdx) => {
    const targets = r.secretVotes[vIdx] || [];
    const row = document.createElement("div");
    row.className = "vote-pair-row";

    const vSpan = document.createElement("span");
    vSpan.style.fontWeight = "700";
    vSpan.textContent = voter.name + (voter.isImpostor ? " (Imp.)" : "");

    const arrow = document.createElement("span");
    arrow.className = "vote-pair-arrow";
    arrow.textContent = "→";

    const tSpan = document.createElement("span");
    tSpan.style.textAlign = "right";
    if (targets.length === 0) {
      tSpan.className = "text-muted";
      tSpan.textContent = "Pulou o voto";
    } else {
      const names = targets.map((t) => {
        const tp = r.players[t];
        return tp ? `${tp.name}${tp.isImpostor ? " ✓" : ""}` : "?";
      });
      tSpan.textContent = names.join(", ");
      const hitAny = !voter.isImpostor && targets.some((t) => r.players[t] && r.players[t].isImpostor);
      if (hitAny) {
        tSpan.className = "text-success";
        tSpan.style.fontWeight = "700";
      }
    }

    row.appendChild(vSpan);
    row.appendChild(arrow);
    row.appendChild(tSpan);
    detailBox.appendChild(row);
  });

  showVoteDetails = false;
  detailBox.classList.add("hidden");
  toggleBtn.textContent = "Ver quem votou";
}

document.getElementById("btn-toggle-vote-details").addEventListener("click", () => {
  sfx.tap();
  showVoteDetails = !showVoteDetails;
  document.getElementById("votes-detail-box").classList.toggle("hidden", !showVoteDetails);
  document.getElementById("btn-toggle-vote-details").textContent = showVoteDetails ? "Esconder votos" : "Ver quem votou";
});

function renderResultPlayers() {
  const r = state.round;
  const listEl = document.getElementById("result-players-list");
  listEl.innerHTML = "";

  const enriched = r.players.map((p, idx) => {
    const bd = r.roundBreakdown[idx];
    const total = bd.votePts + bd.impPts + bd.bonusPts;
    const reasons = bd.reasons.slice();
    if (bd.bonusPts > 0) reasons.push(`palavra +${bd.bonusPts}`);
    return { ...p, idx, total, bd, reasons };
  }).sort((a, b) => Number(b.isImpostor) - Number(a.isImpostor) || b.total - a.total);

  enriched.forEach((p) => {
    const item = document.createElement("div");
    item.className = p.isImpostor ? "result-item-stack impostor" : "result-item-stack";

    const top = document.createElement("div");
    top.className = "row-between";

    const left = document.createElement("div");
    left.className = "inline-flex-row";

    const nameSpan = document.createElement("span");
    nameSpan.className = "truncate";
    nameSpan.style.fontWeight = "700";
    nameSpan.textContent = p.name;
    left.appendChild(nameSpan);

    const roleTag = document.createElement("span");
    roleTag.className = p.isImpostor ? "result-role-tag error" : "result-role-tag success";
    roleTag.textContent = p.isImpostor ? "Impostor" : "Tripulante";
    left.appendChild(roleTag);

    const ptsBadge = document.createElement("span");
    ptsBadge.className = p.total === 0
      ? "round-pts-badge tabular-nums"
      : p.bd.bonusPts > 0
      ? "round-pts-badge bonus tabular-nums"
      : p.isImpostor
      ? "round-pts-badge imp tabular-nums"
      : "round-pts-badge gain tabular-nums";
    ptsBadge.textContent = p.total > 0 ? `+${formatPts(p.total)}` : "0 pt";

    top.appendChild(left);
    top.appendChild(ptsBadge);
    item.appendChild(top);

    if (p.reasons.length > 0) {
      const sub = document.createElement("span");
      sub.className = "rank-meta";
      sub.textContent = p.reasons.join(" · ");
      item.appendChild(sub);
    }

    listEl.appendChild(item);
  });
}

function renderScores() {
  document.getElementById("score-crew").textContent = String(state.scores.crew);
  document.getElementById("score-impostors").textContent = String(state.scores.impostors);

  const wrap = document.getElementById("ranking-wrapper");
  const list = document.getElementById("ranking-list");
  const count = buildRankingRows(list);
  wrap.classList.toggle("hidden", count === 0);
}

document.getElementById("btn-override-bonus").addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  const award = !r.bonusScored;
  setBonusScored(award);
  if (award) sfx.bonus();
  else sfx.tap();
  showResultScreen(false);
});

document.getElementById("btn-play-again").addEventListener("click", startRound);
document.getElementById("btn-back-setup").addEventListener("click", () => {
  sfx.tap();
  showScreen("setup");
});

function handleResetScoreClick(btn) {
  if (btn.dataset.confirm === "1") {
    clearTimeout(resetConfirmTimer);
    btn.dataset.confirm = "";
    btn.textContent = "Zerar";
    sfx.tap();
    state.scores = { crew: 0, impostors: 0 };
    state.playerStats = {};
    savePersisted();
    renderScores();
    renderSetupScorePreview();
    return;
  }
  sfx.tap();
  btn.dataset.confirm = "1";
  btn.textContent = "Confirmar?";
  clearTimeout(resetConfirmTimer);
  resetConfirmTimer = setTimeout(() => {
    btn.dataset.confirm = "";
    btn.textContent = "Zerar";
  }, 3000);
}

document.getElementById("btn-reset-score").addEventListener("click", (e) => handleResetScoreClick(e.currentTarget));
document.getElementById("btn-setup-reset-score").addEventListener("click", (e) => handleResetScoreClick(e.currentTarget));

// =========================================================================
// CONTROLES GLOBAIS & MODAIS
// =========================================================================
document.getElementById("btn-home").addEventListener("click", () => {
  sfx.tap();
  showScreen("setup");
});

document.getElementById("btn-theme").addEventListener("click", () => {
  sfx.tap();
  state.theme = isDarkActive() ? "light" : "dark";
  applyTheme();
  savePersisted();
});

document.getElementById("btn-sound").addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  savePersisted();
  renderSoundIcon();
  if (state.soundEnabled) sfx.tap();
});

const modalRules = document.getElementById("modal-rules");
const modalInstall = document.getElementById("modal-install");

function closeRules() { modalRules.classList.add("hidden"); }
function closeInstall() { modalInstall.classList.add("hidden"); }

document.getElementById("btn-rules").addEventListener("click", () => {
  sfx.tap();
  modalRules.classList.remove("hidden");
});
document.getElementById("btn-close-rules").addEventListener("click", closeRules);
document.getElementById("btn-ok-rules").addEventListener("click", closeRules);
modalRules.addEventListener("click", (e) => { if (e.target === modalRules) closeRules(); });

document.getElementById("btn-close-install").addEventListener("click", closeInstall);
document.getElementById("btn-ok-install").addEventListener("click", closeInstall);
modalInstall.addEventListener("click", (e) => { if (e.target === modalInstall) closeInstall(); });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeRules();
    closeInstall();
  }
});

// =========================================================================
// INSTALAÇÃO PWA & SERVICE WORKER
// =========================================================================
const installBanner = document.getElementById("install-banner");
const btnInstallApp = document.getElementById("btn-install-app");

function isStandaloneMode() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (!isStandaloneMode() && !state.installDismissed) {
    document.getElementById("install-banner-sub").textContent = "Instale para abrir em tela cheia e sem internet";
    installBanner.classList.remove("hidden");
  }
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  installBanner.classList.add("hidden");
});

btnInstallApp.addEventListener("click", async () => {
  sfx.tap();
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBanner.classList.add("hidden");
    return;
  }

  const body = document.getElementById("install-modal-body");
  if (isIosDevice()) {
    body.innerHTML = `
      <p style="margin:0"><strong style="color:var(--fg)">No iPhone / iPad (Safari):</strong></p>
      <ol class="modal-list">
        <li>Toque no ícone <strong>Compartilhar</strong> (quadrado com seta para cima).</li>
        <li>Role e toque em <strong>Adicionar à Tela de Início</strong>.</li>
        <li>Confirme tocando em <strong>Adicionar</strong> no canto superior direito.</li>
      </ol>
    `;
  } else {
    body.innerHTML = `
      <p style="margin:0"><strong style="color:var(--fg)">No Android (Chrome/Edge):</strong></p>
      <ol class="modal-list">
        <li>Toque no menu <strong>⋮</strong> no canto superior direito.</li>
        <li>Selecione <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.</li>
      </ol>
    `;
  }
  modalInstall.classList.remove("hidden");
});

document.getElementById("btn-dismiss-install").addEventListener("click", () => {
  state.installDismissed = true;
  installBanner.classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Service worker requer HTTPS ou localhost
    });
  });
}

// =========================================================================
// INICIALIZAÇÃO
// =========================================================================
loadPersisted();
applyTheme();
renderSoundIcon();
document.getElementById("custom-category-name").value = state.customCategoryName;
document.getElementById("custom-words-input").value = state.customWordsRaw;
if (parseCustomEntries().length > 0) {
  document.getElementById("custom-words-panel").classList.remove("hidden");
}
renderSetupControls();

if (!isStandaloneMode() && isIosDevice() && !state.installDismissed) {
  document.getElementById("install-banner-sub").textContent = "Toque em Instalar para adicionar à Tela de Início";
  installBanner.classList.remove("hidden");
}
