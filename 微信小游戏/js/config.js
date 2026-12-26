var YYDY_ROOT = (typeof GameGlobal !== 'undefined') ? GameGlobal : (typeof window !== 'undefined' ? window : this);
YYDY_ROOT.YYDY = YYDY_ROOT.YYDY || {};
var YYDY = YYDY_ROOT.YYDY;

YYDY.LEVELS = [
  { lv: 1, name: "小奶羊", title: "奶萌开运", radius: 32, wool: 680000, merge: 280000, grow: 3.6, color: "#f6efe4", woolColor: "#f3e6cf", accent: "#e7b7a4", face: "#e8c4ae" },
  { lv: 2, name: "福气羊", title: "红绳纳福", radius: 37, wool: 1200000, merge: 560000, grow: 3.8, color: "#f3eadc", woolColor: "#efe0c6", accent: "#e23b32", face: "#e4bea6" },
  { lv: 3, name: "糖葫芦羊", title: "甜到冒泡", radius: 42, wool: 2100000, merge: 980000, grow: 4.0, color: "#f4e6d0", woolColor: "#ead4ae", accent: "#d9482b", face: "#e0b898" },
  { lv: 4, name: "麻将羊", title: "發财暴击", radius: 48, wool: 3600000, merge: 1800000, grow: 4.2, color: "#f1eadc", woolColor: "#e8dcc4", accent: "#1f8a4c", face: "#e2c0a8" },
  { lv: 5, name: "鞭炮羊", title: "一声脆响", radius: 54, wool: 6200000, merge: 3200000, grow: 4.4, color: "#f3e4d4", woolColor: "#ead2b8", accent: "#c4161c", face: "#deb496" },
  { lv: 6, name: "舞狮羊", title: "醒狮开运", radius: 60, wool: 10800000, merge: 5600000, grow: 4.6, color: "#f6e7c8", woolColor: "#efd7a0", accent: "#c4161c", face: "#e0bc96" },
  { lv: 7, name: "金元宝羊", title: "纯金羊毛", radius: 67, wool: 18000000, merge: 9800000, grow: 4.8, color: "#f8ecc0", woolColor: "#f0d888", accent: "#b57912", face: "#e2c090" },
  { lv: 8, name: "摇钱羊", title: "摇出金雨", radius: 74, wool: 30000000, merge: 16000000, grow: 5.0, color: "#f3ead0", woolColor: "#e6d6a4", accent: "#d4921a", face: "#dcba96" },
  { lv: 9, name: "财神羊", title: "财气护体", radius: 81, wool: 48000000, merge: 28000000, grow: 5.2, color: "#f6ead8", woolColor: "#ead8b0", accent: "#c4161c", face: "#e0bc9c" },
  { lv: 10, name: "亿万羊皇", title: "羊羊得亿", radius: 88, wool: 80000000, merge: 50000000, grow: 5.4, color: "#f8efc8", woolColor: "#f2dc8a", accent: "#1d1d1d", face: "#e2c494" }
];

YYDY.CHARMS = [
  { id: "clipper", name: "黄金电推子", desc: "剃毛更快，剃毛收益 x1.5" },
  { id: "fu", name: "大门贴福字", desc: "每次合成，全场羊毛价值 +20%" },
  { id: "cat", name: "招财进宝猫", desc: "光溜溜的羊越多，全场收益越高" },
  { id: "firecracker", name: "连环二踢脚", desc: "剃毛后若连环合成，额外喷出大红包" },
  { id: "toad", name: "招财金蟾", desc: "一气连剃 3 只以上，额外暴击" }
];

YYDY.BLESSINGS = {
  career: ["升职加薪", "羊眉吐气", "步步高升", "事业亨通"],
  health: ["身体健康", "吃嘛嘛香", "精神抖擞", "百病不侵"],
  love: ["甜蜜加倍", "喜乐常伴", "贵人常在", "心有所属"],
  wealth: ["羊羊得亿", "财源滚滚", "喜气羊羊", "金玉满堂"],
  common: ["新年大吉", "万事顺遂", "喜乐安康", "好运连连"]
};

YYDY.BUBBLES = [
  "咩~ 2027羊年顺顺当当，今年一定升职加薪！",
  "多吃多睡身体棒，跟我一起把烦恼都剃光光~",
  "听说今天甜度超标，会有好事发生咩！",
  "别急，先把这身金毛剃干净，钱就来了。",
  "羊年好运正在路上，先薅出第一个亿！"
];

YYDY.PORTRAITS = {
  career: {
    id: "career",
    name: "事业猛冲 · 卷王金羊",
    wish: "事业亨通 / 升职加薪",
    line: "外表咩咩叫，内心全拿捏。2027羊年你自带升职加薪光环，别人画的饼，你都能做成自己的成绩。",
    dims: { 事业: "上上签", 健康: "稳中有进", 感情: "贵人提携", 财运: "厚积薄发" }
  },
  health: {
    id: "health",
    name: "元气满满 · 养生奶羊",
    wish: "身体健康 / 吃睡香甜",
    line: "2027主打一个气血充足、百病不侵。把日子过稳，健健康康把亿赚到手。",
    dims: { 事业: "细水长流", 健康: "上上签", 感情: "松弛有度", 财运: "稳稳进账" }
  },
  love: {
    id: "love",
    name: "甜度超标 · 桃花粉羊",
    wish: "感情甜蜜 / 贵人常伴",
    line: "2027羊年自带温柔磁场。单身容易撞上对眼的缘分，有伴的日子会甜过冰糖葫芦。",
    dims: { 事业: "人缘加持", 健康: "心情舒畅", 感情: "上上签", 财运: "喜气生财" }
  },
  wealth: {
    id: "wealth",
    name: "欧皇附体 · 锦鲤亿羊",
    wish: "财运炸裂 / 羊羊得亿",
    line: "别人还在慢慢攒，你已经把好运握在手里。2027你就是行走的吸金磁铁，稳坐得亿天花板。",
    dims: { 事业: "机会变现", 健康: "吃喝不愁", 感情: "热闹有伴", 财运: "上上签" }
  }
};

YYDY.QUIZ = [
  {
    q: "2027羊年第一天，你在家门口捡到一团发亮的羊毛，你希望它变成？",
    options: [
      { t: "老板直接批的升职加薪条", k: "career" },
      { t: "怎么吃大餐也不垮的铁打身体", k: "health" },
      { t: "一封甜到心坎里的告白", k: "love" },
      { t: "一张永远刮不完的大红包", k: "wealth" }
    ]
  },
  {
    q: "如果羊圈里有一只超级肥的羊，你通常会怎么薅？",
    options: [
      { t: "稳稳从头顺到尾，一根不落", k: "career" },
      { t: "先把自己状态养好，再慢慢来", k: "health" },
      { t: "等它滚到旁边，成双成对再下手", k: "love" },
      { t: "不管三七二十一，先搓出一堆金币", k: "wealth" }
    ]
  },
  {
    q: "过年聚会，你最想让大家看见你哪种状态？",
    options: [
      { t: "今年我超能干，升职加薪全拿捏", k: "career" },
      { t: "今年我超松弛，睡到自然醒", k: "health" },
      { t: "今年我超甜蜜，幸福指数爆表", k: "love" },
      { t: "别问，问就是羊羊得亿", k: "wealth" }
    ]
  }
];

YYDY.WEALTH = [
  { id: "Y1", name: "平民羊", min: 0, max: 799, desc: "刚进羊圈，先把第一笔小钱攒住。", intro: "平民羊圈最热闹。大家挤在一起晒太阳，先把日子过稳，再一点点把羊毛换成奖金。" },
  { id: "Y2", name: "温饱羊", min: 800, max: 1999, desc: "手头开始有余粮，过年能多留一点。", intro: "温饱羊圈里饭香不断。先吃饱，再谈发财，圈门口总有羊在排队添草。" },
  { id: "Y3", name: "小康羊", min: 2000, max: 4499, desc: "日子稳了，羊圈里渐渐有了底气。", intro: "小康羊圈开始挂红。过年前后灯笼一亮，整圈都跟着喜庆起来。" },
  { id: "Y4", name: "小富羊", min: 4500, max: 7999, desc: "小有积蓄，可以叫一声小富羊。", intro: "小富羊圈开始讲究体面。金铃一响，邻圈都知道这边日子起来了。" },
  { id: "Y5", name: "殷实羊", min: 8000, max: 13999, desc: "家底厚实起来，奖金开始连成串。", intro: "殷实羊圈家底厚。出门办事也更有底气，圈里说话都带着稳当劲。" },
  { id: "Y6", name: "大富羊", min: 14000, max: 23999, desc: "大富气象出来了，但还要继续闯。", intro: "大富羊圈金光渐显。元宝摆上案，已经能看出大户气象。" },
  { id: "Y7", name: "富豪羊", min: 24000, max: 39999, desc: "富豪羊入圈，前面还有更长的路。", intro: "富豪羊圈爱讲排场。进圈先看气派，再听他们聊下一笔大买卖。" },
  { id: "Y8", name: "巨富羊", min: 40000, max: 69999, desc: "金库明显鼓了，财气开始压不住。", intro: "巨富羊圈更耀眼。走一路亮一路，财气已经有点压不住。" },
  { id: "Y9", name: "财主羊", min: 70000, max: 119999, desc: "一方财主，走到哪都带着金光。", intro: "财主羊圈有员外气派。门口常有羊来讨教，怎么把羊毛做成家业。" },
  { id: "Y10", name: "金主羊", min: 120000, max: 199999, desc: "金主级别，离得亿还要再闯很久。", intro: "金主羊圈几乎一身金。离得亿还远，可圈里已经开始按金库说话。" },
  { id: "Y11", name: "亿万羊", min: 200000, max: 359999, desc: "大钱已经成形，得亿羊圈就在前面。", intro: "亿万羊圈人少话少。夜明珠一亮，就知道这圈已经站上高处。" },
  { id: "Y12", name: "得亿羊", min: 360000, max: Infinity, desc: "财富顶点，坐稳得亿羊的至尊羊圈。", intro: "得亿羊圈是至尊羊圈。能站在这里的羊不多，每一只都把羊年过成了得亿。" }
];

