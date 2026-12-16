const AV_HAIR = {
  elsword: { name: "⚔️ 艾索德・熱血紅刺蝟頭", color: "#d32f2f", eye: "#e53935", style: "spiky" },
  aisha:   { name: "🔮 愛莎・紫羅蘭雙馬尾",   color: "#7b1fa2", eye: "#8e24aa", style: "twintail" },
  rena:    { name: "🏹 蕾娜・精靈翡翠長髮",   color: "#2e7d32", eye: "#43a047", style: "long" },
  raven:   { name: "🔥 雷文・黑銀狂鋒短髮",   color: "#263238", eye: "#ff6f00", style: "raven" },
  eve:     { name: "⚙️ 伊芙・納斯德銀白長髮", color: "#eceff1", eye: "#d81b60", style: "long" },
  chung:   { name: "🔫 澄・白金王子短髮",     color: "#fbc02d", eye: "#0288d1", style: "bob" },
  ara:     { name: "🦊 艾拉・黑曜姬髮式",     color: "#1a1a1a", eye: "#e65100", style: "ara" },
  add:     { name: "⚡ Add・瘋狂銀紫亂髮",    color: "#cfd8dc", eye: "#6a1b9a", style: "spiky" },
  luciel:  { name: "👑 露／希爾・夢幻水藍髮", color: "#0288d1", eye: "#c2185b", style: "twintail" }
};

const AV_OUTFIT = {
  novice:    { name: "新手冒險者輕甲",         main: "#ef5350", sub: "#ffffff", trim: "#ffd54f" },
  archangel: { name: "✨ 挫冰：弧光天使聖殿裝", main: "#ffffff", sub: "#ffe082", trim: "#ffb300" },
  maid:      { name: "🖤 挫冰：皇家僕役黑執事", main: "#212121", sub: "#ffffff", trim: "#bdbdbd" },
  perki:     { name: "🔥 討伐：佩爾奇薩斯火龍甲", main: "#8e0000", sub: "#212121", trim: "#ff6f00" },
  shadow:    { name: "💜 挫冰：暗影惡魔魅惑裝", main: "#4a148c", sub: "#1a1a1a", trim: "#e040fb" },
  school:    { name: "🎀 懷舊：艾里奧斯學院制服", main: "#1565c0", sub: "#ffffff", trim: "#d32f2f" }
};

const AV_WING = {
  none:      { name: "無背部飾品" },
  firewing:  { name: "🔥 佩爾奇薩斯・貪欲火龍翼" },
  angelwing: { name: "🕊️ 弧光天使・聖潔六翼" },
  demonwing: { name: "🦇 暗影惡魔・蝙蝠雙翼" },
  nasod:     { name: "💠 納斯德・電磁光輪推進器" }
};

const AV_HEAD = {
  none:   { name: "無頭飾" },
  halo:   { name: "😇 弧光天使光環" },
  horns:  { name: "😈 火龍王／惡魔雙角" },
  foxear: { name: "🦊 九尾狐靈耳飾" },
  crown:  { name: "👑 艾里奧斯王者皇冠" }
};

const AV_BG = {
  pink:   { name: "🌸 無名懷舊粉櫻", c1: "#fce4ec", c2: "#f8bbd0" },
  fire:   { name: "🌋 火龍巢穴烈焰", c1: "#ffebee", c2: "#ef9a9a" },
  holy:   { name: "☀️ 沛塔神殿聖光", c1: "#fffde7", c2: "#ffe082" },
  night:  { name: "🌌 艾德星空夜色", c1: "#ede7f6", c2: "#b39ddb" },
  forest: { name: "🌿 魔奇村莊森綠", c1: "#e8f5e9", c2: "#a5d6a7" }
};

