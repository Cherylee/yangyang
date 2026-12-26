(function () {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const SAVE_KEY = "yydy_rescue_v2";
  const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];

  const state = {
    w: 390,
    h: 780,
    dpr: 1,
    levelIndex: 0,
    money: 0,
    portrait: "",
    outfits: {},
    hintItems: 1,
    hintOpen: false,
    hintStage: 0,
    hintMark: null,
    firstStepHelpUsed: false,
    hitDifficulty: false,
    grid: [],
    sheep: [],
    gates: [],
    nian: null,
    exitKeys: {},
    stepsLeft: 0,
    saved: 0,
    totalSheep: 0,
    history: [],
    playing: false,
    ended: false,
    tickerRankId: ""
  };

  function currentLevel() {
    return YYDY.getLevel(state.levelIndex);
  }

  function loadSave() {
    try {
      const data = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}");
      state.money = data.money || 0;
      state.portrait = data.portrait || "";
      state.levelIndex = Math.max(0, data.levelIndex || 0);
      state.outfits = data.outfits || {};
      state.hintItems = data.hintItems == null ? 1 : Math.max(0, data.hintItems);
      state.firstStepHelpUsed = !!data.firstStepHelpUsed;
      state.hitDifficulty = !!data.hitDifficulty;
    } catch (e) {}
  }

  function save() {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      money: state.money,
      portrait: state.portrait,
      levelIndex: state.levelIndex,
      outfits: state.outfits,
      hintItems: state.hintItems,
      firstStepHelpUsed: state.firstStepHelpUsed,
      hitDifficulty: state.hitDifficulty
    }));
  }

  function formatMoney(n) {
    return YYDY.formatMoney(n);
  }

  function resize() {
    const rect = document.getElementById("stage").getBoundingClientRect();
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.w = rect.width;
    state.h = rect.height;
    canvas.width = Math.floor(state.w * state.dpr);
    canvas.height = Math.floor(state.h * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  }

  function key(x, y) { return x + "," + y; }

  function parseLevel(level) {
    const rows = level.rows;
    const grid = rows.map(function (row) { return row.split(""); });
    const sheep = [];
    const gates = [];
    const exitKeys = {};
    let nian = null;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        const cell = grid[y][x];
        if (cell === "S") {
          sheep.push({ x: x, y: y, dir: level.dirs[key(x, y)] == null ? 1 : level.dirs[key(x, y)] });
          grid[y][x] = ".";
        } else if (cell === "G") {
          gates.push({ x: x, y: y, open: false });
        } else if (cell === "E") {
          exitKeys[key(x, y)] = true;
        } else if (cell === "N") {
          nian = { x: x, y: y };
          grid[y][x] = ".";
        }
      }
    }
    return { grid: grid, sheep: sheep, gates: gates, nian: nian, exitKeys: exitKeys };
  }

  function snapshot() {
    return JSON.stringify({
      sheep: state.sheep,
      gates: state.gates,
      nian: state.nian,
      stepsLeft: state.stepsLeft,
      saved: state.saved
    });
  }

  function restore(raw) {
    const data = JSON.parse(raw);
    state.sheep = data.sheep;
    state.gates = data.gates;
    state.nian = data.nian;
    state.stepsLeft = data.stepsLeft;
    state.saved = data.saved;
    state.ended = false;
  }

  function loadLevel(index) {
    const level = YYDY.getLevel(index);
    const parsed = parseLevel(level);
    state.levelIndex = index;
    state.grid = parsed.grid;
    state.sheep = parsed.sheep;
    state.gates = parsed.gates;
    state.nian = parsed.nian;
    state.exitKeys = parsed.exitKeys;
    state.stepsLeft = level.steps;
    state.saved = 0;
    state.totalSheep = parsed.sheep.length;
    state.history = [];
    state.playing = true;
    state.ended = false;
    state.hintOpen = false;
    state.hintStage = 0;
    state.hintMark = null;
    document.getElementById("startScreen").classList.add("hidden");
    updateHud();
    save();
  }

  function gateAt(x, y) {
    return state.gates.find(function (g) { return g.x === x && g.y === y; });
  }

  function sheepAt(x, y) {
    return state.sheep.find(function (s) { return s.x === x && s.y === y; });
  }

  function blocked(x, y, ignoreSheep) {
    const row = state.grid[y];
    if (!row || row[x] === "#" || row[x] == null) return true;
    const gate = gateAt(x, y);
    if (gate && !gate.open) return true;
    if (!ignoreSheep && sheepAt(x, y)) return true;
    if (state.nian && state.nian.x === x && state.nian.y === y) return true;
    return false;
  }

  function outfitOf(rankId) {
    return state.outfits[rankId] || YYDY.defaultOutfit(rankId);
  }

  function rankMarkup(rank) {
    return YYDY.rankSheepSvg(rank.id);
  }

  function setHintText(text) {
    const el = document.getElementById("hintText");
    const raw = String(text || "");
    el.textContent = "";
    if (raw.length < 3) {
      el.textContent = raw;
      return;
    }
    el.appendChild(document.createTextNode(raw.slice(0, -2)));
    const keep = document.createElement("span");
    keep.className = "hint-keep";
    keep.textContent = raw.slice(-2);
    el.appendChild(keep);
  }

  function updateHud() {
    const level = currentLevel();
    document.getElementById("levelLabel").textContent = "第 " + level.id + " 关";
    document.getElementById("levelTitle").textContent = level.title;
    document.getElementById("stepsText").textContent = String(state.stepsLeft);
    document.getElementById("savedText").textContent = state.saved + "/" + state.totalSheep;
    document.getElementById("vaultText").textContent = formatMoney(state.money);
    setHintText(hintMessage(level));
    document.getElementById("hintBtn").textContent = hintButtonText();
    document.getElementById("hintBtn").classList.toggle("empty", state.hintStage >= 2);
    const rank = YYDY.wealthOf(state.money);
    document.getElementById("wealthCircle").innerHTML = rankMarkup(rank);
    document.getElementById("wealthName").textContent = rank.name;
    document.getElementById("wealthRange").textContent = YYDY.wealthRangeText(rank);
    if (state.tickerRankId && state.tickerRankId !== rank.id) {
      fillMarquee(rank.id);
    }
  }

  function refreshStartPortrait() {
    const el = document.getElementById("startPortrait");
    if (state.portrait && YYDY.PORTRAITS[state.portrait]) {
      const p = YYDY.PORTRAITS[state.portrait];
      el.textContent = p.name + " · " + p.wish;
    } else {
      el.textContent = "还没测本命羊，先领一份羊年好运";
    }
  }

  function boardMetrics() {
    const rows = state.grid.length;
    const cols = state.grid[0].length;
    const hud = document.getElementById("hud");
    const bar = document.getElementById("bottomBar");
    const top = Math.ceil(hud.getBoundingClientRect().height) + 6;
    const bottom = state.h - Math.ceil(bar.getBoundingClientRect().height) - 6;
    const size = Math.floor(Math.min((state.w - 14) / cols, (bottom - top) / rows));
    const left = Math.floor((state.w - size * cols) / 2);
    const boardTop = Math.floor(top + (bottom - top - size * rows) / 2);
    return { rows: rows, cols: cols, size: size, left: left, top: boardTop };
  }

  function cellFromPoint(px, py) {
    const m = boardMetrics();
    const x = Math.floor((px - m.left) / m.size);
    const y = Math.floor((py - m.top) / m.size);
    if (x < 0 || y < 0 || x >= m.cols || y >= m.rows) return null;
    return { x: x, y: y };
  }

  function nianCanEnter(x, y) {
    const row = state.grid[y];
    if (!row || row[x] === "#" || row[x] == null) return false;
    const gate = gateAt(x, y);
    if (gate && !gate.open) return false;
    if (state.exitKeys[key(x, y)]) return false;
    return true;
  }

  function moveNian() {
    if (!state.nian || !state.sheep.length) return;
    const start = key(state.nian.x, state.nian.y);
    const queue = [{ x: state.nian.x, y: state.nian.y }];
    const prev = {};
    prev[start] = null;
    let found = null;
    while (queue.length && !found) {
      const cur = queue.shift();
      if (!(cur.x === state.nian.x && cur.y === state.nian.y) && sheepAt(cur.x, cur.y)) {
        found = cur;
        break;
      }
      for (let i = 0; i < DIRS.length; i++) {
        const nx = cur.x + DIRS[i][0];
        const ny = cur.y + DIRS[i][1];
        const nk = key(nx, ny);
        if (prev[nk] !== undefined) continue;
        if (!nianCanEnter(nx, ny) && !sheepAt(nx, ny)) continue;
        prev[nk] = cur;
        queue.push({ x: nx, y: ny });
      }
    }
    if (!found) return;
    let step = found;
    while (prev[key(step.x, step.y)] && !(prev[key(step.x, step.y)].x === state.nian.x && prev[key(step.x, step.y)].y === state.nian.y)) {
      step = prev[key(step.x, step.y)];
    }
    state.nian.x = step.x;
    state.nian.y = step.y;
  }

  function checkEnd() {
    if (state.nian && sheepAt(state.nian.x, state.nian.y)) {
      state.ended = true;
      showLose("狼追上小羊了");
      return;
    }
    if (!state.sheep.length) {
      state.ended = true;
      const reward = 80 + state.levelIndex * 14 + state.stepsLeft * 10;
      state.money += reward;
      state.levelIndex += 1;
      save();
      document.getElementById("vaultText").textContent = formatMoney(state.money);
      const rank = YYDY.wealthOf(state.money);
      document.getElementById("wealthCircle").innerHTML = rankMarkup(rank);
      document.getElementById("wealthName").textContent = rank.name;
      document.getElementById("wealthRange").textContent = YYDY.wealthRangeText(rank);
      if (state.tickerRankId && state.tickerRankId !== rank.id) fillMarquee(rank.id);
      showWin(reward);
      return;
    }
    if (state.stepsLeft <= 0) {
      state.ended = true;
      showLose("步数用完了");
    }
  }

  function afterAction() {
    state.stepsLeft -= 1;
    state.hintMark = null;
    moveNian();
    updateHud();
    checkEnd();
  }

  function tapSheep(sheep) {
    state.history.push(snapshot());
    const dir = DIRS[sheep.dir];
    let x = sheep.x;
    let y = sheep.y;
    let moved = false;
    while (true) {
      const nx = x + dir[0];
      const ny = y + dir[1];
      if (state.exitKeys[key(nx, ny)]) {
        state.sheep = state.sheep.filter(function (s) { return s !== sheep; });
        state.saved += 1;
        moved = true;
        break;
      }
      if (blocked(nx, ny, false)) break;
      x = nx;
      y = ny;
      moved = true;
    }
    if (!moved) {
      state.history.pop();
      return;
    }
    sheep.x = x;
    sheep.y = y;
    afterAction();
  }

  function tapGate(gate) {
    state.history.push(snapshot());
    gate.open = !gate.open;
    afterAction();
  }

  let lastTouchAt = 0;
  function onTap(ev) {
    if (!state.playing || state.ended) return;
    if (ev.type === "click" && Date.now() - lastTouchAt < 500) return;
    if (ev.type === "touchend") lastTouchAt = Date.now();
    const rect = canvas.getBoundingClientRect();
    const src = ev.changedTouches ? ev.changedTouches[0] : ev;
    const cell = cellFromPoint(src.clientX - rect.left, src.clientY - rect.top);
    if (!cell) return;
    const sheep = sheepAt(cell.x, cell.y);
    if (sheep) return tapSheep(sheep);
    const gate = gateAt(cell.x, cell.y);
    if (gate) tapGate(gate);
  }

  function drawPuff(cx, cy, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawCloudWool(s, color) {
    const spots = [
      [0, 1.6, 11.2], [-7.6, 0.6, 6.6], [7.6, 0.4, 6.6],
      [-4.8, -5.4, 6.6], [5, -5.6, 6.5], [0, -8.2, 6.4],
      [-8.6, 5.6, 5.6], [8.5, 5.4, 5.6], [-4.2, 9.4, 5.8],
      [4.4, 9.3, 5.7], [0, 10.6, 5.4]
    ];
    spots.forEach(function (p) {
      drawPuff(p[0] * s, p[1] * s, p[2] * s, color);
    });
  }

  function sheepGaze(dir) {
    if (dir === 0) return { x: 0, y: -0.55 };
    if (dir === 2) return { x: 0, y: 0.55 };
    if (dir === 3) return { x: -0.7, y: 0 };
    return { x: 0.7, y: 0 };
  }

  function drawSheep(cx, cy, size, dir) {
    ctx.save();
    ctx.translate(cx, cy);
    const s = size / 36;
    const gaze = sheepGaze(dir);
    const faceShift = dir === 1 ? 1.1 : dir === 3 ? -1.1 : 0;
    const faceY = dir === 0 ? -6.1 : dir === 2 ? -4.6 : -5.4;
    const brown = "#6b432b";
    const brownDark = "#3f2618";
    const faceCream = "#f3dfae";

    ctx.fillStyle = "rgba(70, 36, 16, .18)";
    ctx.beginPath();
    ctx.ellipse(0, 15.2 * s, 11.4 * s, 3.1 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = brown;
    [[-6.6, 10.2, 2.9, 6.1], [-2.6, 10.6, 2.9, 5.7], [1.4, 10.6, 2.9, 5.7], [5.2, 10.2, 2.9, 6.1]].forEach(function (leg) {
      ctx.fillRect(leg[0] * s, leg[1] * s, leg[2] * s, leg[3] * s);
    });

    drawCloudWool(s, "#efe6d8");
    drawCloudWool(s, "#fffdf8");
    drawPuff(-2.4 * s, -1.4 * s, 3.4 * s, "#ffffff");

    ctx.fillStyle = brown;
    ctx.beginPath();
    ctx.ellipse(-9.2 * s, -6.8 * s, 4.6 * s, 2.2 * s, -0.42, 0, Math.PI * 2);
    ctx.ellipse(9.2 * s, -6.8 * s, 4.6 * s, 2.2 * s, 0.42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = faceCream;
    ctx.beginPath();
    ctx.ellipse(faceShift * s, faceY * s, 6.8 * s, 6.1 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    drawPuff((faceShift - 2.6) * s, (faceY - 4.2) * s, 3 * s, "#fffdf8");
    drawPuff((faceShift + 0.3) * s, (faceY - 5) * s, 3.2 * s, "#fffdf8");
    drawPuff((faceShift + 3.2) * s, (faceY - 4.1) * s, 2.9 * s, "#fffdf8");

    ctx.fillStyle = brownDark;
    ctx.beginPath();
    ctx.ellipse((faceShift - 2.4) * s, (faceY + 0.1) * s, 1.25 * s, 1.55 * s, 0, 0, Math.PI * 2);
    ctx.ellipse((faceShift + 2.4) * s, (faceY + 0.1) * s, 1.25 * s, 1.55 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc((faceShift - 2) * s + gaze.x * s, (faceY - 0.35) * s + gaze.y * s, 0.46 * s, 0, Math.PI * 2);
    ctx.arc((faceShift + 2.8) * s + gaze.x * s, (faceY - 0.35) * s + gaze.y * s, 0.46 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = brownDark;
    ctx.lineWidth = Math.max(1.05, 0.72 * s);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo((faceShift - 1.2) * s, (faceY + 2.2) * s);
    ctx.quadraticCurveTo(faceShift * s, (faceY + 3.25) * s, (faceShift + 1.2) * s, (faceY + 2.2) * s);
    ctx.stroke();
    ctx.restore();
  }

  function drawWolf(cx, cy, size) {
    const s = size / 34;
    ctx.save();
    ctx.translate(cx, cy + 1);
    ctx.scale(-1, 1);

    ctx.fillStyle = "rgba(40, 30, 20, .22)";
    ctx.beginPath();
    ctx.ellipse(0, 13 * s, 12 * s, 3.4 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#5d554c";
    ctx.beginPath();
    ctx.ellipse(-12 * s, 3 * s, 6.2 * s, 3.4 * s, -0.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#6f675e";
    ctx.beginPath();
    ctx.ellipse(-2 * s, 4.5 * s, 10.5 * s, 7.2 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8a8176";
    ctx.beginPath();
    ctx.ellipse(-1 * s, 6.2 * s, 7.2 * s, 4.2 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#7b736a";
    ctx.beginPath();
    ctx.ellipse(5.5 * s, -1 * s, 8.2 * s, 7.1 * s, 0.08, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#4f4842";
    ctx.beginPath();
    ctx.moveTo(1.2 * s, -6.2 * s);
    ctx.lineTo(2.4 * s, -15.5 * s);
    ctx.lineTo(6.8 * s, -7.2 * s);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(7.4 * s, -6.6 * s);
    ctx.lineTo(11.6 * s, -15.2 * s);
    ctx.lineTo(13.2 * s, -5.6 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#c4a090";
    ctx.beginPath();
    ctx.moveTo(2.6 * s, -7.2 * s);
    ctx.lineTo(3.2 * s, -12.6 * s);
    ctx.lineTo(5.8 * s, -7.6 * s);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(8.6 * s, -7.4 * s);
    ctx.lineTo(11.1 * s, -12.8 * s);
    ctx.lineTo(12.1 * s, -6.6 * s);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#d8cfc4";
    ctx.beginPath();
    ctx.ellipse(11.4 * s, 1.6 * s, 5.2 * s, 3.5 * s, 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1d1714";
    ctx.beginPath();
    ctx.ellipse(15.1 * s, 1.3 * s, 1.7 * s, 1.25 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f0c14a";
    ctx.beginPath();
    ctx.ellipse(6.2 * s, -1.6 * s, 1.7 * s, 2 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1d1714";
    ctx.beginPath();
    ctx.arc(6.5 * s, -1.4 * s, 0.85 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fff8ea";
    ctx.beginPath();
    ctx.moveTo(10.4 * s, 3.4 * s);
    ctx.lineTo(11.2 * s, 5.6 * s);
    ctx.lineTo(12.1 * s, 3.4 * s);
    ctx.fill();

    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, state.w, state.h);
    if (!state.grid.length) return;
    const m = boardMetrics();
    const boardW = m.size * m.cols;
    const boardH = m.size * m.rows;
    ctx.fillStyle = "#5a220e";
    ctx.fillRect(m.left - 5, m.top - 5, boardW + 10, boardH + 10);
    ctx.fillStyle = "#8a4318";
    ctx.fillRect(m.left - 3, m.top - 3, boardW + 6, boardH + 6);
    for (let y = 0; y < m.rows; y++) {
      for (let x = 0; x < m.cols; x++) {
        const px = m.left + x * m.size;
        const py = m.top + y * m.size;
        const cell = state.grid[y][x];
        if (cell === "#") {
          ctx.fillStyle = "#7a3a14";
          ctx.fillRect(px, py, m.size, m.size);
          ctx.fillStyle = "#9a5220";
          ctx.fillRect(px + 2, py + 2, m.size - 4, m.size - 4);
          ctx.fillStyle = "rgba(255, 214, 140, .18)";
          ctx.fillRect(px + 3, py + 3, m.size - 6, 3);
          ctx.fillStyle = "rgba(70, 28, 8, .22)";
          ctx.fillRect(px + Math.floor(m.size * 0.48), py + 4, 2, m.size - 8);
        } else {
          ctx.fillStyle = (x + y) % 2 ? "#f0d7a0" : "#f6e2b4";
          ctx.fillRect(px, py, m.size, m.size);
          ctx.strokeStyle = "rgba(168, 96, 42, .28)";
          ctx.lineWidth = 1;
          ctx.strokeRect(px + 0.5, py + 0.5, m.size - 1, m.size - 1);
        }
        if (state.exitKeys[key(x, y)]) {
          ctx.fillStyle = "#b51218";
          ctx.fillRect(px + 4, py + 4, m.size - 8, m.size - 8);
          ctx.strokeStyle = "#f6c453";
          ctx.lineWidth = 2;
          ctx.strokeRect(px + 6, py + 6, m.size - 12, m.size - 12);
          ctx.fillStyle = "#ffe7a3";
          ctx.font = "bold " + Math.floor(m.size * 0.38) + "px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("福", px + m.size / 2, py + m.size * 0.66);
        }
      }
    }
    state.gates.forEach(function (g) {
      const px = m.left + g.x * m.size;
      const py = m.top + g.y * m.size;
      ctx.fillStyle = g.open ? "#e0bc72" : "#6d3414";
      ctx.fillRect(px + 5, py + 4, m.size - 10, m.size - 8);
      ctx.fillStyle = g.open ? "#f3d48a" : "#8a4a1c";
      ctx.fillRect(px + 8, py + 7, m.size - 16, m.size - 14);
      ctx.fillStyle = "rgba(255, 236, 190, .35)";
      ctx.fillRect(px + 8, py + 7, m.size - 16, 3);
      ctx.fillStyle = "#3d1c0c";
      ctx.beginPath();
      ctx.arc(px + m.size - 12, py + m.size / 2 + 1, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff4dc";
      ctx.font = "bold " + Math.floor(m.size * 0.28) + "px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(g.open ? "开" : "门", px + m.size / 2, py + m.size * 0.66);
    });
    state.sheep.forEach(function (s) {
      drawSheep(m.left + s.x * m.size + m.size / 2, m.top + s.y * m.size + m.size / 2, m.size, s.dir);
    });
    if (state.nian) {
      drawWolf(m.left + state.nian.x * m.size + m.size / 2, m.top + state.nian.y * m.size + m.size / 2, m.size);
    }
    if (state.hintMark) {
      const px = m.left + state.hintMark.x * m.size;
      const py = m.top + state.hintMark.y * m.size;
      ctx.strokeStyle = "#fff4c2";
      ctx.lineWidth = 4;
      ctx.strokeRect(px + 2, py + 2, m.size - 4, m.size - 4);
      ctx.strokeStyle = "#e23b32";
      ctx.lineWidth = 2;
      ctx.strokeRect(px + 5, py + 5, m.size - 10, m.size - 10);
    }
    ctx.textAlign = "left";
  }

  function loop() {
    draw();
    requestAnimationFrame(loop);
  }

  function openModal(html) {
    document.getElementById("modalCard").innerHTML = html;
    document.getElementById("modalRoot").classList.remove("hidden");
  }
  function closeModal() {
    document.getElementById("modalRoot").classList.add("hidden");
  }

  function showWin(reward) {
    const rank = YYDY.wealthOf(state.money);
    openModal(
      "<h3>羊群救回来了</h3><p>这一关通过，奖金 " + formatMoney(reward) + "。当前是 " + rank.name + "。</p>" +
      "<div class='modal-actions'><button class='primary-btn' id='nextBtn'>继续下一关</button></div>"
    );
    document.getElementById("nextBtn").onclick = function () {
      closeModal();
      loadLevel(state.levelIndex);
    };
  }

  function hintMessage(level) {
    if (state.hintMark) {
      if (state.hintMark.type === "g") {
        return "这一次先帮你标出下一步，发亮的就是这扇门。后面就要自己想了。";
      }
      return "这一次先帮你标出下一步，发亮的就是这只羊。后面就要自己想了。";
    }
    if (state.hintStage >= 2) return level.hint2 || level.tip || level.hint;
    if (state.hintStage >= 1) return level.tip || level.hint;
    return level.hint;
  }

  function hintButtonText() {
    if (state.hintStage <= 0) return "提示";
    if (state.hintStage === 1) return "再提示";
    return "已提示";
  }

  function currentBoard() {
    return {
      grid: state.grid,
      sheep: state.sheep,
      gates: state.gates,
      nian: state.nian,
      exitKeys: state.exitKeys,
      steps: state.stepsLeft
    };
  }

  function tryFirstStepHelp() {
    if (state.firstStepHelpUsed || !state.hitDifficulty) return false;
    if (!YYDY.nextAction) return false;
    const action = YYDY.nextAction(currentBoard());
    if (!action) return false;
    state.hintMark = action;
    state.firstStepHelpUsed = true;
    save();
    return true;
  }

  function revealHint() {
    if (!state.playing || state.ended) return;
    if (state.hintStage <= 0) {
      state.hintStage = 1;
      state.hintOpen = true;
      state.hintMark = null;
      tryFirstStepHelp();
      updateHud();
      return;
    }
    if (state.hintStage === 1) {
      state.hintStage = 2;
      state.hintOpen = true;
      state.hintMark = null;
      state.hitDifficulty = true;
      save();
      tryFirstStepHelp();
      updateHud();
    }
  }

  function useHintItem() {
    revealHint();
  }

  function showLose(reason) {
    state.hitDifficulty = true;
    save();
    const helpLine = state.firstStepHelpUsed
      ? "可以重来，重来后还能再看提示。"
      : "可以重来。第一次卡住时，提示会帮你标出下一步。";
    openModal(
      "<h3>这关没救成</h3><p>" + reason + "。" + helpLine + "</p>" +
      "<div class='modal-actions'><button class='primary-btn' id='retryBtn'>重来本关</button>" +
      "<button class='ghost-btn' id='hintLoseBtn'>看提示再试</button></div>"
    );
    document.getElementById("retryBtn").onclick = function () {
      closeModal();
      loadLevel(state.levelIndex);
    };
    document.getElementById("hintLoseBtn").onclick = function () {
      closeModal();
      loadLevel(state.levelIndex);
      useHintItem();
    };
  }

  function showPortrait(best) {
    const p = YYDY.PORTRAITS[best];
    if (!p) return;
    openModal(
      "<div class='portrait-card'><div class='big'>" + p.name + "</div>" +
      "<p>" + p.wish + "</p><p>" + p.line + "</p>" +
      "<p>事业：" + p.dims.事业 + "　健康：" + p.dims.健康 + "<br>感情：" + p.dims.感情 + "　财运：" + p.dims.财运 + "</p></div>" +
      "<div class='modal-actions'>" +
      "<button class='primary-btn' id='sharePortraitBtn'>晒出我的羊年画像</button>" +
      "<button class='ghost-btn' id='closePortraitBtn'>收下这份好运</button></div>"
    );
    document.getElementById("sharePortraitBtn").onclick = function () {
      const text = "我是2027" + p.name + "，" + p.wish + "。我在《羊羊得亿-薅羊毛》已有 " + formatMoney(state.money) + "，来测你的本命羊！";
      if (navigator.share) navigator.share({ title: p.name, text: text }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(text);
    };
    document.getElementById("closePortraitBtn").onclick = closeModal;
  }

  function openQuiz() {
    if (state.portrait && YYDY.PORTRAITS[state.portrait]) {
      showPortrait(state.portrait);
      return;
    }
    const answers = [];
    let step = 0;
    function render() {
      if (step >= YYDY.QUIZ.length) return finishQuiz(answers);
      const item = YYDY.QUIZ[step];
      openModal(
        "<h3>测本命羊 " + (step + 1) + "/3</h3><p>" + item.q + "</p>" +
        item.options.map(function (op) {
          return "<button class='quiz-opt' data-k='" + op.k + "'>" + op.t + "</button>";
        }).join("") +
        "<p class='quiz-note'>纯娱乐小测，不收集生日、姓名或其他隐私。</p>"
      );
      Array.prototype.forEach.call(document.querySelectorAll(".quiz-opt"), function (btn) {
        btn.onclick = function () {
          answers.push(btn.getAttribute("data-k"));
          step += 1;
          render();
        };
      });
    }
    render();
  }

  function finishQuiz(answers) {
    const score = { career: 0, health: 0, love: 0, wealth: 0 };
    answers.forEach(function (k) { score[k] += 1; });
    let best = "wealth";
    Object.keys(score).forEach(function (k) { if (score[k] > score[best]) best = k; });
    state.portrait = best;
    save();
    refreshStartPortrait();
    showPortrait(best);
  }

  function hidePages() {
    document.getElementById("circleScreen").classList.add("hidden");
    document.getElementById("foldScreen").classList.add("hidden");
    if (state.playing) {
      document.getElementById("hud").classList.remove("hidden");
      document.getElementById("bottomBar").classList.remove("hidden");
    }
  }

  function openWealth() {
    closeModal();
    hidePages();
    document.getElementById("hud").classList.add("hidden");
    document.getElementById("bottomBar").classList.add("hidden");
    const current = YYDY.wealthOf(state.money);
    document.getElementById("circleLead").textContent =
      "当前 " + current.name + "，金库 " + formatMoney(state.money) + "。已经开门的羊圈可以进去逛逛，没开门的还要继续攒奖金。";
    document.getElementById("circleGrid").innerHTML = YYDY.WEALTH.map(function (item) {
      const on = item.id === current.id ? " on" : "";
      const locked = state.money < item.min ? " locked" : "";
      const top = item.id === "Y12" ? " top-rank" : "";
      const mark = on ? "<i class='rank-flag'>当前</i>" : "<i class='rank-flag ghost'>&nbsp;</i>";
      const lock = locked ? "<i class='rank-lock' aria-hidden='true'><svg viewBox='0 0 16 16'><rect x='3.2' y='7.1' width='9.6' height='7.1' rx='1.6' fill='#f4e2b8'/><path d='M5.2 7.1 V5.3 a2.8 2.8 0 0 1 5.6 0 V7.1' fill='none' stroke='#f4e2b8' stroke-width='1.7'/><circle cx='8' cy='10.4' r='1.15' fill='#6a5348'/></svg></i>" : "";
      return "<button class='wealth-rank" + on + locked + top + "' data-rank='" + item.id + "' type='button'><b>" + rankMarkup(item) + "</b>" + lock + "<span>" + item.name + "</span>" + mark + "</button>";
    }).join("");
    document.getElementById("circleScreen").classList.remove("hidden");
    Array.prototype.forEach.call(document.querySelectorAll("[data-rank]"), function (btn) {
      btn.onclick = function () {
        const rankId = btn.getAttribute("data-rank");
        const item = YYDY.WEALTH.find(function (rank) { return rank.id === rankId; });
        if (item && state.money < item.min) {
          showLockedCircle(item);
          return;
        }
        openRankDetail(rankId);
      };
    });
  }

  function showLockedCircle(item) {
    const need = Math.max(0, item.min - state.money);
    openModal(
      "<h3>圈门还关着</h3>" +
      "<p>" + item.name + "羊圈要金库到 " + formatMoney(item.min) + " 才开门。你现在有 " + formatMoney(state.money) + "，还差 " + formatMoney(need) + "。</p>" +
      "<p>先把后面的关过了，奖金够了就能进去听羊说话。</p>" +
      "<div class='modal-actions'><button class='primary-btn' id='lockedCircleBtn' type='button'>接着闯关</button></div>"
    );
    document.getElementById("lockedCircleBtn").onclick = function () {
      closeModal();
      hidePages();
    };
  }

  function openRankDetail(rankId) {
    const item = YYDY.WEALTH.find(function (rank) { return rank.id === rankId; });
    if (!item) return;
    if (state.money < item.min) {
      showLockedCircle(item);
      return;
    }
    hidePages();
    document.getElementById("hud").classList.add("hidden");
    document.getElementById("bottomBar").classList.add("hidden");
    const current = YYDY.wealthOf(state.money);
    const life = YYDY.CIRCLE_LIFE[rankId] || YYDY.CIRCLE_LIFE.Y1;
    const n = Number(String(rankId).replace("Y", "")) || 1;
    const flockCount = Math.max(4, 9 - n);
    document.getElementById("foldTitle").textContent = item.name + "羊圈";
    document.getElementById("foldBanner").textContent = item.name + "圈";
    document.getElementById("foldScene").style.setProperty("--fold-sky", life.sky);
    document.getElementById("foldScene").style.setProperty("--fold-ground", life.ground);
    document.getElementById("foldScene").style.setProperty("--fold-fence", life.fence);
    document.getElementById("foldScene").classList.toggle("top-fold", rankId === "Y12");
    document.getElementById("foldName").textContent = item.name;
    document.getElementById("foldRange").textContent = "财富区间：" + YYDY.wealthRangeText(item);
    document.getElementById("foldCrowd").textContent = formatMoney(YYDY.circleCrowd(rankId));
    document.getElementById("foldIntro").textContent = item.intro;
    document.getElementById("foldNews").textContent = YYDY.circleLifePick(rankId, "news");
    document.getElementById("foldTalk").textContent = "点一点圈里的羊，听听它们在说什么。";
    document.getElementById("foldBless").textContent = "";
    if (item.id === current.id) {
      document.getElementById("foldStatus").textContent = "你正在这一圈，可以随便逛逛。";
    } else if (state.money >= item.min) {
      document.getElementById("foldStatus").textContent = "你已经走过这一圈，回来看看也热闹。";
    } else {
      document.getElementById("foldStatus").textContent = "再攒到 " + YYDY.wealthRangeText(item).split(" ")[0] + "，就能正式进这圈。";
    }
    document.getElementById("foldFlock").innerHTML = Array.apply(null, Array(flockCount)).map(function (_, index) {
      return "<button class='fold-sheep' data-talk='" + index + "' type='button'>" + YYDY.foldSheepSvg(rankId, index % 2 === 1) + "</button>";
    }).join("");
    document.getElementById("foldScreen").classList.remove("hidden");
    function speak(index) {
      const line = life.talks[index % life.talks.length];
      document.getElementById("foldTalk").textContent = line;
    }
    Array.prototype.forEach.call(document.querySelectorAll("#foldFlock .fold-sheep"), function (btn) {
      btn.onclick = function () {
        btn.classList.remove("hop");
        void btn.offsetWidth;
        btn.classList.add("hop");
        speak(Number(btn.getAttribute("data-talk")));
      };
    });
    document.getElementById("foldBlessBtn").onclick = function () {
      document.getElementById("foldBless").textContent = YYDY.circleLifePick(rankId, "bless");
    };
    document.getElementById("foldRankList").innerHTML = YYDY.circleRankBoard(rankId, state.money).map(function (row, index) {
      return "<li class='fold-rank-row" + (row.me ? " me" : "") + (index < 3 ? " top" : "") + "'>" +
        "<b>" + (index + 1) + "</b>" +
        "<span>" + row.name + "</span>" +
        "<em>" + formatMoney(row.money) + "</em>" +
        "</li>";
    }).join("");
  }

  function bind() {
    canvas.addEventListener("click", onTap);
    canvas.addEventListener("touchend", function (ev) { ev.preventDefault(); onTap(ev); }, { passive: false });
    window.addEventListener("resize", resize);
    document.getElementById("startBtn").onclick = function () { loadLevel(state.levelIndex); };
    document.getElementById("startQuizBtn").onclick = openQuiz;
    document.getElementById("quizBtn").onclick = openQuiz;
    document.getElementById("wealthChip").onclick = openWealth;
    document.getElementById("closeCircleBtn").onclick = hidePages;
    document.getElementById("backFoldBtn").onclick = openWealth;
    document.getElementById("restartBtn").onclick = function () { if (state.playing) loadLevel(state.levelIndex); };
    document.getElementById("hintBtn").onclick = function () {
      useHintItem();
    };
    document.getElementById("undoBtn").onclick = function () {
      if (!state.history.length || state.ended) return;
      restore(state.history.pop());
      state.hintMark = null;
      updateHud();
    };
  }

  function fillMarquee(playerRankId) {
    const lines = YYDY.circleTickerLines(playerRankId || "");
    const text = lines.join("　　");
    const inner = document.getElementById("marqueeInner");
    inner.innerHTML = "<span>" + text + "</span><span>" + text + "</span>";
    const half = Math.max(1, inner.scrollWidth / 2);
    inner.style.animationDuration = Math.max(90, Math.round(half / 26)) + "s";
    if (playerRankId) state.tickerRankId = playerRankId;
  }

  loadSave();
  resize();
  bind();
  updateHud();
  state.tickerRankId = YYDY.wealthOf(state.money).id;
  fillMarquee("");
  refreshStartPortrait();
  requestAnimationFrame(loop);
})();