YYDY.CIRCLE_LIFE = {
  Y1: {
    sky: "#f3d2b0", ground: "#c9844a", fence: "#8d5a32",
    news: ["今天圈门口又挤满了新来的羊，大家都在问第一笔奖金怎么攒。", "有只小羊把草料分给旁边的同伴，平民羊圈就是这样互相撑着。", "傍晚有羊在数今天救回来几只，数完又去看下一关的门。"],
    talks: ["别怕圈小，怕的是自己先停下来。", "第一笔小钱最难攒，攒住了就有盼头。", "我现在还普通，可我每天都比昨天更敢闯。", "别人笑我起步晚，我就把下一关过给他们看。", "草料不多也没关系，志气要先吃饱。", "一步一步来，平民羊也能走出自己的路。", "今天救回一只羊，就是给自己加一分底气。", "别跟有钱的比，先跟昨天的自己比。"],
    bless: ["平民羊祝你：小钱攒得住，新年步步稳。", "本圈口彩：先救回一只羊，好运就会跟上。", "羊圈口彩：日子稳了，福气自然来。"]
  },
  Y2: {
    sky: "#f6ddb4", ground: "#d0924e", fence: "#9a6234",
    news: ["灶上的粥又香了，温饱羊圈今天谁都没饿着。", "有羊把多出来的余粮存进小罐，说开年要留一手。", "饭点一到，整圈都安静下来，只听见咀嚼声。"],
    talks: ["肚子饱了，腰杆就能挺起来，接着冲。", "先把日子过热乎，再去追更大的羊圈。", "余粮是我拼出来的，下一关我还要拼。", "吃饱不是躺平，是有力气继续往上走。", "今天多存一点，明天就少慌一点。", "温饱羊也有志气，照样能往上闯。", "热饭在锅里，好运在路上，别停。"],
    bless: ["温饱羊祝你：仓里有粮，心里不慌。", "本圈口彩：吃得香，睡得稳，财也跟得上。", "羊圈口彩：一碗热饭，换一年安稳。"]
  },
  Y3: {
    sky: "#ffd0b8", ground: "#d4784a", fence: "#a33a2a",
    news: ["圈门口新挂了一串红灯笼，路过的羊都停下来看。", "有羊把福字贴歪了，旁边的羊笑着帮它扶正。", "今晚圈里要一起守岁，小羊们已经开始排练咩咩拜年。"],
    talks: ["日子稳了，心气也上来了，继续冲。", "红灯笼挂上了，好运也该进门了。", "小康不是终点，是我敢抬头的开始。", "过年要喜庆，闯关更要争气。", "家里有笑声，圈里有奔头，接着干。", "福字贴好了，下一关我也要贴上胜利。"],
    bless: ["小康羊祝你：红灯高挂，喜事临门。", "本圈口彩：福字贴正，一年顺遂。", "羊圈口彩：家里有笑声，圈里有底气。"]
  },
  Y4: {
    sky: "#ffe3a0", ground: "#d4a03a", fence: "#b57912",
    news: ["金铃响了一上午，小富羊圈在庆贺又有羊攒够了第一桶金。", "有羊把旧铃铛擦亮，说体面是给自己看的。", "邻圈来串门，看见这边的金铃都多停了一会儿。"],
    talks: ["小富了，更要争气，别让金铃白响。", "第一桶金到手，第二桶我已经在路上。", "体面是闯出来的，不是等出来的。", "我能帮上忙了，也能继续往上走。", "小富羊也要有大志气，脚步别停。"],
    bless: ["小富羊祝你：金铃轻响，小财稳进。", "本圈口彩：积蓄见长，底气也长。", "羊圈口彩：小富有礼，大路更宽。"]
  },
  Y5: {
    sky: "#ffd0a8", ground: "#c9843a", fence: "#8d4a22",
    news: ["殷实羊圈今天在对账，账本一页页翻过去，大家都松了口气。", "有羊把玉佩擦了又擦，说家底厚了，心也要稳。", "圈里新修了栏杆，小羊跑起来更放心。"],
    talks: ["家底厚了，说话就更有底。", "稳当是本事，继续闯也是本事。", "这点家业，是我一关一关挣来的。", "殷实羊不怕慢，就怕自己先松劲。", "有余力了，我照样敢接下更大的关。"],
    bless: ["殷实羊祝你：家底厚实，行事从容。", "本圈口彩：账上有余，心里有数。", "羊圈口彩：稳中求进，福气自来。"]
  },
  Y6: {
    sky: "#ffe08a", ground: "#d4a017", fence: "#8d5a12",
    news: ["案上新摆了一对金元宝，大富羊圈今天格外亮。", "有羊在教小羊认账，说大富也是从一笔小钱开始。", "圈门口的金线换了新的，风一吹就闪。"],
    talks: ["大富气象已经起来了，我心里有数。", "元宝摆上案，下一关我照样拿下。", "钱多了，胆也大了，路也更宽了。", "大富羊不靠运气吃饭，靠一关关过。", "前面还有更亮的圈，我走得进去。"],
    bless: ["大富羊祝你：金光渐显，前路更宽。", "本圈口彩：大富有度，好运有余。", "羊圈口彩：元宝入圈，喜气入户。"]
  },
  Y7: {
    sky: "#f6c453", ground: "#c49220", fence: "#6d0d12",
    news: ["富豪羊圈今天在谈下一笔大买卖，门口的羊都放轻了脚步。", "有羊把怀表对了又对，说排场可以有，时间不能浪费。", "邻圈来贺，富豪羊只回了一句：还早。"],
    talks: ["这点场面，我见得多了。", "下一笔买卖，我心里已经有谱。", "富豪羊进圈，气派自然就在。", "关卡再难，也难不住我这身底气。", "排场可以摆，本事我更摆得出来。"],
    bless: ["富豪羊祝你：气派在身，脚步不停。", "本圈口彩：大场面见得多，心也不慌。", "羊圈口彩：富而不骄，路才更长。"]
  },
  Y8: {
    sky: "#f0b429", ground: "#b57912", fence: "#3a2418",
    news: ["巨富羊圈的金链在阳光下晃，路过的羊都眯起了眼。", "有羊说财气太亮，得找个地方把光收一收。", "今天圈里来了几位远客，专程来看这圈有多热闹。"],
    talks: ["金库鼓了，说话当然更有分量。", "财气这么亮，挡都挡不住。", "巨富羊走路，风都要让一让。", "大场面我压得住，下一关也压得住。", "亮是我闯出来的，不是借来的。"],
    bless: ["巨富羊祝你：财气盈门，心也不乱。", "本圈口彩：亮得堂堂正正，走得稳稳当当。", "羊圈口彩：金光入户，喜气不散。"]
  },
  Y9: {
    sky: "#e8b83c", ground: "#8d5a12", fence: "#7a1d12",
    news: ["财主羊圈门口排着讨教的羊，都想问问家业怎么守。", "员外今天开仓分草，小圈的羊都念他的好。", "金顶在暮色里一闪，整条路都亮了。"],
    talks: ["一方财主，说话自然算数。", "家业在手，底气就在身上。", "后来的羊看着我，我当然得站得住。", "金光不是装的，是家业养出来的。", "这圈的规矩，我说了能落地。"],
    bless: ["财主羊祝你：家业兴旺，名声也正。", "本圈口彩：金光护体，贵人自来。", "羊圈口彩：守得住财，也守得住心。"]
  },
  Y10: {
    sky: "#ffe27a", ground: "#d4a017", fence: "#8d5a12",
    news: ["金主羊圈今天几乎不用说话，金库自己会发光。", "有羊把宝石擦亮，说离得亿还远，不能先醉。", "圈里的规矩很简单：先把关过了，再谈排场。"],
    talks: ["金主开口，先看金库，再看本事。", "一身金，是我闯出来的，不是捡来的。", "得亿还在前面？我走过去就是了。", "金主羊不慌，因为盘面我看得清。", "金库会说话，我也会把关过漂亮。"],
    bless: ["金主羊祝你：金光满圈，志向更高。", "本圈口彩：财来有路，心中有尺。", "羊圈口彩：金库常满，脚步常新。"]
  },
  Y11: {
    sky: "#ffd27a", ground: "#b57912", fence: "#6d1b4a",
    news: ["亿万羊圈人少，夜明珠一亮，整座院子都静了。", "有羊把金印收好，说大钱成形，更要沉得住。", "得亿羊圈的灯已经能看见，只是还要再闯一段。"],
    talks: ["站到这儿，已经不用跟谁解释。", "亿万在手，心更定，眼更准。", "高处风大？我站得住。", "得亿羊圈的灯，我已经看得清清楚楚。", "人少话少，是因为底气已经够了。"],
    bless: ["亿万羊祝你：大钱成形，心也不飘。", "本圈口彩：高处风大，脚步更稳。", "羊圈口彩：珠光引路，得亿在望。"]
  },
  Y12: {
    sky: "#fff1b8", ground: "#e0b84a", fence: "#c4161c",
    news: ["得亿羊圈今天只来了很少的拜访者，大家都放轻了声音。", "至尊羊圈的灯彻夜不灭，像在给后来的羊指路。", "有羊站在圈心说：得亿不是结束，是把好运分出去。"],
    talks: ["得亿羊圈，本来就是给我这种羊留的。", "羊年得亿，我已经坐稳了。", "至尊羊圈不吵，因为底气够。", "后来的羊抬头看我，我就把这条路走亮。", "站上顶点，我依然说了算。"],
    bless: ["得亿羊祝你：羊年得亿，喜气满堂。", "本圈口彩：站上顶点，也不忘来路。", "羊圈口彩：得亿有光，好运共享。"]
  }
};

YYDY.circleLifePick = function (rankId, kind) {
  const pack = YYDY.CIRCLE_LIFE[rankId] || YYDY.CIRCLE_LIFE.Y1;
  const list = pack[kind] || pack.talks;
  const day = YYDY.todayKey();
  let seed = rankId.charCodeAt(1) * 13;
  for (let i = 0; i < day.length; i++) seed += day.charCodeAt(i) * (i + 5);
  return list[seed % list.length];
};

YYDY.rankLook = function (rankId) {
  const n = Number(String(rankId).replace("Y", "")) || 1;
  const looks = {
    1: { bg: "#d9cbb8", ear: "#c4a07a", earIn: "#a07850", ring: "#ddd2c6" },
    2: { bg: "#f3d7b0", ear: "#e0b888", earIn: "#c49858", ring: "#ead7bc" },
    3: { bg: "#ffc9b0", ear: "#e8a090", earIn: "#d07868", ring: "#f0cfc6" },
    4: { bg: "#ffe09a", ear: "#e0b45a", earIn: "#c49220", ring: "#f0dfaa" },
    5: { bg: "#ffb898", ear: "#d4925a", earIn: "#b06e32", ring: "#e8d0b8" },
    6: { bg: "#ffd36a", ear: "#d4a017", earIn: "#b57912", ring: "#edd99a" },
    7: { bg: "#f0b429", ear: "#c49220", earIn: "#8d5a12", ring: "#e8d090" },
    8: { bg: "#e8a317", ear: "#f0b429", earIn: "#d4921a", ring: "#f0dc9a" },
    9: { bg: "#c98412", ear: "#8d5a12", earIn: "#6d4310", ring: "#dcc49a" },
    10: { bg: "#ffe27a", ear: "#f0c85a", earIn: "#d4a017", ring: "#f3e4b0" },
    11: { bg: "#f0c14a", ear: "#f6d98a", earIn: "#e0b84a", ring: "#efc8c4" },
    12: { bg: "#ffe9a0", ear: "#f6d98a", earIn: "#e8c56a", ring: "#f0dfa8" }
  };
  return looks[n] || looks[1];
};

