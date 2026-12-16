const AV_HAIR = {
  elsword: { name: "⚔️ 艾索德・熱血紅短髮", c1: "#ff5252", c2: "#b71c1c", eye: "#d32f2f", style: "spiky" },
  aisha:   { name: "🔮 愛莎・紫羅蘭雙馬尾", c1: "#ba68c8", c2: "#4a148c", eye: "#7b1fa2", style: "twintail" },
  rena:    { name: "🏹 蕾娜・精靈翡翠長髮", c1: "#66bb6a", c2: "#1b5e20", eye: "#2e7d32", style: "long" },
  raven:   { name: "🔥 雷文・黑銀狂鋒短髮", c1: "#546e7a", c2: "#1c313a", eye: "#ff6f00", style: "raven" },
  eve:     { name: "⚙️ 伊芙・納斯德銀白長髮", c1: "#ffffff", c2: "#b0bec5", eye: "#d81b60", style: "long" },
  chung:   { name: "🔫 澄・白金王子短髮",   c1: "#fff176", c2: "#f57f17", eye: "#0288d1", style: "bob" },
  ara:     { name: "🦊 艾拉・黑曜姬長髮",   c1: "#424242", c2: "#121212", eye: "#e65100", style: "long" },
  add:     { name: "⚡ Add・瘋狂銀紫亂髮",  c1: "#eceff1", c2: "#90a4ae", eye: "#6a1b9a", style: "spiky" },
  luciel:  { name: "👑 露／希爾・夢幻水藍髮", c1: "#4fc3f7", c2: "#01579b", eye: "#c2185b", style: "twintail" }
};

const AV_TOP = {
  novice:    { name: "冒險者褐金皮甲夾克", c1: "#d7ccc8", c2: "#6d4c41", inner: "#3e2723", trim: "#ffb300" },
  archangel: { name: "✨ 弧光天使聖殿白金甲", c1: "#ffffff", c2: "#cfd8dc", inner: "#ffe082", trim: "#ff8f00" },
  maid:      { name: "🖤 皇家僕役黑執事燕尾", c1: "#424242", c2: "#121212", inner: "#ffffff", trim: "#b0bec5" },
  perki:     { name: "🔥 佩爾奇薩斯火龍重甲", c1: "#e53935", c2: "#4a0000", inner: "#212121", trim: "#ff6f00" },
  shadow:    { name: "💜 暗影惡魔紫魅禮服",   c1: "#8e24aa", c2: "#311b92", inner: "#1a1a1a", trim: "#ea80fc" },
  school:    { name: "🎀 艾里奧斯學院水手服", c1: "#1e88e5", c2: "#0d47a1", inner: "#ffffff", trim: "#e53935" }
};

const AV_BOTTOM = {
  novice:    { name: "冒險者深褐皮褲長靴", c1: "#6d4c41", c2: "#3e2723", boot1: "#8d6e63", boot2: "#3e2723" },
  archangel: { name: "✨ 弧光天使聖白戰靴", c1: "#eceff1", c2: "#b0bec5", boot1: "#ffe082", boot2: "#ff8f00" },
  maid:      { name: "🖤 皇家僕役修身西裝褲", c1: "#37474f", c2: "#102027", boot1: "#424242", boot2: "#121212" },
  perki:     { name: "🔥 火龍鱗片黑紅重戰靴", c1: "#37474f", c2: "#102027", boot1: "#d32f2f", boot2: "#4a0000" },
  shadow:    { name: "💜 暗影惡魔紫黑長靴", c1: "#4a148c", c2: "#1a0033", boot1: "#37474f", boot2: "#102027" },
  school:    { name: "🎀 學院深藍長褲皮靴", c1: "#283593", c2: "#0d1642", boot1: "#5d4037", boot2: "#260e04" }
};

const AV_WEAPON = {
  none:      { name: "徒手（無武器）" },
  sword:     { name: "🗡️ 經典精鋼騎士短劍" },
  firesword: { name: "🔥 佩爾奇薩斯・火龍大劍" },
  staff:     { name: "🔮 虛無公主・星辰法杖" },
  scythe:    { name: "🌙 暗影惡魔・死神鐮刀" },
  nasodhand: { name: "🦾 雷文・納斯德烈焰鬼手" }
};

