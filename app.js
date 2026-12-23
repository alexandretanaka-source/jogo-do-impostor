// =========================================================================
// IMPOSTOR — PWA Logic (100% Offline-ready)
// =========================================================================

const WORD_BANK = {
  comidas: {
    label: "Comidas e Bebidas",
    words: [
      "Pizza", "Feijoada", "Coxinha", "Pão de queijo", "Brigadeiro", "Açaí",
      "Pastel", "Churrasco", "Lasanha", "Hambúrguer", "Sushi", "Tacos",
      "Pipoca", "Sorvete", "Chocolate", "Café", "Suco de laranja", "Guaraná",
      "Pudim", "Bolo de cenoura", "Tapioca", "Cuscuz", "Pão francês", "Queijo",
      "Abacaxi", "Melancia", "Morango", "Banana", "Manga", "Batata frita",
      "Strogonoff", "Macarronada", "Misto quente", "Panqueca", "Milkshake",
      "Água de coco", "Moqueca", "Acarajé", "Paçoca", "Canjica", "Miojo",
      "Hot dog", "Esfiha", "Kibe", "Beijinho", "Churros"
    ]
  },
  lugares: {
    label: "Lugares",
    words: [
      "Praia", "Aeroporto", "Hospital", "Escola", "Cinema", "Padaria",
      "Supermercado", "Academia", "Restaurante", "Shopping", "Biblioteca",
      "Estádio", "Parque", "Zoológico", "Museu", "Igreja", "Farmácia",
      "Banco", "Hotel", "Elevador", "Metrô", "Rodoviária", "Cemitério",
      "Circo", "Oficina", "Salão de beleza", "Pet shop", "Posto de gasolina",
      "Fazenda", "Floresta", "Deserto", "Ilha", "Montanha", "Cachoeira",
      "Piscina", "Quadra", "Teatro", "Aquário", "Delegacia", "Churrascaria",
      "Sorveteria", "Boate", "Campinho", "Cobertura", "Submarino", "Castelo"
    ]
  },
  profissoes: {
    label: "Profissões",
    words: [
      "Médico", "Professor", "Bombeiro", "Policial", "Advogado", "Cozinheiro",
      "Piloto", "Dentista", "Veterinário", "Astronauta", "Detetive", "Músico",
      "Arquiteto", "Engenheiro", "Eletricista", "Mecânico", "Cabeleireiro",
      "Jornalista", "Fotógrafo", "Juiz", "Gari", "Carteiro", "Taxista",
      "Enfermeiro", "Psicólogo", "Pintor", "Ator", "Atleta", "Streamer",
      "Programador", "Barbeiro", "Padeiro", "Farmacêutico", "Biólogo",
      "Garçom", "Mágico", "Palhaço", "Cientista", "Agricultor", "Marinheiro"
    ]
  },
  animais: {
    label: "Animais",
    words: [
      "Cachorro", "Gato", "Leão", "Elefante", "Girafa", "Macaco", "Tubarão",
      "Golfinho", "Pinguim", "Águia", "Coruja", "Papagaio", "Cobra", "Jacaré",
      "Tartaruga", "Sapo", "Cavalo", "Vaca", "Porco", "Galinha", "Coelho",
      "Hamster", "Urso", "Panda", "Canguru", "Zebra", "Hipopótamo", "Baleia",
      "Polvo", "Aranha", "Borboleta", "Abelha", "Formiga", "Capivara", "Tucano",
      "Onça", "Preguiça", "Lobo", "Raposa", "Tamanduá", "Morcego", "Camaleão"
    ]
  },
  objetos: {
    label: "Objetos",
    words: [
      "Guarda-chuva", "Espelho", "Relógio", "Mochila", "Chave", "Tesoura",
      "Travesseiro", "Escova de dentes", "Ventilador", "Geladeira", "Liquidificador",
      "Controle remoto", "Lanterna", "Óculos", "Caderno", "Caneta", "Violão",
      "Fones de ouvido", "Carregador", "Garrafa", "Panela", "Vassoura",
      "Sofá", "Tapete", "Cadeira", "Mesa", "Bicicleta", "Almofada", "Bola",
      "Martelo", "Escada", "Toalha", "Carteira", "Perfume", "Anel",
      "Capacete", "Lanterna de cabeça", "Termômetro", "Relógio de pulso", "Algemas", "Binóculo"
    ]
  },
  esportes: {
    label: "Esportes e Jogos",
    words: [
      "Futebol", "Vôlei", "Basquete", "Natação", "Tênis", "Futsal", "Surfe",
      "Skate", "Boxe", "Judô", "Karatê", "Ciclismo", "Corrida", "Xadrez",
      "Baralho", "Truco", "Dominó", "Sinuca", "Boliche", "Golfe", "Handebol",
      "Atletismo", "Ginástica", "Escalada", "Pebolim", "Pingue-pongue",
      "Esconde-esconde", "Pega-pega", "Queimada", "Videogame", "Uno", "Banco Imobiliário",
      "Fórmula 1", "Capoeira", "Beach tennis", "Remo"
    ]
  },
  cultura: {
    label: "Cultura Pop",
    words: [
      "Batman", "Homem-Aranha", "Harry Potter", "Star Wars", "Naruto", "Pikachu",
      "Super Mario", "Minecraft", "Fortnite", "Barbie", "Shrek", "Bob Esponja",
      "Simpsons", "Vingadores", "Jurassic Park", "Titanic", "Rei Leão", "Toy Story",
      "Frozen", "Chaves", "Turma da Mônica", "Stranger Things", "Round 6",
      "Sonic", "Goku", "Yoda", "Darth Vader", "Coringa", "Woody", "Scooby-Doo",
      "Pantera Negra", "Sherlock Holmes", "Indiana Jones", "Avatar", "Minions"
    ]
  },
  tecnologia: {
    label: "Tecnologia",
    words: [
      "Celular", "Notebook", "Wi-Fi", "Bluetooth", "Instagram", "WhatsApp",
      "YouTube", "TikTok", "Spotify", "Netflix", "Drone", "Robô", "Satélite",
      "GPS", "Impressora", "Teclado", "Mouse", "Câmera", "Smartwatch",
      "Pen drive", "QR Code", "Senha", "E-mail", "Podcast", "Meme", "Emoji",
      "Bateria", "Tela", "Fone sem fio", "Console", "Realidade virtual", "Pix"
    ]
  },
  viagem: {
    label: "Viagem e Natureza",
    words: [
      "Avião", "Navio", "Trem", "Ônibus", "Passaporte", "Mala", "Mapa",
      "Bússola", "Vulcão", "Neve", "Arco-íris", "Trovão", "Furacão",
      "Lua", "Sol", "Estrela", "Planeta", "Rio", "Oceano", "Selva",
      "Acampamento", "Barraca", "Fogueira", "Trilha", "Farol", "Ponte",
      "Cruzeiro", "Helicóptero", "Balão", "Cataratas", "Duna", "Aurora boreal"
    ]
  },
  corpo: {
    label: "Corpo e Saúde",
    words: [
      "Coração", "Cérebro", "Olho", "Nariz", "Orelha", "Dente", "Cabelo",
      "Mão", "Pé", "Joelho", "Cotovelo", "Umbigo", "Sobrancelha", "Cílios",
      "Língua", "Pulmão", "Estômago", "Sangue", "Ombro", "Tornozelo",
      "Curativo", "Injeção", "Remédio", "Raio-X", "Ambulância", "Febre",
      "Tosse", "Espirro", "Bocejo", "Soluço", "Cãibra", "Sono", "Suor"
    ]
  }
};