YYDY.foldSheepSvg = function (rankId, faceLeft) {
  const n = Number(String(rankId).replace("Y", "")) || 1;
  const look = YYDY.rankLook(rankId);
  const wool = "#fffdf8";
  const woolHi = "#ffffff";
  const face = ["#d7b39a", "#efd0b6", "#f0ccb4", "#f0d0b0", "#efc8aa", "#efc49e", "#efc49e", "#efc49e", "#e8bc96", "#f4d0a0", "#f4d2aa", "#f8dcc0"][n - 1];
  const marks = {
    3: "<path d='M28 30 Q36 36 44 30 L42 34 Q36 38 30 34 Z' fill='#e23b32'/>",
    5: "<path d='M32 24.2 v1.5' stroke='#c4a07a' stroke-width='0.8'/><ellipse cx='32' cy='28.2' rx='2.5' ry='3.2' fill='#8fd4b0' stroke='#1f8a4c' stroke-width='0.7'/><ellipse cx='31.2' cy='27.2' rx='0.8' ry='1' fill='#d8f6e6'/>",
    6: "<path d='M26.8 27.4 Q32 24.4 37.2 27.4 Q36 30.8 32 31.6 Q28 30.8 26.8 27.4 Z' fill='#f0b429' stroke='#8d5a12' stroke-width='0.6'/><ellipse cx='32' cy='26.6' rx='3.4' ry='1.3' fill='#ffe08a'/>",
    7: "<path d='M27.6 26.2 L32 28.6 L36.4 26.2 L35 30.4 L29 30.4 Z' fill='#c4161c'/><circle cx='32' cy='28.2' r='1.35' fill='#f6c453'/>",
    8: "<path d='M22 32 Q32 40 42 32' fill='none' stroke='#f0b429' stroke-width='2.6'/><circle cx='32' cy='38.2' r='3.2' fill='#ffe08a' stroke='#8d5a12' stroke-width='0.9'/><circle cx='32' cy='38.2' r='1.4' fill='#f0b429'/>",
    9: "<ellipse cx='32' cy='12' rx='9' ry='2.6' fill='#1d120e'/><circle cx='32' cy='8' r='2' fill='#f0b429'/>",
    10: "<circle cx='40' cy='24' r='2.5' fill='none' stroke='#fff4dc' stroke-width='1.5'/><ellipse cx='24' cy='32' rx='4' ry='2.3' fill='#f0b429' stroke='#8d5a12' stroke-width='0.7'/>",
    11: "<circle cx='28' cy='31' r='2.4' fill='#fff8ea' stroke='#d4a017' stroke-width='0.8'/><path d='M24 13 L28 6 L32 12 L36 6 L40 13 Z' fill='#f0c85a' stroke='#8d5a12' stroke-width='0.7'/>",
    12: ""
  };
  const fluff = function (fill, hi) {
    return "<circle cx='32' cy='30' r='10.5' fill='" + fill + "'/>" +
      "<circle cx='23.5' cy='29' r='5.6' fill='" + fill + "'/>" +
      "<circle cx='40.5' cy='29' r='5.6' fill='" + fill + "'/>" +
      "<circle cx='27' cy='35.5' r='5.2' fill='" + fill + "'/>" +
      "<circle cx='37' cy='35.5' r='5.2' fill='" + fill + "'/>" +
      "<circle cx='32' cy='18.5' r='11.2' fill='" + hi + "'/>" +
      "<circle cx='23.2' cy='17.2' r='5.8' fill='" + hi + "'/>" +
      "<circle cx='40.8' cy='17.2' r='5.8' fill='" + hi + "'/>" +
      "<circle cx='27.4' cy='11.6' r='5.4' fill='" + hi + "'/>" +
      "<circle cx='36.6' cy='11.6' r='5.4' fill='" + hi + "'/>" +
      "<circle cx='32' cy='9.6' r='5.2' fill='" + hi + "'/>";
  };
  YYDY._sheepClip = (YYDY._sheepClip || 0) + 1;
  const clipId = "woolBody" + YYDY._sheepClip;
  const bodyClip = "<defs><clipPath id='" + clipId + "'>" +
    "<circle cx='32' cy='30' r='10.5'/>" +
    "<circle cx='23.5' cy='29' r='5.6'/>" +
    "<circle cx='40.5' cy='29' r='5.6'/>" +
    "<circle cx='27' cy='35.5' r='5.2'/>" +
    "<circle cx='37' cy='35.5' r='5.2'/>" +
    "</clipPath></defs>";
  const bodyPatch = "<g clip-path='url(#" + clipId + ")'>" +
    "<path d='M23.2 23.6 Q27.2 22.2 32 23.8 Q36.8 22.2 40.8 23.6 Q39.6 26.8 32 28.2 Q24.4 26.8 23.2 23.6 Z' fill='" + look.ring + "'/>" +
    "<circle cx='26.2' cy='25.4' r='2.1' fill='" + look.ring + "'/>" +
    "<circle cx='32' cy='26.2' r='2.3' fill='" + look.ring + "'/>" +
    "<circle cx='37.8' cy='25.4' r='2.1' fill='" + look.ring + "'/>" +
    "</g>";
  const faceBits = function (faceColor) {
    return "<ellipse cx='16.2' cy='18.6' rx='4.2' ry='2.5' fill='" + look.ear + "'/>" +
      "<ellipse cx='47.8' cy='18.6' rx='4.2' ry='2.5' fill='" + look.ear + "'/>" +
      "<ellipse cx='16.4' cy='18.6' rx='2.5' ry='1.4' fill='" + look.earIn + "'/>" +
      "<ellipse cx='47.6' cy='18.6' rx='2.5' ry='1.4' fill='" + look.earIn + "'/>" +
      "<ellipse cx='32' cy='19.2' rx='8.2' ry='7.4' fill='" + faceColor + "'/>" +
      "<circle cx='27.2' cy='13.6' r='3.1' fill='#fffdf8'/>" +
      "<circle cx='32' cy='12.6' r='3.3' fill='#fffdf8'/>" +
      "<circle cx='36.8' cy='13.6' r='3.1' fill='#fffdf8'/>" +
      "<ellipse cx='26.4' cy='21.4' rx='2.1' ry='1.3' fill='#f2b3aa'/>" +
      "<ellipse cx='37.6' cy='21.4' rx='2.1' ry='1.3' fill='#f2b3aa'/>" +
      "<ellipse cx='28.4' cy='18.6' rx='2.1' ry='2.5' fill='#17110e'/>" +
      "<ellipse cx='35.6' cy='18.6' rx='2.1' ry='2.5' fill='#17110e'/>" +
      "<circle cx='29' cy='17.8' r='0.7' fill='#fff'/>" +
      "<circle cx='36.2' cy='17.8' r='0.7' fill='#fff'/>" +
      "<path d='M30.6 22.4 Q32 23.6 33.4 22.4' fill='none' stroke='#d09084' stroke-width='0.9' stroke-linecap='round'/>";
  };
  if (n === 12) {
    const top = bodyClip +
      "<ellipse cx='32' cy='24' rx='24' ry='18' fill='rgba(255,220,90,.28)'/>" +
      "<ellipse cx='32' cy='24' rx='22' ry='16.5' fill='none' stroke='#f0b429' stroke-width='2.8'/>" +
      "<ellipse cx='32' cy='41' rx='16' ry='3.2' fill='rgba(141,90,18,.22)'/>" +
      "<rect x='25' y='33' width='3.4' height='6.4' rx='1.3' fill='#8d5a12'/>" +
      "<rect x='35.4' y='33' width='3.4' height='6.4' rx='1.3' fill='#8d5a12'/>" +
      fluff("#8a6248", "#8a6248") +
      fluff("#fffdf8", "#ffffff") +
      bodyPatch +
      "<path d='M22 30 Q32 38 42 30 L40 35 Q32 40 24 35 Z' fill='#c4161c'/>" +
      faceBits("#f8dcc0") +
      "<path d='M22 13 L27 2 L32 10 L37 2 L42 13 Z' fill='#fff6d2' stroke='#8d5a12' stroke-width='0.9'/>" +
      "<circle cx='27' cy='5' r='1.3' fill='#c4161c'/>" +
      "<circle cx='32' cy='9' r='1.4' fill='#e23b32'/>" +
      "<circle cx='37' cy='5' r='1.3' fill='#c4161c'/>";
    const badgeX = faceLeft ? 34.2 : 20.4;
    const badge = "<rect x='" + badgeX + "' y='30.2' width='9.4' height='8.2' rx='1.5' fill='#c4161c' stroke='#f0b429' stroke-width='0.8'/>" +
      "<text x='" + (badgeX + 4.7) + "' y='36.3' text-anchor='middle' font-size='6.4' fill='#ffe7a3' font-weight='700'>亿</text>";
    return "<svg viewBox='-2 -2 68 52' xmlns='http://www.w3.org/2000/svg'>" +
      (faceLeft ? "<g transform='translate(64,0) scale(-1,1)'>" + top + "</g>" : top) +
      badge +
      "</svg>";
  }
  const body = bodyClip +
    "<ellipse cx='32' cy='41' rx='15' ry='3.1' fill='rgba(80,40,20,.16)'/>" +
    "<rect x='25' y='33' width='3.3' height='6.2' rx='1.3' fill='#6b4a32'/>" +
    "<rect x='35.5' y='33' width='3.3' height='6.2' rx='1.3' fill='#6b4a32'/>" +
    fluff("#8a6248", "#8a6248") +
    fluff(wool, woolHi) +
    bodyPatch +
    faceBits(face) +
    (marks[n] || "");
  return "<svg viewBox='0 0 64 48' xmlns='http://www.w3.org/2000/svg'>" +
    (faceLeft ? "<g transform='translate(64,0) scale(-1,1)'>" + body + "</g>" : body) +
    "</svg>";
};

YYDY.rankSheepSvg = function (rankId) {
  const n = Number(String(rankId).replace("Y", "")) || 1;
  const inner = YYDY.foldSheepSvg(rankId, false)
    .replace(/^<svg[^>]*>/, "")
    .replace(/<\/svg>$/, "");
  const box = n === 12 ? { x: -6, y: -6, s: 76 } : { x: 4, y: -4, s: 56 };
  return "<svg viewBox='" + box.x + " " + box.y + " " + box.s + " " + box.s + "' xmlns='http://www.w3.org/2000/svg'>" +
    "<rect x='" + box.x + "' y='" + box.y + "' width='" + box.s + "' height='" + box.s + "' fill='#f3d7b0'/>" +
    inner +
    "</svg>";
};

YYDY.outfitPieces = function (rankId, outfit) {
  const pack = YYDY.WARDROBE[rankId];
  if (!pack) return { hat: "", clothes: "", acc: "" };
  const wear = outfit || YYDY.defaultOutfit(rankId);
  function piece(slot, id) {
    const item = pack[slot].find(function (entry) { return entry.id === id; }) || pack[slot][0];
    return item.svg || "";
  }
  return {
    hat: piece("hat", wear.hat),
    clothes: piece("clothes", wear.clothes),
    acc: piece("acc", wear.acc),
    accId: wear.acc
  };
};