function getDefaultAvatar(jobStr) {
  const s = jobStr || "";
  if (s.includes("愛莎")) return { hair: "aisha", outfit: "shadow", wing: "none", head: "none", bg: "night" };
  if (s.includes("蕾娜")) return { hair: "rena", outfit: "archangel", wing: "angelwing", head: "none", bg: "forest" };
  if (s.includes("雷文")) return { hair: "raven", outfit: "perki", wing: "firewing", head: "horns", bg: "fire" };
  if (s.includes("伊芙")) return { hair: "eve", outfit: "maid", wing: "nasod", head: "crown", bg: "night" };
  if (s.includes("澄"))   return { hair: "chung", outfit: "archangel", wing: "angelwing", head: "halo", bg: "holy" };
  if (s.includes("艾拉")) return { hair: "ara", outfit: "maid", wing: "none", head: "foxear", bg: "pink" };
  if (s.includes("Add"))  return { hair: "add", outfit: "shadow", wing: "nasod", head: "none", bg: "night" };
  if (s.includes("露"))   return { hair: "luciel", outfit: "maid", wing: "demonwing", head: "horns", bg: "pink" };
  return { hair: "elsword", outfit: "novice", wing: "none", head: "none", bg: "pink" };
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
  const o = Reflect.get(AV_OUTFIT, av.outfit) || AV_OUTFIT.novice;
  const b = Reflect.get(AV_BG, av.bg) || AV_BG.pink;

  const svg = createSvgEl("svg", { viewBox: "0 0 100 100", width: sizePx || 64, height: sizePx || 64 });
  svg.style.cssText = "border:1px solid #e57373;border-radius:6px;background:" + b.c1 + ";flex-shrink:0;display:block";
  svg.appendChild(createSvgEl("circle", { cx: "50", cy: "50", r: "42", fill: b.c2, opacity: "0.55" }));

  if (av.wing === "firewing") {
    svg.appendChild(createSvgEl("polygon", { points: "50,62 8,28 18,52 5,60 28,72", fill: "#d32f2f", stroke: "#ff8f00", "stroke-width": "1.5" }));
    svg.appendChild(createSvgEl("polygon", { points: "50,62 92,28 82,52 95,60 72,72", fill: "#d32f2f", stroke: "#ff8f00", "stroke-width": "1.5" }));
  } else if (av.wing === "angelwing") {
    svg.appendChild(createSvgEl("path", { d: "M48,60 Q12,22 10,48 Q22,55 15,68 Q35,68 48,66 Z", fill: "#ffffff", stroke: "#ffd54f", "stroke-width": "1.5" }));
    svg.appendChild(createSvgEl("path", { d: "M52,60 Q88,22 90,48 Q78,55 85,68 Q65,68 52,66 Z", fill: "#ffffff", stroke: "#ffd54f", "stroke-width": "1.5" }));
  } else if (av.wing === "demonwing") {
    svg.appendChild(createSvgEl("polygon", { points: "48,60 12,35 22,55 14,66 34,68", fill: "#311b92", stroke: "#aa00ff", "stroke-width": "1.2" }));
    svg.appendChild(createSvgEl("polygon", { points: "52,60 88,35 78,55 86,66 66,68", fill: "#311b92", stroke: "#aa00ff", "stroke-width": "1.2" }));
  } else if (av.wing === "nasod") {
    svg.appendChild(createSvgEl("circle", { cx: "50", cy: "56", r: "34", fill: "none", stroke: "#00e5ff", "stroke-width": "2.5", "stroke-dasharray": "8 4" }));
  }

  if (h.style === "twintail") {
    svg.appendChild(createSvgEl("ellipse", { cx: "24", cy: "56", rx: "8", ry: "22", fill: h.color }));
    svg.appendChild(createSvgEl("ellipse", { cx: "76", cy: "56", rx: "8", ry: "22", fill: h.color }));
  } else if (h.style === "long" || h.style === "ara") {
    svg.appendChild(createSvgEl("rect", { x: "26", y: "34", width: "48", height: "46", rx: "14", fill: h.color }));
  }

  svg.appendChild(createSvgEl("path", { d: "M26,96 L31,68 Q50,62 69,68 L74,96 Z", fill: o.main, stroke: o.trim, "stroke-width": "1.5" }));
  svg.appendChild(createSvgEl("polygon", { points: "42,67 50,82 58,67", fill: o.sub }));
  svg.appendChild(createSvgEl("circle", { cx: "50", cy: "76", r: "2.5", fill: o.trim }));

  svg.appendChild(createSvgEl("circle", { cx: "50", cy: "46", r: "19", fill: "#ffe0b2" }));
  svg.appendChild(createSvgEl("circle", { cx: "43", cy: "48", r: "2.6", fill: h.eye }));
  svg.appendChild(createSvgEl("circle", { cx: "57", cy: "48", r: "2.6", fill: h.eye }));
  svg.appendChild(createSvgEl("circle", { cx: "42.3", cy: "47.2", r: "0.9", fill: "#ffffff" }));
  svg.appendChild(createSvgEl("circle", { cx: "56.3", cy: "47.2", r: "0.9", fill: "#ffffff" }));
  svg.appendChild(createSvgEl("ellipse", { cx: "38", cy: "52", rx: "2.5", ry: "1.3", fill: "#ff8a80", opacity: "0.6" }));
  svg.appendChild(createSvgEl("ellipse", { cx: "62", cy: "52", rx: "2.5", ry: "1.3", fill: "#ff8a80", opacity: "0.6" }));
  svg.appendChild(createSvgEl("path", { d: "M47,55 Q50,58 53,55", fill: "none", stroke: "#8d6e63", "stroke-width": "1.5", "stroke-linecap": "round" }));

  svg.appendChild(createSvgEl("path", { d: "M30,44 Q32,23 50,23 Q68,23 70,44 Q62,34 55,41 Q50,32 45,41 Q38,34 30,44 Z", fill: h.color }));
  if (h.style === "raven") svg.appendChild(createSvgEl("polygon", { points: "46,24 52,24 49,38", fill: "#eceff1" }));

  if (av.head === "halo") {
    svg.appendChild(createSvgEl("ellipse", { cx: "50", cy: "16", rx: "14", ry: "3.5", fill: "none", stroke: "#ffd54f", "stroke-width": "2.2" }));
  } else if (av.head === "horns") {
    svg.appendChild(createSvgEl("polygon", { points: "35,28 26,13 41,24", fill: "#b71c1c", stroke: "#ff8f00", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("polygon", { points: "65,28 74,13 59,24", fill: "#b71c1c", stroke: "#ff8f00", "stroke-width": "1" }));
  } else if (av.head === "foxear") {
    svg.appendChild(createSvgEl("polygon", { points: "32,30 28,12 43,24", fill: "#ffb74d", stroke: "#e65100", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("polygon", { points: "68,30 72,12 57,24", fill: "#ffb74d", stroke: "#e65100", "stroke-width": "1" }));
  } else if (av.head === "crown") {
    svg.appendChild(createSvgEl("polygon", { points: "38,24 41,14 46,20 50,12 54,20 59,14 62,24", fill: "#ffd54f", stroke: "#f57f17", "stroke-width": "1" }));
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
  box.style.width = "410px";

  const head = document.createElement("div");
  head.className = "modal-head";
  const closeA = document.createElement("a");
  closeA.textContent = "[✖]";
  closeA.style.color = "#fff";
  closeA.onclick = () => mask.remove();
  const hTitle = document.createElement("span");
  hTitle.textContent = "👗 QB之光 勇者衣櫃（紙娃娃造型搭配）";
  head.append(hTitle, closeA);

  const body = document.createElement("div");
  body.className = "modal-body";
  const flexArea = document.createElement("div");
  flexArea.style.cssText = "display:flex;gap:14px;align-items:center;margin-bottom:12px";

  const previewWrap = document.createElement("div");
  previewWrap.style.cssText = "text-align:center;background:#fff5f8;padding:8px;border:1px dashed #e57373;border-radius:6px";
  function refreshPreview() {
    previewWrap.innerHTML = "";
    previewWrap.appendChild(renderAvatarSVG(tempAv, curUser.job, 120));
    const cap = document.createElement("div");
    cap.textContent = curUser.user;
    cap.style.cssText = "font-weight:bold;color:#b71c1c;margin-top:4px;font-size:11px";
    previewWrap.appendChild(cap);
  }
  refreshPreview();

  const controls = document.createElement("div");
  controls.style.flex = "1";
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
    makeSelect("1. 角色髮型：", AV_HAIR, "hair"),
    makeSelect("2. 挫冰機時裝：", AV_OUTFIT, "outfit"),
    makeSelect("3. 背部神翼飾品：", AV_WING, "wing"),
    makeSelect("4. 頭飾配件：", AV_HEAD, "head"),
    makeSelect("5. 名片背景：", AV_BG, "bg")
  );
  flexArea.append(previewWrap, controls);
  body.appendChild(flexArea);

  const btnRow = document.createElement("div");
  btnRow.style.cssText = "display:flex;justify-content:space-between;border-top:1px dashed #eee;padding-top:10px";

  const randBtn = document.createElement("button");
  randBtn.className = "btn-sub";
  randBtn.textContent = "🎲 隨機搭配造型";
  randBtn.onclick = () => {
    const pick = (obj) => { const ks = Object.keys(obj); return ks.at(Math.floor(Math.random() * ks.length)); };
    tempAv.hair = pick(AV_HAIR); tempAv.outfit = pick(AV_OUTFIT); tempAv.wing = pick(AV_WING); tempAv.head = pick(AV_HEAD); tempAv.bg = pick(AV_BG);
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
