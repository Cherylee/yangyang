const sharedCanvas = wx.getSharedCanvas();
const ctx = sharedCanvas.getContext("2d");
const RANK_KEY = "yydy_money";
const images = {};
let rows = [];
let statusText = "正在读取好友排行";
let tipText = "";
let view = { mode: "all", rankMin: 0, rankMax: Infinity, selfMoney: 0, selfLevel: 1 };

const WEALTH_RANKS = [
  { min: 0, name: "平民羊" },
  { min: 800, name: "温饱羊" },
  { min: 2000, name: "小康羊" },
  { min: 4500, name: "小富羊" },
  { min: 8000, name: "殷实羊" },
  { min: 14000, name: "大富羊" },
  { min: 24000, name: "富豪羊" },
  { min: 40000, name: "巨富羊" },
  { min: 70000, name: "财主羊" },
  { min: 120000, name: "金主羊" },
  { min: 200000, name: "亿万羊" },
  { min: 360000, name: "得亿羊" }
];

function wealthNameOf(money) {
  let name = WEALTH_RANKS[0].name;
  for (let i = 0; i < WEALTH_RANKS.length; i++) {
    if (money >= WEALTH_RANKS[i].min) name = WEALTH_RANKS[i].name;
  }
  return name;
}

function formatMoney(n) {
  n = Math.max(0, Math.floor(n || 0));
  if (n >= 100000000) return (n / 100000000).toFixed(2).replace(/\.00$/, "") + "亿";
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, "") + "万";
  return String(n);
}

function readUserMeta(user) {
  const list = user.KVDataList || user.kvList || [];
  let money = 0;
  let level = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].key !== RANK_KEY) continue;
    try {
      const data = JSON.parse(list[i].value);
      if (data && data.wxgame && data.wxgame.score != null) money = Number(data.wxgame.score) || 0;
      else if (data && data.money != null) money = Number(data.money) || 0;
      if (data && data.level != null) level = Number(data.level) || 0;
    } catch (e) {
      money = Number(list[i].value) || 0;
    }
  }
  return { money: money, level: level };
}

function inCircle(money) {
  if (money < view.rankMin) return false;
  if (view.rankMax !== Infinity && view.rankMax != null && money > view.rankMax) return false;
  return true;
}

function avatarOf(url) {
  if (!url) return null;
  if (images[url]) return images[url];
  const img = wx.createImage();
  images[url] = img;
  img.onload = draw;
  img.onerror = draw;
  img.src = url;
  return img;
}

function drawAvatar(img, x, y, size) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  if (img && img.width) ctx.drawImage(img, x, y, size, size);
  else {
    ctx.fillStyle = "#f3d7b0";
    ctx.fillRect(x, y, size, size);
  }
  ctx.restore();
}

function draw() {
  const w = sharedCanvas.width;
  const h = sharedCanvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#fff8ea";
  ctx.fillRect(0, 0, w, h);

  const isAll = view.mode !== "circle";
  ctx.fillStyle = "#c4161c";
  ctx.font = "bold 16px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(isAll ? "同玩好友总榜" : "本圈排行榜", w / 2, 23);

  ctx.fillStyle = "#8a4a2a";
  ctx.font = "12px sans-serif";
  ctx.fillText(tipText || (isAll ? "好友财富与羊圈前 10 名" : "同圈好友前 10 名"), w / 2, 41);

  if (!rows.length) {
    ctx.fillStyle = "#7a3b22";
    ctx.font = "13px sans-serif";
    ctx.fillText(statusText, w / 2, 82);
    return;
  }

  const step = Math.max(36, Math.min(44, Math.floor((h - 56) / 10)));
  const rowH = step - 4;
  rows.forEach(function (row, index) {
    const y = 52 + index * step;
    ctx.fillStyle = row.me ? "#f6c453" : "#fff4dc";
    ctx.fillRect(8, y, w - 16, rowH);

    ctx.fillStyle = index < 3 ? "#c4161c" : "#7a1d12";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(String(index + 1), 16, y + Math.floor(rowH * 0.62));

    const avSize = Math.min(28, rowH - 8);
    drawAvatar(avatarOf(row.avatarUrl), 36, y + Math.floor((rowH - avSize) / 2), avSize);

    const rawName = row.nickName || (row.me ? "我" : "微信好友");
    const name = rawName.length > 7 ? rawName.slice(0, 7) : rawName;
    if (isAll) {
      ctx.fillStyle = "#7a1d12";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(name, 72, y + Math.floor(rowH * 0.44));
      ctx.fillStyle = "#8a4a2a";
      ctx.font = "11px sans-serif";
      const sub = wealthNameOf(row.money) + (row.level ? " · 第" + row.level + "关" : "");
      ctx.fillText(sub, 72, y + Math.floor(rowH * 0.84));
    } else {
      ctx.fillStyle = "#7a1d12";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(name, 72, y + Math.floor(rowH * 0.62));
    }

    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(formatMoney(row.money), w - 16, y + Math.floor(rowH * 0.62));
    ctx.textAlign = "center";
  });
}

