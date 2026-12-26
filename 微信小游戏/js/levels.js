var YYDY_ROOT = (typeof GameGlobal !== 'undefined') ? GameGlobal : (typeof window !== 'undefined' ? window : this);
YYDY_ROOT.YYDY = YYDY_ROOT.YYDY || {};
var YYDY = YYDY_ROOT.YYDY;

(function () {
  const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const cache = {};

  function key(x, y) { return x + "," + y; }

  function mulberry32(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function parse(level) {
    const grid = level.rows.map(function (row) { return row.split(""); });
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
        } else if (cell === "G") gates.push({ x: x, y: y, open: false });
        else if (cell === "E") exitKeys[key(x, y)] = true;
        else if (cell === "N") { nian = { x: x, y: y }; grid[y][x] = "."; }
      }
    }
    return { grid: grid, sheep: sheep, gates: gates, nian: nian, exitKeys: exitKeys, steps: level.steps };
  }

  function clone(s) {
    return {
      grid: s.grid,
      sheep: s.sheep.map(function (p) { return { x: p.x, y: p.y, dir: p.dir }; }),
      gates: s.gates.map(function (g) { return { x: g.x, y: g.y, open: g.open }; }),
      nian: s.nian ? { x: s.nian.x, y: s.nian.y } : null,
      exitKeys: s.exitKeys,
      steps: s.steps
    };
  }

  function gateAt(s, x, y) { return s.gates.find(function (g) { return g.x === x && g.y === y; }); }
  function sheepAt(s, x, y) { return s.sheep.find(function (p) { return p.x === x && p.y === y; }); }

  function blocked(s, x, y) {
    const row = s.grid[y];
    if (!row || row[x] === "#" || row[x] == null) return true;
    const gate = gateAt(s, x, y);
    if (gate && !gate.open) return true;
    if (sheepAt(s, x, y)) return true;
    if (s.nian && s.nian.x === x && s.nian.y === y) return true;
    return false;
  }

  function nianCanEnter(s, x, y) {
    const row = s.grid[y];
    if (!row || row[x] === "#" || row[x] == null) return false;
    const gate = gateAt(s, x, y);
    if (gate && !gate.open) return false;
    if (s.exitKeys[key(x, y)]) return false;
    return true;
  }

  function moveNian(s) {
    if (!s.nian || !s.sheep.length) return;
    const queue = [{ x: s.nian.x, y: s.nian.y }];
    const prev = {};
    prev[key(s.nian.x, s.nian.y)] = null;
    let found = null;
    while (queue.length && !found) {
      const cur = queue.shift();
      if (!(cur.x === s.nian.x && cur.y === s.nian.y) && sheepAt(s, cur.x, cur.y)) {
        found = cur;
        break;
      }
      for (let i = 0; i < 4; i++) {
        const nx = cur.x + DIRS[i][0];
        const ny = cur.y + DIRS[i][1];
        const nk = key(nx, ny);
        if (prev[nk] !== undefined) continue;
        if (!nianCanEnter(s, nx, ny) && !sheepAt(s, nx, ny)) continue;
        prev[nk] = cur;
        queue.push({ x: nx, y: ny });
      }
    }
    if (!found) return;
    let step = found;
    while (prev[key(step.x, step.y)] && !(prev[key(step.x, step.y)].x === s.nian.x && prev[key(step.x, step.y)].y === s.nian.y)) {
      step = prev[key(step.x, step.y)];
    }
    s.nian.x = step.x;
    s.nian.y = step.y;
  }

  function tapSheep(s, sheep) {
    const dir = DIRS[sheep.dir];
    let x = sheep.x;
    let y = sheep.y;
    let moved = false;
    let rescued = false;
    while (true) {
      const nx = x + dir[0];
      const ny = y + dir[1];
      if (s.exitKeys[key(nx, ny)]) {
        s.sheep = s.sheep.filter(function (p) { return p !== sheep; });
        moved = true;
        rescued = true;
        break;
      }
      if (blocked(s, nx, ny)) break;
      x = nx;
      y = ny;
      moved = true;
    }
    if (!moved) return false;
    if (!rescued) { sheep.x = x; sheep.y = y; }
    return true;
  }

  function hash(s) {
    return JSON.stringify({
      sheep: s.sheep.map(function (p) { return [p.x, p.y, p.dir]; }).sort(),
      gates: s.gates.map(function (g) { return g.open ? 1 : 0; }),
      nian: s.nian
    });
  }

  function solve(level) {
    const start = parse(level);
    const q = [{ s: start, path: 0 }];
    const seen = {};
    seen[hash(start)] = start.steps;
    let guard = 0;
    while (q.length && guard < 80000) {
      guard += 1;
      const cur = q.shift();
      const s = cur.s;
      if (!s.sheep.length) return cur.path;
      if (s.steps <= 0) continue;
      const actions = [];
      s.sheep.forEach(function (p) { actions.push({ type: "s", x: p.x, y: p.y }); });
      s.gates.forEach(function (g) { actions.push({ type: "g", x: g.x, y: g.y }); });
      for (let i = 0; i < actions.length; i++) {
        const a = actions[i];
        const n = clone(s);
        let ok = false;
        if (a.type === "s") {
          const sh = sheepAt(n, a.x, a.y);
          if (sh) ok = tapSheep(n, sh);
        } else {
          gateAt(n, a.x, a.y).open = !gateAt(n, a.x, a.y).open;
          ok = true;
        }
        if (!ok) continue;
        n.steps -= 1;
        moveNian(n);
        if (n.nian && sheepAt(n, n.nian.x, n.nian.y)) continue;
        if (!n.sheep.length) return cur.path + 1;
        if (n.steps <= 0) continue;
        const h = hash(n);
        if (seen[h] != null && seen[h] >= n.steps) continue;
        seen[h] = n.steps;
        q.push({ s: n, path: cur.path + 1 });
      }
    }
    return 0;
  }

  const HAND = [
    {
      title: "两路开门",
      hint: "前面的羊不走，后面的出不去。两扇门都要开。",
      tip: "先看靠门的那只，别先点后面被挡住的羊。",
      hint2: "上面和下面要分开想，一门管一路。",
      steps: 8,
      rows: ["##########", "#........#", "#S.SG...E#", "#........#", "#SS.G...E#", "#........#", "##########"],
      dirs: { "1,2": 1, "3,2": 1, "1,4": 1, "2,4": 1 }
    },
    {
      title: "狼来了",
      hint: "你每动一次，狼也走一步。门关着，狼过不去。",
      tip: "没门挡着的羊更危险，先看看狼离谁更近。",
      hint2: "开门前先想好，救出之后狼会不会跟进来。",
      steps: 9,
      rows: ["##########", "#SS.G...E#", "#........#", "#S......E#", "#........#", "#N.......#", "#........#", "#SS.G...E#", "##########"],
      dirs: { "1,1": 1, "2,1": 1, "1,3": 1, "1,7": 1, "2,7": 1 }
    },
    {
      title: "交叉让路",
      hint: "竖着的羊被挡住了。先看谁挡路，别急着乱点。",
      tip: "横路上的羊不让开，竖着的就走不了。",
      hint2: "下面那扇门也挡着竖路，开之前先看清楚谁能走。",
      steps: 11,
      rows: ["###########", "#.........#", "#..S......#", "#SS..G...E#", "#..S......#", "#..G......#", "#..E......#", "#S.S.G...E#", "###########"],
      dirs: { "3,2": 2, "1,3": 1, "2,3": 1, "3,4": 2, "1,7": 1, "3,7": 1 }
    },
    {
      title: "四路抢时间",
      hint: "四路都要救，狼会抄近路。",
      tip: "先处理没门挡着、又容易被追上的羊。",
      hint2: "门开早了，狼也可能钻进那一路。",
      steps: 11,
      rows: ["###########", "#SS.G....E#", "#.........#", "#S.......E#", "#.........#", "#.......N.#", "#.........#", "#S.G.....E#", "#.........#", "#SSS.....E#", "###########"],
      dirs: { "1,1": 1, "2,1": 1, "1,3": 1, "1,7": 1, "1,9": 1, "2,9": 1, "3,9": 1 }
    },
    {
      title: "交叉遇狼",
      hint: "竖着的羊被挡住了。狼也在上面转。",
      tip: "横路上的羊不让开，竖着的就走不了。",
      hint2: "开门前先看狼会不会钻进这一路。",
      steps: 11,
      rows: ["###########", "#........N#", "#S.S.G...E#", "#...S.....#", "#...S.....#", "#...G.....#", "#...E.....#", "#SS..G...E#", "###########"],
      dirs: { "1,2": 1, "3,2": 1, "4,3": 2, "4,4": 2, "1,7": 1, "2,7": 1 }
    },
    {
      title: "左右夹击",
      hint: "门的位置不一样。先看哪只羊挡着谁。",
      tip: "先算狼会走到哪，再决定先开哪扇门。",
      hint2: "有的羊现在就能走，不一定要先开门。",
      steps: 11,
      rows: ["##########", "#SS...G.E#", "#........#", "#S....G.E#", "#........#", "#SS.G...E#", "#........#", "#.......N#", "##########"],
      dirs: { "1,1": 1, "2,1": 1, "1,3": 1, "1,5": 1, "2,5": 1 }
    },
    {
      title: "三路加塞",
      hint: "有的路上两只羊叠在一起。先让开路，再开门。",
      tip: "靠门的那只不走，后面的出不去。",
      hint2: "别让狼抄近路，开门和救羊要连着想。",
      steps: 12,
      rows: ["##########", "#........#", "#SS...G.E#", "#........#", "#SS...G.E#", "#........#", "#S....G.E#", "#....N...#", "##########"],
      dirs: { "1,2": 1, "2,2": 1, "1,4": 1, "2,4": 1, "1,6": 1 }
    },
    {
      title: "四路抢羊",
      hint: "四路都有羊，上面一路还叠了三只。",
      tip: "先看最外侧能不能走，再决定先开哪扇门。",
      hint2: "狼还在下面，开门的时机要一起算。",
      steps: 13,
      rows: ["##########", "#SSS..G.E#", "#........#", "#S....G.E#", "#........#", "#SS.G...E#", "#........#", "#S......E#", "#......N.#", "##########"],
      dirs: { "1,1": 1, "2,1": 1, "3,1": 1, "1,3": 1, "1,5": 1, "2,5": 1, "1,7": 1 }
    },
    {
      title: "竖路抢羊",
      hint: "朝上的羊也要救。门一开，狼就能钻进来。",
      tip: "先看哪只羊挡着出口，再决定先开哪扇门。",
      hint2: "每一步都要算狼的下一步，别只顾着开门。",
      steps: 13,
      rows: ["###########", "#.........#", "#SS...G..E#", "#.........#", "#....E....#", "#....S....#", "#SS...G..E#", "#.........#", "#S....G..E#", "#...N.....#", "###########"],
      dirs: { "1,2": 1, "2,2": 1, "5,5": 0, "1,6": 1, "2,6": 1, "1,8": 1 }
    },
    {
      title: "三路对峙",
      hint: "三路都是两只羊。先算清楚谁挡路。",
      tip: "先想谁会被狼追上，再决定先开哪扇门。",
      hint2: "靠门的羊不先处理，后面的只能干等。",
      steps: 14,
      rows: ["##########", "#........#", "#SS...G.E#", "#........#", "#SS...G.E#", "#........#", "#SS...G.E#", "#.......N#", "##########"],
      dirs: { "1,2": 1, "2,2": 1, "1,4": 1, "2,4": 1, "1,6": 1, "2,6": 1 }
    },
    {
      title: "歇口气",
      hint: "这关轻松一点。先看哪只羊现在就能走。",
      tip: "门开了也别急，先救靠出口的那只。",
      hint2: "顺序反了，后面的羊会把路堵住。",
      steps: 9,
      rows: ["##########", "#........#", "#SS...G.E#", "#........#", "#S......E#", "#........#", "#SS.G...E#", "#........#", "##########"],
      dirs: { "1,2": 1, "2,2": 1, "1,4": 1, "1,6": 1, "2,6": 1 }
    },
    {
      title: "羊圈深处",
      hint: "中间一路三只羊。先看最外侧能不能走。",
      tip: "一层层往外救，别先点最里面那只。",
      hint2: "狼还在下面，开门的时机比平时更要紧。",
      steps: 15,
      rows: ["##########", "#........#", "#SS...G.E#", "#........#", "#SSS..G.E#", "#........#", "#SS...G.E#", "#.......N#", "##########"],
      dirs: { "1,2": 1, "2,2": 1, "1,4": 1, "2,4": 1, "3,4": 1, "1,6": 1, "2,6": 1 }
    }
  ];

  function blank(cols, rows) {
    const grid = [];
    for (let y = 0; y < rows; y++) {
      const row = [];
      for (let x = 0; x < cols; x++) row.push(x === 0 || y === 0 || x === cols - 1 || y === rows - 1 ? "#" : ".");
      grid.push(row);
    }
    return grid;
  }

  function neededMin(n) {
    if (n <= 20) return 13;
    if (n <= 32) return 14;
    return 15;
  }

  function isRestLevel(n) {
    return n > 12 && (n - 11) % 10 === 0;
  }

  const REST = [
    {
      title: "松口气",
      hint: "这关轻松一点。先看哪只羊现在就能走。",
      tip: "能直接走的先走，再考虑开门。",
      hint2: "同一路上，还是先救靠门的那只。",
      rows: ["##########", "#........#", "#SS.G...E#", "#........#", "#S......E#", "#........#", "#SS.G...E#", "#........#", "##########"],
      dirs: { "1,2": 1, "2,2": 1, "1,4": 1, "1,6": 1, "2,6": 1 }
    },
    {
      title: "缓一缓",
      hint: "这关松一点。先救没门挡着的羊。",
      tip: "没挡住的先走，再去开还关着的门。",
      hint2: "同一路上，顺序反了就会互相卡住。",
      rows: ["##########", "#........#", "#SS.G...E#", "#........#", "#S.G....E#", "#........#", "#SS.....E#", "#........#", "##########"],
      dirs: { "1,2": 1, "2,2": 1, "1,4": 1, "1,6": 1, "2,6": 1 }
    },
    {
      title: "歇口气",
      hint: "这关轻松一点。先看哪只羊现在就能走。",
      tip: "门开了也别急，先救靠出口的那只。",
      hint2: "顺序反了，后面的羊会把路堵住。",
      rows: ["##########", "#........#", "#SS...G.E#", "#........#", "#S......E#", "#........#", "#SS.G...E#", "#........#", "##########"],
      dirs: { "1,2": 1, "2,2": 1, "1,4": 1, "1,6": 1, "2,6": 1 }
    }
  ];

  function restLevel(n) {
    const base = REST[Math.floor((n - 21) / 10) % REST.length];
    const level = {
      id: n,
      title: base.title,
      hint: base.hint,
      tip: base.tip,
      hint2: base.hint2,
      steps: 12,
      rows: base.rows.slice(),
      dirs: Object.assign({}, base.dirs)
    };
    const min = solve(Object.assign({}, level, { steps: 40 }));
    if (min) level.steps = min + 2;
    return level;
  }

  function generate(n, attempt) {
    const rand = mulberry32(n * 9973 + attempt * 7919 + 17);
    const cols = 10 + Math.min(2, Math.floor((n - 12) / 10));
    const rows = 9 + Math.min(2, Math.floor((n - 12) / 12));
    const grid = blank(cols, rows);
    const dirs = {};
    const lanes = [];
    for (let y = 2; y < rows - 2; y += 2) lanes.push(y);
    const laneCount = Math.min(lanes.length, 3 + (n > 20 ? 1 : 0));
    let sheepCount = 0;
    const sheepTarget = Math.min(7, 5 + Math.floor((n - 12) / 5));

    for (let i = 0; i < laneCount; i++) {
      const y = lanes[i];
      grid[y][cols - 2] = "E";
      const useGate = i !== laneCount - 1 || rand() > 0.35;
      if (useGate) grid[y][cols - 4] = "G";
      const chain = sheepCount < sheepTarget && (i === 0 || rand() > 0.35) ? 2 : 1;
      for (let c = 0; c < chain && sheepCount < sheepTarget; c++) {
        const x = 1 + c;
        if (grid[y][x] !== ".") continue;
        grid[y][x] = "S";
        dirs[key(x, y)] = 1;
        sheepCount += 1;
      }
    }

    if (sheepCount < sheepTarget) {
      const y = lanes[0] - 1;
      if (y > 1 && grid[1][Math.floor(cols / 2)] === ".") {
        const x = Math.floor(cols / 2);
        grid[y][x] = "S";
        dirs[key(x, y)] = 0;
        if (grid[1][x] === ".") grid[1][x] = "E";
        sheepCount += 1;
      }
    }

    const spots = [];
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        if (grid[y][x] === ".") spots.push({ x: x, y: y });
      }
    }
    if (spots.length) {
      const pick = spots[Math.floor(rand() * spots.length)];
      grid[pick.y][pick.x] = "N";
    }

    if (n >= 18 && spots.length > 4) {
      const wall = spots[Math.floor(rand() * spots.length)];
      if (grid[wall.y][wall.x] === ".") grid[wall.y][wall.x] = "#";
    }

    const level = {
      id: n,
      title: n >= 24 ? "羊圈深处" : "继续往前",
      hint: "狼会追羊。先看挡路、开门和狼的下一步。",
      tip: "先救会挡住别人、又容易被狼追上的羊。",
      hint2: "门开早了，狼也可能钻进来。",
      steps: 24,
      rows: grid.map(function (row) { return row.join(""); }),
      dirs: dirs
    };
    const min = solve(level);
    if (!min || min < neededMin(n)) return null;
    level.steps = min + (n < 20 ? 2 : 1);
    if (!solve(level)) return null;
    return level;
  }

  function fallback(n) {
    const base = HAND[HAND.length - 1];
    const level = {
      id: n,
      title: "羊圈深处",
      hint: base.hint,
      tip: base.tip,
      hint2: base.hint2,
      steps: 24,
      rows: base.rows.slice(),
      dirs: Object.assign({}, base.dirs)
    };
    const min = solve(Object.assign({}, level, { steps: 40 })) || 12;
    level.steps = min + 2;
    return level;
  }

  function solvePath(start) {
    const q = [{ s: start, path: [] }];
    const seen = {};
    seen[hash(start)] = start.steps;
    let guard = 0;
    while (q.length && guard < 80000) {
      guard += 1;
      const cur = q.shift();
      const s = cur.s;
      if (!s.sheep.length) return cur.path;
      if (s.steps <= 0) continue;
      const actions = [];
      s.sheep.forEach(function (p) { actions.push({ type: "s", x: p.x, y: p.y }); });
      s.gates.forEach(function (g) { actions.push({ type: "g", x: g.x, y: g.y }); });
      for (let i = 0; i < actions.length; i++) {
        const a = actions[i];
        const n = clone(s);
        let ok = false;
        if (a.type === "s") {
          const sh = sheepAt(n, a.x, a.y);
          if (sh) ok = tapSheep(n, sh);
        } else {
          gateAt(n, a.x, a.y).open = !gateAt(n, a.x, a.y).open;
          ok = true;
        }
        if (!ok) continue;
        n.steps -= 1;
        moveNian(n);
        if (n.nian && sheepAt(n, n.nian.x, n.nian.y)) continue;
        const path = cur.path.concat([{ type: a.type, x: a.x, y: a.y }]);
        if (!n.sheep.length) return path;
        if (n.steps <= 0) continue;
        const h = hash(n);
        if (seen[h] != null && seen[h] >= n.steps) continue;
        seen[h] = n.steps;
        q.push({ s: n, path: path });
      }
    }
    return null;
  }

  YYDY.nextAction = function (board) {
    const start = {
      grid: board.grid,
      sheep: board.sheep.map(function (p) { return { x: p.x, y: p.y, dir: p.dir }; }),
      gates: board.gates.map(function (g) { return { x: g.x, y: g.y, open: g.open }; }),
      nian: board.nian ? { x: board.nian.x, y: board.nian.y } : null,
      exitKeys: board.exitKeys,
      steps: Math.max(1, board.steps || 1)
    };
    const path = solvePath(start);
    return path && path.length ? path[0] : null;
  };

  YYDY.getLevel = function (index) {
    const n = Math.max(1, index + 1);
    if (cache[n]) return cache[n];
    let level;
    if (n <= HAND.length) {
      level = Object.assign({ id: n }, HAND[n - 1]);
      const min = solve(Object.assign({}, level, { steps: 40 }));
      if (min) level.steps = min + 2;
    } else if (isRestLevel(n)) {
      level = restLevel(n);
    } else {
      level = null;
      for (let attempt = 0; attempt < 80 && !level; attempt++) level = generate(n, attempt);
      if (!level) level = fallback(n);
    }
    cache[n] = level;
    return level;
  };

  YYDY.solveLevel = solve;
})();
