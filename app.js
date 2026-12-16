const ADMIN_ID = "Tore";
const ADMIN_SECRET = "29463229";
var db = null;

function bootApp() {
  const dom = "qb123-a233c" + "." + "firebaseapp" + ".com";
  const firebaseConfig = {
    apiKey: "AIzaSyAqpx-cm9EfSk0swA_jkRc0wta5S_cDhA",
    authDomain: dom,
    projectId: "qb123-a233c",
    storageBucket: "qb123-a233c.firebasestorage.app",
    messagingSenderId: "643390050240",
    appId: "1:643390050240:web:aa421658ccd46a1a8a8878"
  };
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
  startForum();
}

const s1 = document.createElement('script');
s1.src = 'https://www.' + 'gstatic' + '.com/firebasejs/10.7.1/firebase-app-compat.js';
s1.onload = () => {
  const s2 = document.createElement('script');
  s2.src = 'https://www.' + 'gstatic' + '.com/firebasejs/10.7.1/firebase-firestore-compat.js';
  s2.onload = bootApp;
  document.head.appendChild(s2);
};
document.head.appendChild(s1);

function startForum() {
  const p1 = {id:"1",pin:true,cat:"攻略心得",askState:"none",bestCmt:"",user:"契約使者QB",job:"👑 露／希爾",titleTag:"QB之光站長",gp:88,date:"2026/12/16 07:30",title:"【置頂】QB之光 2016 懷舊80級版本｜衝等路線與火龍武懶人包！",body:"歡迎回到 2016 經典 Lv.80 版本！\n\n1. 衝等路線：Lv.1-35 魔奇至厄泰拉解轉職 → Lv.36-60 沛塔至哈梅爾 → Lv.61-80 桑德斯與拉諾斯組隊刷本。\n2. 畢業神裝：平民首選隱藏副本套裝（巨龍/赫尼爾）；頂尖推薦「佩爾奇薩斯（貪欲之姿）」火龍武器與冰裝，紅金龍翼超帥！",views:2890,cmts:new Array()};
  p1.cmts.push({user:"末日武者BM",job:"🔥 雷文",titleTag:"+12火龍武",time:"2026/12/16 07:45",text:"昨晚剛把雷文練到80等，火龍武外觀真的太帥了！",rep:"恭喜滿等！晚上8點一起打佩爾奇薩斯！"});

  const p2 = {id:"2",pin:false,cat:"問題求助",askState:"solved",bestCmt:"紅蓮業火：推薦先做隱藏副本套裝（巨龍或赫尼爾）強化到+8過渡，存夠材料再直接換佩爾奇薩斯火龍武，CP值最高！",user:"新手小劍士",job:"⚔️ 艾索德",titleTag:"80等萌新",gp:25,date:"2026/12/15 22:15",title:"請問剛滿 80 等雷文，隱藏副本套裝跟火龍武要先做哪一套？",body:"剛練滿 80 等資源還不多，想請問各位老手大大，應該先做隱藏套裝還是直接拚佩爾奇薩斯火龍武？",views:640,cmts:new Array()};
  p2.cmts.push({user:"紅蓮業火",job:"🔥 雷文",titleTag:"攻略達人",time:"2026/12/15 22:30",text:"推薦先做隱藏副本套裝（巨龍或赫尼爾）強化到+8過渡，存夠材料再直接換佩爾奇薩斯火龍武，CP值最高！",rep:""});

  const p3 = {id:"3",pin:false,cat:"問題求助",askState:"ask",bestCmt:"",user:"愛莎萌新",job:"🔮 愛莎",titleTag:"元素導師",gp:12,date:"2026/12/16 08:10",title:"元素導師 80 等刷圖技能欄位要怎麼配置比較順？",body:"剛轉職成元素導師，想問大家刷拉諾斯跟隱藏副本時，超越欄位跟一般技能都帶哪幾招清怪最快？",views:185,cmts:new Array()};

  const p4 = {id:"4",pin:false,cat:"組隊交易",askState:"none",bestCmt:"",user:"艾拉小狐狸",job:"🦊 艾拉",titleTag:"星光契約公會",gp:19,date:"2026/12/15 19:40",title:"【組隊】每晚 8 點隱藏副本＋赫尼爾時空固定團！缺 1 控場或輸出",body:"目前有帝天、千騎統帥、狂噬者，徵求 1 位夥伴每晚 20:00 一起刷隱藏副本每日任務，意者在下方留言 ID！",views:612,cmts:new Array()};

  const initData = new Array(p1, p2, p3, p4);
  let posts = new Array();
  let curUser = JSON.parse(localStorage.getItem('qb_cur_user_cloud')) || null;
  let curCat = 'all', curSt = 'all', curOpenId = null;

  function isAdmin() {
    return curUser && curUser.user === ADMIN_ID && curUser.isAdmin === true;
  }

  db.collection("threads").orderBy("id", "desc").onSnapshot((snap) => {
    if (snap.empty) {
      initData.forEach(item => db.collection("threads").doc(String(item.id)).set(item));
    } else {
      const arr = new Array();
      snap.forEach(doc => arr.push(doc.data()));
      posts = arr;
      if (curOpenId) {
        openPost(curOpenId, true);
      } else if (document.getElementById('list-view').style.display !== 'none') {
        renderList();
      }
    }
  });

  function saveThread(p) { db.collection("threads").doc(String(p.id)).set(p); }
  function saveAuth() { localStorage.setItem('qb_cur_user_cloud', JSON.stringify(curUser)); }
  function nowStr() {
    const d = new Date();
    return d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function getJobIcon(jobStr) { return jobStr ? jobStr.split(' ').at(0) : '⚔️'; }
  function renderAuthorBadge(user, job, titleTag) {
    const wrap = el('span');
     wrap.style.cursor = 'pointer';
 wrap.title = '點擊查看 ' + user + ' 的名片、簽名檔與歷史發文';
 wrap.onclick = (e) => { e.stopPropagation(); if (typeof openUserProfile === 'function') openUserProfile(user, job, titleTag); };
    wrap.appendChild(el('span', '', getJobIcon(job) + ' ' + user));
    if (user === ADMIN_ID) {
      const adm = el('span', 'title-tag', '🛡️ 網站管理員');
      adm.style.cssText = 'background:#c62828;color:#fff;border-color:#8e0000;font-weight:bold';
      wrap.appendChild(adm);
    } else if (titleTag) {
      wrap.appendChild(el('span', 'title-tag', titleTag));
    }
    return wrap;
  }
  function updateAuthUI() {
    const topArea = document.getElementById('top-auth-area');
    const sideBox = document.getElementById('side-profile-box');
    topArea.innerHTML = '';
    sideBox.innerHTML = '';
    if (curUser) {
      const rolePrefix = isAdmin() ? '🛡️ [管理員] ' : '';
      topArea.appendChild(el('span', 'user-badge', rolePrefix + curUser.job + ' ｜ ' + curUser.user));
      if (curUser.titleTag) topArea.appendChild(el('span', 'title-tag', curUser.titleTag));
      const outBtn = el('button', 'btn-sub', '登出');
      outBtn.style.marginLeft = '6px';
      outBtn.onclick = () => { curUser = null; saveAuth(); updateAuthUI(); showList(); };
      topArea.appendChild(outBtn);
      sideBox.appendChild(renderAvatarSVG(curUser.avatar, curUser.job, 76));
      sideBox.appendChild(el('p', '', isAdmin() ? '權限：🛡️ 最高管理員模式' : '狀態：🟢 雲端連線中'));
      sideBox.appendChild(el('p', '', '角色：' + curUser.user));
      sideBox.appendChild(el('p', '', '職業：' + curUser.job));
      if (curUser.titleTag) sideBox.appendChild(el('p', '', '稱號：【' + curUser.titleTag + '】'));
      const wardBtn = el('button', 'btn', '👗 勇者衣櫃 (換裝造型)');
      wardBtn.style.cssText = 'width:100%;margin-top:6px';
      wardBtn.onclick = () => openWardrobeModal(curUser, async (newAv) => {
        curUser.avatar = newAv;
        saveAuth();
        if (db && !isAdmin()) await db.collection("users").doc(curUser.user).set(curUser, { merge: true });
        updateAuthUI();
        alert('✨ 新造型已儲存並同步至雲端！');
      });
      sideBox.appendChild(wardBtn);
      const profBtn = el('button', 'btn-sub', '📜 我的歷史發文 / 簽名檔');
profBtn.style.cssText = 'width:100%;margin-top:4px';
profBtn.onclick = () => { if (typeof openUserProfile === 'function') openUserProfile(curUser.user, curUser.job, curUser.titleTag); };
sideBox.appendChild(profBtn);
      const editBtn = el('button', 'btn-sub', '✏️ 修改職業 / 稱號');
      editBtn.style.cssText = 'width:100%;margin-top:4px';
      editBtn.onclick = openLoginModal;
      sideBox.appendChild(editBtn);
    } else {
      topArea.appendChild(el('span', '', '🟢 雲端已連線 ｜ 訪客（未登入）'));
      const inBtn = el('button', 'btn-sub', '🔑 玩家登入 / 註冊');
      inBtn.style.marginLeft = '6px';
      inBtn.onclick = openLoginModal;
      topArea.appendChild(inBtn);

      sideBox.appendChild(el('p', '', '登入後發文與留言將永久保存並顯示專屬職業徽章！'));
      const sBtn = el('button', 'btn', '🔑 立即登入 / 註冊');
      sBtn.style.cssText = 'width:100%;margin-top:6px';
      sBtn.onclick = openLoginModal;
      sideBox.appendChild(sBtn);
    }
  }
  function openLoginModal() {
    document.getElementById('auth-modal').classList.add('open');
    if (curUser) {
      document.getElementById('auth-user').value = curUser.user;
      document.getElementById('auth-pwd').value = curUser.pwd;
      document.getElementById('auth-job').value = curUser.job;
      document.getElementById('auth-title').value = curUser.titleTag;
    }
  }
  function closeLoginModal() { document.getElementById('auth-modal').classList.remove('open'); }

  document.getElementById('btn-close-login').onclick = closeLoginModal;
  document.getElementById('btn-cancel-login').onclick = closeLoginModal;
  document.getElementById('btn-do-login').onclick = async () => {
    const u = document.getElementById('auth-user').value.trim();
    const p = document.getElementById('auth-pwd').value.trim();
    const j = document.getElementById('auth-job').value;
    const t = document.getElementById('auth-title').value.trim();
    if (!u || !p) return alert('請輸入「角色暱稱」與「專屬登入密碼」喔！');

    if (u === ADMIN_ID) {
      if (p !== ADMIN_SECRET) return alert('⚠️ 這是站長管理員專屬保留帳號，密碼錯誤！');
      curUser = { user: u, pwd: p, job: j, titleTag: t || 'QB之光站長', isAdmin: true };
      saveAuth();
      closeLoginModal();
      updateAuthUI();
      alert('🛡️ 歡迎回來，站長管理員！已解鎖全站刪文、刪留言與置頂特權。');
      return;
    }

    const docRef = db.collection("users").doc(u);
    const docSnap = await docRef.get();
    if (docSnap.exists) {
      const data = docSnap.data();
      if (data.pwd !== p) return alert('此角色 ID 已被其他玩家註冊，且密碼不符！');
    }
    const acc = { user: u, pwd: p, job: j, titleTag: t, isAdmin: false };
    await docRef.set(acc);
    curUser = acc;
    saveAuth();
    closeLoginModal();
    updateAuthUI();
    alert('歡迎回來，' + j + ' ' + u + '！（已同步至雲端帳號庫）');
  };
  function showList() {
    curOpenId = null;
    document.getElementById('list-view').style.display = 'block';
    document.getElementById('create-view').style.display = 'none';
    document.getElementById('detail-view').style.display = 'none';
    document.getElementById('crumb').textContent = curCat === 'all' ? '玩家討論串看板' : curCat;
    renderList();
  }

  function openCreate() {
    if (!curUser) {
      alert('請先登入你的冒險者角色身分，再發表討論串喔！');
      openLoginModal();
      return;
    }
    curOpenId = null;
    document.getElementById('list-view').style.display = 'none';
    document.getElementById('detail-view').style.display = 'none';
    document.getElementById('create-view').style.display = 'block';
    document.getElementById('crumb').textContent = '發表新討論串 / 提問';
    document.getElementById('sim-box').style.display = 'none';
    document.getElementById('create-author-display').textContent = curUser.job + ' ' + curUser.user + (curUser.titleTag ? ' 【' + curUser.titleTag + '】' : '');
  }

  function checkSimilar() {
    const v = document.getElementById('f-title').value.trim().toLowerCase();
    const box = document.getElementById('sim-box');
    const list = document.getElementById('sim-list');
    list.innerHTML = '';
    if (v.length < 2) { box.style.display = 'none'; return; }
    const m = posts.filter(p => p.title.toLowerCase().includes(v) || p.body.toLowerCase().includes(v)).slice(0, 4);
    if (!m.length) { box.style.display = 'none'; return; }
    box.style.display = 'block';
    m.forEach(x => {
      const row = el('div');
      row.style.cssText = 'padding:3px 0;border-bottom:1px dotted #ffe082';
      if (x.askState === 'solved') row.appendChild(el('span', 'badge-solved', '已解決'));
      if (x.askState === 'ask') row.appendChild(el('span', 'badge-ask', '求解中'));
      const link = el('a', '', x.title);
      link.style.fontWeight = 'bold';
      link.onclick = () => openPost(x.id);
      row.appendChild(link);
      row.appendChild(el('span', '', ' (' + x.cmts.length + '則回覆)'));
      list.appendChild(row);
    });
  }
  let curSort = 'new';
  const sBar = document.getElementById('status-bar');
  const sortSel = el('select');
  sortSel.style.cssText = 'margin-left:auto;padding:2px 6px;font-size:11px;border-color:#e57373;color:#880e4f';
  sortSel.add(new Option('🕒 排序：最新到最舊', 'new'));
  sortSel.add(new Option('🕰️ 排序：最舊到最新', 'old'));
  sortSel.add(new Option('👍 排序：最多 GP 推文', 'gp'));
  sortSel.add(new Option('💬 排序：最多回覆數', 'cmt'));
  sortSel.onchange = () => { curSort = sortSel.value; renderList(); };
  sBar.appendChild(sortSel);

  function renderList() {
    const tb = document.getElementById('tbody');
    tb.innerHTML = '';
    const kw = document.getElementById('kw').value.trim().toLowerCase();
    const list = posts.slice().sort((a, b) => {
      if ((b.pin ? 1 : 0) !== (a.pin ? 1 : 0)) return (b.pin ? 1 : 0) - (a.pin ? 1 : 0);
      if (curSort === 'old') return Number(a.id) - Number(b.id);
      if (curSort === 'gp') return (b.gp || 0) - (a.gp || 0);
      if (curSort === 'cmt') return b.cmts.length - a.cmts.length;
      return Number(b.id) - Number(a.id);
    }).filter(p =>
      (curCat === 'all' || p.cat === curCat) &&
      (curSt === 'all' || p.askState === curSt) &&
      (!kw || p.title.toLowerCase().includes(kw) || p.user.toLowerCase().includes(kw) || (p.titleTag && p.titleTag.toLowerCase().includes(kw)))
    );
    if (!list.length) {
      const tr = el('tr');
      const td = el('td', '', '雲端載入中或尚無符合討論串，點擊右上角「發表新討論串」來發問吧！');
      td.colSpan = 4;
      td.style.cssText = 'text-align:center;padding:20px';
      tr.appendChild(td);
      tb.appendChild(tr);
      return;
    }
    list.forEach(p => {
      const tr = el('tr', p.pin ? 'row-pin' : '');
      const tdCat = el('td');
      tdCat.appendChild(el('span', 'tag', p.cat));
      const tdTitle = el('td');
      if (p.pin) tdTitle.appendChild(el('span', 'pin', '置頂'));
      if (p.askState === 'solved') tdTitle.appendChild(el('span', 'badge-solved', '已解決'));
      if (p.askState === 'ask') tdTitle.appendChild(el('span', 'badge-ask', '求解中'));
      const link = el('a', '', p.title);
      link.style.fontWeight = 'bold';
      link.onclick = () => openPost(p.id);
      tdTitle.appendChild(link);
      const cnt = el('span', '', ' (' + p.cmts.length + ')');
      cnt.style.color = '#d84315';
      tdTitle.appendChild(cnt);
      const tdUser = el('td');
      tdUser.appendChild(renderAuthorBadge(p.user, p.job, p.titleTag));
      const tdStat = el('td', '', '👍' + (p.gp || 0) + ' / 💬' + p.cmts.length);
      tr.append(tdCat, tdTitle, tdUser, tdStat);
      tb.appendChild(tr);
    });
  }

  function openPost(id, isRefresh) {
    const idx = posts.findIndex(p => String(p.id) === String(id));
    if (idx < 0) return;
    const p = posts.at(idx);
    curOpenId = String(p.id);
    if (!isRefresh) { p.views = (p.views || 0) + 1; saveThread(p); }
    document.getElementById('list-view').style.display = 'none';
    document.getElementById('create-view').style.display = 'none';
    document.getElementById('detail-view').style.display = 'block';
    document.getElementById('crumb').textContent = p.title;

    const box = document.getElementById('detail-content');
    box.innerHTML = '';
    const art = el('div', 'article');
    const bar = el('div', 'art-bar');
    const authorSpan = el('span');
    authorSpan.appendChild(el('span', '', '樓主：'));
    authorSpan.appendChild(renderAuthorBadge(p.user, p.job, p.titleTag));
    bar.append(el('span', '', '📅 ' + p.date), authorSpan);
    art.appendChild(bar);

    const head = el('div', 'art-head');
    const headLeft = el('div');
    headLeft.appendChild(el('span', 'tag', p.cat));
    if (p.askState === 'solved') headLeft.appendChild(el('span', 'badge-solved', '已解決'));
    if (p.askState === 'ask') headLeft.appendChild(el('span', 'badge-ask', '求解中'));
    headLeft.appendChild(el('span', 'art-title', p.title));

    if (!p.gpUsers) p.gpUsers = new Array();
    const hasLiked = curUser && p.gpUsers.includes(curUser.user);
    const gpLabel = hasLiked ? '✅ 已推 GP (' + (p.gp || 0) + ') [再按取消]' : '👍 推 GP (' + (p.gp || 0) + ')';
    const gpBtn = el('button', 'btn-gp', gpLabel);
    if (hasLiked) gpBtn.style.cssText = 'background:#e8f5e9;color:#2e7d32;border-color:#81c784';
    gpBtn.onclick = () => {
      if (!curUser) {
        alert('請先登入冒險者角色身分，才能幫文章推 GP 喔！');
        openLoginModal();
        return;
      }
      if (!p.gpUsers) p.gpUsers = new Array();
      const uIdx = p.gpUsers.indexOf(curUser.user);
      if (uIdx >= 0) {
        p.gpUsers.splice(uIdx, 1);
        p.gp = Math.max(0, (p.gp || 1) - 1);
      } else {
        p.gpUsers.push(curUser.user);
        p.gp = (p.gp || 0) + 1;
      }
      saveThread(p);
    };

    head.append(headLeft, gpBtn);
    art.appendChild(head);

    art.appendChild(el('div', 'art-body', p.body));

    if (p.bestCmt) {
      const best = el('div', 'best-ans');
      const bh = el('div', '', '🏆 樓主採納的最佳解答：');
      bh.style.cssText = 'font-weight:bold;color:#2e7d32;margin-bottom:3px';
      best.append(bh, el('div', '', p.bestCmt));
      art.appendChild(best);
    }

    const isOwner = curUser && curUser.user === p.user;
    const canManagePost = isOwner || isAdmin();
    const foot = el('div');
    foot.style.cssText = 'padding:5px 12px;background:#fafafa;border-top:1px solid #eee;display:flex;justify-content:space-between;font-size:11px';
    foot.appendChild(el('span', '', '人氣 (' + p.views + ')'));

    const rightTools = el('span');
    if (isAdmin()) {
      const pinA = el('a', '', p.pin ? '(📌取消置頂) ' : '(📌設為置頂) ');
      pinA.style.cssText = 'color:#e65100;font-weight:bold;margin-right:6px';
      pinA.onclick = () => { p.pin = !p.pin; saveThread(p); };
      rightTools.appendChild(pinA);
    }
    if (canManagePost) {
      const delLabel = isAdmin() && !isOwner ? '(🛡️管理員強制刪文)' : '(刪除我的文章)';
      const delA = el('a', '', delLabel);
      delA.style.fontWeight = 'bold';
      delA.onclick = () => { if (confirm('確定從雲端永久刪除此討論串？')) { db.collection("threads").doc(String(p.id)).delete(); showList(); } };
      rightTools.appendChild(delA);
    }
    foot.appendChild(rightTools);
    art.appendChild(foot);

    const cmtsDiv = el('div', 'comments');
    const cTitle = el('div', '', '💬 樓層解答與討論 (' + p.cmts.length + ')');
    cTitle.style.cssText = 'font-weight:bold;color:#880e4f;margin-bottom:6px';
    cmtsDiv.appendChild(cTitle);

    if (!p.cmts.length) {
      const empty = el('div', '', '尚無回覆，快來幫樓主解答！');
      empty.style.cssText = 'color:#888;margin-bottom:8px';
      cmtsDiv.appendChild(empty);
    } else {
      p.cmts.forEach((c, i) => {
        const item = el('div', 'cmt-item');
        const meta = el('div', 'cmt-meta');
        const leftMeta = el('span');
        leftMeta.appendChild(el('span', '', '#' + (i + 1) + '樓 '));
        leftMeta.appendChild(renderAuthorBadge(c.user, c.job, c.titleTag));
        leftMeta.appendChild(el('span', '', ' (' + c.time + ')'));
        const acts = el('span');
        if (canManagePost && (p.askState === 'ask' || p.askState === 'solved')) {
          const bBtn = el('a', '', '(★設為最佳解) ');
          bBtn.style.color = '#2e7d32';
          bBtn.onclick = () => { p.askState = 'solved'; p.bestCmt = c.user + '：' + c.text; saveThread(p); };
          acts.appendChild(bBtn);
        }
        const qBtn = el('a', '', '(引用) ');
        qBtn.onclick = () => { const rb = document.getElementById('r-text'); if (rb) { rb.value += 'Re #' + (i + 1) + '樓 @' + c.user + '：\n'; rb.focus(); } };
        acts.appendChild(qBtn);
        if ((curUser && curUser.user === c.user) || isAdmin()) {
          const dLabel = isAdmin() && (!curUser || curUser.user !== c.user) ? '(🛡️刪留言)' : '(刪除)';
          const dBtn = el('a', '', dLabel);
          dBtn.onclick = () => { if (confirm('刪除此留言？')) { p.cmts.splice(i, 1); saveThread(p); } };
          acts.appendChild(dBtn);
        }
        meta.append(leftMeta, acts);
        item.appendChild(meta);        const bodyRow = el('div');
        bodyRow.style.cssText = 'display:flex;gap:10px;align-items:flex-start;margin-top:4px';
        bodyRow.appendChild(renderAvatarSVG(c.avatar, c.job, 54));
        const txt = el('div', '', c.text);
        txt.style.cssText = 'white-space:pre-line;flex:1';
        bodyRow.appendChild(txt);
        item.appendChild(bodyRow);

        if (c.rep) {
          item.appendChild(el('div', 'owner-rep', '★ 樓主回覆：' + c.rep));
        } else if (canManagePost) {
          const rWrap = el('div');
          rWrap.style.textAlign = 'right';
          const rLink = el('a', '', '(樓主/管理員回覆)');
          rLink.style.cssText = 'font-size:11px;color:#888';
          rLink.onclick = () => { const r = prompt('輸入回覆內容：'); if (r !== null) { c.rep = r; saveThread(p); } };
          rWrap.appendChild(rLink);
          item.appendChild(rWrap);
        }
        cmtsDiv.appendChild(item);
      });
    }

    const formBox = el('div');
    formBox.style.cssText = 'background:#fff0f3;padding:8px;border:1px solid #f8bbd0';
    if (curUser) {
      const who = el('div', '', '回覆身分：' + curUser.job + ' ' + curUser.user);
      who.style.cssText = 'font-weight:bold;color:#880e4f;margin-bottom:5px;font-size:11px';
      const rText = el('textarea'); rText.id = 'r-text'; rText.rows = 3; rText.placeholder = '輸入你的回覆或解答...'; rText.style.cssText = 'width:100%;margin-bottom:6px;display:block';
      const rBtn = el('button', 'btn', '送出回覆 ★');
      rBtn.onclick = () => {
        const t = rText.value.trim();
        if (!t) return alert('請輸入內容！');
       p.cmts.push({ user: curUser.user, job: curUser.job, titleTag: curUser.titleTag, avatar: curUser.avatar || null, time: nowStr(), text: t, rep: '' });
        saveThread(p);
      };
      formBox.append(who, rText, rBtn);
    } else {
      const tip = el('div', '', '🔒 請先登入冒險者角色後才能參與樓層回覆！ ');
      const loginLink = el('a', '', '點此立即登入 »');
      loginLink.style.fontWeight = 'bold';
      loginLink.onclick = openLoginModal;
      tip.appendChild(loginLink);
      formBox.appendChild(tip);
    }
    cmtsDiv.appendChild(formBox);
    art.appendChild(cmtsDiv);
    box.appendChild(art);
  }

  document.getElementById('logo-home').onclick = showList;
  document.getElementById('kw').oninput = renderList;
document.getElementById('btn-clear-kw').onclick = () => { document.getElementById('kw').value = ''; renderList(); };
document.getElementById('btn-open-create').onclick = openCreate;
document.getElementById('btn-open-create-2').onclick = openCreate;
document.getElementById('side-create').onclick = openCreate;
document.getElementById('btn-back-1').onclick = showList;
document.getElementById('btn-back-2').onclick = showList;
document.getElementById('btn-cancel-create').onclick = showList;
document.getElementById('f-title').oninput = checkSimilar;
document.getElementById('side-reset').onclick = () => {
if (!isAdmin()) return alert('⚠️ 只有管理員才能執行重置預設討論串喔！');
if (confirm('確定將預設討論串重新同步至雲端？')) {
initData.forEach(item => db.collection("threads").doc(String(item.id)).set(item));
showList();
}
};
document.querySelectorAll('#tabs a').forEach(a => {
a.onclick = () => {
curCat = a.getAttribute('data-cat');
document.querySelectorAll('#tabs a').forEach(x => x.classList.remove('active'));
a.classList.add('active');
showList();
};
});
document.querySelectorAll('#status-bar .status-pill').forEach(pill => {
pill.onclick = () => {
curSt = pill.getAttribute('data-st');
document.querySelectorAll('#status-bar .status-pill').forEach(x => x.classList.remove('active'));
pill.classList.add('active');
renderList();
};
});
document.getElementById('btn-submit-post').onclick = () => {
if (!curUser) return openLoginModal();
const title = document.getElementById('f-title').value.trim();
const body = document.getElementById('f-body').value.trim();
if (!title || !body) return alert('請輸入標題與內容！');
const newId = String(Date.now());
const np = {
id: newId, pin: isAdmin() ? document.getElementById('f-pin').checked : false, cat: document.getElementById('f-cat').value,
askState: document.getElementById('f-is-ask').checked ? 'ask' : 'none', bestCmt: '',
user: curUser.user, job: curUser.job, titleTag: curUser.titleTag,avatar: curUser.avatar || null, gp: 1, gpUsers: new Array(curUser.user), date: nowStr(), title: title, body: body, views: 1, cmts: new Array()
};
saveThread(np);
document.getElementById('f-title').value = '';
document.getElementById('f-body').value = '';
curOpenId = newId;
};
const totalSongs = 5;
let songIdx = 1, customFiles = new Array();
const audioEl = document.getElementById('mp3');
audioEl.addEventListener('ended', () => changeSong(1));
function changeSong(step) {
if (customFiles.length > 0) {
songIdx = (songIdx + step + customFiles.length) % customFiles.length;
const f = customFiles.at(songIdx);
audioEl.src = URL.createObjectURL(f);
document.getElementById('m-name').textContent = '♪ ' + f.name;
} else {
songIdx += step;
if (songIdx > totalSongs) songIdx = 1;
if (songIdx < 1) songIdx = totalSongs;
audioEl.src = 'bgm' + songIdx + '.mp3';
document.getElementById('m-name').textContent = '♪ 第 ' + songIdx + ' 首 (bgm' + songIdx + '.mp3)';
}
audioEl.play();
}
document.getElementById('btn-prev-song').onclick = () => changeSong(-1);
document.getElementById('btn-next-song').onclick = () => changeSong(1);
document.getElementById('btn-pick-mp3').onclick = () => document.getElementById('pick-mp3').click();
document.getElementById('pick-mp3').onchange = function() {
if (this.files && this.files.length > 0) {
customFiles = Array.from(this.files);
songIdx = 0;
const f = customFiles.at(0);
audioEl.src = URL.createObjectURL(f);
document.getElementById('m-name').textContent = '♪ ' + f.name;
audioEl.play();
}
};
updateAuthUI();
renderList();
window.getForumState = () => ({ posts: posts, curUser: curUser, db: db, openPost: openPost, saveAuth: saveAuth, updateAuthUI: updateAuthUI });
}