YYDY.rankSheepShowSvg = function (rankId, outfit) {
  const n = Number(String(rankId).replace("Y", "")) || 1;
  const palettes = [
    { wool: "#e7dccb", woolHi: "#f4eee4", woolLo: "#d3c4b0", face: "#e4c2ae", ear: "#d4a890", leg: "#d8c4ae", hoof: "#6b4a32", horn: "#cbb79a" },
    { wool: "#f3e4cc", woolHi: "#fbf3e4", woolLo: "#e4d0b0", face: "#efd0b6", ear: "#e0b49a", leg: "#e2ccb0", hoof: "#6b4a32", horn: "#d7c0a0" },
    { wool: "#f6e2cc", woolHi: "#fff1e2", woolLo: "#e8ccb0", face: "#f0ccb4", ear: "#e2b49c", leg: "#e6ccb2", hoof: "#6b4a32", horn: "#d8b898" },
    { wool: "#f4e0a8", woolHi: "#fbeec4", woolLo: "#e4cc86", face: "#f0d0b0", ear: "#e4b890", leg: "#e6d0a4", hoof: "#7a5428", horn: "#d4b06a" },
    { wool: "#f0d48a", woolHi: "#f8e6b0", woolLo: "#e0c06e", face: "#efc8aa", ear: "#e0ae88", leg: "#e4c890", hoof: "#7a5428", horn: "#d0a85a" },
    { wool: "#ecc85a", woolHi: "#f6dc86", woolLo: "#d8b040", face: "#efc49e", ear: "#e0aa80", leg: "#e0c070", hoof: "#8d5a12", horn: "#c9a03a" },
    { wool: "#e8b83c", woolHi: "#f4d06a", woolLo: "#d4a024", face: "#efc49e", ear: "#dba57c", leg: "#ddb85a", hoof: "#8d5a12", horn: "#c49220" },
    { wool: "#f0c14a", woolHi: "#f8d878", woolLo: "#dcaa2e", face: "#efc49e", ear: "#dba57c", leg: "#e2c060", hoof: "#8d5a12", horn: "#c9a02a" },
    { wool: "#e0b03a", woolHi: "#f0cc68", woolLo: "#c89828", face: "#e8bc96", ear: "#d49a74", leg: "#d8b050", hoof: "#8d5a12", horn: "#b88820" },
    { wool: "#ffd24a", woolHi: "#ffe48a", woolLo: "#e8b82a", face: "#f4d0a0", ear: "#e8b880", leg: "#efcc62", hoof: "#8d5a12", horn: "#d4a82a" },
    { wool: "#ffe08a", woolHi: "#fff0b8", woolLo: "#f0cc62", face: "#f4d2aa", ear: "#e8bc90", leg: "#f0d48a", hoof: "#8d5a12", horn: "#e0bc50" },
    { wool: "#fff4cc", woolHi: "#fffbe8", woolLo: "#f0dc96", face: "#f6d8b4", ear: "#ebc49a", leg: "#f4e2b0", hoof: "#8d5a12", horn: "#ead48a" }
  ];
  const p = palettes[n - 1] || palettes[0];
  const wear = outfit || YYDY.defaultOutfit(rankId);
  const dressed = YYDY.showOutfitSvg(rankId, wear);
  const marks = {
    3: "<path d='M118 156 Q142 172 158 154 L154 168 Q138 180 116 166 Z' fill='#e23b32'/><rect x='128' y='160' width='16' height='14' rx='2' fill='#c4161c'/><text x='136' y='171' text-anchor='middle' font-size='10' fill='#ffe7a3' font-weight='700'>福</text>",
    4: "<circle cx='148' cy='164' r='8' fill='#f0b429' stroke='#8d5a12' stroke-width='1.6'/><circle cx='148' cy='164' r='2.4' fill='#7a1d12'/>",
    7: "<circle cx='178' cy='112' r='9' fill='none' stroke='#fff8ea' stroke-width='2.6'/><path d='M186 118 L196 130' stroke='#fff8ea' stroke-width='2.2'/>",
    8: "<rect x='164' y='106' width='22' height='11' rx='3' fill='#1d120e'/><path d='M164 110 H150' stroke='#1d120e' stroke-width='2.4'/>",
    10: "<circle cx='162' cy='122' r='6' fill='none' stroke='#fff4dc' stroke-width='2.4'/>",
    11: "<path d='M148 86 L158 66 L170 82 L182 66 L190 86 Z' fill='#ffe08a' stroke='#8d5a12' stroke-width='1.4'/><circle cx='158' cy='70' r='2.4' fill='#c4161c'/><circle cx='170' cy='80' r='2.4' fill='#e23b32'/><circle cx='182' cy='70' r='2.4' fill='#c4161c'/>",
    12: "<ellipse cx='168' cy='112' rx='42' ry='36' fill='none' stroke='#f0b429' stroke-width='2.4'/><path d='M146 84 L158 62 L170 80 L182 62 L192 84 Z' fill='#ffe08a' stroke='#8d5a12' stroke-width='1.4'/><circle cx='158' cy='66' r='2.4' fill='#c4161c'/><circle cx='170' cy='78' r='2.6' fill='#e23b32'/><circle cx='182' cy='66' r='2.4' fill='#c4161c'/>"
  };
  const horns = n >= 5
    ? "<path d='M154 90 Q132 68 146 58 Q162 74 160 94' fill='" + p.horn + "'/><path d='M168 86 Q176 64 190 70 Q182 84 174 94' fill='" + p.horn + "'/>"
    : "";
  const eye = n === 8
    ? ""
    : "<ellipse cx='176' cy='112' rx='3.6' ry='4.4' fill='#2b1a14'/><circle cx='177.2' cy='110.6' r='1.2' fill='#fff'/>";
  return "<svg viewBox='0 0 240 250' xmlns='http://www.w3.org/2000/svg'>" +
    "<defs><radialGradient id='showWool' cx='38%' cy='30%' r='72%'><stop offset='0%' stop-color='" + p.woolHi + "'/><stop offset='100%' stop-color='" + p.wool + "'/></radialGradient></defs>" +
    "<ellipse cx='118' cy='236' rx='68' ry='8' fill='rgba(80,30,10,.2)'/>" +
    "<path d='M78 168 Q74 198 76 226 L90 226 Q90 198 92 170 Z' fill='" + p.woolLo + "'/>" +
    "<path d='M132 170 Q130 198 132 226 L146 226 Q148 198 146 170 Z' fill='" + p.woolLo + "'/>" +
    "<ellipse cx='83' cy='228' rx='8.5' ry='4.6' fill='" + p.hoof + "'/>" +
    "<ellipse cx='139' cy='228' rx='8.5' ry='4.6' fill='" + p.hoof + "'/>" +
    "<ellipse cx='46' cy='142' rx='12' ry='9' fill='" + p.wool + "'/>" +
    "<ellipse cx='108' cy='150' rx='64' ry='40' fill='url(#showWool)'/>" +
    "<circle cx='62' cy='142' r='18' fill='" + p.wool + "'/>" +
    "<circle cx='86' cy='124' r='16' fill='" + p.woolHi + "'/>" +
    "<circle cx='116' cy='120' r='17' fill='" + p.woolHi + "'/>" +
    "<circle cx='146' cy='132' r='16' fill='" + p.wool + "'/>" +
    "<circle cx='70' cy='166' r='15' fill='" + p.woolLo + "'/>" +
    "<circle cx='128' cy='172' r='16' fill='" + p.wool + "'/>" +
    "<circle cx='100' cy='176' r='14' fill='" + p.woolLo + "'/>" +
    "<path d='M92 172 Q88 202 90 228 L106 228 Q106 200 108 172 Z' fill='" + p.leg + "'/>" +
    "<path d='M148 172 Q148 202 150 228 L166 228 Q166 200 162 172 Z' fill='" + p.leg + "'/>" +
    "<ellipse cx='98' cy='230' rx='9' ry='5' fill='" + p.hoof + "'/>" +
    "<ellipse cx='158' cy='230' rx='9' ry='5' fill='" + p.hoof + "'/>" +
    dressed.clothes +
    (marks[n] && n !== 7 && n !== 8 && n !== 10 && n !== 11 && n !== 12 ? marks[n] : "") +
    dressed.acc +
    "<ellipse cx='150' cy='128' rx='18' ry='16' fill='" + p.wool + "'/>" +
    horns +
    "<ellipse cx='150' cy='108' rx='8' ry='16' transform='rotate(-24 150 108)' fill='" + p.ear + "'/>" +
    "<ellipse cx='150' cy='108' rx='4' ry='9' transform='rotate(-24 150 108)' fill='#f0c8b4'/>" +
    "<circle cx='166' cy='104' r='24' fill='" + p.wool + "'/>" +
    "<circle cx='154' cy='92' r='12' fill='" + p.woolHi + "'/>" +
    "<circle cx='174' cy='90' r='11' fill='" + p.woolHi + "'/>" +
    "<ellipse cx='176' cy='116' rx='20' ry='18' fill='" + p.face + "'/>" +
    "<ellipse cx='196' cy='124' rx='14' ry='10' fill='#d7a890'/>" +
    "<ellipse cx='206' cy='126' rx='3.2' ry='2.2' fill='#8d5a48'/>" +
    "<path d='M190 132 Q198 136 206 132' fill='none' stroke='#b07868' stroke-width='1.6' stroke-linecap='round'/>" +
    eye +
    (marks[n] && (n === 7 || n === 8 || n === 10 || n === 11 || n === 12) ? marks[n] : "") +
    dressed.hat +
    "</svg>";
};

YYDY.circleCrowd = function (rankId) {
  const n = Number(String(rankId).replace("Y", "")) || 1;
  const base = [186420, 128650, 86420, 51230, 28640, 15280, 8640, 4320, 1980, 860, 240, 36][n - 1];
  const day = YYDY.todayKey();
  let seed = n * 97;
  for (let i = 0; i < day.length; i++) seed += day.charCodeAt(i) * (i + 3);
  const swing = (seed % 17) - 8;
  return Math.max(1, base + swing * Math.max(1, Math.round(base / 800)));
};

YYDY.circleCrowdText = function (rankId) {
  return YYDY.formatMoney(YYDY.circleCrowd(rankId)).replace(/万$/, "万").replace(/^(\d+)$/, "$1");
};

YYDY.CIRCLE_SHEEP_NAMES = [
  "咩咩阿福", "金毛小满", "云朵团子", "福气卷卷", "暖暖羊宝",
  "元宝咩咩", "喜乐团团", "软软棉花", "吉祥小满", "如意羊羊",
  "招财卷毛", "平安咩宝", "好运团子", "开心小福", "糯米羊羊",
  "金穗咩咩", "春风团团", "满仓小羊", "喜气羊宝", "得亿苗苗"
];

YYDY.circleRankBoard = function (rankId, playerMoney) {
  const item = YYDY.WEALTH.find(function (rank) { return rank.id === rankId; }) || YYDY.WEALTH[0];
  const n = Number(String(rankId).replace("Y", "")) || 1;
  const day = YYDY.todayKey();
  let seed = n * 131;
  for (let i = 0; i < day.length; i++) seed += day.charCodeAt(i) * (i + 7);
  const high = item.max === Infinity ? Math.max(playerMoney || 0, item.min) + 68000 : item.max;
  const low = item.min;
  const span = Math.max(1, high - low);
  const rows = [];
  const used = {};
  let guard = 0;
  while (rows.length < 12 && guard < 40) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    guard += 1;
    const name = YYDY.CIRCLE_SHEEP_NAMES[(seed + rows.length * 3) % YYDY.CIRCLE_SHEEP_NAMES.length];
    if (used[name]) continue;
    used[name] = true;
    const drop = Math.round(span * (0.04 + rows.length * 0.035 + (seed % 17) / 400));
    rows.push({
      name: name,
      money: Math.max(low, high - drop),
      me: false
    });
  }
  const current = YYDY.wealthOf(playerMoney || 0);
  if (current.id === rankId) {
    rows.push({ name: "我", money: playerMoney || 0, me: true });
  }
  rows.sort(function (a, b) { return b.money - a.money || (a.me ? -1 : 1); });
  return rows.slice(0, 10);
};

