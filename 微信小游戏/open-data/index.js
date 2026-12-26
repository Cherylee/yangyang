const sharedCanvas = wx.getSharedCanvas();
const ctx = sharedCanvas.getContext("2d");
const RANK_KEY = "yydy_money";
const images = {};
let rows = [];
let statusText = "正在读取好友排行";
let view = { rankMin: 0, rankMax: Infinity, selfMoney: 0 };

function formatMoney(n) {
  n = Math.max(0, Math.floor(n || 0));
  if (n >= 100000000) return (n / 100000000).toFixed(2).replace(/\.00$/, "") + "亿";
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, "") + "万";
  return String(n);
}

function readMoney(user) {
  const list = user.KVDataList || user.kvList || [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].key !== RANK_KEY) continue;
    try {
      const data = JSON.parse(list[i].value);
      if (data && data.wxgame && data.wxgame.score != null) return Number(data.wxgame.score) || 0;
      if (data && data.money != null) return Number(data.money) || 0;
    } catch (e) {
      return Number(list[i].value) || 0;
    }
  }
  return 0;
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
  ctx.fillStyle = "#c4161c";
  ctx.font = "bold 16px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("本圈排行榜", w / 2, 24);
  ctx.fillStyle = "#8a4a2a";
  ctx.font = "12px sans-serif";
  ctx.fillText("同玩好友前10名", w / 2, 42);

  if (!rows.length) {
    ctx.fillStyle = "#7a3b22";
    ctx.font = "13px sans-serif";
    ctx.fillText(statusText, w / 2, 78);
    return;
  }

  rows.forEach(function (row, index) {
    const y = 54 + index * 44;
    ctx.fillStyle = row.me ? "#f6c453" : "#fff4dc";
    ctx.fillRect(8, y, w - 16, 40);
    ctx.fillStyle = "#7a1d12";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(String(index + 1), 16, y + 26);
    drawAvatar(avatarOf(row.avatarUrl), 36, y + 6, 28);
    const name = row.nickName || (row.me ? "我" : "微信好友");
    ctx.fillText(name.length > 8 ? name.slice(0, 8) : name, 72, y + 26);
    ctx.textAlign = "right";
    ctx.fillText(formatMoney(row.money), w - 16, y + 26);
    ctx.textAlign = "center";
  });
}

function mergeUsers(list, selfInfo) {
  const map = {};
  (list || []).forEach(function (user) {
    const money = readMoney(user);
    map[user.openid || user.openId || user.nickName] = {
      openId: user.openid || user.openId || "",
      nickName: user.nickname || user.nickName || "",
      avatarUrl: user.avatarUrl || "",
      money: money,
      me: false
    };
  });
  if (selfInfo) {
    const id = selfInfo.openid || selfInfo.openId || "self";
    const current = map[id] || {
      openId: id,
      nickName: selfInfo.nickName || selfInfo.nickname || "我",
      avatarUrl: selfInfo.avatarUrl || "",
      money: view.selfMoney,
      me: true
    };
    current.me = true;
    current.nickName = selfInfo.nickName || selfInfo.nickname || current.nickName || "我";
    current.avatarUrl = selfInfo.avatarUrl || current.avatarUrl;
    if (!current.money) current.money = view.selfMoney;
    map[id] = current;
  }
  rows = Object.keys(map).map(function (key) { return map[key]; })
    .filter(function (row) { return row.me || inCircle(row.money); })
    .sort(function (a, b) { return b.money - a.money || (a.me ? -1 : 1); })
    .slice(0, 10);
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
  if (data.rankMin != null) view.rankMin = data.rankMin;
  if (data.rankMax !== undefined) view.rankMax = data.rankMax;
  if (data.selfMoney != null) view.selfMoney = data.selfMoney;
  if (data.command === "render" || data.command === "refresh") refresh();
});

draw();