// =========================================================================
// ESTADO
// =========================================================================
const STORAGE_KEY = "impostor_pwa_state_v2";
const MIN_PLAYERS = 3;
const MAX_PLAYERS = 15;

const state = {
  players: ["Ana", "Bruno", "Carla", "Diego", "Elena"],
  impostorCount: 1,
  showCategoryHint: true,
  impostorsKnowEachOther: true,
  allowBonusGuess: true,
  bonusPoints: 2,
  timerDuration: 300,
  selectedCategories: Object.keys(WORD_BANK),
  customCategoryName: "",
  customWordsRaw: "",
  soundEnabled: true,
  theme: "auto", // "auto" | "light" | "dark"
  installDismissed: false,

  screen: "setup",
  usedWordKeys: [],
  round: null,
  scores: { crew: 0, impostors: 0 },
  playerScores: {} // { [name]: number }
};

let timerInterval = null;
let audioCtx = null;
let deferredInstallPrompt = null;

// =========================================================================
// PERSISTÊNCIA
// =========================================================================
function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (Array.isArray(p.players) && p.players.length >= MIN_PLAYERS && p.players.length <= MAX_PLAYERS) {
      state.players = p.players.map((x) => String(x));
    }
    if (typeof p.impostorCount === "number") {
      state.impostorCount = clampImpostors(p.impostorCount, state.players.length);
    }
    if (typeof p.showCategoryHint === "boolean") state.showCategoryHint = p.showCategoryHint;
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
    if (p.scores && typeof p.scores.crew === "number" && typeof p.scores.impostors === "number") {
      state.scores = p.scores;
    }
    if (p.playerScores && typeof p.playerScores === "object") {
      state.playerScores = p.playerScores;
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
      showCategoryHint: state.showCategoryHint,
      impostorsKnowEachOther: state.impostorsKnowEachOther,
      allowBonusGuess: state.allowBonusGuess,
      bonusPoints: state.bonusPoints,
      timerDuration: state.timerDuration,
      selectedCategories: state.selectedCategories,
      customCategoryName: state.customCategoryName,
      customWordsRaw: state.customWordsRaw,
      soundEnabled: state.soundEnabled,
      theme: state.theme,
      scores: state.scores,
      playerScores: state.playerScores
    }));
  } catch {
    // Ignora
  }
}