YYDY.WARDROBE = {
  Y1: {
    material: "粗布、稻草",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "straw", name: "草帽", svg: "<ellipse cx='32' cy='16' rx='16' ry='4.5' fill='#d7b15a'/><path d='M20 16 Q32 6 44 16' fill='#e8c878'/>" },
      { id: "cloth", name: "布头巾", svg: "<path d='M18 20 Q32 8 46 20 L44 24 Q32 14 20 24 Z' fill='#b08968'/>" }
    ],
    clothes: [
      { id: "patch", name: "补丁褂", svg: "<rect x='20' y='46' width='24' height='12' rx='3' fill='#8d6a4a'/>" },
      { id: "vest", name: "粗布背心", svg: "<path d='M20 45 L26 45 L26 58 L20 56 Z' fill='#a67c52'/><path d='M44 45 L38 45 L38 58 L44 56 Z' fill='#a67c52'/><rect x='25' y='46' width='14' height='12' rx='2' fill='#c4a07a'/>" },
      { id: "shirt", name: "灰布衫", svg: "<path d='M18 45 Q32 60 46 45 L45 58 Q32 64 19 58 Z' fill='#9a8b78'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "rope", name: "草绳", svg: "<path d='M22 45 Q32 50 42 45' fill='none' stroke='#c4a07a' stroke-width='2'/>" },
      { id: "bag", name: "小布袋", svg: "<rect x='44' y='46' width='8' height='9' rx='2' fill='#b08968'/>" }
    ]
  },
  Y2: {
    material: "棉布、粗陶",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "cotton", name: "棉帽", svg: "<ellipse cx='32' cy='16' rx='13' ry='6' fill='#f4efe4' stroke='#d7a15a'/><circle cx='32' cy='10' r='3' fill='#fff'/>" },
      { id: "cook", name: "厨帽", svg: "<rect x='22' y='8' width='20' height='10' rx='4' fill='#fff8ea' stroke='#d7a15a'/><ellipse cx='32' cy='18' rx='12' ry='3' fill='#f4efe4'/>" }
    ],
    clothes: [
      { id: "apron", name: "棉围裙", svg: "<path d='M22 45 L42 45 L40 59 L24 59 Z' fill='#f7efe0' stroke='#d7a15a'/>" },
      { id: "coat", name: "棉袄", svg: "<path d='M17 44 Q32 62 47 44 L46 59 Q32 66 18 59 Z' fill='#efe0c4'/>" },
      { id: "vest", name: "暖背心", svg: "<rect x='21' y='45' width='22' height='13' rx='3' fill='#e8c9a0'/>" }
    ],
    acc: [
      { id: "none", name: "不拿东西", svg: "" },
      { id: "spoon", name: "木饭勺", svg: "<rect x='46' y='40' width='2.4' height='16' rx='1' fill='#b57912'/><ellipse cx='47.2' cy='39' rx='3.2' ry='2.4' fill='#d7a15a'/>" },
      { id: "bowl", name: "粗陶碗", svg: "<ellipse cx='32' cy='52' rx='9' ry='5' fill='#f4efe4' stroke='#c48a3a'/>" }
    ]
  },
  Y3: {
    material: "红布、花布",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "knot", name: "红结帽", svg: "<circle cx='32' cy='12' r='5' fill='#e23b32'/><path d='M27 14 L22 20 L32 16 L42 20 L37 14' fill='#c4161c'/>" },
      { id: "fu", name: "小福帽", svg: "<rect x='22' y='8' width='20' height='10' rx='3' fill='#c4161c'/><text x='32' y='16' text-anchor='middle' font-size='7' fill='#ffe7a3'>福</text>" }
    ],
    clothes: [
      { id: "redvest", name: "红马甲", svg: "<path d='M20 44 L44 44 L42 59 L22 59 Z' fill='#e23b32'/>" },
      { id: "flower", name: "花布衫", svg: "<path d='M17 44 Q32 62 47 44 L46 59 Q32 66 18 59 Z' fill='#f2a0a0'/><circle cx='26' cy='52' r='1.6' fill='#fff4dc'/><circle cx='36' cy='54' r='1.6' fill='#fff4dc'/>" },
      { id: "scarf", name: "红围巾", svg: "<path d='M18 44 Q32 54 46 44 L44 50 Q32 58 20 50 Z' fill='#c4161c'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "knot", name: "中国结", svg: "<circle cx='32' cy='50' r='4' fill='#e23b32'/><path d='M32 54 v6' stroke='#e23b32' stroke-width='1.6'/>" },
      { id: "lantern", name: "小灯笼", svg: "<rect x='45' y='42' width='8' height='10' rx='3' fill='#e23b32'/><rect x='47' y='40' width='4' height='2' fill='#f6c453'/>" }
    ]
  },
  Y4: {
    material: "绸缎、黄铜",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "silk", name: "绸帽", svg: "<ellipse cx='32' cy='16' rx='13' ry='5' fill='#f6c453'/><path d='M21 16 Q32 7 43 16' fill='#ffe08a'/>" },
      { id: "goldrim", name: "金边帽", svg: "<ellipse cx='32' cy='16' rx='14' ry='5' fill='#fff4dc' stroke='#b57912' stroke-width='1.6'/>" }
    ],
    clothes: [
      { id: "silkvest", name: "绸马甲", svg: "<path d='M20 44 L44 44 L42 59 L22 59 Z' fill='#f0b429'/>" },
      { id: "embroider", name: "绣花褂", svg: "<path d='M17 44 Q32 62 47 44 L46 59 Q32 66 18 59 Z' fill='#ffe08a'/><circle cx='32' cy='53' r='2' fill='#c4161c'/>" },
      { id: "shawl", name: "绸披肩", svg: "<path d='M16 44 Q32 52 48 44 L46 50 Q32 58 18 50 Z' fill='#f6c453'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "bell", name: "金铃", svg: "<circle cx='32' cy='51' r='5' fill='#f0b429' stroke='#8d5a12'/><circle cx='32' cy='51' r='1.5' fill='#7a1d12'/>" },
      { id: "jade", name: "玉坠", svg: "<circle cx='32' cy='51' r='4.2' fill='#7dcea0' stroke='#1f8a4c'/>" }
    ]
  },
  Y5: {
    material: "软缎、暖玉",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "satin", name: "缎帽", svg: "<ellipse cx='32' cy='16' rx='13' ry='5.5' fill='#c4161c'/><rect x='24' y='10' width='16' height='7' rx='2' fill='#e23b32'/>" },
      { id: "warm", name: "暖绒帽", svg: "<ellipse cx='32' cy='15' rx='14' ry='7' fill='#f4efe4'/><circle cx='32' cy='8' r='3' fill='#fff'/>" }
    ],
    clothes: [
      { id: "robe", name: "缎袍", svg: "<path d='M16 43 Q32 64 48 43 L46 60 Q32 68 18 60 Z' fill='#a31218'/>" },
      { id: "jin", name: "锦背心", svg: "<rect x='20' y='44' width='24' height='14' rx='3' fill='#c4161c'/><circle cx='32' cy='51' r='2' fill='#f6c453'/>" },
      { id: "cape", name: "短披风", svg: "<path d='M14 44 Q32 58 50 44 L48 56 Q32 64 16 56 Z' fill='#8d0d14'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "button", name: "金扣", svg: "<circle cx='32' cy='51' r='3.2' fill='#f6c453' stroke='#8d5a12'/>" },
      { id: "pendant", name: "玉佩", svg: "<ellipse cx='32' cy='52' rx='4' ry='5.5' fill='#8fd4b0' stroke='#1f8a4c'/>" }
    ]
  },
  Y6: {
    material: "织锦、金线",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "official", name: "金边官帽", svg: "<rect x='20' y='8' width='24' height='10' rx='2' fill='#1d120e'/><rect x='18' y='16' width='28' height='3' fill='#f0b429'/>" },
      { id: "yuanbao", name: "元宝冠", svg: "<ellipse cx='32' cy='15' rx='14' ry='5' fill='#f0b429' stroke='#8d5a12'/><path d='M20 15 Q32 4 44 15' fill='#ffe08a'/>" }
    ],
    clothes: [
      { id: "brocade", name: "锦袍", svg: "<path d='M15 43 Q32 65 49 43 L47 60 Q32 68 17 60 Z' fill='#8d0d14'/><path d='M24 50 h16' stroke='#f6c453' stroke-width='1.6'/>" },
      { id: "goldline", name: "金线褂", svg: "<path d='M17 44 Q32 62 47 44 L46 59 Q32 66 18 59 Z' fill='#c4161c'/><path d='M22 52 h20' stroke='#ffe08a' stroke-width='1.4'/>" },
      { id: "vest", name: "金边背心", svg: "<rect x='20' y='44' width='24' height='14' rx='3' fill='#7a1d12' stroke='#f0b429'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "ingot", name: "金元宝", svg: "<ellipse cx='32' cy='52' rx='8' ry='4.5' fill='#f0b429' stroke='#8d5a12'/>" },
      { id: "ring", name: "玉扳指", svg: "<circle cx='48' cy='48' r='3.4' fill='none' stroke='#7dcea0' stroke-width='2'/>" }
    ]
  },
  Y7: {
    material: "呢料、黄金",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "tophat", name: "礼帽", svg: "<ellipse cx='32' cy='17' rx='16' ry='4' fill='#6d0d12'/><rect x='21' y='5' width='22' height='12' rx='3' fill='#c4161c'/><rect x='21' y='14' width='22' height='3' fill='#f6c453'/>" },
      { id: "goldhat", name: "金边礼帽", svg: "<ellipse cx='32' cy='17' rx='16' ry='4' fill='#1d120e'/><rect x='21' y='5' width='22' height='12' rx='3' fill='#2b1a14'/><rect x='21' y='14' width='22' height='3' fill='#ffe08a'/>" }
    ],
    clothes: [
      { id: "suit", name: "礼服", svg: "<path d='M16 43 L32 50 L48 43 L46 60 L18 60 Z' fill='#1d120e'/><path d='M32 50 v10' stroke='#f6c453' stroke-width='1.4'/>" },
      { id: "coat", name: "金扣大衣", svg: "<path d='M15 43 Q32 64 49 43 L47 60 Q32 68 17 60 Z' fill='#3a2418'/><circle cx='32' cy='52' r='1.8' fill='#f6c453'/><circle cx='32' cy='57' r='1.8' fill='#f6c453'/>" },
      { id: "bow", name: "领结礼服", svg: "<path d='M17 44 Q32 62 47 44 L46 59 Q32 66 18 59 Z' fill='#2b1a14'/><path d='M28 46 L32 49 L36 46 L32 52 Z' fill='#c4161c'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "monocle", name: "单片镜", svg: "<circle cx='47' cy='37' r='5' fill='none' stroke='#fff4dc' stroke-width='1.8'/><path d='M51 40 L56 46' stroke='#fff4dc' stroke-width='1.6'/>" },
      { id: "watch", name: "金怀表", svg: "<circle cx='48' cy='50' r='4.5' fill='#f6c453' stroke='#8d5a12'/><path d='M48 50 v-8' stroke='#f6c453' stroke-width='1.2'/>" }
    ]
  },
  Y8: {
    material: "皮草、宝石",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "silkhat", name: "金丝帽", svg: "<ellipse cx='32' cy='16' rx='14' ry='5' fill='#1d120e'/><rect x='22' y='8' width='20' height='9' rx='2' fill='#2b1a14'/><rect x='22' y='14' width='20' height='2.5' fill='#f6c453'/>" },
      { id: "furhat", name: "皮草帽", svg: "<ellipse cx='32' cy='15' rx='15' ry='7' fill='#f4efe4'/><ellipse cx='32' cy='16' rx='11' ry='4' fill='#fff'/>" }
    ],
    clothes: [
      { id: "fur", name: "皮草领", svg: "<path d='M16 43 Q32 54 48 43 L46 50 Q32 60 18 50 Z' fill='#f4efe4'/><path d='M18 50 Q32 64 46 50 L45 59 Q32 66 19 59 Z' fill='#1d120e'/>" },
      { id: "goldwear", name: "金线礼服", svg: "<path d='M15 43 Q32 65 49 43 L47 60 Q32 68 17 60 Z' fill='#1d120e'/><path d='M22 52 h20' stroke='#ffe08a' stroke-width='1.8'/>" },
      { id: "shine", name: "亮面大衣", svg: "<path d='M15 43 Q32 64 49 43 L47 60 Q32 68 17 60 Z' fill='#3a2418'/><path d='M20 50 h24' stroke='#f6c453' stroke-width='1.2'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "chain", name: "粗金链", svg: "<path d='M18 48 Q32 60 46 48' fill='none' stroke='#ffe08a' stroke-width='3'/><circle cx='32' cy='56' r='3' fill='#fff4dc' stroke='#8d5a12'/>" },
      { id: "gem", name: "宝石戒", svg: "<circle cx='48' cy='48' r='3.2' fill='none' stroke='#f6c453' stroke-width='2'/><circle cx='48' cy='46' r='1.6' fill='#e23b32'/>" }
    ]
  },
  Y9: {
    material: "织金、美玉",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "melon", name: "金顶瓜皮帽", svg: "<ellipse cx='32' cy='16' rx='13' ry='5' fill='#1d120e'/><rect x='29' y='6' width='6' height='8' rx='2' fill='#c4161c'/><circle cx='32' cy='6' r='3' fill='#f0b429'/>" },
      { id: "goldtop", name: "金顶帽", svg: "<ellipse cx='32' cy='16' rx='14' ry='5' fill='#8d0d14'/><circle cx='32' cy='8' r='4' fill='#f6c453'/>" }
    ],
    clothes: [
      { id: "yuanwai", name: "员外袍", svg: "<path d='M14 42 Q32 66 50 42 L48 60 Q32 68 16 60 Z' fill='#8d0d14'/><rect x='28' y='48' width='8' height='9' rx='1' fill='#f6c453'/>" },
      { id: "zhijin", name: "织金袍", svg: "<path d='M14 42 Q32 66 50 42 L48 60 Q32 68 16 60 Z' fill='#7a1d12'/><path d='M20 52 h24' stroke='#ffe08a' stroke-width='1.8'/>" },
      { id: "jadewear", name: "玉带袍", svg: "<path d='M15 43 Q32 64 49 43 L47 60 Q32 68 17 60 Z' fill='#8d0d14'/><rect x='20' y='52' width='24' height='3' fill='#7dcea0'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "ruyi", name: "玉如意", svg: "<path d='M46 40 q6 2 4 8 q-6 2 -6 -4' fill='#8fd4b0' stroke='#1f8a4c'/>" },
      { id: "abacus", name: "金算盘", svg: "<rect x='44' y='44' width='10' height='12' rx='1' fill='#f0b429' stroke='#8d5a12'/><path d='M46 48 h6 M46 52 h6' stroke='#8d5a12'/>" }
    ]
  },
  Y10: {
    material: "金缕、宝石",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "goldcrown", name: "金冠", svg: "<path d='M18 16 L24 6 L32 14 L40 6 L46 16 Z' fill='#f6c453' stroke='#8d5a12'/>" },
      { id: "gemcrown", name: "宝石冠", svg: "<path d='M18 16 L24 6 L32 14 L40 6 L46 16 Z' fill='#ffe08a' stroke='#8d5a12'/><circle cx='32' cy='12' r='2' fill='#e23b32'/>" }
    ],
    clothes: [
      { id: "goldthread", name: "金缕衣", svg: "<path d='M14 42 Q32 66 50 42 L48 60 Q32 68 16 60 Z' fill='#f0b429'/><path d='M20 52 h24' stroke='#fff4dc' stroke-width='1.4'/>" },
      { id: "glow", name: "流光袍", svg: "<path d='M14 42 Q32 66 50 42 L48 60 Q32 68 16 60 Z' fill='#ffe08a'/><circle cx='32' cy='53' r='2.4' fill='#e23b32'/>" },
      { id: "goldcape", name: "金披风", svg: "<path d='M12 43 Q32 62 52 43 L50 58 Q32 68 14 58 Z' fill='#d4a017'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "ingot", name: "大金元宝", svg: "<ellipse cx='32' cy='53' rx='10' ry='5.5' fill='#f0b429' stroke='#8d5a12'/>" },
      { id: "gemchain", name: "宝石链", svg: "<path d='M18 48 Q32 60 46 48' fill='none' stroke='#ffe08a' stroke-width='2.6'/><circle cx='32' cy='56' r='3' fill='#e23b32'/>" }
    ]
  },
  Y11: {
    material: "云锦、夜明珠",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "jewel", name: "宝石冠", svg: "<path d='M16 16 L23 4 L32 13 L41 4 L48 16 Z' fill='#ffe08a' stroke='#8d5a12'/><circle cx='23' cy='7' r='2' fill='#c4161c'/><circle cx='32' cy='12' r='2' fill='#e23b32'/><circle cx='41' cy='7' r='2' fill='#c4161c'/>" },
      { id: "phoenix", name: "羊冠", svg: "<path d='M16 16 L22 5 L32 12 L42 5 L48 16 Z' fill='#f6c453'/><circle cx='32' cy='8' r='2.4' fill='#7dcea0'/>" }
    ],
    clothes: [
      { id: "cloud", name: "云锦披风", svg: "<path d='M12 43 Q32 64 52 43 L50 60 Q32 70 14 60 Z' fill='#8d0d14'/><path d='M20 52 q6 -4 12 0 q6 -4 12 0' fill='none' stroke='#ffe08a'/>" },
      { id: "purple", name: "紫金袍", svg: "<path d='M14 42 Q32 66 50 42 L48 60 Q32 68 16 60 Z' fill='#6d1b4a'/><path d='M22 52 h20' stroke='#f6c453' stroke-width='1.6'/>" },
      { id: "goldcape", name: "金云披风", svg: "<path d='M12 43 Q32 64 52 43 L50 60 Q32 70 14 60 Z' fill='#b57912'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "pearl", name: "夜明珠", svg: "<circle cx='32' cy='52' r='5' fill='#d8fff4' stroke='#7dcea0'/><circle cx='30.5' cy='50.5' r='1.4' fill='#fff'/>" },
      { id: "seal", name: "金印", svg: "<rect x='26' y='47' width='12' height='10' rx='1.5' fill='#f0b429' stroke='#8d5a12'/>" }
    ]
  },
  Y12: {
    material: "星辉金、至尊宝石",
    hat: [
      { id: "none", name: "不戴帽", svg: "" },
      { id: "supreme", name: "至尊冠", svg: "<path d='M14 16 L22 2 L32 13 L42 2 L50 16 Z' fill='#ffe08a' stroke='#8d5a12'/><circle cx='22' cy='5' r='2.2' fill='#c4161c'/><circle cx='32' cy='12' r='2.3' fill='#e23b32'/><circle cx='42' cy='5' r='2.2' fill='#c4161c'/>" },
      { id: "yicrown", name: "亿光冠", svg: "<path d='M14 16 L22 2 L32 13 L42 2 L50 16 Z' fill='#fff4dc' stroke='#f0b429' stroke-width='1.6'/><circle cx='32' cy='8' r='2.6' fill='#e23b32'/><circle cx='12' cy='18' r='1.4' fill='#fff'/><circle cx='52' cy='16' r='1.2' fill='#fff'/>" }
    ],
    clothes: [
      { id: "yirobe", name: "得亿金袍", svg: "<path d='M13 42 Q32 67 51 42 L49 61 Q32 70 15 61 Z' fill='#f0b429'/><rect x='26' y='49' width='12' height='9' rx='1.5' fill='#c4161c'/><text x='32' y='56' text-anchor='middle' font-size='7' fill='#ffe7a3'>亿</text>" },
      { id: "star", name: "星辉披风", svg: "<path d='M11 42 Q32 66 53 42 L51 61 Q32 71 13 61 Z' fill='#fff4dc'/><circle cx='20' cy='52' r='1.3' fill='#f0b429'/><circle cx='44' cy='54' r='1.3' fill='#f0b429'/>" },
      { id: "halo", name: "光环金袍", svg: "<circle cx='32' cy='32' r='29' fill='none' stroke='#ffe08a' stroke-width='2'/><path d='M14 43 Q32 66 50 43 L48 60 Q32 68 16 60 Z' fill='#ffe08a'/>" }
    ],
    acc: [
      { id: "none", name: "不戴饰品", svg: "" },
      { id: "seal", name: "亿字金印", svg: "<rect x='24' y='47' width='16' height='11' rx='2' fill='#c4161c'/><text x='32' y='55.5' text-anchor='middle' font-size='8' fill='#ffe7a3'>亿</text>" },
      { id: "halo", name: "至尊光环", svg: "<circle cx='32' cy='32' r='29' fill='none' stroke='#f0b429' stroke-width='2.2'/><circle cx='10' cy='22' r='1.6' fill='#fff'/><circle cx='54' cy='18' r='1.4' fill='#fff'/>" }
    ]
  }
};