const AV_HEAD_TOP = {
  none:   { name: "無上段頭飾" },
  demon:  { name: "🦇 暗影惡魔・蝙蝠雙翼角" },
  halo:   { name: "😇 弧光天使・聖光光環" },
  foxear: { name: "🦊 九尾狐靈・毛絨狐耳" },
  crown:  { name: "👑 艾里奧斯・王者皇冠" }
};

const AV_FACE = {
  none:    { name: "無中/下段臉飾" },
  glasses: { name: "👓 中段：知性銀框眼鏡" },
  mask:    { name: "😷 下段：萌貓咪口罩" },
  blush:   { name: "💖 中段：害羞紅暈貼紙" }
};

const AV_PET = {
  none:   { name: "無攜帶寵物" },
  slime:  { name: "🩷 粉紅波利史萊姆" },
  fox:    { name: "🦊 迷你九尾小銀狐" },
  dragon: { name: "🐉 迷你貪欲小火龍" }
};

const AV_MOOD = {
  none:  { name: "無心情符號" },
  heart: { name: "❤️ 愛心心情氣泡", icon: "❤️" },
  fire:  { name: "🔥 熱血衝等氣泡", icon: "🔥" },
  star:  { name: "✨ 抽冰歐皇氣泡", icon: "✨" },
  sweat: { name: "💦 強化爆裝氣泡", icon: "💦" }
};

const AV_MOUNT = {
  none:  { name: "步行（無騎乘工具）" },
  horse: { name: "🐎 皇家白駿馬座騎" },
  bike:  { name: "🏍️ 納斯德・風馳機車" }
};

const AV_BK = {
  meadow: { name: "🌤️ 魔奇村莊・藍天綠草地", sky1: "#29b6f6", sky2: "#e1f5fe", g1: "#81c784", g2: "#2e7d32" },
  fire:   { name: "🌋 佩爾奇薩斯・赤紅龍巢", sky1: "#b71c1c", sky2: "#ff8a65", g1: "#5d4037", g2: "#260e04" },
  night:  { name: "🌌 艾德夜空・星光庭園",   sky1: "#1a237e", sky2: "#5c6bc0", g1: "#37474f", g2: "#102027" },
  sakura: { name: "🌸 無名懷舊・粉櫻花海",   sky1: "#f06292", sky2: "#fce4ec", g1: "#a5d6a7", g2: "#388e3c" }
};

const AV_EF = {
  none:    { name: "無 EF 佈景特效" },
  sparkle: { name: "✨ 金色星光閃耀粒子" },
  flame:   { name: "🔥 烈焰火星飄散特效" },
  sakura:  { name: "🌸 櫻花花瓣飄落特效" }
};

function getDefaultAvatar(jobStr) {
  const s = jobStr || "";
  if (s.includes("愛莎")) return { hair: "aisha", top: "shadow", bottom: "shadow", weapon: "staff", headTop: "none", face: "glasses", pet: "slime", mood: "heart", mount: "none", bk: "night", ef: "sparkle" };
  if (s.includes("雷文")) return { hair: "raven", top: "perki", bottom: "perki", weapon: "firesword", headTop: "demon", face: "none", pet: "dragon", mood: "fire", mount: "none", bk: "fire", ef: "flame" };
  if (s.includes("艾拉")) return { hair: "ara", top: "maid", bottom: "maid", weapon: "scythe", headTop: "foxear", face: "mask", pet: "fox", mood: "heart", mount: "none", bk: "sakura", ef: "sakura" };
  return { hair: "elsword", top: "novice", bottom: "novice", weapon: "sword", headTop: "demon", face: "mask", pet: "slime", mood: "heart", mount: "none", bk: "meadow", ef: "sparkle" };
}

