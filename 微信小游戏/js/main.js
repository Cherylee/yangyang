(function () {
  const YYDY = GameGlobal.YYDY;
  const canvas = wx.createCanvas();
  const ctx = canvas.getContext("2d");
  const SAVE_KEY = "yydy_rescue_v2";
  const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const FONT = "sans-serif";

  const state = {
    w: 375,
    h: 667,
    dpr: 1,
    safeTop: 24,
    safeBottom: 8,
    scene: "start",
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
    tickerRankId: "",
    marquee: "",
    marqueeX: 0,
    foldRankId: "",
    foldTalk: "点一点圈里的羊，听听它们在说什么。",
    foldBless: "",
    foldScroll: 0,
    foldMaxScroll: 0,
    modal: null,
    panel: null,
    quizStep: 0,
    quizAnswers: [],
    hits: [],
    touch: null,
    privacyResolve: null,
    rankReady: false,
    rankNeedAuth: false,
    rankMode: "all",
    rankPrevScene: "start",
    rankBox: null,
    signCount: 0,
    lastSignDay: "",
    dividendDay: "",
    totalSignDays: 0,
    daily: { day: "", wins: 0, rescued: 0, visitedFold: false, claimed: {}, bonusClaimed: false },
    toast: "",
    toastUntil: 0
  };

  const RANK_KEY = "yydy_money";
  let openDataContext = null;
  let sharedCanvas = null;
  let userInfoButton = null;

  function currentLevel() {
    return YYDY.getLevel(state.levelIndex);
  }

  function showToast(msg) {
    state.toast = msg;
    state.toastUntil = Date.now() + 2400;
  }

  function ensureDailyState() {
    const today = YYDY.todayKey();
    let changed = false;
    if (!state.daily || state.daily.day !== today) {
      state.daily = {
        day: today,
        wins: 0,
        rescued: 0,
        visitedFold: false,
        claimed: {},
        bonusClaimed: false
      };
      changed = true;
    }
    if (state.signCount >= 7 && state.lastSignDay !== today) {
      state.signCount = 0;
      changed = true;
    }
    if (changed) save();
  }

  function canSignToday() {
    ensureDailyState();
    return state.lastSignDay !== YYDY.todayKey();
  }

  function canClaimDividend() {
    ensureDailyState();
    return state.dividendDay !== YYDY.todayKey();
  }

  function hasDailyNotice() {
    return canSignToday() || canClaimDividend();
  }

  function taskProgress(taskId) {
    ensureDailyState();
    if (taskId === "rescue") return state.daily.rescued || 0;
    if (taskId === "win") return state.daily.wins || 0;
    if (taskId === "visit") return state.daily.visitedFold ? 1 : 0;
    return 0;
  }

  function allTasksClaimed() {
    ensureDailyState();
    return YYDY.DAILY_TASKS.every(function (task) {
      return !!(state.daily.claimed && state.daily.claimed[task.id]);
    });
  }

  function claimableTaskCount() {
    ensureDailyState();
    let count = 0;
    YYDY.DAILY_TASKS.forEach(function (task) {
      if (!(state.daily.claimed && state.daily.claimed[task.id]) && taskProgress(task.id) >= task.target) {
        count += 1;
      }
    });
    if (allTasksClaimed() && !state.daily.bonusClaimed) count += 1;
    return count;
  }

  function hasTaskNotice() {
    return claimableTaskCount() > 0;
  }

  function loadSave() {
    try {
      const data = wx.getStorageSync(SAVE_KEY) || {};
      state.money = data.money || 0;
      state.portrait = data.portrait || "";
      state.levelIndex = Math.max(0, data.levelIndex || 0);
      state.outfits = data.outfits || {};
      state.hintItems = data.hintItems == null ? 1 : Math.max(0, data.hintItems);
      state.firstStepHelpUsed = !!data.firstStepHelpUsed;
      state.hitDifficulty = !!data.hitDifficulty;
      state.signCount = Math.max(0, Math.min(7, data.signCount || 0));
      state.lastSignDay = data.lastSignDay || "";
      state.dividendDay = data.dividendDay || "";
      state.totalSignDays = Math.max(0, data.totalSignDays || 0);
      state.daily = data.daily || { day: "", wins: 0, rescued: 0, visitedFold: false, claimed: {}, bonusClaimed: false };
    } catch (e) {}
    ensureDailyState();
  }

  function save() {
    wx.setStorageSync(SAVE_KEY, {
      money: state.money,
      portrait: state.portrait,
      levelIndex: state.levelIndex,
      outfits: state.outfits,
      hintItems: state.hintItems,
      firstStepHelpUsed: state.firstStepHelpUsed,
      hitDifficulty: state.hitDifficulty,
      signCount: state.signCount,
      lastSignDay: state.lastSignDay,
      dividendDay: state.dividendDay,
      totalSignDays: state.totalSignDays,
      daily: state.daily
    });
  }

  function rankValue() {
    return JSON.stringify({
      wxgame: {
        score: state.money,
        update_time: Math.floor(Date.now() / 1000)
      },
      money: state.money,
      level: state.levelIndex + 1
    });
  }

  function uploadRankScore() {
    if (!wx.setUserCloudStorage) return;
    wx.setUserCloudStorage({
      KVDataList: [{ key: RANK_KEY, value: rankValue() }]
    });
  }

  function hideUserInfoButton() {
    if (userInfoButton) {
      userInfoButton.hide();
    }
  }

  function destroyUserInfoButton() {
    if (userInfoButton) {
      userInfoButton.destroy();
      userInfoButton = null;
    }
  }

  function ensureOpenData() {
    if (openDataContext || !wx.getOpenDataContext) return;
    openDataContext = wx.getOpenDataContext();
    sharedCanvas = openDataContext.canvas;
  }

  function rankBoxHeight() {
    if (state.scene === "rank") {
      return Math.min(494, Math.max(320, state.h - state.safeBottom - 68 - (state.safeTop + 94)));
    }
    return 494;
  }

  function refreshFriendRank(mode) {
    ensureOpenData();
    if (!openDataContext || !sharedCanvas) return;
    const activeMode = mode || (state.scene === "rank" ? state.rankMode : "circle");
    const item = state.scene === "fold"
      ? (YYDY.WEALTH.find(function (rank) { return rank.id === state.foldRankId; }) || YYDY.WEALTH[0])
      : YYDY.wealthOf(state.money);
    const boxH = rankBoxHeight();
    sharedCanvas.width = Math.floor((state.w - 24) * state.dpr);
    sharedCanvas.height = Math.floor(boxH * state.dpr);
    openDataContext.postMessage({
      command: "refresh",
      mode: activeMode,
      rankMin: item.min,
      rankMax: item.max,
      selfMoney: state.money,
      selfLevel: state.levelIndex + 1
    });
  }

  function addMoney(amount) {
    const prevRank = YYDY.wealthOf(state.money);
    state.money += Math.max(0, Math.floor(amount || 0));
    const nextRank = YYDY.wealthOf(state.money);
    if (state.tickerRankId && state.tickerRankId !== nextRank.id) fillMarquee(nextRank.id);
    if (state.rankReady) uploadRankScore();
    return { prevRank: prevRank, nextRank: nextRank, upgraded: nextRank.id !== prevRank.id };
  }

  function showUserInfoButton(x, y, w, h) {
    if (!wx.createUserInfoButton) return;
    if (!userInfoButton) {
      userInfoButton = wx.createUserInfoButton({
        type: "text",
        text: "授权微信头像昵称",
        lang: "zh_CN",
        withCredentials: false,
        style: {
          left: x,
          top: y,
          width: w,
          height: h,
          lineHeight: h,
          backgroundColor: "#f0b429",
          color: "#7a1d12",
          textAlign: "center",
          fontSize: 15,
          borderRadius: 12
        }
      });
      userInfoButton.onTap(function (res) {
        if (res && res.userInfo) {
          state.rankNeedAuth = false;
          state.rankReady = true;
          destroyUserInfoButton();
          uploadRankScore();
          refreshFriendRank();
        }
      });
    } else {
      userInfoButton.style.left = x;
      userInfoButton.style.top = y;
      userInfoButton.style.width = w;
      userInfoButton.style.height = h;
      userInfoButton.show();
    }
  }

  function prepareRankAuth(mode) {
    state.rankReady = false;
    state.rankNeedAuth = false;
    const startRank = function () {
      state.rankNeedAuth = false;
      state.rankReady = true;
      uploadRankScore();
      refreshFriendRank(mode);
    };
    if (wx.requirePrivacyAuthorize) {
      wx.requirePrivacyAuthorize({
        success: startRank,
        fail: function () {
          state.rankNeedAuth = false;
          state.rankReady = false;
        }
      });
    } else {
      startRank();
    }
  }

  function showPrivacyModal(resolve) {
    state.privacyResolve = resolve;
    if (resolve) resolve({ event: "exposureAuthorization" });
    state.modal = {
      title: "用户隐私保护提示",
      lines: [
        "排行榜需要使用你的微信昵称、头像，以及同玩好友排行信息。",
        "请阅读并同意《用户隐私保护指引》后继续。"
      ],
      buttons: [
        { id: "privacyAgree", text: "同意", kind: "gold" },
        { id: "privacyContract", text: "查看隐私保护指引", kind: "ghost-dark" },
        { id: "privacyDisagree", text: "暂不同意", kind: "ghost-dark" }
      ]
    };
  }

  function formatMoney(n) {
    return YYDY.formatMoney(n);
  }

  function resize() {
    const info = wx.getSystemInfoSync();
    state.dpr = Math.min(info.pixelRatio || 1, 2);
    state.w = info.windowWidth;
    state.h = info.windowHeight;
    canvas.width = Math.floor(state.w * state.dpr);
    canvas.height = Math.floor(state.h * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    let top = info.statusBarHeight || 20;
    try {
      const menu = wx.getMenuButtonBoundingClientRect();
      if (menu && menu.bottom) top = menu.bottom + 6;
    } catch (e) {}
    state.safeTop = top;
    state.safeBottom = Math.max(8, info.screenHeight && info.safeArea ? info.screenHeight - info.safeArea.bottom : 8);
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
    state.scene = "play";
    state.modal = null;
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

  function hudHeight() {
    return state.safeTop + 168;
  }

  function barHeight() {
    return 62 + state.safeBottom;
  }

  function boardMetrics() {
    const rows = state.grid.length || 9;
    const cols = (state.grid[0] && state.grid[0].length) || 11;
    const top = hudHeight() + 6;
    const bottom = state.h - barHeight() - 6;
    const size = Math.floor(Math.min((state.w - 14) / cols, (bottom - top) / rows));
    const left = Math.floor((state.w - size * cols) / 2);
    const boardTop = Math.floor(top + (bottom - top - size * rows) / 2);
    return { rows: rows, cols: cols, size: size, left: left, top: boardTop };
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
      ensureDailyState();
      const reward = 80 + state.levelIndex * 14 + state.stepsLeft * 10;
      state.levelIndex += 1;
      state.daily.wins = (state.daily.wins || 0) + 1;
      const gain = addMoney(reward);
      save();
      showWin(reward, gain);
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
    checkEnd();
  }

  function tapSheep(sheep) {
    state.history.push(snapshot());
    const dir = DIRS[sheep.dir];
    let x = sheep.x;
    let y = sheep.y;
    let moved = false;
    let exited = false;
    while (true) {
      const nx = x + dir[0];
      const ny = y + dir[1];
      if (state.exitKeys[key(nx, ny)]) {
        state.sheep = state.sheep.filter(function (s) { return s !== sheep; });
        state.saved += 1;
        moved = true;
        exited = true;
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
    if (exited) {
      ensureDailyState();
      state.daily.rescued = (state.daily.rescued || 0) + 1;
      save();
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

  function tapBoard(px, py) {
    if (!state.playing || state.ended || state.scene !== "play" || state.modal || state.panel) return;
    const m = boardMetrics();
    const x = Math.floor((px - m.left) / m.size);
    const y = Math.floor((py - m.top) / m.size);
    if (x < 0 || y < 0 || x >= m.cols || y >= m.rows) return;
    const sheep = sheepAt(x, y);
    if (sheep) return tapSheep(sheep);
    const gate = gateAt(x, y);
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
    ctx.restore();
  }

  function drawRankSheep(cx, cy, size, rankId) {
    const n = Number(String(rankId).replace("Y", "")) || 1;
    const look = YYDY.rankLook(rankId);
    const s = size / 48;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = look.bg;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fffdf8";
    [[0, 4, 11], [-8, 3, 6], [8, 3, 6], [-5, -4, 6], [5, -4, 6], [0, -8, 7]].forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p[0] * s, p[1] * s, p[2] * s, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = look.ring;
    ctx.beginPath();
    ctx.ellipse(0, 6 * s, 9 * s, 3.2 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = look.ear;
    ctx.beginPath();
    ctx.ellipse(-12 * s, -4 * s, 4.2 * s, 2.4 * s, -0.3, 0, Math.PI * 2);
    ctx.ellipse(12 * s, -4 * s, 4.2 * s, 2.4 * s, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = n >= 11 ? "#f8dcc0" : "#efd0b6";
    ctx.beginPath();
    ctx.ellipse(0, -3 * s, 7.2 * s, 6.4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#17110e";
    ctx.beginPath();
    ctx.ellipse(-2.6 * s, -3.2 * s, 1.3 * s, 1.6 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(2.6 * s, -3.2 * s, 1.3 * s, 1.6 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    if (n === 12) {
      ctx.strokeStyle = "#f0b429";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#c4161c";
      ctx.fillRect(6 * s, 6 * s, 8 * s, 7 * s);
      ctx.fillStyle = "#ffe7a3";
      ctx.font = "bold " + Math.floor(7 * s) + "px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("亿", 10 * s, 12 * s);
    } else if (n >= 9) {
      ctx.fillStyle = "#f0b429";
      ctx.beginPath();
      ctx.moveTo(-7 * s, -12 * s);
      ctx.lineTo(-3 * s, -18 * s);
      ctx.lineTo(0, -13 * s);
      ctx.lineTo(3 * s, -18 * s);
      ctx.lineTo(7 * s, -12 * s);
      ctx.closePath();
      ctx.fill();
    } else if (n >= 6) {
      ctx.fillStyle = "#f0b429";
      ctx.beginPath();
      ctx.arc(8 * s, 6 * s, 2.4 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBoard() {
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
        } else {
          ctx.fillStyle = (x + y) % 2 ? "#f0d7a0" : "#f6e2b4";
          ctx.fillRect(px, py, m.size, m.size);
        }
        if (state.exitKeys[key(x, y)]) {
          ctx.fillStyle = "#b51218";
          ctx.fillRect(px + 4, py + 4, m.size - 8, m.size - 8);
          ctx.strokeStyle = "#f6c453";
          ctx.lineWidth = 2;
          ctx.strokeRect(px + 6, py + 6, m.size - 12, m.size - 12);
          ctx.fillStyle = "#ffe7a3";
          ctx.font = "bold " + Math.floor(m.size * 0.38) + "px " + FONT;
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
      ctx.fillStyle = "#fff4dc";
      ctx.font = "bold " + Math.floor(m.size * 0.28) + "px " + FONT;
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
  }

  function roundRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function fillRound(x, y, w, h, r, color) {
    ctx.fillStyle = color;
    roundRect(x, y, w, h, r);
    ctx.fill();
  }

  function wrapText(text, maxWidth) {
    const chars = String(text || "").split("");
    const lines = [];
    let line = "";
    chars.forEach(function (ch) {
      const next = line + ch;
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = ch;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function addHit(id, x, y, w, h, extra) {
    let hy = y;
    let hh = h;
    if (state.scene === "fold" && !state.modal && !state.panel && y >= state.safeTop + 40) {
      hy = y - state.foldScroll;
      const topLimit = state.safeTop + 40;
      if (hy + hh <= topLimit) return;
      if (hy < topLimit) {
        hh = hy + hh - topLimit;
        hy = topLimit;
      }
    }
    state.hits.push({ id: id, x: x, y: hy, w: w, h: hh, extra: extra });
  }

  function drawDot(x, y) {
    ctx.fillStyle = "#e23b32";
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff8ea";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawButton(id, x, y, w, h, text, kind, fontSize) {
    if (kind === "gold") fillRound(x, y, w, h, 14, "#f0b429");
    else if (kind === "ghost") {
      ctx.strokeStyle = "#fff4dc";
      ctx.lineWidth = 2;
      roundRect(x, y, w, h, 14);
      ctx.stroke();
    } else if (kind === "ghost-dark") {
      ctx.strokeStyle = "#c4161c";
      ctx.lineWidth = 2;
      roundRect(x, y, w, h, 14);
      ctx.stroke();
    } else if (kind === "muted") {
      fillRound(x, y, w, h, 14, "#e6d8be");
    } else {
      fillRound(x, y, w, h, 14, "#fff4dc");
    }
    if (kind === "ghost") ctx.fillStyle = "#fff4dc";
    else if (kind === "ghost-dark") ctx.fillStyle = "#c4161c";
    else if (kind === "muted") ctx.fillStyle = "#8a6a52";
    else ctx.fillStyle = "#7a1d12";
    const size = fontSize || 16;
    ctx.font = "bold " + size + "px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText(text, x + w / 2, y + h / 2 + Math.round(size * 0.36));
    if (id) addHit(id, x, y, w, h);
  }

  function hintMessage(level) {
    if (state.hintMark) {
      if (state.hintMark.type === "g") return "这一次先帮你标出下一步，发亮的就是这扇门。后面就要自己想了。";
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
      return;
    }
    if (state.hintStage === 1) {
      state.hintStage = 2;
      state.hintOpen = true;
      state.hintMark = null;
      state.hitDifficulty = true;
      save();
      tryFirstStepHelp();
    }
  }

  function showWin(reward, gain) {
    const rank = (gain && gain.nextRank) || YYDY.wealthOf(state.money);
    const nextGap = YYDY.nextWealthOf(state.money);
    const lines = ["这一关通过，奖金 +" + formatMoney(reward) + "。"];
    if (gain && gain.upgraded) {
      lines.push("恭喜升入【" + rank.name + "】羊圈！每日红利涨至 " + formatMoney(YYDY.dailyDividendOf(state.money)) + "。");
    } else if (nextGap) {
      lines.push("当前 " + rank.name + "，再攒 " + formatMoney(nextGap.need) + " 进【" + nextGap.next.name + "】。");
    } else {
      lines.push("你已坐稳【得亿羊】圈，继续冲击好友榜最高财富。");
    }
    const buttons = [{ id: "next", text: "继续第 " + (state.levelIndex + 1) + " 关", kind: "gold" }];
    if (claimableTaskCount() > 0) {
      lines.push("今日任务已有新奖励可领！");
      buttons.push({ id: "winTasks", text: "领今日任务奖励", kind: "ghost-dark" });
    }
    state.modal = {
      title: "羊群救回来了",
      lines: lines,
      buttons: buttons
    };
  }

  function showLose(reason) {
    state.hitDifficulty = true;
    save();
    const remain = Math.max(0, state.totalSheep - state.saved);
    const tail = remain === 1 ? "，就差最后 1 只！" : "。";
    const helpLine = state.firstStepHelpUsed
      ? "换个顺序再试，重来后还能再看提示。"
      : "可以重来。第一次卡住时，提示会帮你标出下一步。";
    const nextGap = YYDY.nextWealthOf(state.money);
    const gapLine = nextGap
      ? "再攒 " + formatMoney(nextGap.need) + " 就能解锁【" + nextGap.next.name + "】羊圈。"
      : "当前已是得亿羊圈，破了这关再冲好友榜。";
    state.modal = {
      title: "这关没救成",
      lines: [
        reason + "。本关已救回 " + state.saved + "/" + state.totalSheep + " 只" + tail,
        helpLine,
        gapLine
      ],
      buttons: [
        { id: "retry", text: "重来本关", kind: "gold" },
        { id: "hintLose", text: "看提示再试", kind: "ghost-dark" }
      ]
    };
  }

  function showPortrait(best) {
    const p = YYDY.PORTRAITS[best];
    if (!p) return;
    state.modal = {
      title: p.name,
      lines: [p.wish, p.line, "事业：" + p.dims.事业 + "  健康：" + p.dims.健康, "感情：" + p.dims.感情 + "  财运：" + p.dims.财运],
      buttons: [
        { id: "sharePortrait", text: "晒出我的羊年画像", kind: "gold" },
        { id: "closePortrait", text: "收下这份好运", kind: "ghost-dark" }
      ]
    };
  }

  function openQuiz() {
    if (state.portrait && YYDY.PORTRAITS[state.portrait]) {
      showPortrait(state.portrait);
      return;
    }
    state.quizStep = 0;
    state.quizAnswers = [];
    renderQuiz();
  }

  function renderQuiz() {
    if (state.quizStep >= YYDY.QUIZ.length) return finishQuiz();
    const item = YYDY.QUIZ[state.quizStep];
    state.modal = {
      title: "测本命羊 " + (state.quizStep + 1) + "/3",
      lines: [item.q, "纯娱乐小测，不收集生日、姓名或其他隐私。"],
      buttons: item.options.map(function (op, index) {
        return { id: "quizOption", text: op.t, kind: "gold", extra: op.k, tall: true, index: index };
      })
    };
  }

  function finishQuiz() {
    const score = { career: 0, health: 0, love: 0, wealth: 0 };
    state.quizAnswers.forEach(function (k) { score[k] += 1; });
    let best = "wealth";
    Object.keys(score).forEach(function (k) { if (score[k] > score[best]) best = k; });
    state.portrait = best;
    save();
    showPortrait(best);
  }

  function openWealth() {
    state.modal = null;
    state.panel = null;
    state.scene = "circle";
  }

  function openSignPanel() {
    ensureDailyState();
    state.modal = null;
    state.panel = "sign";
  }

  function openTasksPanel() {
    ensureDailyState();
    state.modal = null;
    state.panel = "tasks";
  }

  function openRankPage(fromScene, mode) {
    state.rankPrevScene = fromScene || (state.scene === "rank" ? state.rankPrevScene : state.scene) || "start";
    state.rankMode = mode || "all";
    state.modal = null;
    state.panel = null;
    state.scene = "rank";
    prepareRankAuth(state.rankMode);
  }

  function claimSignAll() {
    ensureDailyState();
    const today = YYDY.todayKey();
    let total = 0;
    if (canSignToday()) {
      const idx = Math.max(0, Math.min(6, state.signCount));
      total += YYDY.SIGN_REWARDS[idx] || 260;
      state.signCount = idx + 1;
      state.lastSignDay = today;
      state.totalSignDays += 1;
    }
    if (canClaimDividend()) {
      total += YYDY.dailyDividendOf(state.money);
      state.dividendDay = today;
    }
    if (total <= 0) return;
    const gain = addMoney(total);
    save();
    if (gain.upgraded) showToast("领奖 +" + formatMoney(total) + "，升入" + gain.nextRank.name + "！");
    else showToast("今日已领 +" + formatMoney(total) + " 奖金");
  }

  function claimTask(taskId) {
    ensureDailyState();
    const task = YYDY.DAILY_TASKS.find(function (t) { return t.id === taskId; });
    if (!task) return;
    if (state.daily.claimed && state.daily.claimed[taskId]) return;
    if (taskProgress(taskId) < task.target) return;
    state.daily.claimed = state.daily.claimed || {};
    state.daily.claimed[taskId] = true;
    const gain = addMoney(task.reward);
    save();
    if (gain.upgraded) showToast("任务 +" + formatMoney(task.reward) + "，升入" + gain.nextRank.name + "！");
    else showToast("任务奖励 +" + formatMoney(task.reward));
  }

  function claimTaskBonus() {
    ensureDailyState();
    if (!allTasksClaimed() || state.daily.bonusClaimed) return;
    state.daily.bonusClaimed = true;
    const gain = addMoney(YYDY.DAILY_ALL_BONUS);
    save();
    if (gain.upgraded) showToast("全勤 +" + formatMoney(YYDY.DAILY_ALL_BONUS) + "，升入" + gain.nextRank.name + "！");
    else showToast("今日全勤红包 +" + formatMoney(YYDY.DAILY_ALL_BONUS));
  }

  function showLockedCircle(item) {
    const need = Math.max(0, item.min - state.money);
    state.modal = {
      title: "圈门还关着",
      lines: [
        item.name + "羊圈要金库到 " + formatMoney(item.min) + " 才开门。你现在有 " + formatMoney(state.money) + "，还差 " + formatMoney(need) + "。",
        "先把后面的关过了，或者领今日签到和任务奖金，攒够就能进圈。"
      ],
      buttons: [{ id: "lockedBack", text: "接着闯关", kind: "gold" }]
    };
  }

  function openRankDetail(rankId) {
    const item = YYDY.WEALTH.find(function (rank) { return rank.id === rankId; });
    if (!item) return;
    if (state.money < item.min) {
      showLockedCircle(item);
      return;
    }
    state.foldRankId = rankId;
    state.foldTalk = "点一点圈里的羊，听听它们在说什么。";
    state.foldBless = "";
    state.foldScroll = 0;
    state.scene = "fold";
    state.modal = null;
    state.panel = null;
    prepareRankAuth("circle");
  }

  function fillMarquee(playerRankId) {
    const lines = YYDY.circleTickerLines(playerRankId || "");
    state.marquee = lines.join("　　");
    if (playerRankId) state.tickerRankId = playerRankId;
  }

  function drawBackground() {
    const g = ctx.createLinearGradient(0, 0, 0, state.h);
    g.addColorStop(0, "#d61f28");
    g.addColorStop(0.42, "#9d1218");
    g.addColorStop(1, "#6d0d12");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, state.w, state.h);
  }

  function drawStart() {
    ensureDailyState();
    const rank = YYDY.wealthOf(state.money);
    const nextGap = YYDY.nextWealthOf(state.money);
    const top = state.safeTop;

    ctx.fillStyle = "#fff4dc";
    ctx.font = "14px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText("2027 丁未羊年", state.w / 2, top + 46);
    ctx.font = "bold 32px " + FONT;
    ctx.fillText("羊羊得亿", state.w / 2, top + 90);
    ctx.font = "bold 20px " + FONT;
    ctx.fillText("- 拯救羊群 -", state.w / 2, top + 120);
    ctx.font = "13px " + FONT;
    const tag = wrapText("点开门，点小羊，躲开追来的狼，把羊群一只只救回福字羊圈。", state.w - 56);
    tag.forEach(function (line, i) {
      ctx.fillText(line, state.w / 2, top + 150 + i * 20);
    });
    const portrait = state.portrait && YYDY.PORTRAITS[state.portrait]
      ? YYDY.PORTRAITS[state.portrait].name + " · " + YYDY.PORTRAITS[state.portrait].wish
      : "还没测本命羊，先领一份羊年好运";
    ctx.fillStyle = "#ffe7a3";
    ctx.font = "13px " + FONT;
    ctx.fillText(portrait, state.w / 2, top + 198);

    const cardY = top + 216;
    fillRound(24, cardY, state.w - 48, 56, 14, "#fff6e4");
    drawRankSheep(54, cardY + 28, 40, rank.id);
    ctx.textAlign = "left";
    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 14px " + FONT;
    ctx.fillText("当前 " + rank.name + " · 金库 " + formatMoney(state.money), 84, cardY + 24);
    ctx.fillStyle = "#c4161c";
    ctx.font = "12px " + FONT;
    ctx.fillText(
      nextGap ? ("距【" + nextGap.next.name + "】还差 " + formatMoney(nextGap.need)) : "已登顶得亿羊圈 · 冲刺好友榜",
      84,
      cardY + 43
    );
    ctx.textAlign = "right";
    ctx.fillStyle = "#8a4a2a";
    ctx.font = "11px " + FONT;
    ctx.fillText("羊圈 ›", state.w - 36, cardY + 32);
    addHit("wealth", 24, cardY, state.w - 48, 56);

    const startY = Math.max(cardY + 72, Math.floor(state.h * 0.49));
    const startText = state.levelIndex > 0 ? ("继续第 " + (state.levelIndex + 1) + " 关") : "开始闯关 · 第 1 关";
    drawButton("start", 32, startY, state.w - 64, 48, startText, "gold", 17);

    const rowY = startY + 60;
    const gap = 8;
    const btnW = (state.w - 64 - gap * 2) / 3;
    drawButton("openSign", 32, rowY, btnW, 42, "每日签到", "plain", 13);
    if (hasDailyNotice()) drawDot(32 + btnW - 6, rowY + 6);
    drawButton("openTasks", 32 + btnW + gap, rowY, btnW, 42, "今日任务", "plain", 13);
    if (hasTaskNotice()) drawDot(32 + btnW * 2 + gap - 6, rowY + 6);
    drawButton("openRank", 32 + (btnW + gap) * 2, rowY, btnW, 42, "好友排行", "plain", 13);

    drawButton("startQuiz", 32, rowY + 54, state.w - 64, 42, state.portrait ? "查看我的羊年画像" : "先测本命羊", "ghost", 15);
  }

  function drawHud() {
    const level = currentLevel();
    const rank = YYDY.wealthOf(state.money);
    const top = state.safeTop;
    const leftW = state.w * 0.46;
    fillRound(10, top, leftW, 58, 14, "#fff6e4");
    ctx.fillStyle = "#8a4a2a";
    ctx.font = "11px " + FONT;
    ctx.textAlign = "left";
    ctx.fillText("第 " + level.id + " 关", 20, top + 18);
    ctx.fillStyle = "#c4161c";
    ctx.font = "bold 17px " + FONT;
    ctx.fillText(level.title, 20, top + 42);

    fillRound(10 + leftW - 50, top + 6, 44, 18, 9, "#f3d7b0");
    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 10px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText("‹ 首页", 10 + leftW - 28, top + 18);
    addHit("goHome", 10 + leftW - 54, top, 54, 28);

    fillRound(leftW + 18, top, state.w * 0.54 - 28, 58, 16, "#f6c453");
    drawRankSheep(leftW + 46, top + 29, 42, rank.id);
    ctx.fillStyle = "#7a1d12";
    ctx.font = "11px " + FONT;
    ctx.textAlign = "left";
    ctx.fillText("洋洋财富圈", leftW + 72, top + 18);
    ctx.font = "bold 15px " + FONT;
    ctx.fillStyle = "#8d0d14";
    ctx.fillText(rank.name, leftW + 72, top + 36);
    ctx.font = "11px " + FONT;
    ctx.fillStyle = "#7a1d12";
    ctx.fillText(YYDY.wealthRangeText(rank), leftW + 72, top + 52);
    addHit("wealth", leftW + 18, top, state.w * 0.54 - 28, 58);

    fillRound(10, top + 66, state.w - 20, 78, 14, "#fff6e4");
    const stats = [
      ["剩余步数", String(state.stepsLeft)],
      ["已救回", state.saved + "/" + state.totalSheep],
      ["奖金", formatMoney(state.money)]
    ];
    stats.forEach(function (item, i) {
      const x = 18 + i * ((state.w - 36) / 3);
      const w = (state.w - 48) / 3;
      fillRound(x, top + 74, w, 40, 10, "#fffdf6");
      ctx.fillStyle = "#8a4a2a";
      ctx.font = "11px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText(item[0], x + w / 2, top + 88);
      ctx.fillStyle = "#c4161c";
      ctx.font = "bold 18px " + FONT;
      ctx.fillText(item[1], x + w / 2, top + 108);
    });
    ctx.fillStyle = "#7a3b22";
    ctx.font = "12px " + FONT;
    ctx.textAlign = "left";
    const hintLines = wrapText(hintMessage(level), state.w - 36);
    ctx.fillText(hintLines[0] || "", 18, top + 132);
    if (hintLines[1]) ctx.fillText(hintLines[1], 18, top + 146);

    ctx.save();
    ctx.beginPath();
    ctx.rect(10, top + 148, state.w - 20, 16);
    ctx.clip();
    ctx.fillStyle = "rgba(255, 232, 196, .58)";
    ctx.font = "11px " + FONT;
    ctx.textAlign = "left";
    const text = state.marquee || "";
    const width = ctx.measureText(text).width + 42;
    state.marqueeX -= 0.35;
    if (state.marqueeX < -width) state.marqueeX = 0;
    ctx.fillText(text, 12 + state.marqueeX, top + 160);
    ctx.fillText(text, 12 + state.marqueeX + width, top + 160);
    ctx.restore();
  }

  function drawBottom() {
    const y = state.h - barHeight() + 8;
    const gap = 8;
    const w = (state.w - 20 - gap * 3) / 4;
    const labels = [
      ["restart", "重来", "plain"],
      ["hint", hintButtonText(), "gold"],
      ["undo", "撤销", "plain"],
      ["quiz", "测本命羊", "plain"]
    ];
    labels.forEach(function (item, i) {
      drawButton(item[0], 10 + i * (w + gap), y, w, 42, item[1], item[2], 14);
    });
  }

  function drawCircle() {
    ensureDailyState();
    fillRound(12, state.safeTop, 64, 32, 12, "#fff4dc");
    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 14px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText("返回", 44, state.safeTop + 21);
    addHit("closeCircle", 12, state.safeTop, 64, 32);
    ctx.fillStyle = "#fff4dc";
    ctx.font = "bold 20px " + FONT;
    ctx.fillText("洋洋财富圈", state.w / 2, state.safeTop + 24);

    const current = YYDY.wealthOf(state.money);
    const nextGap = YYDY.nextWealthOf(state.money);
    ctx.font = "12px " + FONT;
    const gapDesc = nextGap ? ("距【" + nextGap.next.name + "】还差 " + formatMoney(nextGap.need) + "。") : "已集齐全部羊圈！";
    const lead = wrapText("当前 " + current.name + "，金库 " + formatMoney(state.money) + "。" + gapDesc, state.w - 32);
    lead.forEach(function (line, i) {
      ctx.fillText(line, state.w / 2, state.safeTop + 50 + i * 17);
    });

    const barY = state.safeTop + 86;
    const barGap = 8;
    const barW = (state.w - 24 - barGap * 2) / 3;
    drawButton("openSign", 12, barY, barW, 34, "每日签到", "gold", 13);
    if (hasDailyNotice()) drawDot(12 + barW - 6, barY + 6);
    drawButton("openTasks", 12 + barW + barGap, barY, barW, 34, "今日任务", "plain", 13);
    if (hasTaskNotice()) drawDot(12 + barW * 2 + barGap - 6, barY + 6);
    drawButton("openRankFromCircle", 12 + (barW + barGap) * 2, barY, barW, 34, "好友总榜", "plain", 13);

    const cols = 4;
    const gap = 8;
    const cardW = (state.w - 24 - gap * 3) / 4;
    const cardH = 88;
    YYDY.WEALTH.forEach(function (item, index) {
      const col = index % cols;
      const row = Math.floor(index / cols);
      const x = 12 + col * (cardW + gap);
      const y = barY + 46 + row * (cardH + 8);
      const locked = state.money < item.min;
      fillRound(x, y, cardW, cardH, 14, locked ? "#8a6a62" : "#f3d7b0");
      drawRankSheep(x + cardW / 2, y + 32, 44, item.id);
      ctx.fillStyle = locked ? "#f4e2b8" : "#7a1d12";
      ctx.font = "bold 12px " + FONT;
      ctx.fillText(item.name, x + cardW / 2, y + 72);
      if (item.id === current.id) {
        ctx.fillStyle = "#c4161c";
        ctx.font = "10px " + FONT;
        ctx.fillText("当前", x + cardW / 2, y + 84);
      }
      if (locked) {
        ctx.fillStyle = "#f4e2b8";
        ctx.fillRect(x + cardW - 18, y + 8, 10, 8);
        ctx.strokeStyle = "#f4e2b8";
        ctx.strokeRect(x + cardW - 16, y + 4, 6, 6);
      }
      addHit("rank", x, y, cardW, cardH, item.id);
    });
  }

  function drawFold() {
    const item = YYDY.WEALTH.find(function (rank) { return rank.id === state.foldRankId; }) || YYDY.WEALTH[0];
    const life = YYDY.CIRCLE_LIFE[item.id] || YYDY.CIRCLE_LIFE.Y1;
    const current = YYDY.wealthOf(state.money);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, state.safeTop + 40, state.w, state.h - state.safeTop - 40);
    ctx.clip();
    ctx.translate(0, -state.foldScroll);
    let y = state.safeTop + 48;
    fillRound(12, y, state.w - 24, 168, 16, life.sky);
    ctx.fillStyle = life.ground;
    ctx.fillRect(12, y + 108, state.w - 24, 60);
    ctx.fillStyle = "#fff4dc";
    ctx.font = "bold 13px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText(item.name + "圈", state.w / 2, y + 22);
    const n = Number(String(item.id).replace("Y", "")) || 1;
    const flockCount = Math.max(4, 9 - n);
    for (let i = 0; i < flockCount; i++) {
      const sx = 40 + (i % 4) * ((state.w - 80) / 3);
      const sy = y + 70 + Math.floor(i / 4) * 46;
      drawRankSheep(sx, sy, 40, item.id);
      addHit("foldSheep", sx - 22, sy - 22, 44, 44, i);
    }
    y += 180;
    fillRound(18, y, state.w - 36, 44, 12, "#fff4dc");
    ctx.fillStyle = "#7a3b22";
    ctx.font = "13px " + FONT;
    wrapText(state.foldTalk, state.w - 56).slice(0, 2).forEach(function (line, i) {
      ctx.fillText(line, state.w / 2, y + 18 + i * 16);
    });
    y += 56;
    ctx.fillStyle = "#fff4dc";
    ctx.font = "bold 20px " + FONT;
    ctx.fillText(item.name, state.w / 2, y + 20);
    ctx.font = "13px " + FONT;
    ctx.fillText("财富区间：" + YYDY.wealthRangeText(item), state.w / 2, y + 42);
    ctx.fillText("羊圈人数 " + formatMoney(YYDY.circleCrowd(item.id)), state.w / 2, y + 62);
    const status = item.id === current.id
      ? "你正在这一圈，可以随便逛逛。"
      : "你已经走过这一圈，回来看看也热闹。";
    ctx.fillText(status, state.w / 2, y + 82);
    wrapText(item.intro, state.w - 48).forEach(function (line, i) {
      ctx.fillText(line, state.w / 2, y + 104 + i * 18);
    });
    y += 150;
    fillRound(12, y, state.w - 24, 118, 14, "#fff8ea");
    ctx.fillStyle = "#c4161c";
    ctx.font = "bold 15px " + FONT;
    ctx.fillText("今日圈里见闻", state.w / 2, y + 24);
    ctx.fillStyle = "#7a3b22";
    ctx.font = "13px " + FONT;
    wrapText(YYDY.circleLifePick(item.id, "news"), state.w - 48).forEach(function (line, i) {
      ctx.fillText(line, state.w / 2, y + 46 + i * 16);
    });
    drawButton("bless", 36, y + 72, state.w - 72, 34, "听听本圈口彩", "gold", 14);
    if (state.foldBless) {
      ctx.fillStyle = "#7a1d12";
      ctx.font = "12px " + FONT;
      ctx.fillText(state.foldBless, state.w / 2, y + 116);
    }
    y += 132;
    const rankH = 494;
    fillRound(12, y, state.w - 24, rankH, 14, "#fff8ea");
    state.rankBox = { x: 12, y: y - state.foldScroll, w: state.w - 24, h: rankH };
    if (!state.rankReady) {
      ctx.fillStyle = "#c4161c";
      ctx.font = "bold 15px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("本圈排行榜", state.w / 2, y + 28);
      ctx.fillStyle = "#7a3b22";
      ctx.font = "13px " + FONT;
      ctx.fillText(state.rankNeedAuth ? "授权后显示微信头像和昵称" : "同意隐私保护指引后显示好友排行（点击重试）", state.w / 2, y + 64);
      addHit("retryRankAuth", 12, y, state.w - 24, rankH);
    }
    y += rankH + 16;
    state.foldMaxScroll = Math.max(0, y - state.h + 20);
    ctx.restore();
    if (state.rankReady && sharedCanvas) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, state.safeTop + 40, state.w, state.h - state.safeTop - 40);
      ctx.clip();
      ctx.drawImage(sharedCanvas, 12, state.rankBox.y, state.w - 24, rankH);
      ctx.restore();
    }

    fillRound(12, state.safeTop, 84, 32, 12, "#fff4dc");
    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 13px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText("返回羊圈", 54, state.safeTop + 21);
    addHit("backFold", 12, state.safeTop, 84, 32);
    ctx.fillStyle = "#fff4dc";
    ctx.font = "bold 18px " + FONT;
    ctx.fillText(item.name + "羊圈", state.w / 2, state.safeTop + 24);
  }

  function drawRank() {
    const current = YYDY.wealthOf(state.money);
    fillRound(12, state.safeTop, 64, 32, 12, "#fff4dc");
    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 14px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText("返回", 44, state.safeTop + 21);
    addHit("closeRank", 12, state.safeTop, 64, 32);
    ctx.fillStyle = "#fff4dc";
    ctx.font = "bold 20px " + FONT;
    ctx.fillText("好友排行榜", state.w / 2, state.safeTop + 24);

    const tabY = state.safeTop + 44;
    const tabW = (state.w - 32) / 2;
    drawButton("tabRankAll", 12, tabY, tabW, 36, "好友总榜", state.rankMode === "all" ? "gold" : "plain", 14);
    drawButton("tabRankCircle", 20 + tabW, tabY, tabW, 36, "本圈榜(" + current.name + ")", state.rankMode === "circle" ? "gold" : "plain", 13);

    const boxY = state.safeTop + 94;
    const boxH = rankBoxHeight();
    fillRound(12, boxY, state.w - 24, boxH, 14, "#fff8ea");
    state.rankBox = { x: 12, y: boxY, w: state.w - 24, h: boxH };
    if (state.rankReady && sharedCanvas) {
      ctx.drawImage(sharedCanvas, 12, boxY, state.w - 24, boxH);
    } else {
      ctx.fillStyle = "#c4161c";
      ctx.font = "bold 16px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText(state.rankMode === "all" ? "同玩好友总榜" : "本圈排行榜", state.w / 2, boxY + 34);
      ctx.fillStyle = "#7a3b22";
      ctx.font = "13px " + FONT;
      ctx.fillText("同意隐私保护指引后显示微信好友头像和昵称", state.w / 2, boxY + 72);
      drawButton("retryRankAuth", 48, boxY + 98, state.w - 96, 40, "点此授权查看排行", "gold", 14);
    }

    const shareY = state.h - state.safeBottom - 54;
    drawButton("shareRank", 24, shareY, state.w - 48, 44, "邀请微信好友来比拼", "gold", 15);
  }

  function drawSignPanel() {
    ensureDailyState();
    ctx.fillStyle = "rgba(40, 8, 10, .6)";
    ctx.fillRect(0, 0, state.w, state.h);
    addHit("panelBackdrop", 0, 0, state.w, state.h);

    const cardW = state.w - 28;
    const cardH = 448;
    const x = 14;
    const y = Math.max(state.safeTop + 12, Math.floor((state.h - cardH) / 2));
    fillRound(x, y, cardW, cardH, 18, "#fff8ea");

    ctx.fillStyle = "#c4161c";
    ctx.font = "bold 20px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText("每日签到领红包", state.w / 2, y + 34);
    fillRound(x + cardW - 38, y + 10, 28, 28, 14, "#f3d7b0");
    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 16px " + FONT;
    ctx.fillText("×", x + cardW - 24, y + 29);
    addHit("closePanel", x + cardW - 44, y + 6, 38, 36);

    ctx.fillStyle = "#8a4a2a";
    ctx.font = "12px " + FONT;
    ctx.fillText("已累计签到 " + state.totalSignDays + " 天 · 第 7 天领大红包", state.w / 2, y + 56);

    const signedToday = !canSignToday();
    const currentIdx = signedToday ? Math.max(0, state.signCount - 1) : state.signCount;
    const gap = 8;
    const topW = (cardW - 28 - gap * 3) / 4;
    for (let i = 0; i < 4; i++) {
      const cx = x + 14 + i * (topW + gap);
      const cy = y + 72;
      const done = i < state.signCount;
      const active = !signedToday && i === currentIdx;
      fillRound(cx, cy, topW, 74, 12, active ? "#f6c453" : (done ? "#ead8ba" : "#fffdf6"));
      if (active) {
        ctx.strokeStyle = "#c4161c";
        ctx.lineWidth = 2;
        roundRect(cx, cy, topW, 74, 12);
        ctx.stroke();
      }
      ctx.fillStyle = "#7a1d12";
      ctx.font = "bold 12px " + FONT;
      ctx.fillText("第" + (i + 1) + "天", cx + topW / 2, cy + 20);
      ctx.fillStyle = "#c4161c";
      ctx.font = "bold 14px " + FONT;
      ctx.fillText("+" + YYDY.SIGN_REWARDS[i], cx + topW / 2, cy + 44);
      ctx.fillStyle = done ? "#1f8a4c" : (active ? "#7a1d12" : "#9a7a62");
      ctx.font = "11px " + FONT;
      ctx.fillText(done ? "已领" : (active ? "今天领" : "待领"), cx + topW / 2, cy + 63);
    }

    const botW = (cardW - 28 - gap * 2) / 3;
    for (let i = 4; i < 7; i++) {
      const col = i - 4;
      const cx = x + 14 + col * (botW + gap);
      const cy = y + 154;
      const done = i < state.signCount;
      const active = !signedToday && i === currentIdx;
      fillRound(cx, cy, botW, 78, 12, active ? "#f6c453" : (done ? "#ead8ba" : (i === 6 ? "#ffe7c2" : "#fffdf6")));
      if (active) {
        ctx.strokeStyle = "#c4161c";
        ctx.lineWidth = 2;
        roundRect(cx, cy, botW, 78, 12);
        ctx.stroke();
      }
      ctx.fillStyle = "#7a1d12";
      ctx.font = "bold 12px " + FONT;
      ctx.fillText(i === 6 ? "第7天大红包" : ("第" + (i + 1) + "天"), cx + botW / 2, cy + 22);
      ctx.fillStyle = "#c4161c";
      ctx.font = "bold 15px " + FONT;
      ctx.fillText("+" + YYDY.SIGN_REWARDS[i], cx + botW / 2, cy + 46);
      ctx.fillStyle = done ? "#1f8a4c" : (active ? "#7a1d12" : "#9a7a62");
      ctx.font = "11px " + FONT;
      ctx.fillText(done ? "已领" : (active ? "今天领" : "待领"), cx + botW / 2, cy + 66);
    }

    const rank = YYDY.wealthOf(state.money);
    const dividend = YYDY.dailyDividendOf(state.money);
    const divCardY = y + 246;
    fillRound(x + 14, divCardY, cardW - 28, 76, 14, "#fff2d6");
    drawRankSheep(x + 48, divCardY + 38, 42, rank.id);
    ctx.textAlign = "left";
    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 14px " + FONT;
    ctx.fillText("今日【" + rank.name + "】红利：+" + formatMoney(dividend), x + 80, divCardY + 31);
    ctx.fillStyle = "#8a4a2a";
    ctx.font = "12px " + FONT;
    ctx.fillText("羊圈等级越高，每天上线白领越多", x + 80, divCardY + 52);
    ctx.textAlign = "right";
    ctx.fillStyle = canClaimDividend() ? "#c4161c" : "#1f8a4c";
    ctx.font = "bold 12px " + FONT;
    ctx.fillText(canClaimDividend() ? "可领" : "已领", x + cardW - 26, divCardY + 31);

    let claimable = 0;
    if (canSignToday()) claimable += YYDY.SIGN_REWARDS[Math.max(0, Math.min(6, state.signCount))] || 260;
    if (canClaimDividend()) claimable += dividend;

    if (claimable > 0) {
      drawButton("claimSignAll", x + 18, y + 340, cardW - 36, 44, "一键领取今日 +" + formatMoney(claimable), "gold", 15);
    } else {
      drawButton("closePanel", x + 18, y + 340, cardW - 36, 44, "今日奖励已领完 · 明天再来", "muted", 14);
    }
    drawButton("closePanel", x + 18, y + 392, cardW - 36, 38, "返回", "ghost-dark", 14);
  }

  function drawTasksPanel() {
    ensureDailyState();
    ctx.fillStyle = "rgba(40, 8, 10, .6)";
    ctx.fillRect(0, 0, state.w, state.h);
    addHit("panelBackdrop", 0, 0, state.w, state.h);

    const cardW = state.w - 28;
    const cardH = 448;
    const x = 14;
    const y = Math.max(state.safeTop + 12, Math.floor((state.h - cardH) / 2));
    fillRound(x, y, cardW, cardH, 18, "#fff8ea");

    ctx.fillStyle = "#c4161c";
    ctx.font = "bold 20px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText("今日任务", state.w / 2, y + 34);
    fillRound(x + cardW - 38, y + 10, 28, 28, 14, "#f3d7b0");
    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 16px " + FONT;
    ctx.fillText("×", x + cardW - 24, y + 29);
    addHit("closePanel", x + cardW - 44, y + 6, 38, 36);

    ctx.fillStyle = "#8a4a2a";
    ctx.font = "12px " + FONT;
    ctx.fillText("每日零点刷新 · 完成 3 项再拿全勤红包", state.w / 2, y + 56);

    YYDY.DAILY_TASKS.forEach(function (task, index) {
      const ty = y + 72 + index * 82;
      const prog = Math.min(task.target, taskProgress(task.id));
      const claimed = !!(state.daily.claimed && state.daily.claimed[task.id]);
      const ready = !claimed && prog >= task.target;
      fillRound(x + 14, ty, cardW - 28, 72, 12, "#fff2d6");

      ctx.textAlign = "left";
      ctx.fillStyle = "#7a1d12";
      ctx.font = "bold 14px " + FONT;
      ctx.fillText(task.title, x + 26, ty + 24);
      ctx.fillStyle = "#c4161c";
      ctx.font = "bold 12px " + FONT;
      ctx.fillText("+" + task.reward, x + 26, ty + 43);

      const barX = x + 74;
      const barW = cardW - 186;
      fillRound(barX, ty + 35, barW, 10, 5, "#ebd5b0");
      if (prog > 0) {
        fillRound(barX, ty + 35, Math.max(10, Math.floor(barW * (prog / task.target))), 10, 5, "#f0b429");
      }
      ctx.fillStyle = "#8a4a2a";
      ctx.font = "11px " + FONT;
      ctx.fillText(prog + "/" + task.target, barX + barW + 8, ty + 44);
      ctx.fillText(task.desc, x + 26, ty + 62);

      const bx = x + cardW - 92;
      const by = ty + 18;
      if (claimed) {
        drawButton(null, bx, by, 68, 32, "已领", "muted", 12);
      } else if (ready) {
        drawButton("claimTask", bx, by, 68, 32, "领奖", "gold", 13);
        state.hits[state.hits.length - 1].extra = task.id;
      } else {
        drawButton("goTask", bx, by, 68, 32, "去完成", "ghost-dark", 12);
        state.hits[state.hits.length - 1].extra = task.id;
      }
    });

    const bonusY = y + 324;
    fillRound(x + 14, bonusY, cardW - 28, 62, 12, "#ffe5b4");
    ctx.textAlign = "left";
    ctx.fillStyle = "#c4161c";
    ctx.font = "bold 14px " + FONT;
    ctx.fillText("今日全勤大红包：+" + YYDY.DAILY_ALL_BONUS, x + 26, bonusY + 26);
    ctx.fillStyle = "#7a3b22";
    ctx.font = "12px " + FONT;
    ctx.fillText("领完上方 3 个任务即可额外领取", x + 26, bonusY + 46);
    const doneCount = YYDY.DAILY_TASKS.filter(function (t) { return !!(state.daily.claimed && state.daily.claimed[t.id]); }).length;
    if (state.daily.bonusClaimed) {
      drawButton(null, x + cardW - 96, bonusY + 15, 72, 32, "已领", "muted", 12);
    } else if (doneCount >= 3) {
      drawButton("claimTaskBonus", x + cardW - 96, bonusY + 15, 72, 32, "领全勤", "gold", 13);
    } else {
      drawButton(null, x + cardW - 96, bonusY + 15, 72, 32, doneCount + "/3", "muted", 12);
    }

    drawButton("closePanel", x + 18, y + 396, cardW - 36, 38, "返回", "ghost-dark", 14);
  }

  function drawModal() {
    if (!state.modal) return;
    ctx.fillStyle = "rgba(40, 8, 10, .55)";
    ctx.fillRect(0, 0, state.w, state.h);
    addHit("modalBackdrop", 0, 0, state.w, state.h);
    const cardW = state.w - 48;
    const btnH = 40;
    const btnGap = 8;
    let textH = 36;
    ctx.font = "14px " + FONT;
    state.modal.lines.forEach(function (line) {
      textH += wrapText(line, cardW - 36).length * 20 + 6;
    });
    const buttons = state.modal.buttons || [];
    const cardH = 28 + textH + buttons.length * (btnH + btnGap) + 16;
    const x = 24;
    const y = Math.max(state.safeTop + 20, (state.h - cardH) / 2);
    fillRound(x, y, cardW, cardH, 18, "#fff8ea");
    ctx.fillStyle = "#c4161c";
    ctx.font = "bold 20px " + FONT;
    ctx.textAlign = "center";
    ctx.fillText(state.modal.title, state.w / 2, y + 34);
    ctx.fillStyle = "#7a3b22";
    ctx.font = "14px " + FONT;
    let ty = y + 60;
    state.modal.lines.forEach(function (line) {
      wrapText(line, cardW - 36).forEach(function (part) {
        ctx.fillText(part, state.w / 2, ty);
        ty += 20;
      });
      ty += 6;
    });
    buttons.forEach(function (btn, index) {
      const by = ty + 8 + index * (btnH + btnGap);
      if (btn.kind === "ghost-dark") {
        ctx.strokeStyle = "#c4161c";
        ctx.lineWidth = 2;
        roundRect(x + 18, by, cardW - 36, btnH, 12);
        ctx.stroke();
        ctx.fillStyle = "#c4161c";
        ctx.font = "bold 14px " + FONT;
        ctx.fillText(btn.text, state.w / 2, by + 26);
        addHit(btn.id, x + 18, by, cardW - 36, btnH, btn.extra);
      } else {
        drawButton(btn.id, x + 18, by, cardW - 36, btnH, btn.text, "gold");
        state.hits[state.hits.length - 1].extra = btn.extra;
      }
    });
  }

  function drawToast() {
    if (!state.toast || Date.now() > state.toastUntil) return;
    ctx.font = "bold 14px " + FONT;
    const tw = Math.min(state.w - 40, Math.max(160, ctx.measureText(state.toast).width + 36));
    const tx = (state.w - tw) / 2;
    const ty = state.safeTop + 14;
    fillRound(tx, ty, tw, 36, 18, "#7a1d12");
    ctx.strokeStyle = "#f6c453";
    ctx.lineWidth = 2;
    roundRect(tx, ty, tw, 36, 18);
    ctx.stroke();
    ctx.fillStyle = "#ffe7a3";
    ctx.textAlign = "center";
    ctx.fillText(state.toast, state.w / 2, ty + 23);
  }

  function draw() {
    state.hits = [];
    drawBackground();
    if (state.scene === "start") drawStart();
    else if (state.scene === "circle") drawCircle();
    else if (state.scene === "fold") drawFold();
    else if (state.scene === "rank") drawRank();
    else {
      drawHud();
      drawBoard();
      drawBottom();
    }
    if (state.panel === "sign") drawSignPanel();
    else if (state.panel === "tasks") drawTasksPanel();
    drawModal();
    drawToast();
    if ((state.scene === "fold" || state.scene === "rank") && state.rankNeedAuth && !state.modal && !state.panel && state.rankBox) {
      const btnY = state.rankBox.y + 88;
      if (btnY > state.safeTop + 40 && btnY + 40 < state.h) {
        showUserInfoButton(36, btnY, state.w - 72, 40);
      } else {
        hideUserInfoButton();
      }
    } else {
      hideUserInfoButton();
    }
  }

  function loop() {
    draw();
    requestAnimationFrame(loop);
  }

  function hitAt(x, y) {
    for (let i = state.hits.length - 1; i >= 0; i--) {
      const h = state.hits[i];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
    }
    return null;
  }

  function handleHit(hit) {
    if (!hit) return;
    if (hit.id === "modalBackdrop" || hit.id === "panelBackdrop") return;
    if (hit.id === "closePanel") {
      state.panel = null;
      return;
    }
    if (hit.id === "openSign") return openSignPanel();
    if (hit.id === "openTasks") return openTasksPanel();
    if (hit.id === "openRank") return openRankPage("start", "all");
    if (hit.id === "openRankFromCircle") return openRankPage("circle", "all");
    if (hit.id === "closeRank") {
      destroyUserInfoButton();
      state.scene = state.rankPrevScene || "start";
      return;
    }
    if (hit.id === "tabRankAll") {
      state.rankMode = "all";
      prepareRankAuth("all");
      return;
    }
    if (hit.id === "tabRankCircle") {
      state.rankMode = "circle";
      prepareRankAuth("circle");
      return;
    }
    if (hit.id === "retryRankAuth") {
      prepareRankAuth(state.scene === "rank" ? state.rankMode : "circle");
      return;
    }
    if (hit.id === "shareRank") {
      const rank = YYDY.wealthOf(state.money);
      wx.shareAppMessage({
        title: "我在《羊羊得亿-拯救羊群》已闯到第 " + (state.levelIndex + 1) + " 关（" + rank.name + "），来比比谁先得亿！"
      });
      return;
    }
    if (hit.id === "claimSignAll") return claimSignAll();
    if (hit.id === "claimTask") return claimTask(hit.extra);
    if (hit.id === "claimTaskBonus") return claimTaskBonus();
    if (hit.id === "goTask") {
      state.panel = null;
      if (hit.extra === "visit") return openWealth();
      return loadLevel(state.levelIndex);
    }
    if (hit.id === "goHome") {
      state.panel = null;
      state.modal = null;
      state.scene = "start";
      return;
    }
    if (hit.id === "start") return loadLevel(state.levelIndex);
    if (hit.id === "startQuiz" || hit.id === "quiz") return openQuiz();
    if (hit.id === "wealth") return openWealth();
    if (hit.id === "closeCircle") {
      state.scene = state.playing ? "play" : "start";
      return;
    }
    if (hit.id === "rank") return openRankDetail(hit.extra);
    if (hit.id === "backFold") {
      destroyUserInfoButton();
      return openWealth();
    }
    if (hit.id === "privacyAgree") {
      const resolve = state.privacyResolve;
      state.privacyResolve = null;
      state.modal = null;
      if (resolve) resolve({ event: "agree" });
      return;
    }
    if (hit.id === "privacyDisagree") {
      const resolve = state.privacyResolve;
      state.privacyResolve = null;
      state.modal = null;
      if (resolve) resolve({ event: "disagree" });
      return;
    }
    if (hit.id === "privacyContract") {
      if (wx.openPrivacyContract) wx.openPrivacyContract({});
      return;
    }
    if (hit.id === "foldSheep") {
      const life = YYDY.CIRCLE_LIFE[state.foldRankId] || YYDY.CIRCLE_LIFE.Y1;
      state.foldTalk = life.talks[hit.extra % life.talks.length];
      return;
    }
    if (hit.id === "bless") {
      state.foldBless = YYDY.circleLifePick(state.foldRankId, "bless");
      ensureDailyState();
      if (!state.daily.visitedFold) {
        state.daily.visitedFold = true;
        save();
      }
      return;
    }
    if (hit.id === "restart" && state.playing) return loadLevel(state.levelIndex);
    if (hit.id === "hint") return revealHint();
    if (hit.id === "undo") {
      if (!state.history.length || state.ended) return;
      restore(state.history.pop());
      state.hintMark = null;
      return;
    }
    if (hit.id === "next") {
      state.modal = null;
      return loadLevel(state.levelIndex);
    }
    if (hit.id === "winTasks") {
      state.modal = null;
      return openTasksPanel();
    }
    if (hit.id === "retry") {
      state.modal = null;
      return loadLevel(state.levelIndex);
    }
    if (hit.id === "hintLose") {
      state.modal = null;
      loadLevel(state.levelIndex);
      revealHint();
      return;
    }
    if (hit.id === "sharePortrait") {
      const p = YYDY.PORTRAITS[state.portrait];
      wx.shareAppMessage({
        title: p ? "我是2027" + p.name + "，来《羊羊得亿-拯救羊群》一起救羊群" : "羊羊得亿-拯救羊群"
      });
      return;
    }
    if (hit.id === "closePortrait" || hit.id === "lockedBack") {
      state.modal = null;
      if (hit.id === "lockedBack") state.scene = state.playing ? "play" : "start";
      return;
    }
    if (hit.id === "quizOption" && hit.extra) {
      state.quizAnswers.push(hit.extra);
      state.quizStep += 1;
      renderQuiz();
    }
  }

  function bind() {
    wx.onTouchStart(function (ev) {
      const t = ev.touches[0];
      state.touch = { x: t.clientX, y: t.clientY, scroll: state.foldScroll, moved: false };
    });
    wx.onTouchMove(function (ev) {
      if (!state.touch || state.scene !== "fold" || state.modal || state.panel) return;
      const t = ev.touches[0];
      const dy = state.touch.y - t.clientY;
      if (Math.abs(dy) > 6) state.touch.moved = true;
      state.foldScroll = Math.max(0, Math.min(state.foldMaxScroll, state.touch.scroll + dy));
    });
    wx.onTouchEnd(function (ev) {
      const t = (ev.changedTouches && ev.changedTouches[0]) || {};
      const x = t.clientX;
      const y = t.clientY;
      const moved = state.touch && state.touch.moved;
      state.touch = null;
      if (moved) return;
      const hit = hitAt(x, y);
      if (hit) return handleHit(hit);
      tapBoard(x, y);
    });
    if (wx.onNeedPrivacyAuthorization) {
      wx.onNeedPrivacyAuthorization(function (resolve) {
        showPrivacyModal(resolve);
      });
    }
    if (wx.onShow) {
      wx.onShow(function () {
        resize();
        ensureDailyState();
      });
    }
    if (wx.showShareMenu) wx.showShareMenu({ withShareTicket: false });
    if (wx.onShareAppMessage) {
      wx.onShareAppMessage(function () {
        return { title: "羊羊得亿-拯救羊群：点开门，点小羊，把羊群救回羊圈" };
      });
    }
  }

  loadSave();
  resize();
  ensureOpenData();
  bind();
  state.tickerRankId = YYDY.wealthOf(state.money).id;
  fillMarquee("");
  requestAnimationFrame(loop);
})();