YYDY.defaultOutfit = function (rankId) {
  const pack = YYDY.WARDROBE[rankId] || YYDY.WARDROBE.Y1;
  return { hat: pack.hat[0].id, clothes: pack.clothes[0].id, acc: pack.acc[0].id };
};

YYDY.outfitSvg = function (rankId, outfit) {
  const pack = YYDY.WARDROBE[rankId];
  if (!pack) return "";
  const wear = outfit || YYDY.defaultOutfit(rankId);
  function piece(slot, id) {
    const item = pack[slot].find(function (entry) { return entry.id === id; }) || pack[slot][0];
    return item.svg || "";
  }
  return piece("clothes", wear.clothes) + piece("acc", wear.acc) + piece("hat", wear.hat);
};

YYDY.showOutfitSvg = function (rankId, outfit) {
  const wear = outfit || YYDY.defaultOutfit(rankId);
  const hats = {
    straw: "<ellipse cx='168' cy='86' rx='36' ry='8' fill='#c9a24a'/><ellipse cx='168' cy='84' rx='34' ry='7' fill='#e0bc62'/><path d='M146 84 Q168 62 190 84' fill='#f0d27a'/>",
    cloth: "<path d='M146 90 Q168 68 192 90 L188 100 Q168 80 150 100 Z' fill='#b08968'/>",
    cotton: "<ellipse cx='168' cy='86' rx='24' ry='12' fill='#f4efe4' stroke='#d7a15a'/><circle cx='168' cy='74' r='6' fill='#fff'/>",
    cook: "<rect x='150' y='66' width='36' height='18' rx='7' fill='#fff8ea' stroke='#d7a15a'/><ellipse cx='168' cy='86' rx='22' ry='6' fill='#f4efe4'/>",
    knot: "<circle cx='168' cy='76' r='8' fill='#e23b32'/><path d='M160 80 L150 92 L168 84 L186 92 L176 80' fill='#c4161c'/>",
    fu: "<rect x='150' y='68' width='36' height='18' rx='5' fill='#c4161c'/><text x='168' y='82' text-anchor='middle' font-size='13' fill='#ffe7a3'>福</text>",
    silk: "<ellipse cx='168' cy='86' rx='24' ry='8' fill='#f6c453'/><path d='M148 86 Q168 68 188 86' fill='#ffe08a'/>",
    goldrim: "<ellipse cx='168' cy='86' rx='26' ry='8' fill='#fff4dc' stroke='#b57912' stroke-width='2.4'/>",
    satin: "<ellipse cx='168' cy='86' rx='24' ry='9' fill='#c4161c'/><rect x='154' y='72' width='28' height='14' rx='4' fill='#e23b32'/>",
    warm: "<ellipse cx='168' cy='84' rx='26' ry='13' fill='#f4efe4'/><circle cx='168' cy='72' r='6' fill='#fff'/>",
    official: "<rect x='148' y='68' width='40' height='16' rx='3' fill='#1d120e'/><rect x='144' y='82' width='48' height='6' fill='#f0b429'/>",
    yuanbao: "<ellipse cx='168' cy='86' rx='26' ry='8' fill='#f0b429' stroke='#8d5a12'/><path d='M146 86 Q168 64 190 86' fill='#ffe08a'/>",
    tophat: "<ellipse cx='168' cy='88' rx='32' ry='7' fill='#6d0d12'/><rect x='150' y='60' width='36' height='26' rx='5' fill='#c4161c'/><rect x='150' y='80' width='36' height='6' fill='#f6c453'/>",
    goldhat: "<ellipse cx='168' cy='88' rx='32' ry='7' fill='#1d120e'/><rect x='150' y='60' width='36' height='26' rx='5' fill='#2b1a14'/><rect x='150' y='80' width='36' height='6' fill='#ffe08a'/>",
    silkhat: "<ellipse cx='168' cy='86' rx='26' ry='8' fill='#1d120e'/><rect x='152' y='68' width='32' height='16' rx='3' fill='#2b1a14'/><rect x='152' y='80' width='32' height='5' fill='#f6c453'/>",
    furhat: "<ellipse cx='168' cy='84' rx='28' ry='13' fill='#f4efe4'/><ellipse cx='168' cy='86' rx='20' ry='7' fill='#fff'/>",
    melon: "<ellipse cx='168' cy='86' rx='24' ry='9' fill='#1d120e'/><rect x='162' y='66' width='12' height='16' rx='3' fill='#c4161c'/><circle cx='168' cy='66' r='5' fill='#f0b429'/>",
    goldtop: "<ellipse cx='168' cy='86' rx='26' ry='9' fill='#8d0d14'/><circle cx='168' cy='70' r='7' fill='#f6c453'/>",
    goldcrown: "<path d='M144 88 L156 66 L168 82 L180 66 L192 88 Z' fill='#f6c453' stroke='#8d5a12'/>",
    gemcrown: "<path d='M144 88 L156 66 L168 82 L180 66 L192 88 Z' fill='#ffe08a' stroke='#8d5a12'/><circle cx='168' cy='78' r='3.4' fill='#e23b32'/>",
    jewel: "<path d='M142 88 L156 64 L168 80 L180 64 L194 88 Z' fill='#ffe08a' stroke='#8d5a12'/><circle cx='156' cy='70' r='3.2' fill='#c4161c'/><circle cx='168' cy='78' r='3.2' fill='#e23b32'/><circle cx='180' cy='70' r='3.2' fill='#c4161c'/>",
    phoenix: "<path d='M142 88 L154 66 L168 80 L182 66 L194 88 Z' fill='#f6c453'/><circle cx='168' cy='72' r='4' fill='#7dcea0'/>",
    supreme: "<path d='M140 88 L156 60 L168 80 L180 60 L196 88 Z' fill='#ffe08a' stroke='#8d5a12'/><circle cx='156' cy='66' r='3.4' fill='#c4161c'/><circle cx='168' cy='78' r='3.6' fill='#e23b32'/><circle cx='180' cy='66' r='3.4' fill='#c4161c'/>",
    yicrown: "<path d='M140 88 L156 60 L168 80 L180 60 L196 88 Z' fill='#fff4dc' stroke='#f0b429' stroke-width='2'/><circle cx='168' cy='72' r='4' fill='#e23b32'/><circle cx='140' cy='90' r='2.2' fill='#fff'/><circle cx='196' cy='86' r='2' fill='#fff'/>"
  };
  const clothes = {
    patch: "<path d='M74 136 Q108 118 154 134 Q164 156 150 176 Q108 190 72 172 Q64 154 74 136 Z' fill='#a67c52'/><rect x='104' y='146' width='22' height='16' rx='2' fill='#c4a07a'/><path d='M104 146 L126 162 M126 146 L104 162' stroke='#8d6a4a' stroke-width='1.5'/>",
    vest: "<path d='M80 136 Q112 122 152 136 Q158 154 148 170 Q112 182 78 168 Q72 152 80 136 Z' fill='#c4a07a'/><path d='M116 128 v46' stroke='#8d6a4a' stroke-width='1.6'/>",
    shirt: "<path d='M70 134 Q108 114 158 134 Q168 158 152 180 Q108 196 68 174 Q60 154 70 134 Z' fill='#9a8b78'/><path d='M148 130 Q166 140 160 158' fill='#8b7d6c'/><path d='M76 170 Q110 188 150 174' fill='none' stroke='#6f6356' stroke-width='2'/>",
    apron: "<path d='M96 130 L150 136 L146 178 L92 172 Z' fill='#f7efe0' stroke='#d7a15a' stroke-width='2'/>",
    coat: "<path d='M70 124 Q118 114 160 132 L164 182 Q114 198 66 176 Z' fill='#efe0c4'/><path d='M118 128 v52' stroke='#d7a15a' stroke-width='2'/>",
    redvest: "<path d='M82 128 Q118 120 154 132 L156 172 Q118 184 80 170 Z' fill='#e23b32'/>",
    flower: "<path d='M72 124 Q118 114 160 132 L164 180 Q114 196 68 174 Z' fill='#f2a0a0'/><circle cx='108' cy='150' r='3.2' fill='#fff4dc'/><circle cx='132' cy='158' r='3.2' fill='#fff4dc'/>",
    scarf: "<path d='M140 124 Q162 136 168 128 L164 142 Q148 150 136 136 Z' fill='#c4161c'/><path d='M158 140 L166 168 L154 164 Z' fill='#a31218'/>",
    silkvest: "<path d='M82 128 Q118 120 154 132 L156 172 Q118 184 80 170 Z' fill='#f0b429'/>",
    embroider: "<path d='M72 124 Q118 114 160 132 L164 180 Q114 196 68 174 Z' fill='#ffe08a'/><circle cx='120' cy='154' r='5' fill='#c4161c'/>",
    shawl: "<path d='M78 124 Q120 140 162 128 L158 146 Q118 158 76 140 Z' fill='#f6c453'/>",
    robe: "<path d='M68 122 Q118 112 162 132 L166 186 Q114 204 64 178 Z' fill='#a31218'/><circle cx='120' cy='154' r='4' fill='#f6c453'/>",
    jin: "<path d='M82 128 Q118 120 154 132 L156 172 Q118 184 80 170 Z' fill='#c4161c'/><circle cx='120' cy='150' r='4.5' fill='#f6c453'/>",
    cape: "<path d='M64 122 Q100 150 70 186 Q118 176 160 132 Q118 114 64 122 Z' fill='#8d0d14'/>",
    brocade: "<path d='M66 120 Q118 110 164 132 L168 186 Q114 204 62 176 Z' fill='#8d0d14'/><path d='M96 154 h48' stroke='#f6c453' stroke-width='3'/>",
    goldline: "<path d='M70 122 Q118 112 162 132 L166 182 Q114 198 66 176 Z' fill='#c4161c'/><path d='M94 154 h50' stroke='#ffe08a' stroke-width='2.6'/>",
    suit: "<path d='M70 134 Q108 114 158 134 Q168 158 152 180 Q108 196 68 174 Q60 154 70 134 Z' fill='#1d120e'/><path d='M146 128 L160 148 L146 166' fill='#fff4dc'/><path d='M148 148 h12' stroke='#f6c453' stroke-width='2'/>",
    bow: "<path d='M70 124 Q118 114 160 132 L164 180 Q114 196 66 174 Z' fill='#2b1a14'/><path d='M148 132 L160 140 L148 148 L156 140 Z' fill='#c4161c'/>",
    fur: "<path d='M78 122 Q120 136 162 126 L158 144 Q118 156 76 138 Z' fill='#f4efe4'/><path d='M72 140 Q118 128 164 146 L166 182 Q114 198 68 176 Z' fill='#1d120e'/>",
    goldwear: "<path d='M66 120 Q118 110 164 132 L168 186 Q114 204 62 176 Z' fill='#1d120e'/><path d='M94 154 h52' stroke='#ffe08a' stroke-width='3'/>",
    shine: "<path d='M68 122 Q118 112 162 132 L166 184 Q114 200 64 176 Z' fill='#3a2418'/><path d='M92 150 h56' stroke='#f6c453' stroke-width='2.2'/>",
    yuanwai: "<path d='M64 118 Q118 108 166 132 L170 188 Q114 206 60 178 Z' fill='#8d0d14'/><rect x='112' y='148' width='20' height='18' rx='2' fill='#f6c453'/>",
    zhijin: "<path d='M64 118 Q118 108 166 132 L170 188 Q114 206 60 178 Z' fill='#7a1d12'/><path d='M94 156 h54' stroke='#ffe08a' stroke-width='3'/>",
    jadewear: "<path d='M68 122 Q118 112 162 132 L166 184 Q114 200 64 176 Z' fill='#8d0d14'/><rect x='90' y='154' width='58' height='7' fill='#7dcea0'/>",
    goldthread: "<path d='M64 118 Q118 108 166 132 L170 188 Q114 206 60 178 Z' fill='#f0b429'/><path d='M94 156 h54' stroke='#fff4dc' stroke-width='2.6'/>",
    glow: "<path d='M64 118 Q118 108 166 132 L170 188 Q114 206 60 178 Z' fill='#ffe08a'/><circle cx='120' cy='156' r='5' fill='#e23b32'/>",
    goldcape: "<path d='M58 120 Q96 152 64 190 Q118 178 164 132 Q112 110 58 120 Z' fill='#d4a017'/>",
    cloud: "<path d='M58 120 Q96 152 64 190 Q118 178 164 132 Q112 110 58 120 Z' fill='#8d0d14'/><path d='M96 156 q14 -8 28 0' fill='none' stroke='#ffe08a' stroke-width='2.4'/>",
    purple: "<path d='M64 118 Q118 108 166 132 L170 188 Q114 206 60 178 Z' fill='#6d1b4a'/><path d='M96 156 h50' stroke='#f6c453' stroke-width='2.8'/>",
    yirobe: "<path d='M62 118 Q118 108 168 132 L172 190 Q114 208 58 178 Z' fill='#f0b429'/><rect x='108' y='148' width='28' height='20' rx='3' fill='#c4161c'/><text x='122' y='163' text-anchor='middle' font-size='14' fill='#ffe7a3'>亿</text>",
    star: "<path d='M58 118 Q118 108 168 132 L172 190 Q114 208 54 178 Z' fill='#fff4dc'/><circle cx='100' cy='156' r='2.6' fill='#f0b429'/><circle cx='140' cy='160' r='2.6' fill='#f0b429'/>",
    halo: "<ellipse cx='168' cy='112' rx='44' ry='38' fill='none' stroke='#ffe08a' stroke-width='3'/><path d='M68 122 Q118 112 162 132 L166 184 Q114 200 64 176 Z' fill='#ffe08a'/>"
  };
  const acc = {
    rope: "<path d='M140 128 Q156 140 168 130' fill='none' stroke='#c4a07a' stroke-width='3.4'/>",
    bag: "<path d='M150 132 Q168 142 170 156' fill='none' stroke='#8d6a4a' stroke-width='2'/><rect x='160' y='154' width='18' height='20' rx='3' fill='#b08968'/>",
    spoon: "<rect x='168' y='136' width='5' height='32' rx='2' fill='#b57912'/><ellipse cx='170.5' cy='134' rx='7' ry='5' fill='#d7a15a'/>",
    bowl: "<ellipse cx='168' cy='168' rx='16' ry='8' fill='#f4efe4' stroke='#c48a3a' stroke-width='2'/>",
    knot: "<circle cx='156' cy='164' r='7' fill='#e23b32'/><path d='M156 171 v12' stroke='#e23b32' stroke-width='2.4'/>",
    lantern: "<rect x='168' y='142' width='16' height='20' rx='5' fill='#e23b32'/><rect x='172' y='138' width='8' height='4' fill='#f6c453'/>",
    bell: "<circle cx='156' cy='164' r='8' fill='#f0b429' stroke='#8d5a12'/><circle cx='156' cy='164' r='2.4' fill='#7a1d12'/>",
    jade: "<circle cx='156' cy='164' r='7' fill='#7dcea0' stroke='#1f8a4c'/>",
    button: "<circle cx='128' cy='154' r='5.5' fill='#f6c453' stroke='#8d5a12'/>",
    pendant: "<ellipse cx='156' cy='168' rx='7' ry='10' fill='#8fd4b0' stroke='#1f8a4c'/>",
    ingot: "<ellipse cx='156' cy='168' rx='16' ry='8' fill='#f0b429' stroke='#8d5a12'/>",
    ring: "<circle cx='168' cy='156' r='6' fill='none' stroke='#7dcea0' stroke-width='3'/>",
    monocle: "<circle cx='178' cy='112' r='9' fill='none' stroke='#fff8ea' stroke-width='2.6'/><path d='M186 118 L196 130' stroke='#fff8ea' stroke-width='2.2'/>",
    watch: "<circle cx='168' cy='160' r='8' fill='#f6c453' stroke='#8d5a12'/><path d='M168 160 v-14' stroke='#f6c453' stroke-width='2'/>",
    chain: "<path d='M140 136 Q156 156 170 138' fill='none' stroke='#ffe08a' stroke-width='5'/><circle cx='156' cy='154' r='5.5' fill='#fff4dc' stroke='#8d5a12'/>",
    gem: "<circle cx='168' cy='156' r='6' fill='none' stroke='#f6c453' stroke-width='3'/><circle cx='168' cy='152' r='3' fill='#e23b32'/>",
    ruyi: "<path d='M166 136 q12 4 8 16 q-12 4 -12 -8' fill='#8fd4b0' stroke='#1f8a4c'/>",
    abacus: "<rect x='164' y='146' width='18' height='22' rx='2' fill='#f0b429' stroke='#8d5a12'/><path d='M168 154 h10 M168 162 h10' stroke='#8d5a12'/>",
    gemchain: "<path d='M140 136 Q156 156 170 138' fill='none' stroke='#ffe08a' stroke-width='4.4'/><circle cx='156' cy='154' r='5.5' fill='#e23b32'/>",
    pearl: "<circle cx='156' cy='166' r='9' fill='#d8fff4' stroke='#7dcea0'/><circle cx='153' cy='163' r='2.4' fill='#fff'/>",
    seal: rankId === "Y12"
      ? "<rect x='142' y='158' width='28' height='20' rx='3' fill='#c4161c'/><text x='156' y='173' text-anchor='middle' font-size='13' fill='#ffe7a3'>亿</text>"
      : "<rect x='144' y='158' width='24' height='18' rx='2' fill='#f0b429' stroke='#8d5a12'/>"
  };
  if (rankId === "Y2" && wear.clothes === "vest") clothes.vest = "<path d='M82 128 Q118 120 154 132 L156 172 Q118 184 80 170 Z' fill='#e8c9a0'/>";
  if (rankId === "Y6" && wear.clothes === "vest") clothes.vest = "<path d='M82 128 Q118 120 154 132 L156 172 Q118 184 80 170 Z' fill='#7a1d12' stroke='#f0b429' stroke-width='2'/>";
  if (rankId === "Y7" && wear.clothes === "coat") clothes.coat = "<path d='M68 122 Q118 112 162 132 L166 184 Q114 200 64 176 Z' fill='#3a2418'/><circle cx='128' cy='150' r='3.2' fill='#f6c453'/><circle cx='128' cy='162' r='3.2' fill='#f6c453'/>";
  if (rankId === "Y11" && wear.clothes === "goldcape") clothes.goldcape = "<path d='M58 120 Q96 152 64 190 Q118 178 164 132 Q112 110 58 120 Z' fill='#b57912'/>";
  return {
    clothes: clothes[wear.clothes] || "",
    acc: acc[wear.acc] || "",
    hat: hats[wear.hat] || ""
  };
};

