const AV_HAIR = {
  elsword: { name: "⚔️ 艾索德・熱血紅短髮", color: "#d32f2f", eye: "#e53935", style: "spiky" },
  aisha:   { name: "🔮 愛莎・紫羅蘭雙馬尾", color: "#7b1fa2", eye: "#8e24aa", style: "twintail" },
  rena:    { name: "🏹 蕾娜・精靈翡翠長髮", color: "#2e7d32", eye: "#43a047", style: "long" },
  raven:   { name: "🔥 雷文・黑銀狂鋒短髮", color: "#263238", eye: "#ff6f00", style: "raven" },
  eve:     { name: "⚙️ 伊芙・納斯德銀白長髮", color: "#eceff1", eye: "#d81b60", style: "long" },
  chung:   { name: "🔫 澄・白金王子短髮",   color: "#fbc02d", eye: "#0288d1", style: "bob" },
  ara:     { name: "🦊 艾拉・黑曜姬長髮",   color: "#1a1a1a", eye: "#e65100", style: "long" },
  add:     { name: "⚡ Add・瘋狂銀紫亂髮",  color: "#cfd8dc", eye: "#6a1b9a", style: "spiky" },
  luciel:  { name: "👑 露／希爾・夢幻水藍髮", color: "#0288d1", eye: "#c2185b", style: "twintail" }
};

const AV_TOP = {
  novice:    { name: "冒險者褐金皮甲上衣", main: "#a1887f", inner: "#3e2723", trim: "#ffd54f" },
  archangel: { name: "✨ 弧光天使聖殿白金甲", main: "#ffffff", inner: "#ffe082", trim: "#ffb300" },
  maid:      { name: "🖤 皇家僕役黑執事燕尾", main: "#212121", inner: "#ffffff", trim: "#bdbdbd" },
  perki:     { name: "🔥 佩爾奇薩斯火龍重甲", main: "#8e0000", inner: "#212121", trim: "#ff6f00" },
  shadow:    { name: "💜 暗影惡魔紫魅禮服",   main: "#4a148c", inner: "#1a1a1a", trim: "#e040fb" },
  school:    { name: "🎀 艾里奧斯學院水手服", main: "#1565c0", inner: "#ffffff", trim: "#d32f2f" }
};

const AV_BOTTOM = {
  novice:    { name: "冒險者深褐長褲",   color: "#4e342e", boot: "#6d4c41" },
  archangel: { name: "✨ 弧光天使聖白戰裙褲", color: "#f5f5f5", boot: "#ffd54f" },
  maid:      { name: "🖤 皇家僕役修身西裝褲", color: "#1a1a1a", boot: "#212121" },
  perki:     { name: "🔥 火龍鱗片黑紅戰靴褲", color: "#263238", boot: "#b71c1c" },
  shadow:    { name: "💜 暗影惡魔紫黑長靴褲", color: "#311b92", boot: "#1a1a1a" },
  school:    { name: "🎀 學院格紋百褶／長褲", color: "#1a237e", boot: "#3e2723" }
};

const AV_WEAPON = {
  none:     { name: "徒手（無武器）" },
  sword:    { name: "🗡️ 經典精鋼短劍" },
  firesword:{ name: "🔥 佩爾奇薩斯・火龍大劍" },
  staff:    { name: "🔮 虛無公主・星辰法杖" },
  scythe:   { name: "🌙 暗影惡魔・死神鐮刀" },
  nasodhand:{ name: "🦾 雷文・納斯德烈焰鬼手" }
};

const AV_HEAD_TOP = {
  none:   { name: "無上段頭飾" },
  demon:  { name: "🦇 暗影惡魔・蝙蝠雙翼角" },
  halo:   { name: "😇 弧光天使・聖光光環" },
  foxear: { name: "🦊 九尾狐靈・毛絨狐耳" },
  crown:  { name: "👑 艾里奧斯・王者皇冠" }
};

const AV_FACE = {
  none:  { name: "無中/下段臉飾" },
  glasses:{ name: "👓 中段：知性黑框眼鏡" },
  mask:  { name: "😷 下段：萌貓咪口罩" },
  blush: { name: "💖 中段：害羞紅暈貼紙" }
};