function mergeUsers(list, selfInfo) {
  const map = {};
  (list || []).forEach(function (user) {
    const meta = readUserMeta(user);
    const id = user.openid || user.openId || user.nickname || user.nickName || ("u_" + Math.random());
    map[id] = {
      openId: user.openid || user.openId || "",
      nickName: user.nickname || user.nickName || "",
      avatarUrl: user.avatarUrl || "",
      money: meta.money,
      level: meta.level,
      me: false
    };
  });
  if (selfInfo) {
    let id = selfInfo.openid || selfInfo.openId || "";
    const selfNick = selfInfo.nickName || selfInfo.nickname || "";
    const selfAvatar = selfInfo.avatarUrl || "";
    if (!id) {
      const keys = Object.keys(map);
      for (let i = 0; i < keys.length; i++) {
        const entry = map[keys[i]];
        if ((selfAvatar && entry.avatarUrl === selfAvatar) || (selfNick && entry.nickName === selfNick)) {
          id = keys[i];
          break;
        }
      }
      if (!id) id = "self";
    }
    const current = map[id] || {
      openId: id,
      nickName: selfNick || "我",
      avatarUrl: selfAvatar,
      money: view.selfMoney,
      level: view.selfLevel || 1,
      me: true
    };
    current.me = true;
    current.nickName = selfNick || current.nickName || "我";
    current.avatarUrl = selfAvatar || current.avatarUrl;
    current.money = Math.max(current.money || 0, view.selfMoney || 0);
    current.level = Math.max(current.level || 0, view.selfLevel || 1);
    map[id] = current;
  }

  const allSorted = Object.keys(map).map(function (key) { return map[key]; })
    .filter(function (row) { return view.mode !== "circle" || row.me || inCircle(row.money); })
    .sort(function (a, b) { return b.money - a.money || (a.me ? -1 : 1); });

  const myIdx = allSorted.findIndex(function (row) { return row.me; });
  if (view.mode !== "circle") {
    if (allSorted.length <= 1) {
      tipText = "邀请微信好友来玩，一起比拼谁先得亿";
    } else if (myIdx > 0) {
      const above = allSorted[myIdx - 1];
      const gap = Math.max(1, above.money - allSorted[myIdx].money + 1);
      const aboveName = (above.nickName || "前一名").slice(0, 6);
      tipText = "再攒 " + formatMoney(gap) + " 超越【" + aboveName + "】";
    } else if (myIdx === 0) {
      tipText = "你当前暂居同玩好友第 1 名";
    } else {
      tipText = "好友财富与羊圈前 10 名";
    }
  } else {
    tipText = "同圈好友前 10 名";
  }

  rows = allSorted.slice(0, 10);
  statusText = rows.length ? "" : "还没有同玩好友上榜";
  draw();
}

function refresh() {
  statusText = "正在读取好友排行";
  draw();
  let friends = [];
  let selfInfo = null;
  let left = 2;
  function done() {
    left -= 1;
    if (left <= 0) mergeUsers(friends, selfInfo);
  }
  wx.getFriendCloudStorage({
    keyList: [RANK_KEY],
    success: function (res) {
      friends = res.data || [];
      done();
    },
    fail: function () {
      friends = [];
      statusText = "好友排行暂时读不到";
      done();
    }
  });
  if (wx.getUserInfo) {
    wx.getUserInfo({
      openIdList: ["selfOpenId"],
      lang: "zh_CN",
      success: function (res) {
        selfInfo = (res.data && res.data[0]) || res.userInfo || null;
        done();
      },
      fail: function () {
        selfInfo = { nickName: "我", avatarUrl: "" };
        done();
      }
    });
  } else {
    selfInfo = { nickName: "我", avatarUrl: "" };
    done();
  }
}

wx.onMessage(function (data) {
  if (!data) return;
  if (data.mode) view.mode = data.mode;
  if (data.rankMin != null) view.rankMin = data.rankMin;
  if (data.rankMax !== undefined) view.rankMax = data.rankMax;
  if (data.selfMoney != null) view.selfMoney = data.selfMoney;
  if (data.selfLevel != null) view.selfLevel = data.selfLevel;
  if (data.command === "render" || data.command === "refresh") refresh();
});

draw();
