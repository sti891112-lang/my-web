const CHAR_ARTWORKS = {
  // 1. 艾索德 (Elsword)
  elsword_lk: { name: "⚔️ 艾索德 - 領主騎士 (LK)", file: "char_elsword_lk.png", bg: "#ffebee", border: "#c62828" },
  elsword_rs: { name: "🔥 艾索德 - 符文殺手 (RS)", file: "char_elsword_rs.png", bg: "#fff3e0", border: "#e65100" },
  elsword_is: { name: "🗡️ 艾索德 - 無盡之刃 (IS)", file: "char_elsword_is.png", bg: "#fce4ec", border: "#ad1457" },

  // 2. 愛莎 (Aisha)
  aisha_em:   { name: "❄️ 愛莎 - 元素導師 (EM)", file: "char_aisha_em.png", bg: "#e3f2fd", border: "#1565c0" },
  aisha_vp:   { name: "🔮 愛莎 - 虛無公主 (VP)", file: "char_aisha_vp.png", bg: "#f3e5f5", border: "#6a1b9a" },
  aisha_dw:   { name: "💫 愛莎 - 次元魔女 (DW)", file: "char_aisha_dw.png", bg: "#fce4ec", border: "#c2185b" },

  // 3. 蕾娜 (Rena)
  rena_ws:    { name: "🍃 蕾娜 - 風行者 (WS)", file: "char_rena_ws.png", bg: "#e8f5e9", border: "#2e7d32" },
  rena_ga:    { name: "🏹 蕾娜 - 守護者 (GA)", file: "char_rena_ga.png", bg: "#f1f8e9", border: "#558b2f" },
  rena_nw:    { name: "🌿 蕾娜 - 夜巡者 (NW)", file: "char_rena_nw.png", bg: "#e0f2f1", border: "#00695c" },

  // 4. 雷文 (Raven)
  raven_bm:   { name: "🗡️ 雷文 - 末日武者 (BM)", file: "char_raven_bm.png", bg: "#eceff1", border: "#37474f" },
  raven_rf:   { name: "💥 雷文 - 狂鋒武者 (RF)", file: "char_raven_rf.png", bg: "#fbe9e7", border: "#bf360c" },
  raven_vc:   { name: "🔥 雷文 - 末日誓言 (VC)", file: "char_raven_vc.png", bg: "#ffebee", border: "#b71c1c" },

  // 5. 伊芙 (Eve)
  eve_cn:     { name: "⚙️ 伊芙 - 復仇女神 (CN)", file: "char_eve_cn.png", bg: "#fce4ec", border: "#ad1457" },
  eve_ce:     { name: "👑 伊芙 - 創造女帝 (CE)", file: "char_eve_ce.png", bg: "#ede7f6", border: "#4527a0" },
  eve_cbs:    { name: "💠 伊芙 - 熾天女王 (CBS)", file: "char_eve_cbs.png", bg: "#e1f5fe", border: "#0277bd" },

  // 6. 澄 (Chung)
  chung_ip:   { name: "🛡️ 澄 - 鐵衛聖騎士 (IP)", file: "char_chung_ip.png", bg: "#e0f7fa", border: "#00838f" },
  chung_dc:   { name: "🔫 澄 - 死亡追擊者 (DC)", file: "char_chung_dc.png", bg: "#e8eaf6", border: "#283593" },
  chung_tt:   { name: "💣 澄 - 聖殿禁衛軍 (TT)", file: "char_chung_tt.png", bg: "#fff8e1", border: "#ff8f00" },

  // 7. 艾拉 (Ara)
  ara_sd:     { name: "🦊 艾拉 - 帝天 (SD)", file: "char_ara_sd.png", bg: "#fff8e1", border: "#ff8f00" },
  ara_yr:     { name: "👻 艾拉 - 冥王 (YR)", file: "char_ara_yr.png", bg: "#f3e5f5", border: "#4a148c" },
  ara_as:     { name: "⚡ 艾拉 - 修羅 (AS)", file: "char_ara_as.png", bg: "#e0f7fa", border: "#006064" },

  // 8. 愛利西斯 (Elesis)
  elesis_gm:  { name: "🚩 愛利西斯 - 帝國劍士 (GM)", file: "char_elesis_gm.png", bg: "#ffebee", border: "#b71c1c" },
  elesis_bh:  { name: "🔥 愛利西斯 - 熾焰之心 (BH)", file: "char_elesis_bh.png", bg: "#fff3e0", border: "#d84315" },
  elesis_ca:  { name: "🩸 愛利西斯 - 緋紅復仇者 (CA)", file: "char_elesis_ca.png", bg: "#fce4ec", border: "#880e4f" },

  // 9. Add
  add_lp:     { name: "⚡ Add - 狂噬者 (LP)", file: "char_add_lp.png", bg: "#ede7f6", border: "#512da8" },
  add_mm:     { name: "🤖 Add - 瘋狂靈能者 (MM)", file: "char_add_mm.png", bg: "#e0f2f1", border: "#00695c" },
  add_de:     { name: "⏳ Add - 狂襲者 (DE)", file: "char_add_de.png", bg: "#f3e5f5", border: "#6a1b9a" },

  // 10. 露／希爾 (Lu/Ciel)
  luciel_ch:  { name: "👑 露／希爾 - 千騎統帥 (Ch)", file: "char_luciel_ch.png", bg: "#e1f5fe", border: "#0277bd" },
  luciel_dl:  { name: "🦇 露／希爾 - 皇家禁衛軍 (DL)", file: "char_luciel_dl.png", bg: "#fce4ec", border: "#880e4f" },
  luciel_nb:  { name: "💎 露／希爾 - 魔界貴族 (NB)", file: "char_luciel_nb.png", bg: "#ede7f6", border: "#311b92" }
};