const AV_PET = {
  none:  { name: "無攜帶寵物" },
  slime: { name: "🩷 粉紅波利史萊姆" },
  fox:   { name: "🦊 迷你九尾小銀狐" },
  dragon:{ name: "🐉 迷你貪欲小火龍" }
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
  meadow: { name: "🌤️ 魔奇村莊・藍天綠草地", sky1: "#64b5f6", sky2: "#e3f2fd", ground: "#66bb6a" },
  fire:   { name: "🌋 佩爾奇薩斯・赤紅龍巢", sky1: "#b71c1c", sky2: "#ff8a65", ground: "#3e2723" },
  night:  { name: "🌌 艾德夜空・星光庭園",   sky1: "#1a237e", sky2: "#5c6bc0", ground: "#263238" },
  sakura: { name: "🌸 無名懷舊・粉櫻花海",   sky1: "#f48fb1", sky2: "#fce4ec", ground: "#81c784" }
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
function renderAvatarSVG(avData, jobStr, sizePx) {
  const av = Object.assign(getDefaultAvatar(jobStr), avData || new Object());
  const h = Reflect.get(AV_HAIR, av.hair) || AV_HAIR.elsword;
  const t = Reflect.get(AV_TOP, av.top) || AV_TOP.novice;
  const btm = Reflect.get(AV_BOTTOM, av.bottom) || AV_BOTTOM.novice;
  const bk = Reflect.get(AV_BK, av.bk) || AV_BK.meadow;
  const m = Reflect.get(AV_MOOD, av.mood) || AV_MOOD.none;

  const w = sizePx || 64;
  const hPx = Math.round(w * 1.25);
  const svg = createSvgEl("svg", { viewBox: "0 0 120 150", width: w, height: hPx });
  svg.style.cssText = "border:1px solid #8e0000;border-radius:4px;background:" + bk.sky1 + ";flex-shrink:0;display:block";

  // 1. BK 場景風光（天空＋白雲＋遠山＋草地）
  svg.appendChild(createSvgEl("rect", { x: "0", y: "0", width: "120", height: "105", fill: bk.sky1 }));
  svg.appendChild(createSvgEl("rect", { x: "0", y: "55", width: "120", height: "50", fill: bk.sky2, opacity: "0.7" }));
  svg.appendChild(createSvgEl("ellipse", { cx: "28", cy: "22", rx: "18", ry: "7", fill: "#ffffff", opacity: "0.6" }));
  svg.appendChild(createSvgEl("ellipse", { cx: "92", cy: "30", rx: "20", ry: "8", fill: "#ffffff", opacity: "0.5" }));
  svg.appendChild(createSvgEl("path", { d: "M0,105 Q60,92 120,105 L120,150 L0,150 Z", fill: bk.ground }));

  // 2. 騎乘工具層（後方馬身/機車）
  if (av.mount === "horse") {
    svg.appendChild(createSvgEl("ellipse", { cx: "60", cy: "112", rx: "34", ry: "16", fill: "#f5f5f5", stroke: "#bdbdbd", "stroke-width": "1.5" }));
    svg.appendChild(createSvgEl("path", { d: "M84,106 L96,78 L106,84 L92,114 Z", fill: "#ffffff", stroke: "#bdbdbd", "stroke-width": "1.2" }));
    svg.appendChild(createSvgEl("rect", { x: "36", y: "122", width: "5", height: "20", fill: "#e0e0e0" }));
    svg.appendChild(createSvgEl("rect", { x: "78", y: "122", width: "5", height: "20", fill: "#e0e0e0" }));
  } else if (av.mount === "bike") {
    svg.appendChild(createSvgEl("circle", { cx: "32", cy: "128", r: "13", fill: "#263238", stroke: "#00e5ff", "stroke-width": "2" }));
    svg.appendChild(createSvgEl("circle", { cx: "88", cy: "128", r: "13", fill: "#263238", stroke: "#00e5ff", "stroke-width": "2" }));
    svg.appendChild(createSvgEl("path", { d: "M32,128 L55,108 L85,108 L88,128 Z", fill: "#37474f", stroke: "#00e5ff", "stroke-width": "1.5" }));
  }

  // 3. 上段頭飾（惡魔蝙蝠雙翼）
  if (av.headTop === "demon") {
    svg.appendChild(createSvgEl("polygon", { points: "52,32 24,18 32,32 26,38 46,38", fill: "#37474f", stroke: "#1a1a1a", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("polygon", { points: "68,32 96,18 88,32 94,38 74,38", fill: "#37474f", stroke: "#1a1a1a", "stroke-width": "1" }));
  }

  // 4. 後髮層
  if (h.style === "twintail") {
    svg.appendChild(createSvgEl("ellipse", { cx: "40", cy: "48", rx: "6", ry: "18", fill: h.color }));
    svg.appendChild(createSvgEl("ellipse", { cx: "80", cy: "48", rx: "6", ry: "18", fill: h.color }));
  } else if (h.style === "long") {
    svg.appendChild(createSvgEl("rect", { x: "42", y: "30", width: "36", height: "42", rx: "10", fill: h.color }));
  }

  // 5. 下衣與鞋子層（全身直立腿部）
  svg.appendChild(createSvgEl("rect", { x: "49", y: "88", width: "9", height: "32", rx: "3", fill: btm.color }));
  svg.appendChild(createSvgEl("rect", { x: "62", y: "88", width: "9", height: "32", rx: "3", fill: btm.color }));
  svg.appendChild(createSvgEl("path", { d: "M46,116 L59,116 L59,134 L43,134 Q43,126 46,116 Z", fill: btm.boot, stroke: "#212121", "stroke-width": "1" }));
  svg.appendChild(createSvgEl("path", { d: "M61,116 L74,116 L77,134 L61,134 Z", fill: btm.boot, stroke: "#212121", "stroke-width": "1" }));

  // 6. 上衣與雙手層
  svg.appendChild(createSvgEl("path", { d: "M46,56 L74,56 L77,90 L43,90 Z", fill: t.main, stroke: t.trim, "stroke-width": "1.2" }));
  svg.appendChild(createSvgEl("polygon", { points: "55,56 60,82 65,56", fill: t.inner }));
  svg.appendChild(createSvgEl("rect", { x: "39", y: "58", width: "7", height: "26", rx: "3", fill: t.main }));
  svg.appendChild(createSvgEl("rect", { x: "74", y: "58", width: "7", height: "26", rx: "3", fill: t.main }));
  svg.appendChild(createSvgEl("circle", { cx: "42", cy: "85", r: "3.5", fill: "#ffe0b2" }));
  svg.appendChild(createSvgEl("circle", { cx: "78", cy: "85", r: "3.5", fill: "#ffe0b2" }));

  // 7. 武器層（左手持握）
  if (av.weapon === "sword") {
    svg.appendChild(createSvgEl("polygon", { points: "40,84 26,56 31,54 44,82", fill: "#eceff1", stroke: "#607d8b", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("rect", { x: "35", y: "80", width: "12", height: "3", fill: "#ffd54f" }));
  } else if (av.weapon === "firesword") {
    svg.appendChild(createSvgEl("polygon", { points: "41,85 18,42 27,38 46,82", fill: "#d32f2f", stroke: "#ff8f00", "stroke-width": "1.5" }));
    svg.appendChild(createSvgEl("circle", { cx: "39", cy: "82", r: "4", fill: "#ff6f00" }));
  } else if (av.weapon === "staff") {
    svg.appendChild(createSvgEl("line", { x1: "41", y1: "120", x2: "36", y2: "36", stroke: "#6a1b9a", "stroke-width": "2.5" }));
    svg.appendChild(createSvgEl("circle", { cx: "36", cy: "34", r: "6", fill: "#e040fb", stroke: "#ffd54f", "stroke-width": "1.5" }));
  } else if (av.weapon === "scythe") {
    svg.appendChild(createSvgEl("line", { x1: "41", y1: "122", x2: "38", y2: "34", stroke: "#212121", "stroke-width": "2.5" }));
    svg.appendChild(createSvgEl("path", { d: "M38,34 Q14,32 16,52 Q24,40 38,42 Z", fill: "#aa00ff", stroke: "#ea80fc", "stroke-width": "1" }));
  } else if (av.weapon === "nasodhand") {
    svg.appendChild(createSvgEl("circle", { cx: "78", cy: "84", r: "7", fill: "#263238", stroke: "#ff3d00", "stroke-width": "2" }));
  }

  // 8. 頭部、五官與前髮
  svg.appendChild(createSvgEl("circle", { cx: "60", cy: "38", r: "15", fill: "#ffe0b2" }));
  svg.appendChild(createSvgEl("circle", { cx: "54", cy: "39", r: "2.1", fill: h.eye }));
  svg.appendChild(createSvgEl("circle", { cx: "66", cy: "39", r: "2.1", fill: h.eye }));
  svg.appendChild(createSvgEl("circle", { cx: "53.4", cy: "38.3", r: "0.7", fill: "#ffffff" }));
  svg.appendChild(createSvgEl("circle", { cx: "65.4", cy: "38.3", r: "0.7", fill: "#ffffff" }));
  svg.appendChild(createSvgEl("path", { d: "M57,45 Q60,47 63,45", fill: "none", stroke: "#8d6e63", "stroke-width": "1.2" }));
  svg.appendChild(createSvgEl("path", { d: "M44,36 Q46,20 60,20 Q74,20 76,36 Q69,28 64,34 Q60,26 56,34 Q51,28 44,36 Z", fill: h.color }));
  if (h.style === "raven") svg.appendChild(createSvgEl("polygon", { points: "57,21 62,21 59,32", fill: "#eceff1" }));

  // 9. 上段頭飾（角/光環/狐耳/皇冠）＆ 中下段臉飾
  if (av.headTop === "demon") {
    svg.appendChild(createSvgEl("polygon", { points: "49,25 43,14 53,22", fill: "#263238" }));
    svg.appendChild(createSvgEl("polygon", { points: "71,25 77,14 67,22", fill: "#263238" }));
  } else if (av.headTop === "halo") {
    svg.appendChild(createSvgEl("ellipse", { cx: "60", cy: "14", rx: "12", ry: "3", fill: "none", stroke: "#ffd54f", "stroke-width": "2" }));
  } else if (av.headTop === "foxear") {
    svg.appendChild(createSvgEl("polygon", { points: "47,26 44,12 55,21", fill: "#ffb74d", stroke: "#e65100", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("polygon", { points: "73,26 76,12 65,21", fill: "#ffb74d", stroke: "#e65100", "stroke-width": "1" }));
  } else if (av.headTop === "crown") {
    svg.appendChild(createSvgEl("polygon", { points: "51,21 53,13 57,18 60,11 63,18 67,13 69,21", fill: "#ffd54f", stroke: "#f57f17", "stroke-width": "1" }));
  }

  if (av.face === "glasses") {
    svg.appendChild(createSvgEl("rect", { x: "49", y: "36", width: "9", height: "6", fill: "none", stroke: "#212121", "stroke-width": "1.2" }));
    svg.appendChild(createSvgEl("rect", { x: "62", y: "36", width: "9", height: "6", fill: "none", stroke: "#212121", "stroke-width": "1.2" }));
    svg.appendChild(createSvgEl("line", { x1: "58", y1: "39", x2: "62", y2: "39", stroke: "#212121", "stroke-width": "1.2" }));
  } else if (av.face === "mask") {
    svg.appendChild(createSvgEl("rect", { x: "52", y: "42", width: "16", height: "9", rx: "3", fill: "#ffffff", stroke: "#90a4ae", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("circle", { cx: "60", cy: "46.5", r: "1.5", fill: "#f48fb1" }));
  } else if (av.face === "blush") {
    svg.appendChild(createSvgEl("ellipse", { cx: "50", cy: "42", rx: "2.5", ry: "1.2", fill: "#ff5252", opacity: "0.7" }));
    svg.appendChild(createSvgEl("ellipse", { cx: "70", cy: "42", rx: "2.5", ry: "1.2", fill: "#ff5252", opacity: "0.7" }));
  }

  // 10. 寵物層（右下角）
  if (av.pet === "slime") {
    svg.appendChild(createSvgEl("path", { d: "M84,134 Q84,116 98,116 Q112,116 112,134 Z", fill: "#f48fb1", stroke: "#c2185b", "stroke-width": "1.2" }));
    svg.appendChild(createSvgEl("circle", { cx: "93", cy: "126", r: "1.5", fill: "#212121" }));
    svg.appendChild(createSvgEl("circle", { cx: "103", cy: "126", r: "1.5", fill: "#212121" }));
  } else if (av.pet === "fox") {
    svg.appendChild(createSvgEl("circle", { cx: "98", cy: "126", r: "9", fill: "#fff3e0", stroke: "#ef6c00", "stroke-width": "1.2" }));
    svg.appendChild(createSvgEl("polygon", { points: "91,120 89,111 96,117", fill: "#ff9800" }));
    svg.appendChild(createSvgEl("polygon", { points: "105,120 107,111 100,117", fill: "#ff9800" }));
    svg.appendChild(createSvgEl("circle", { cx: "95", cy: "126", r: "1.3", fill: "#212121" }));
    svg.appendChild(createSvgEl("circle", { cx: "101", cy: "126", r: "1.3", fill: "#212121" }));
  } else if (av.pet === "dragon") {
    svg.appendChild(createSvgEl("circle", { cx: "98", cy: "125", r: "9", fill: "#d32f2f", stroke: "#ff8f00", "stroke-width": "1.2" }));
    svg.appendChild(createSvgEl("circle", { cx: "95", cy: "124", r: "1.5", fill: "#ffeb3b" }));
    svg.appendChild(createSvgEl("circle", { cx: "101", cy: "124", r: "1.5", fill: "#ffeb3b" }));
  }

  // 11. 心情符號對話氣泡（右上角）
  if (av.mood !== "none" && m.icon) {
svg.appendChild(createSvgEl("rect", { x: "80", y: "34", width: "26", height: "20", rx: "4", fill: "#ffffff", stroke: "#616161", "stroke-width": "1.2" }));
svg.appendChild(createSvgEl("polygon", { points: "80,44 74,47 80,49", fill: "#ffffff", stroke: "#616161", "stroke-width": "1" }));
const txt = createSvgEl("text", { x: "93", y: "48", "text-anchor": "middle", "font-size": "12" });
txt.textContent = m.icon;
svg.appendChild(txt);
}
// 12. EF 佈景效果層（閃亮粒子）
if (av.ef !== "none") {
const efColor = av.ef === "flame" ? "#ff6f00" : (av.ef === "sakura" ? "#f48fb1" : "#ffd54f");
const pts = new Array("22,55", "96,68", "28,96", "85,98", "46,112");
pts.forEach(pt => {
const xy = pt.split(",");
svg.appendChild(createSvgEl("circle", { cx: xy.at(0), cy: xy.at(1), r: "2.3", fill: efColor }));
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
hTitle.textContent = "👗 巴哈風勇者衣櫃（全身紙娃娃 11 部位自由搭）";
head.append(hTitle, closeA);
const body = document.createElement("div");
body.className = "modal-body";
const flexArea = document.createElement("div");
flexArea.style.cssText = "display:flex;gap:14px;align-items:flex-start;margin-bottom:10px";
const previewWrap = document.createElement("div");
previewWrap.style.cssText = "text-align:center;background:#fff5f8;padding:8px;border:1px dashed #e57373;border-radius:6px;position:sticky;top:0";
function refreshPreview() {
previewWrap.innerHTML = "";
previewWrap.appendChild(renderAvatarSVG(tempAv, curUser.job, 128));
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
makeSelect("8. 下衣時裝：", AV_BOTTOM, "bottom"),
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