function createSvgEl(tag, attrs) {
  const ns = "http://www." + "w3" + ".org/2000/svg";
  const el = document.createElementNS(ns, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
}

function addLinearGrad(defs, id, c1, c2, x2, y2) {
  const g = createSvgEl("linearGradient", { id: id, x1: "0%", y1: "0%", x2: x2 || "100%", y2: y2 || "100%" });
  g.appendChild(createSvgEl("stop", { offset: "0%", "stop-color": c1 }));
  g.appendChild(createSvgEl("stop", { offset: "100%", "stop-color": c2 }));
  defs.appendChild(g);
}
function renderAvatarSVG(avData, jobStr, sizePx) {
  const av = Object.assign(getDefaultAvatar(jobStr), avData || new Object());
  const h = Reflect.get(AV_HAIR, av.hair) || AV_HAIR.elsword;
  const t = Reflect.get(AV_TOP, av.top) || AV_TOP.novice;
  const btm = Reflect.get(AV_BOTTOM, av.bottom) || AV_BOTTOM.novice;
  const bk = Reflect.get(AV_BK, av.bk) || AV_BK.meadow;
  const m = Reflect.get(AV_MOOD, av.mood) || AV_MOOD.none;

  const uid = "av" + Math.floor(Math.random() * 999999);
  const w = sizePx || 68;
  const hPx = Math.round(w * 1.28);
  const svg = createSvgEl("svg", { viewBox: "0 0 120 154", width: w, height: hPx });
  svg.style.cssText = "border:1px solid #6d4c41;border-radius:3px;box-shadow:1px 1px 3px rgba(0,0,0,.25);flex-shrink:0;display:block";

  // 建立 2.5D 立體光影漸層定義
  const defs = createSvgEl("defs");
  addLinearGrad(defs, uid + "sky", bk.sky1, bk.sky2, "0%", "100%");
  addLinearGrad(defs, uid + "gnd", bk.g1, bk.g2, "0%", "100%");
  addLinearGrad(defs, uid + "skin", "#fff0db", "#e0a97d", "100%", "100%");
  addLinearGrad(defs, uid + "hair", h.c1, h.c2, "20%", "100%");
  addLinearGrad(defs, uid + "top", t.c1, t.c2, "100%", "100%");
  addLinearGrad(defs, uid + "btm", btm.c1, btm.c2, "100%", "0%");
  addLinearGrad(defs, uid + "boot", btm.boot1, btm.boot2, "100%", "100%");
  addLinearGrad(defs, uid + "wing", "#546e7a", "#1c313a", "0%", "100%");
  addLinearGrad(defs, uid + "slime", "#ff80ab", "#ad1457", "20%", "100%");
  svg.appendChild(defs);

  // 1. BK 場景風光（漸層天空、蓬鬆白雲、遠山與立體草坡）
  svg.appendChild(createSvgEl("rect", { x: "0", y: "0", width: "120", height: "110", fill: "url(#" + uid + "sky)" }));
  svg.appendChild(createSvgEl("path", { d: "M10,25 Q22,12 36,20 Q48,14 56,25 Z", fill: "#ffffff", opacity: "0.75" }));
  svg.appendChild(createSvgEl("path", { d: "M72,34 Q86,22 100,30 Q112,26 116,35 Z", fill: "#ffffff", opacity: "0.6" }));
  svg.appendChild(createSvgEl("path", { d: "M0,104 Q35,94 75,102 Q100,106 120,98 L120,154 L0,154 Z", fill: "url(#" + uid + "gnd)" }));

  // 腳底地面立體投影
  svg.appendChild(createSvgEl("ellipse", { cx: "60", cy: "140", rx: "24", ry: "5", fill: "#000000", opacity: "0.28" }));

  // 2. 騎乘工具層（立體駿馬 / 機車）
  if (av.mount === "horse") {
    svg.appendChild(createSvgEl("ellipse", { cx: "62", cy: "114", rx: "34", ry: "15", fill: "#eceff1", stroke: "#78909c", "stroke-width": "1.2" }));
    svg.appendChild(createSvgEl("path", { d: "M84,108 L96,76 L108,84 L94,116 Z", fill: "#ffffff", stroke: "#78909c", "stroke-width": "1.2" }));
    svg.appendChild(createSvgEl("path", { d: "M36,124 L34,142 L39,142 L42,124 Z", fill: "#cfd8dc" }));
    svg.appendChild(createSvgEl("path", { d: "M78,124 L80,142 L85,142 L83,124 Z", fill: "#cfd8dc" }));
  } else if (av.mount === "bike") {
    svg.appendChild(createSvgEl("circle", { cx: "30", cy: "130", r: "12", fill: "#212121", stroke: "#00e5ff", "stroke-width": "2" }));
    svg.appendChild(createSvgEl("circle", { cx: "90", cy: "130", r: "12", fill: "#212121", stroke: "#00e5ff", "stroke-width": "2" }));
    svg.appendChild(createSvgEl("path", { d: "M30,130 L52,110 L86,110 L90,130 Z", fill: "#37474f", stroke: "#00e5ff", "stroke-width": "1.4" }));
  }

  // 3. 上段頭飾（立體蝙蝠惡魔雙翼）
  if (av.headTop === "demon") {
    svg.appendChild(createSvgEl("path", { d: "M52,32 Q34,16 20,22 Q28,30 24,38 Q36,34 48,40 Z", fill: "url(#" + uid + "wing)", stroke: "#102027", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("path", { d: "M68,32 Q86,16 100,22 Q92,30 96,38 Q84,34 72,40 Z", fill: "url(#" + uid + "wing)", stroke: "#102027", "stroke-width": "1" }));
  }

  // 4. 後髮層（帶陰影層次）
  if (h.style === "twintail") {
    svg.appendChild(createSvgEl("path", { d: "M44,34 Q32,46 36,68 Q44,62 46,44 Z", fill: "url(#" + uid + "hair)", stroke: h.c2, "stroke-width": "0.8" }));
    svg.appendChild(createSvgEl("path", { d: "M76,34 Q88,46 84,68 Q76,62 74,44 Z", fill: "url(#" + uid + "hair)", stroke: h.c2, "stroke-width": "0.8" }));
  } else if (h.style === "long") {
    svg.appendChild(createSvgEl("path", { d: "M42,30 L38,76 Q60,82 82,76 L78,30 Z", fill: "url(#" + uid + "hair)", stroke: h.c2, "stroke-width": "0.8" }));
  }

  // 5. 立體雙腿褲裝與厚底長靴（含膝蓋折線與靴筒光澤）
  svg.appendChild(createSvgEl("path", { d: "M48,88 L58,88 L57,118 L47,118 Z", fill: "url(#" + uid + "btm)", stroke: "#1a1a1a", "stroke-width": "0.8" }));
  svg.appendChild(createSvgEl("path", { d: "M62,88 L72,88 L73,118 L63,118 Z", fill: "url(#" + uid + "btm)", stroke: "#1a1a1a", "stroke-width": "0.8" }));
  svg.appendChild(createSvgEl("path", { d: "M46,114 L58,114 L58,139 L41,139 Q41,132 46,128 Z", fill: "url(#" + uid + "boot)", stroke: "#1a1a1a", "stroke-width": "0.9" }));
  svg.appendChild(createSvgEl("path", { d: "M62,114 L74,114 L79,139 L62,139 Z", fill: "url(#" + uid + "boot)", stroke: "#1a1a1a", "stroke-width": "0.9" }));
  svg.appendChild(createSvgEl("line", { x1: "46", y1: "120", x2: "58", y2: "120", stroke: t.trim, "stroke-width": "1.5" }));
  svg.appendChild(createSvgEl("line", { x1: "62", y1: "120", x2: "74", y2: "120", stroke: t.trim, "stroke-width": "1.5" }));

  // 6. 2.5D 立體修身上衣與夾克翻領（含腰帶扣與袖口陰影）
  svg.appendChild(createSvgEl("path", { d: "M46,56 L74,56 L77,90 L43,90 Z", fill: "url(#" + uid + "top)", stroke: "#212121", "stroke-width": "0.9" }));
  svg.appendChild(createSvgEl("polygon", { points: "54,56 60,84 66,56", fill: t.inner }));
  svg.appendChild(createSvgEl("polygon", { points: "51,56 56,68 53,72 48,58", fill: t.trim }));
  svg.appendChild(createSvgEl("polygon", { points: "69,56 64,68 67,72 72,58", fill: t.trim }));
  svg.appendChild(createSvgEl("rect", { x: "44", y: "85", width: "32", height: "4", fill: "#212121" }));
  svg.appendChild(createSvgEl("rect", { x: "57", y: "84.5", width: "6", height: "5", rx: "1", fill: "#ffd54f" }));
  svg.appendChild(createSvgEl("path", { d: "M46,57 L38,83 L44,85 L49,64 Z", fill: "url(#" + uid + "top)", stroke: "#212121", "stroke-width": "0.8" }));
  svg.appendChild(createSvgEl("path", { d: "M74,57 L82,83 L76,85 L71,64 Z", fill: "url(#" + uid + "top)", stroke: "#212121", "stroke-width": "0.8" }));
  svg.appendChild(createSvgEl("circle", { cx: "41", cy: "85", r: "3.2", fill: "url(#" + uid + "skin)" }));
  svg.appendChild(createSvgEl("circle", { cx: "79", cy: "85", r: "3.2", fill: "url(#" + uid + "skin)" }));

  // 7. 立體金屬光澤武器層
  if (av.weapon === "sword") {
    svg.appendChild(createSvgEl("polygon", { points: "39,83 22,52 26,50 42,81", fill: "#ffffff", stroke: "#455a64", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("line", { x1: "25", y1: "53", x2: "40", y2: "81", stroke: "#90a4ae", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("rect", { x: "34", y: "79", width: "12", height: "3", rx: "1", fill: "#ffd54f", stroke: "#e65100", "stroke-width": "0.7" }));
  } else if (av.weapon === "firesword") {
    svg.appendChild(createSvgEl("polygon", { points: "40,84 14,38 24,34 45,81", fill: "#d32f2f", stroke: "#ffab00", "stroke-width": "1.5" }));
    svg.appendChild(createSvgEl("line", { x1: "20", y1: "40", x2: "41", y2: "80", stroke: "#ffeb3b", "stroke-width": "1.5" }));
  } else if (av.weapon === "staff") {
    svg.appendChild(createSvgEl("line", { x1: "40", y1: "124", x2: "34", y2: "34", stroke: "#4a148c", "stroke-width": "2.6" }));
    svg.appendChild(createSvgEl("circle", { cx: "34", cy: "32", r: "6.5", fill: "#e040fb", stroke: "#ffd54f", "stroke-width": "1.5" }));
  } else if (av.weapon === "scythe") {
    svg.appendChild(createSvgEl("line", { x1: "40", y1: "126", x2: "36", y2: "32", stroke: "#212121", "stroke-width": "2.6" }));
    svg.appendChild(createSvgEl("path", { d: "M36,32 Q10,30 14,52 Q24,38 36,41 Z", fill: "#7b1fa2", stroke: "#ea80fc", "stroke-width": "1.2" }));
  } else if (av.weapon === "nasodhand") {
    svg.appendChild(createSvgEl("circle", { cx: "79", cy: "84", r: "7.5", fill: "#263238", stroke: "#ff3d00", "stroke-width": "2" }));
  }

  // 8. 精緻日系動漫臉型（微尖下巴輪廓、立體眼睛虹膜高光、雙層陰影瀏海）
  svg.appendChild(createSvgEl("rect", { x: "57", y: "51", width: "6", height: "6", fill: "#d7a178" }));
  svg.appendChild(createSvgEl("path", { d: "M46,35 Q46,21 60,21 Q74,21 74,35 Q74,49 60,53 Q46,49 46,35 Z", fill: "url(#" + uid + "skin)", stroke: "#c68b59", "stroke-width": "0.8" }));
  svg.appendChild(createSvgEl("ellipse", { cx: "53.5", cy: "39.5", rx: "2.4", ry: "3", fill: h.eye }));
  svg.appendChild(createSvgEl("ellipse", { cx: "66.5", cy: "39.5", rx: "2.4", ry: "3", fill: h.eye }));
  svg.appendChild(createSvgEl("circle", { cx: "52.8", cy: "38.3", r: "1.1", fill: "#ffffff" }));
  svg.appendChild(createSvgEl("circle", { cx: "65.8", cy: "38.3", r: "1.1", fill: "#ffffff" }));
  svg.appendChild(createSvgEl("path", { d: "M50,35.5 Q53.5,34 56.5,35.5", fill: "none", stroke: "#4e342e", "stroke-width": "1" }));
  svg.appendChild(createSvgEl("path", { d: "M63.5,35.5 Q66.5,34 70,35.5", fill: "none", stroke: "#4e342e", "stroke-width": "1" }));
  svg.appendChild(createSvgEl("path", { d: "M57.5,46.5 Q60,48.5 62.5,46.5", fill: "none", stroke: "#8d6e63", "stroke-width": "1.1", "stroke-linecap": "round" }));

  // 立體前髮＋天使光環高光
  svg.appendChild(createSvgEl("path", { d: "M44,37 Q45,19 60,19 Q75,19 76,37 Q70,27 65,36 Q60,25 55,36 Q50,27 44,37 Z", fill: "url(#" + uid + "hair)", stroke: h.c2, "stroke-width": "0.8" }));
  svg.appendChild(createSvgEl("path", { d: "M50,25 Q60,22 70,25", fill: "none", stroke: "#ffffff", "stroke-width": "1.5", opacity: "0.45", "stroke-linecap": "round" }));
  if (h.style === "raven") svg.appendChild(createSvgEl("polygon", { points: "57,20 62,20 59.5,33", fill: "#eceff1" }));

  // 9. 立體頭飾與臉飾
  if (av.headTop === "demon") {
    svg.appendChild(createSvgEl("path", { d: "M50,24 Q43,18 44,12 Q49,17 53,21 Z", fill: "#263238" }));
    svg.appendChild(createSvgEl("path", { d: "M70,24 Q77,18 76,12 Q71,17 67,21 Z", fill: "#263238" }));
  } else if (av.headTop === "halo") {
    svg.appendChild(createSvgEl("ellipse", { cx: "60", cy: "13", rx: "12", ry: "3", fill: "none", stroke: "#ffd54f", "stroke-width": "2.2" }));
} else if (av.headTop === "foxear") {
svg.appendChild(createSvgEl("polygon", { points: "47,25 44,11 55,20", fill: "#ffb74d", stroke: "#e65100", "stroke-width": "1" }));
svg.appendChild(createSvgEl("polygon", { points: "73,25 76,11 65,20", fill: "#ffb74d", stroke: "#e65100", "stroke-width": "1" }));
} else if (av.headTop === "crown") {
svg.appendChild(createSvgEl("polygon", { points: "51,20 53,12 57,17 60,10 63,17 67,12 69,20", fill: "#ffd54f", stroke: "#f57f17", "stroke-width": "1" }));
}
if (av.face === "glasses") {
svg.appendChild(createSvgEl("rect", { x: "49", y: "36.5", width: "9", height: "5.5", rx: "1", fill: "rgba(255,255,255,0.25)", stroke: "#212121", "stroke-width": "1.1" }));
svg.appendChild(createSvgEl("rect", { x: "62", y: "36.5", width: "9", height: "5.5", rx: "1", fill: "rgba(255,255,255,0.25)", stroke: "#212121", "stroke-width": "1.1" }));
svg.appendChild(createSvgEl("line", { x1: "58", y1: "39", x2: "62", y2: "39", stroke: "#212121", "stroke-width": "1.1" }));
} else if (av.face === "mask") {
svg.appendChild(createSvgEl("path", { d: "M52,43 L68,43 L66,51 Q60,53 54,51 Z", fill: "#ffffff", stroke: "#90a4ae", "stroke-width": "0.9" }));
svg.appendChild(createSvgEl("circle", { cx: "60", cy: "47", r: "1.4", fill: "#f48fb1" }));
} else if (av.face === "blush") {
svg.appendChild(createSvgEl("ellipse", { cx: "50", cy: "43", rx: "2.5", ry: "1.2", fill: "#ff5252", opacity: "0.65" }));
svg.appendChild(createSvgEl("ellipse", { cx: "70", cy: "43", rx: "2.5", ry: "1.2", fill: "#ff5252", opacity: "0.65" }));
}
// 10. 立體果凍光澤寵物層
if (av.pet === "slime") {
svg.appendChild(createSvgEl("ellipse", { cx: "98", cy: "139", rx: "13", ry: "3", fill: "#000000", opacity: "0.25" }));
svg.appendChild(createSvgEl("path", { d: "M84,138 Q84,117 98,116 Q112,117 112,138 Z", fill: "url(#" + uid + "slime)", stroke: "#880e4f", "stroke-width": "1" }));
svg.appendChild(createSvgEl("ellipse", { cx: "93", cy: "121", rx: "3.5", ry: "1.8", fill: "#ffffff", opacity: "0.7" }));
svg.appendChild(createSvgEl("circle", { cx: "93", cy: "129", r: "1.5", fill: "#212121" }));
svg.appendChild(createSvgEl("circle", { cx: "103", cy: "129", r: "1.5", fill: "#212121" }));
} else if (av.pet === "fox") {
svg.appendChild(createSvgEl("circle", { cx: "98", cy: "130", r: "9", fill: "#fff3e0", stroke: "#ef6c00", "stroke-width": "1.2" }));
svg.appendChild(createSvgEl("polygon", { points: "91,124 89,114 96,121", fill: "#ff9800" }));
svg.appendChild(createSvgEl("polygon", { points: "105,124 107,114 100,121", fill: "#ff9800" }));
svg.appendChild(createSvgEl("circle", { cx: "95", cy: "130", r: "1.3", fill: "#212121" }));
svg.appendChild(createSvgEl("circle", { cx: "101", cy: "130", r: "1.3", fill: "#212121" }));
} else if (av.pet === "dragon") {
svg.appendChild(createSvgEl("circle", { cx: "98", cy: "129", r: "9", fill: "#d32f2f", stroke: "#ff8f00", "stroke-width": "1.2" }));
svg.appendChild(createSvgEl("circle", { cx: "95", cy: "128", r: "1.5", fill: "#ffeb3b" }));
svg.appendChild(createSvgEl("circle", { cx: "101", cy: "128", r: "1.5", fill: "#ffeb3b" }));
}
// 11. 巴哈風立體陰影心情氣泡
if (av.mood !== "none" && m.icon) {
svg.appendChild(createSvgEl("rect", { x: "80", y: "34", width: "26", height: "20", rx: "3", fill: "#ffffff", stroke: "#424242", "stroke-width": "1.2" }));
svg.appendChild(createSvgEl("polygon", { points: "80,44 74,47 80,49", fill: "#ffffff", stroke: "#424242", "stroke-width": "1" }));
const txt = createSvgEl("text", { x: "93", y: "48", "text-anchor": "middle", "font-size": "12" });
txt.textContent = m.icon;
svg.appendChild(txt);
}
// 12. EF 佈景閃耀粒子
if (av.ef !== "none") {
const efColor = av.ef === "flame" ? "#ff6f00" : (av.ef === "sakura" ? "#f48fb1" : "#ffd54f");
const pts = new Array("22,55", "96,68", "28,96", "85,98", "46,112");
pts.forEach(pt => {
const xy = pt.split(",");
svg.appendChild(createSvgEl("circle", { cx: xy.at(0), cy: xy.at(1), r: "2.2", fill: efColor }));
});
}
return svg;
}
function openWardrobeModal(curUser, onSaveCallback) {
if (!curUser) return alert("請先登入冒險者角色身分，才能開啟勇者衣櫃換裝喔！");
const old = document.getElementById("wardrobe-modal");
if (old) old.remove();
const tempAv = Object.assign(getDefaultAvatar(curUser.job), curUser.avatar || new Object());
const mask = document.createElement("div");
mask.id = "wardrobe-modal";
mask.className = "modal-mask open";
const box = document.createElement("div");
box.className = "modal-box";
box.style.width = "480px";
const head = document.createElement("div");
head.className = "modal-head";
const closeA = document.createElement("a");
closeA.textContent = "[✖]";
closeA.style.color = "#fff";
closeA.onclick = () => mask.remove();
const hTitle = document.createElement("span");
hTitle.textContent = "👗 巴哈風勇者衣櫃（2.5D 立體全身造型 11 部位）";
head.append(hTitle, closeA);
const body = document.createElement("div");
body.className = "modal-body";
const flexArea = document.createElement("div");
flexArea.style.cssText = "display:flex;gap:14px;align-items:flex-start;margin-bottom:10px";
const previewWrap = document.createElement("div");
previewWrap.style.cssText = "text-align:center;background:#fff5f8;padding:8px;border:1px dashed #e57373;border-radius:6px;position:sticky;top:0";
function refreshPreview() {
previewWrap.innerHTML = "";
previewWrap.appendChild(renderAvatarSVG(tempAv, curUser.job, 130));
const cap = document.createElement("div");
cap.textContent = curUser.user;
cap.style.cssText = "font-weight:bold;color:#b71c1c;margin-top:5px;font-size:12px";
previewWrap.appendChild(cap);
}
refreshPreview();
const controls = document.createElement("div");
controls.style.cssText = "flex:1;max-height:280px;overflow-y:auto;padding-right:4px";
function makeSelect(labelText, dictObj, keyName) {
const row = document.createElement("div");
row.style.marginBottom = "6px";
const lbl = document.createElement("div");
lbl.textContent = labelText;
lbl.style.cssText = "font-weight:bold;font-size:11px;color:#880e4f";
const sel = document.createElement("select");
sel.style.width = "100%";
for (const k in dictObj) {
const opt = new Option(Reflect.get(dictObj, k).name, k);
if (Reflect.get(tempAv, keyName) === k) opt.selected = true;
sel.add(opt);
}
sel.onchange = () => { Reflect.set(tempAv, keyName, sel.value); refreshPreview(); };
row.append(lbl, sel);
return row;
}
controls.append(
makeSelect("1. BK 場景風光：", AV_BK, "bk"),
makeSelect("2. EF 佈景效果：", AV_EF, "ef"),
makeSelect("3. 頭髮造型：", AV_HAIR, "hair"),
makeSelect("4. 上段頭飾：", AV_HEAD_TOP, "headTop"),
makeSelect("5. 中／下段臉飾：", AV_FACE, "face"),
makeSelect("6. 武器裝備：", AV_WEAPON, "weapon"),
makeSelect("7. 上衣時裝：", AV_TOP, "top"),
makeSelect("8. 下衣與長靴：", AV_BOTTOM, "bottom"),
makeSelect("9. 隨身寵物：", AV_PET, "pet"),
makeSelect("10. 心情符號氣泡：", AV_MOOD, "mood"),
makeSelect("11. 騎乘工具：", AV_MOUNT, "mount")
);
flexArea.append(previewWrap, controls);
body.appendChild(flexArea);
const btnRow = document.createElement("div");
btnRow.style.cssText = "display:flex;justify-content:space-between;border-top:1px dashed #eee;padding-top:10px";
const randBtn = document.createElement("button");
randBtn.className = "btn-sub";
randBtn.textContent = "🎲 隨機搭配全身造型";
randBtn.onclick = () => {
const pick = (obj) => { const ks = Object.keys(obj); return ks.at(Math.floor(Math.random() * ks.length)); };
tempAv.bk = pick(AV_BK); tempAv.ef = pick(AV_EF); tempAv.hair = pick(AV_HAIR);
tempAv.headTop = pick(AV_HEAD_TOP); tempAv.face = pick(AV_FACE); tempAv.weapon = pick(AV_WEAPON);
tempAv.top = pick(AV_TOP); tempAv.bottom = pick(AV_BOTTOM); tempAv.pet = pick(AV_PET);
tempAv.mood = pick(AV_MOOD); tempAv.mount = pick(AV_MOUNT);
mask.remove(); curUser.avatar = tempAv; openWardrobeModal(curUser, onSaveCallback);
};
const rightBtns = document.createElement("div");
const cancelBtn = document.createElement("button");
cancelBtn.className = "btn-sub";
cancelBtn.textContent = "取消";
cancelBtn.style.marginRight = "6px";
cancelBtn.onclick = () => mask.remove();
const saveBtn = document.createElement("button");
saveBtn.className = "btn";
saveBtn.textContent = "💾 儲存造型並同步雲端";
saveBtn.onclick = () => { curUser.avatar = tempAv; mask.remove(); if (onSaveCallback) onSaveCallback(tempAv); };
rightBtns.append(cancelBtn, saveBtn);
btnRow.append(randBtn, rightBtns);
body.appendChild(btnRow);
box.append(head, body);
mask.appendChild(box);
document.body.appendChild(mask);
}