function getDefaultCharKey(jobStr) {
  const s = jobStr || "";
  if (s.includes("愛莎")) return "aisha_em";
  if (s.includes("蕾娜")) return "rena_ws";
  if (s.includes("雷文")) return "raven_bm";
  if (s.includes("伊芙")) return "eve_cn";
  if (s.includes("澄"))   return "chung_ip";
  if (s.includes("艾拉")) return "ara_sd";
  if (s.includes("愛利西斯")) return "elesis_gm";
  if (s.includes("Add"))  return "add_lp";
  if (s.includes("露"))   return "luciel_ch";
  return "elsword_lk";
}

function renderAvatarSVG(avData, jobStr, sizePx) {
  const key = (avData && avData.charKey) ? avData.charKey : getDefaultCharKey(jobStr);
  const info = Reflect.get(CHAR_ARTWORKS, key) || CHAR_ARTWORKS.elsword_lk;
  const w = sizePx || 72;
  const h = Math.round(w * 1.25);

  const box = document.createElement("div");
  box.style.cssText = "width:" + w + "px;height:" + h + "px;border:1px solid " + info.border + ";border-radius:4px;background:" + info.bg + ";overflow:hidden;position:relative;flex-shrink:0;display:flex;align-items:center;justify-content:center;box-shadow:1px 1px 3px rgba(0,0,0,.2)";

  const img = document.createElement("img");
  img.src = info.file;
  img.alt = info.name;
  img.style.cssText = "width:100%;height:100%;object-fit:cover;object-position:top center;display:block";

  img.onerror = () => {
    img.style.display = "none";
    const fallback = document.createElement("div");
    fallback.style.cssText = "text-align:center;padding:4px;font-size:10px;color:" + info.border + ";font-weight:bold;line-height:1.3";
    fallback.textContent = info.name.split(" - ").at(0) + "\n" + (info.name.split(" - ").at(1) || "").split(" ").at(0);
    fallback.style.whiteSpace = "pre-line";
    box.appendChild(fallback);
  };

  box.appendChild(img);
  return box;
}

function openWardrobeModal(curUser, onSaveCallback) {
  if (!curUser) return alert("請先登入冒險者角色身分，才能選擇職業立繪喔！");
  const old = document.getElementById("wardrobe-modal");
  if (old) old.remove();

  let selectedKey = (curUser.avatar && curUser.avatar.charKey) ? curUser.avatar.charKey : getDefaultCharKey(curUser.job);

  const mask = document.createElement("div");
  mask.id = "wardrobe-modal";
  mask.className = "modal-mask open";

  const box = document.createElement("div");
  box.className = "modal-box";
  box.style.width = "400px";

  const head = document.createElement("div");
  head.className = "modal-head";
  const closeA = document.createElement("a");
  closeA.textContent = "[✖]";
  closeA.style.color = "#fff";
  closeA.onclick = () => mask.remove();
  const hTitle = document.createElement("span");
  hTitle.textContent = "🖼️ 選擇《艾爾之光》代表職業立繪 (全30職)";
  head.append(hTitle, closeA);

  const body = document.createElement("div");
  body.className = "modal-body";

  const previewWrap = document.createElement("div");
  previewWrap.style.cssText = "display:flex;flex-direction:column;align-items:center;background:#fff5f8;padding:10px;border:1px dashed #e57373;border-radius:6px;margin-bottom:10px";
  function refreshPreview() {
    previewWrap.innerHTML = "";
    previewWrap.appendChild(renderAvatarSVG({ charKey: selectedKey }, curUser.job, 120));
    const cap = document.createElement("div");
    cap.textContent = Reflect.get(CHAR_ARTWORKS, selectedKey).name;
    cap.style.cssText = "font-weight:bold;color:#b71c1c;margin-top:6px;font-size:12px";
    previewWrap.appendChild(cap);
  }
  refreshPreview();

  const sel = document.createElement("select");
  sel.style.cssText = "width:100%;margin-bottom:10px;padding:6px";
  for (const k in CHAR_ARTWORKS) {
    const opt = new Option(Reflect.get(CHAR_ARTWORKS, k).name, k);
    if (selectedKey === k) opt.selected = true;
    sel.add(opt);
  }
  sel.onchange = () => { selectedKey = sel.value; refreshPreview(); };
  body.append(previewWrap, sel);

  const btnRow = document.createElement("div");
  btnRow.style.cssText = "display:flex;justify-content:flex-end;gap:6px;border-top:1px dashed #eee;padding-top:10px";
  const cancelBtn = document.createElement("button");
  cancelBtn.className = "btn-sub";
  cancelBtn.textContent = "取消";
  cancelBtn.onclick = () => mask.remove();

  const saveBtn = document.createElement("button");
  saveBtn.className = "btn";
  saveBtn.textContent = "💾 設為代表立繪並同步雲端";
  saveBtn.onclick = () => {
    const newAv = { charKey: selectedKey };
    curUser.avatar = newAv;
    mask.remove();
    if (onSaveCallback) onSaveCallback(newAv);
  };

  btnRow.append(cancelBtn, saveBtn);
  body.appendChild(btnRow);
  box.append(head, body);
  mask.appendChild(box);
  document.body.appendChild(mask);
}