YYDY.wealthOf = function (money) {
  let current = YYDY.WEALTH[0];
  YYDY.WEALTH.forEach(function (item) {
    if (money >= item.min) current = item;
  });
  return current;
};

YYDY.wealthRangeText = function (item) {
  const index = YYDY.WEALTH.findIndex(function (rank) { return rank.id === item.id; });
  const next = YYDY.WEALTH[index + 1];
  if (!next) return YYDY.formatMoney(item.min) + "以上";
  if (item.min === 0) return YYDY.formatMoney(next.min) + "以下";
  return YYDY.formatMoney(item.min) + " - " + YYDY.formatMoney(next.min);
};

YYDY.PROVINCES = ["广东", "江苏", "浙江", "山东", "河南", "四川", "湖北", "湖南", "福建", "安徽", "北京", "上海", "重庆", "陕西", "辽宁"];

YYDY.FORTUNES = [
  { name: "上上签", text: "今日所有红毛羊收益 +30%，适合一口气冲破小目标。", mul: 1.3 },
  { name: "上签", text: "今日剃毛更顺手，金毛长得也更快。", mul: 1.15 },
  { name: "中签", text: "今日稳扎稳打，先把羊圈理顺，钱会自己滚进来。", mul: 1.05 },
  { name: "小吉", text: "今日宜分享喜气，破亿后把好运发给朋友。", mul: 1.08 }
];