// =========================================================================
// TEMA CLARO / ESCURO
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

function parseCustomWords() {
  return state.customWordsRaw
    .split(/[,;\n]+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 0);
}

function getActiveWordPool() {
  const pool = [];
  for (const catKey of state.selectedCategories) {
    const cat = WORD_BANK[catKey];
    if (!cat) continue;
    for (const word of cat.words) {
      pool.push({ key: `${catKey}:${word}`, word, categoryLabel: cat.label });
    }
  }
  const customWords = parseCustomWords();
  if (customWords.length > 0) {
    const label = state.customCategoryName.trim() || "Personalizada";
    for (const word of customWords) {
      pool.push({ key: `custom:${word}`, word, categoryLabel: label });
    }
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

function addPlayerPoints(name, delta) {
  state.playerScores[name] = (state.playerScores[name] || 0) + delta;
  if (state.playerScores[name] < 0) state.playerScores[name] = 0;
}

// =========================================================================
// NAVEGAÇÃO
// =========================================================================
const screens = {
  setup: document.getElementById("screen-setup"),
  reveal: document.getElementById("screen-reveal"),
  play: document.getElementById("screen-play"),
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
  } else {
    btnHome.classList.remove("hidden");
    if (name === "reveal") subtitle.textContent = "Distribuindo cartas em segredo";
    if (name === "play") subtitle.textContent = "Discussão em andamento";
    if (name === "guess") subtitle.textContent = "Chance extra do impostor";
    if (name === "result") subtitle.textContent = "Fim da rodada";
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

  document.getElementById("toggle-hint").checked = state.showCategoryHint;
  document.getElementById("toggle-impostors-know").checked = state.impostorsKnowEachOther;
  document.getElementById("toggle-bonus-guess").checked = state.allowBonusGuess;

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
    sub.textContent = `${cat.words.length} palavras`;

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

  const customWords = parseCustomWords();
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
    : `${pool.length} palavras ativas no sorteio`;

  if (pool.length > 0) setupErrorEl.classList.add("hidden");
}

function renderSetupControls() {
  renderPlayers();
  renderCounts();
  renderCategories();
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

document.getElementById("toggle-hint").addEventListener("change", (e) => {
  sfx.tap();
  state.showCategoryHint = e.target.checked;
  savePersisted();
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
    categoryLabel: chosen.categoryLabel,
    bonusValue: state.bonusPoints,
    players: namedPlayers.map((name, i) => ({
      name,
      isImpostor: impostorSet.has(i)
    })),
    revealIndex: 0,
    cardFlipped: false,
    starterIndex: Math.floor(Math.random() * namedPlayers.length),
    selectedVotes: new Set(),
    remainingSeconds: state.timerDuration,
    elapsedSeconds: 0,
    timerRunning: true,
    alarmPlayed: false,
    // Resultado e pontuação da rodada (idempotente)
    outcome: null, // "crew" | "partial" | "escaped" | "skipped"
    guessAttempted: false,
    guessText: "",
    guessCorrect: false,
    baseScored: false,
    bonusScored: false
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
  const subText = document.getElementById("role-sub-text");
  const partnersBox = document.getElementById("role-partners-box");

  if (currentPlayer.isImpostor) {
    roleCardBack.className = "card-face card-back tint-error";
    badge.className = "role-badge error";
    badge.textContent = "Você é o Impostor";
    iconWrap.innerHTML = `<svg class="text-error" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.75"/><path d="M4 4l16 16"/></svg>`;
    mainText.textContent = "Finja que sabe!";
    mainText.className = "role-word error";
    catLabel.textContent = state.showCategoryHint
      ? `Dica (categoria): ${r.categoryLabel}`
      : "Sem dica de categoria";
    subText.textContent = "Você não sabe a palavra secreta. Ouça as pistas dos outros e tente disfarçar!";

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
    subText.textContent = "Dê uma pista sutil para provar que sabe, mas sem entregar a palavra ao impostor!";
    partnersBox.classList.add("hidden");
  }

  btnNextPlayer.disabled = true;
  btnNextPlayer.textContent = idx + 1 < total
    ? `Esconder e passar para ${r.players[idx + 1].name}`
    : "Esconder e começar discussão";
  document.getElementById("reveal-footer-tip").textContent = "Toque na carta acima para revelar seu papel";
}

document.getElementById("btn-flip-open").addEventListener("click", () => {
  const r = state.round;
  if (!r || r.cardFlipped) return;
  r.cardFlipped = true;
  roleCardInner.classList.add("flipped");
  if (r.players[r.revealIndex].isImpostor) sfx.flipImpostor();
  else sfx.flipCrew();
  btnNextPlayer.disabled = false;
  document.getElementById("reveal-footer-tip").textContent = "Memorize e toque no botão abaixo antes de passar o celular";
});

btnNextPlayer.addEventListener("click", () => {
  const r = state.round;
  if (!r || !r.cardFlipped) return;
  sfx.hide();
  if (r.revealIndex + 1 < r.players.length) {
    r.revealIndex += 1;
    renderRevealStep(true);
  } else {
    startPlayScreen();
  }
});

// =========================================================================
// TELA 3: DISCUSSÃO E VOTAÇÃO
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
  document.getElementById("round-meta-pill").textContent =
    `${totalImp} ${totalImp === 1 ? "impostor" : "impostores"} · ${r.players.length} jogadores`;
  document.getElementById("vote-instruction").textContent = totalImp === 1
    ? "Toque em 1 jogador para acusar (opcional)"
    : `Toque em até ${totalImp} jogadores para acusar (opcional)`;

  renderVoteGrid();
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
  let next = Math.floor(Math.random() * r.players.length);
  if (next === r.starterIndex) next = (next + 1) % r.players.length;
  r.starterIndex = next;
  document.getElementById("starter-name").textContent = r.players[next].name;
});

function renderVoteGrid() {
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
      } else {
        if (totalImp === 1) {
          r.selectedVotes.clear();
          r.selectedVotes.add(idx);
        } else if (r.selectedVotes.size < totalImp) {
          r.selectedVotes.add(idx);
        }
      }
      renderVoteGrid();
    });

    grid.appendChild(btn);
  });

  document.getElementById("vote-counter").textContent = `${r.selectedVotes.size}/${totalImp}`;
  document.getElementById("btn-confirm-vote").textContent = r.selectedVotes.size > 0
    ? (state.allowBonusGuess ? "Confirmar acusação" : "Confirmar acusação e revelar")
    : (state.allowBonusGuess ? "Pular votação e ir ao palpite" : "Pular votação e revelar");
}

