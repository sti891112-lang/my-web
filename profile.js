function openUserProfile(targetUser, fallbackJob, fallbackTitle) {
  const st = window.getForumState ? window.getForumState() : null;
  if (!st) return;

  const old = document.getElementById("profile-modal");
  if (old) old.remove();

  const isSelf = st.curUser && st.curUser.user === targetUser;
  const userPosts = st.posts.filter(p => p.user === targetUser);
  const userReplies = new Array();

  st.posts.forEach(p => {
    if (p.cmts && p.cmts.length > 0) {
      p.cmts.forEach((c, idx) => {
        if (c.user === targetUser) {
          userReplies.push({
            postId: p.id,
            postTitle: p.title,
            floor: idx + 1,
            time: c.time,
            text: c.text
          });
        }
      });
    }
  });

  // 取得該玩家最新造型與簽名檔
  let avData = isSelf ? st.curUser.avatar : null;
  let jobStr = isSelf ? st.curUser.job : (fallbackJob || "⚔️ 冒險者");
  let titleStr = isSelf ? st.curUser.titleTag : (fallbackTitle || "");
  let sigText = isSelf ? (st.curUser.signature || "") : "";

  if (!avData && userPosts.length > 0 && userPosts.at(0).avatar) avData = userPosts.at(0).avatar;
  if (!sigText && userPosts.length > 0 && userPosts.at(0).signature) sigText = userPosts.at(0).signature;

  const mask = document.createElement("div");
  mask.id = "profile-modal";
  mask.className = "modal-mask open";

  const box = document.createElement("div");
  box.className = "modal-box";
  box.style.width = "520px";

  const head = document.createElement("div");
  head.className = "modal-head";
  const hTitle = document.createElement("span");
  hTitle.textContent = "🪪 冒險者個人名片與歷史足跡";
  const closeA = document.createElement("a");
  closeA.textContent = "[✖]";
  closeA.style.color = "#fff";
  closeA.onclick = () => mask.remove();
  head.append(hTitle, closeA);

  const body = document.createElement("div");
  body.className = "modal-body";

  // 上半部：立繪＋基本資料＋懷舊簽名檔
  const topCard = document.createElement("div");
  topCard.style.cssText = "display:flex;gap:12px;background:#fff5f8;border:1px solid #f8bbd0;padding:10px;border-radius:6px;margin-bottom:10px";

  if (typeof renderAvatarSVG === "function") {
    topCard.appendChild(renderAvatarSVG(avData, jobStr, 86));
  }

  const infoCol = document.createElement("div");
  infoCol.style.flex = "1";

  const nameRow = document.createElement("div");
  nameRow.style.cssText = "font-size:15px;font-weight:bold;color:#b71c1c;margin-bottom:3px";
  nameRow.textContent = targetUser + (titleStr ? " 【" + titleStr + "】" : "");

  const jobRow = document.createElement("div");
  jobRow.style.cssText = "font-size:11px;color:#666;margin-bottom:6px";
  jobRow.textContent = "代表職業：" + jobStr + " ｜ 發文：" + userPosts.length + " 篇 ｜ 留言：" + userReplies.length + " 則";

  const sigBox = document.createElement("div");
  sigBox.style.cssText = "background:#fff;border:1px dashed #e57373;padding:6px 8px;font-size:11px;color:#5d4037;white-space:pre-line;min-height:46px";
  sigBox.textContent = sigText ? "✎ 個人簽名檔：\n" + sigText : "（這位冒險者很低調，還沒有填寫個人簽名檔～）";

  infoCol.append(nameRow, jobRow, sigBox);

  if (isSelf) {
    const editSigBtn = document.createElement("button");
    editSigBtn.className = "btn-sub";
    editSigBtn.textContent = "✏️ 編輯我的個人簽名檔";
    editSigBtn.style.marginTop = "6px";
    editSigBtn.onclick = async () => {
      const nextSig = prompt("請輸入你的個人簽名檔（可寫公會、常駐頻道、Discord 或座右銘）：", sigText);
      if (nextSig !== null) {
        st.curUser.signature = nextSig.trim();
        st.saveAuth();
        if (st.db) await st.db.collection("users").doc(st.curUser.user).set(st.curUser, { merge: true });
        sigText = st.curUser.signature;
        sigBox.textContent = sigText ? "✎ 個人簽名檔：\n" + sigText : "（這位冒險者很低調，還沒有填寫個人簽名檔～）";
        alert("✨ 個人簽名檔已更新並同步至雲端！");
      }
    };
    infoCol.appendChild(editSigBtn);
  }

  topCard.appendChild(infoCol);
  body.appendChild(topCard);

  // 分頁切換列：歷史文章 vs 留言足跡
  const tabBar = document.createElement("div");
  tabBar.style.cssText = "display:flex;gap:6px;margin-bottom:8px;border-bottom:1px solid #f48fb1;padding-bottom:6px";

  const tabPosts = document.createElement("button");
  tabPosts.className = "btn";
  tabPosts.textContent = "📝 歷史發表文章 (" + userPosts.length + ")";

  const tabReplies = document.createElement("button");
  tabReplies.className = "btn-sub";
  tabReplies.textContent = "💬 歷史留言足跡 (" + userReplies.length + ")";

  const listWrap = document.createElement("div");
  listWrap.style.cssText = "max-height:220px;overflow-y:auto;border:1px solid #eee;background:#fafafa;padding:6px";

  function showUserPosts() {
    tabPosts.className = "btn";
    tabReplies.className = "btn-sub";
    listWrap.innerHTML = "";
    if (!userPosts.length) {
      const empty = document.createElement("div");
      empty.textContent = "尚未發表過任何討論串。";
      empty.style.cssText = "text-align:center;color:#888;padding:20px";
      listWrap.appendChild(empty);
      return;
    }
    userPosts.forEach(p => {
      const row = document.createElement("div");
      row.style.cssText = "background:#fff;border-bottom:1px dotted #ddd;padding:6px 8px;display:flex;justify-content:space-between;align-items:center";
      const left = document.createElement("div");
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = p.cat;
      const a = document.createElement("a");
      a.textContent = p.title;
      a.style.fontWeight = "bold";
      a.onclick = () => { mask.remove(); st.openPost(p.id); };
      left.append(tag, a);

      const right = document.createElement("span");
      right.textContent = p.date + " (👍" + (p.gp || 0) + ")";
      right.style.cssText = "font-size:10px;color:#888;white-space:nowrap;margin-left:8px";
      row.append(left, right);
      listWrap.appendChild(row);
    });
  }

  function showUserReplies() {
    tabPosts.className = "btn-sub";
    tabReplies.className = "btn";
    listWrap.innerHTML = "";
    if (!userReplies.length) {
      const empty = document.createElement("div");
      empty.textContent = "尚未在任何討論串留過言。";
      empty.style.cssText = "text-align:center;color:#888;padding:20px";
      listWrap.appendChild(empty);
      return;
    }
    userReplies.forEach(r => {
      const row = document.createElement("div");
      row.style.cssText = "background:#fff;border-bottom:1px dotted #ddd;padding:6px 8px";
      const topLine = document.createElement("div");
      topLine.style.cssText = "font-size:11px;color:#880e4f;margin-bottom:2px";
      const a = document.createElement("a");
      a.textContent = "在「" + r.postTitle + "」第 #" + r.floor + " 樓留言：";
      a.style.fontWeight = "bold";
      a.onclick = () => { mask.remove(); st.openPost(r.postId); };
      topLine.appendChild(a);

      const preview = document.createElement("div");
      preview.textContent = "「" + r.text + "」 (" + r.time + ")";
      preview.style.cssText = "color:#555;font-size:11px;padding-left:8px;border-left:2px solid #f8bbd0";
      row.append(topLine, preview);
      listWrap.appendChild(row);
    });
  }

  tabPosts.onclick = showUserPosts;
  tabReplies.onclick = showUserReplies;
  tabBar.append(tabPosts, tabReplies);
  body.append(tabBar, listWrap);

  showUserPosts();

  box.append(head, body);
  mask.appendChild(box);
  document.body.appendChild(mask);
}