YYDY.formatMoney = function (n) {
  n = Math.max(0, Math.floor(n));
  if (n >= 100000000) {
    const yi = n / 100000000;
    return (yi >= 10 ? yi.toFixed(1) : yi.toFixed(2)).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1") + "亿";
  }
  if (n >= 10000) {
    const wan = n / 10000;
    return (wan >= 100 ? String(Math.floor(wan)) : wan.toFixed(1).replace(/\.0$/, "")) + "万";
  }
  return String(n);
};

YYDY.todayKey = function () {
  const d = new Date();
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
};

YYDY.SIGN_REWARDS = [260, 380, 520, 680, 880, 1180, 1880];

YYDY.DAILY_DIVIDEND = {
  Y1: 120,
  Y2: 180,
  Y3: 260,
  Y4: 380,
  Y5: 520,
  Y6: 720,
  Y7: 1000,
  Y8: 1400,
  Y9: 1900,
  Y10: 2600,
  Y11: 3600,
  Y12: 5000
};

YYDY.dailyDividendOf = function (money) {
  const rank = YYDY.wealthOf(money || 0);
  return YYDY.DAILY_DIVIDEND[rank.id] || 120;
};

YYDY.nextWealthOf = function (money) {
  const m = money || 0;
  for (let i = 0; i < YYDY.WEALTH.length; i++) {
    if (m < YYDY.WEALTH[i].min) {
      return { next: YYDY.WEALTH[i], need: YYDY.WEALTH[i].min - m };
    }
  }
  return null;
};

YYDY.DAILY_TASKS = [
  { id: "rescue", title: "今日救回 6 只小羊", desc: "每送 1 只小羊进福字羊圈都会累计进度", target: 6, reward: 220 },
  { id: "win", title: "今日成功过 2 关", desc: "躲开狼群把羊群全救出，稳步冲刺下一圈", target: 2, reward: 420 },
  { id: "visit", title: "逛羊圈听本圈口彩", desc: "进入任意已解锁羊圈，点一次「听听本圈口彩」", target: 1, reward: 180 }
];

YYDY.DAILY_ALL_BONUS = 360;

YYDY.circleTickerLine = function (name, rank, kind) {
  const circle = rank.name + "圈";
  const n = Number(String(rank.id).replace("Y", "")) || 1;
  if (kind === "me") return "恭喜你成功进入" + circle + "，继续闯关，下一圈就在前面！";
  if (kind === "clear") return "恭喜" + name + "本关把羊群全部救回，喜气进圈！";
  if (n >= 12) return "恭喜" + name + "成功进入" + circle + "，羊羊得亿！";
  if (n >= 9) return "恭喜" + name + "荣登" + circle + "，财气正旺！";
  if (n >= 6) return "恭喜" + name + "一路闯关，成功进入" + circle + "！";
  if (n >= 3) return "喜报：" + name + "已踏入" + circle + "，恭喜恭喜！";
  return "恭喜" + name + "成功进入" + circle + "！";
};

YYDY.circleTickerLines = function (playerRankId) {
  const day = YYDY.todayKey();
  let seed = 2027;
  for (let i = 0; i < day.length; i++) seed += day.charCodeAt(i) * (i + 11);
  const weights = [18, 16, 14, 12, 10, 8, 7, 5, 4, 3, 2, 1];
  const bag = [];
  YYDY.WEALTH.forEach(function (rank, index) {
    for (let i = 0; i < weights[index]; i++) bag.push(rank);
  });
  const names = YYDY.CIRCLE_SHEEP_NAMES.slice();
  for (let i = names.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const j = seed % (i + 1);
    const swap = names[i];
    names[i] = names[j];
    names[j] = swap;
  }
  const lines = [];
  for (let i = 0; i < 14; i++) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const rank = bag[seed % bag.length];
    const kind = i % 5 === 4 ? "clear" : "enter";
    lines.push(YYDY.circleTickerLine(names[i], rank, kind));
  }
  if (playerRankId) {
    const mine = YYDY.WEALTH.find(function (rank) { return rank.id === playerRankId; });
    if (mine) lines.unshift(YYDY.circleTickerLine("你", mine, "me"));
  }
  return lines;
};