function evaluateOutcome() {
  const r = state.round;
  const impostorIndices = r.players
    .map((p, idx) => (p.isImpostor ? idx : -1))
    .filter((i) => i >= 0);
  const votes = Array.from(r.selectedVotes);
  if (votes.length === 0) return "skipped";
  const caughtCount = votes.filter((i) => r.players[i].isImpostor).length;
  if (caughtCount === impostorIndices.length) return "crew";
  if (caughtCount > 0) return "partial";
  return "escaped";
}

document.getElementById("btn-confirm-vote").addEventListener("click", () => {
  const r = state.round;
  if (!r) return;
  stopTimer();
  r.outcome = evaluateOutcome();
  applyBaseScores();

  if (state.allowBonusGuess) {
    sfx.flipImpostor();
    openGuessScreen();
  } else {
    showResultScreen();
  }
});

// =========================================================================
// TELA 4: PALPITE BÔNUS DO IMPOSTOR
// =========================================================================
function openGuessScreen() {
  const r = state.round;
  if (!r) return;

  const impNames = r.players.filter((p) => p.isImpostor).map((p) => p.name);
  const plural = impNames.length > 1;
  const namesText = formatListPt(impNames);
  const bonusLabel = r.bonusValue === 1 ? "+1 pt extra" : `+${r.bonusValue} pts extras`;

  const banner = document.getElementById("guess-banner");
  const eyebrow = document.getElementById("guess-eyebrow");
  const title = document.getElementById("guess-impostors-title");
  const sub = document.getElementById("guess-subtitle");

  document.getElementById("guess-bonus-pill").textContent = `Valendo ${bonusLabel}`;
  document.getElementById("btn-guess-correct-manual").textContent = `Acertou! (+${r.bonusValue} ${r.bonusValue === 1 ? "pt" : "pts"})`;

  if (r.outcome === "crew") {
    banner.className = "panel panel-center tint-success";
    eyebrow.className = "eyebrow success";
    eyebrow.textContent = plural ? "Impostores descobertos!" : "Impostor descoberto!";
    title.textContent = plural ? `${namesText} eram impostores!` : `${namesText} era o impostor!`;
    sub.textContent = `Vocês acertaram a votação, mas ${plural ? "eles ainda têm" : "ele ainda tem"} uma última chance de adivinhar a palavra!`;
  } else if (r.outcome === "partial") {
    banner.className = "panel panel-center tint-warning";
    eyebrow.className = "eyebrow";
    eyebrow.style.color = "var(--warning)";
    eyebrow.textContent = "Acerto parcial na votação";
    title.textContent = `${namesText} eram impostores!`;
    sub.textContent = "Os impostores já marcaram ponto e agora podem tentar o bônus adivinhando a palavra!";
  } else if (r.outcome === "escaped") {
    banner.className = "panel panel-center tint-error";
    eyebrow.className = "eyebrow error";
    eyebrow.textContent = plural ? "Os impostores escaparam!" : "O impostor escapou!";
    title.textContent = plural ? `${namesText} venceram!` : `${namesText} enganou o grupo!`;
    sub.textContent = "Antes de revelar a palavra, quer tentar o bônus extra para somar ainda mais pontos?";
  } else {
    banner.className = "panel panel-center tint-primary";
    eyebrow.className = "eyebrow primary";
    eyebrow.textContent = "Votação pulada";
    title.textContent = plural ? `${namesText} eram impostores!` : `${namesText} era o impostor!`;
    sub.textContent = "Antes de revelar a palavra secreta, tente adivinhar qual era para garantir pontos extras!";
  }

  document.getElementById("guess-hint-line").textContent = state.showCategoryHint
    ? `Categoria: ${r.categoryLabel} · Acentos não fazem diferença.`
    : "Sem dica de categoria · Acentos não fazem diferença.";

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
// PONTUAÇÃO IDEMPOTENTE
// =========================================================================
function applyBaseScores() {
  const r = state.round;
  if (!r || r.baseScored) return;

  if (r.outcome === "crew") {
    state.scores.crew += 1;
    r.players.filter((p) => !p.isImpostor).forEach((p) => addPlayerPoints(p.name, 1));
  } else if (r.outcome === "partial" || r.outcome === "escaped") {
    state.scores.impostors += 1;
    r.players.filter((p) => p.isImpostor).forEach((p) => addPlayerPoints(p.name, 1));
  }

  r.baseScored = true;
  savePersisted();
}

function setBonusScored(shouldAward) {
  const r = state.round;
  if (!r) return;
  if (shouldAward && !r.bonusScored) {
    state.scores.impostors += r.bonusValue;
    r.players.filter((p) => p.isImpostor).forEach((p) => addPlayerPoints(p.name, r.bonusValue));
    r.bonusScored = true;
    savePersisted();
  } else if (!shouldAward && r.bonusScored) {
    state.scores.impostors = Math.max(0, state.scores.impostors - r.bonusValue);
    r.players.filter((p) => p.isImpostor).forEach((p) => addPlayerPoints(p.name, -r.bonusValue));
    r.bonusScored = false;
    savePersisted();
  }
}

// =========================================================================
// TELA 5: RESULTADO E RANKING
// =========================================================================
function showResultScreen(playResultSfx = false) {
  const r = state.round;
  if (!r) return;
  stopTimer();

  const impostorCount = r.players.filter((p) => p.isImpostor).length;
  const caughtCount = Array.from(r.selectedVotes).filter((i) => r.players[i].isImpostor).length;

  const banner = document.getElementById("result-banner");
  const iconWrap = document.getElementById("result-icon-wrap");
  const titleEl = document.getElementById("result-title");
  const subtitleEl = document.getElementById("result-subtitle");

  if (r.bonusScored && r.outcome === "crew") {
    banner.className = "panel panel-center tint-warning";
    iconWrap.innerHTML = `<svg class="text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    titleEl.textContent = "Virada do Impostor!";
    subtitleEl.textContent = "Vocês descobriram quem era, mas o impostor acertou a palavra secreta e levou o bônus!";
    if (playResultSfx) sfx.bonus();
  } else if (r.bonusScored) {
    banner.className = "panel panel-center tint-error";
    iconWrap.innerHTML = `<svg class="text-error" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    titleEl.textContent = "Impostor acertou tudo!";
    subtitleEl.textContent = "Além do resultado da rodada, o impostor descobriu a palavra e garantiu os pontos extras!";
    if (playResultSfx) sfx.bonus();
  } else if (r.outcome === "skipped") {
    banner.className = "panel panel-center tint-primary";
    iconWrap.innerHTML = `<svg class="text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    titleEl.textContent = impostorCount === 1 ? "Impostor revelado!" : "Impostores revelados!";
    subtitleEl.textContent = r.guessAttempted
      ? "A votação foi pulada e o impostor não acertou a palavra."
      : "A votação foi pulada nesta rodada.";
    sfx.flipCrew();
  } else if (r.outcome === "crew") {
    banner.className = "panel panel-center tint-success";
    iconWrap.innerHTML = `<svg class="text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    titleEl.textContent = impostorCount === 1 ? "Impostor descoberto!" : "Todos descobertos!";
    subtitleEl.textContent = r.guessAttempted
      ? "Vitória completa dos tripulantes! O impostor também errou o palpite."
      : "Vitória dos tripulantes! Vocês acertaram em cheio.";
    sfx.win();
  } else if (r.outcome === "partial") {
    banner.className = "panel panel-center tint-warning";
    iconWrap.innerHTML = `<svg class="text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
    titleEl.textContent = "Acerto parcial!";
    subtitleEl.textContent = `Vocês descobriram ${caughtCount} de ${impostorCount} impostores. Ponto para os impostores!`;
    sfx.lose();
  } else {
    banner.className = "panel panel-center tint-error";
    iconWrap.innerHTML = `<svg class="text-error" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    titleEl.textContent = impostorCount === 1 ? "O impostor escapou!" : "Os impostores escaparam!";
    subtitleEl.textContent = "Vitória dos impostores! Eles conseguiram enganar o grupo.";
    sfx.lose();
  }

  // Detalhamento dos pontos da rodada
  const breakdownEl = document.getElementById("points-breakdown");
  breakdownEl.innerHTML = "";
  if (r.outcome === "crew") {
    const p = document.createElement("span");
    p.className = "pt-pill success";
    p.textContent = "Tripulantes +1 pt";
    breakdownEl.appendChild(p);
  } else if (r.outcome === "partial" || r.outcome === "escaped") {
    const p = document.createElement("span");
    p.className = "pt-pill error";
    p.textContent = "Impostores +1 pt";
    breakdownEl.appendChild(p);
  }
  if (r.bonusScored) {
    const b = document.createElement("span");
    b.className = "pt-pill warning";
    b.textContent = `Bônus palpite +${r.bonusValue} ${r.bonusValue === 1 ? "pt" : "pts"}`;
    breakdownEl.appendChild(b);
  }

  document.getElementById("result-word").textContent = r.word;
  document.getElementById("result-category").textContent = `Categoria: ${r.categoryLabel}`;

  // Revisão do palpite (com opção de validar erro de digitação)
  const reviewBox = document.getElementById("guess-review-box");
  const reviewText = document.getElementById("guess-review-text");
  const overrideBtn = document.getElementById("btn-override-bonus");
  if (r.guessAttempted) {
    reviewBox.classList.remove("hidden");
    if (r.bonusScored) {
      reviewText.textContent = r.guessText === "(Confirmado em voz alta)"
        ? `Palpite certo em voz alta (+${r.bonusValue} ${r.bonusValue === 1 ? "pt" : "pts"})`
        : `Palpite: "${r.guessText}" — Acertou! (+${r.bonusValue} ${r.bonusValue === 1 ? "pt" : "pts"})`;
      overrideBtn.textContent = "Desfazer bônus";
    } else {
      reviewText.textContent = `Palpite do impostor: "${r.guessText}" — Não bateu exato`;
      overrideBtn.textContent = `Valeu! Considerar acerto (+${r.bonusValue} ${r.bonusValue === 1 ? "pt" : "pts"})`;
    }
  } else {
    reviewBox.classList.add("hidden");
  }

  // Lista de jogadores
  const listEl = document.getElementById("result-players-list");
  listEl.innerHTML = "";
  const ordered = r.players
    .map((p, idx) => ({ ...p, voted: r.selectedVotes.has(idx) }))
    .sort((a, b) => Number(b.isImpostor) - Number(a.isImpostor));

  ordered.forEach((p) => {
    const item = document.createElement("div");
    item.className = p.isImpostor ? "result-item impostor" : "result-item";

    const left = document.createElement("div");
    left.className = "inline-flex-row";

    const nameSpan = document.createElement("span");
    nameSpan.className = "truncate";
    nameSpan.style.fontWeight = "700";
    nameSpan.textContent = p.name;
    left.appendChild(nameSpan);

    if (p.voted) {
      const voteTag = document.createElement("span");
      voteTag.className = "tag-muted";
      voteTag.textContent = "Acusado";
      left.appendChild(voteTag);
    }

    const roleSpan = document.createElement("span");
    roleSpan.className = p.isImpostor ? "result-role-tag error" : "result-role-tag success";
    roleSpan.textContent = p.isImpostor ? "Impostor" : "Sabia a palavra";

    item.appendChild(left);
    item.appendChild(roleSpan);
    listEl.appendChild(item);
  });

  renderScores();
  showScreen("result");
}

function renderScores() {
  document.getElementById("score-crew").textContent = String(state.scores.crew);
  document.getElementById("score-impostors").textContent = String(state.scores.impostors);

  const entries = Object.entries(state.playerScores)
    .filter(([, pts]) => pts > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"));

  const wrap = document.getElementById("ranking-wrapper");
  const list = document.getElementById("ranking-list");
  if (entries.length === 0) {
    wrap.classList.add("hidden");
    return;
  }

  wrap.classList.remove("hidden");
  list.innerHTML = "";
  entries.forEach(([name, pts], idx) => {
    const row = document.createElement("div");
    row.className = "rank-row";

    const left = document.createElement("div");
    left.className = "inline-flex-row";

    const pos = document.createElement("span");
    pos.className = idx === 0 ? "rank-pos gold tabular-nums" : "rank-pos tabular-nums";
    pos.textContent = String(idx + 1);

    const nm = document.createElement("span");
    nm.className = "truncate";
    nm.style.fontWeight = "600";
    nm.textContent = name;

    left.appendChild(pos);
    left.appendChild(nm);

    const val = document.createElement("span");
    val.className = "rank-pts tabular-nums";
    val.textContent = `${pts} ${pts === 1 ? "pt" : "pts"}`;

    row.appendChild(left);
    row.appendChild(val);
    list.appendChild(row);
  });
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

document.getElementById("btn-reset-score").addEventListener("click", () => {
  sfx.tap();
  state.scores = { crew: 0, impostors: 0 };
  state.playerScores = {};
  savePersisted();
  renderScores();
});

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
if (parseCustomWords().length > 0) {
  document.getElementById("custom-words-panel").classList.remove("hidden");
}
renderSetupControls();

// Mostrar dica de instalação no Safari iOS quando não estiver instalado
if (!isStandaloneMode() && isIosDevice() && !state.installDismissed) {
  document.getElementById("install-banner-sub").textContent = "Toque em Instalar para adicionar à Tela de Início";
  installBanner.classList.remove("hidden");
}
