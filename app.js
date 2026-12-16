const p1 = {id:1,pin:true,cat:"攻略心得",askState:"none",bestCmt:"",user:"契約使者QB",pwd:"1234",gp:88,date:"2026/12/16 07:30",title:"【置頂】QB之光 2016 懷舊80級版本｜衝等路線與火龍武懶人包！",body:"歡迎回到 2016 經典 Lv.80 版本！\n\n1. 衝等路線：Lv.1-35 魔奇至厄泰拉解轉職 → Lv.36-60 沛塔至哈梅爾 → Lv.61-80 桑德斯與拉諾斯組隊刷本。\n2. 畢業神裝：平民首選隱藏副本套裝（巨龍/赫尼爾）；頂尖推薦「佩爾奇薩斯（貪欲之姿）」火龍武器與冰裝，紅金龍翼超帥！",views:2890,cmts:new Array()};
p1.cmts.push({user:"末日武者BM",time:"2026/12/16 07:45",text:"昨晚剛把雷文練到80等，火龍武外觀真的太帥了！",rep:"恭喜滿等！晚上8點一起打佩爾奇薩斯！"});

const p2 = {id:2,pin:false,cat:"問題求助",askState:"solved",bestCmt:"紅蓮業火：推薦先做隱藏副本套裝（巨龍或赫尼爾）強化到+8過渡，存夠材料再直接換佩爾奇薩斯火龍武，CP值最高！",user:"新手小劍士",pwd:"",gp:25,date:"2026/12/15 22:15",title:"請問剛滿 80 等雷文，隱藏副本套裝跟火龍武要先做哪一套？",body:"剛練滿 80 等資源還不多，想請問各位老手大大，應該先做隱藏套裝還是直接拚佩爾奇薩斯火龍武？",views:640,cmts:new Array()};
p2.cmts.push({user:"紅蓮業火",time:"2026/12/15 22:30",text:"推薦先做隱藏副本套裝（巨龍或赫尼爾）強化到+8過渡，存夠材料再直接換佩爾奇薩斯火龍武，CP值最高！",rep:""});

const p3 = {id:3,pin:false,cat:"問題求助",askState:"ask",bestCmt:"",user:"愛莎萌新",pwd:"",gp:12,date:"2026/12/16 08:10",title:"元素導師 80 等刷圖技能欄位要怎麼配置比較順？",body:"剛轉職成元素導師，想問大家刷拉諾斯跟隱藏副本時，超越欄位跟一般技能都帶哪幾招清怪最快？",views:185,cmts:new Array()};

const p4 = {id:4,pin:false,cat:"組隊交易",askState:"none",bestCmt:"",user:"艾拉小狐狸",pwd:"",gp:19,date:"2026/12/15 19:40",title:"【組隊】每晚 8 點隱藏副本＋赫尼爾時空固定團！缺 1 控場或輸出",body:"目前有帝天、千騎統帥、狂噬者，徵求 1 位夥伴每晚 20:00 一起刷隱藏副本每日任務，意者在下方留言 ID！",views:612,cmts:new Array()};

const initData = new Array(p1, p2, p3, p4);
let posts = JSON.parse(localStorage.getItem('qb_baha_v7')) || initData;
let curCat = 'all', curSt = 'all';

function save() { localStorage.setItem('qb_baha_v7', JSON.stringify(posts)); }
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

function showList() {
  document.getElementById('list-view').style.display = 'block';
  document.getElementById('create-view').style.display = 'none';
  document.getElementById('detail-view').style.display = 'none';
  document.getElementById('crumb').textContent = curCat === 'all' ? '玩家討論串看板' : curCat;
  renderList();
}

function openCreate() {
  document.getElementById('list-view').style.display = 'none';
  document.getElementById('detail-view').style.display = 'none';
  document.getElementById('create-view').style.display = 'block';
  document.getElementById('crumb').textContent = '發表新討論串 / 提問';
  document.getElementById('sim-box').style.display = 'none';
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

function renderList() {
  const tb = document.getElementById('tbody');
  tb.innerHTML = '';
  const kw = document.getElementById('kw').value.trim().toLowerCase();
  const list = posts.slice().sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0)).filter(p =>
    (curCat === 'all' || p.cat === curCat) &&
    (curSt === 'all' || p.askState === curSt) &&
    (!kw || p.title.toLowerCase().includes(kw) || p.user.toLowerCase().includes(kw) || p.body.toLowerCase().includes(kw))
  );
  if (!list.length) {
    const tr = el('tr');
    const td = el('td', '', '找不到討論串，點擊右上角「發表新討論串」來發問吧！');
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
    const tdUser = el('td', '', p.user);
    const tdStat = el('td', '', '👍' + (p.gp || 0) + ' / 💬' + p.cmts.length);
    tr.append(tdCat, tdTitle, tdUser, tdStat);
    tb.appendChild(tr);
  });
}

function openPost(id) {
  const idx = posts.findIndex(p => p.id === id);
  if (idx < 0) return;
  const p = posts.at(idx);
  p.views++;
  save();
  document.getElementById('list-view').style.display = 'none';
  document.getElementById('create-view').style.display = 'none';
  document.getElementById('detail-view').style.display = 'block';
  document.getElementById('crumb').textContent = p.title;

  const box = document.getElementById('detail-content');
  box.innerHTML = '';
  const art = el('div', 'article');

  const bar = el('div', 'art-bar');
  bar.append(el('span', '', '📅 ' + p.date), el('span', '', '樓主：' + p.user));
  art.appendChild(bar);

  const head = el('div', 'art-head');
  const headLeft = el('div');
  headLeft.appendChild(el('span', 'tag', p.cat));
  if (p.askState === 'solved') headLeft.appendChild(el('span', 'badge-solved', '已解決'));
  if (p.askState === 'ask') headLeft.appendChild(el('span', 'badge-ask', '求解中'));
  headLeft.appendChild(el('span', 'art-title', p.title));
  const gpBtn = el('button', 'btn-gp', '👍 推 GP (' + (p.gp || 0) + ')');
  gpBtn.onclick = () => { p.gp = (p.gp || 0) + 1; save(); openPost(p.id); };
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

  const foot = el('div');
  foot.style.cssText = 'padding:5px 12px;background:#fafafa;border-top:1px solid #eee;display:flex;justify-content:space-between;font-size:11px';
  const delA = el('a', '', '(刪除文章)');
  delA.onclick = () => {
    if (p.pwd) { const pw = prompt('請輸入刪文密碼：'); if (pw !== p.pwd) return alert('密碼錯誤！'); }
    else if (!confirm('確定刪除此討論串？')) return;
    posts = posts.filter(x => x.id !== p.id);
    save();
    showList();
  };
  foot.append(el('span', '', '人氣 (' + p.views + ')'), delA);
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
      const acts = el('span');
      if (p.askState === 'ask' || p.askState === 'solved') {
        const bBtn = el('a', '', '(★設為最佳解) ');
        bBtn.style.color = '#2e7d32';
        bBtn.onclick = () => {
          if (p.pwd) { const pw = prompt('請輸入樓主文章密碼：'); if (pw !== p.pwd) return alert('密碼錯誤！'); }
          p.askState = 'solved';
          p.bestCmt = c.user + '：' + c.text;
          save();
          openPost(p.id);
        };
        acts.appendChild(bBtn);
      }
      const qBtn = el('a', '', '(引用) ');
      qBtn.onclick = () => { const rb = document.getElementById('r-text'); rb.value += 'Re #' + (i + 1) + '樓 @' + c.user + '：\n'; rb.focus(); };
      const dBtn = el('a', '', '(刪除)');
      dBtn.onclick = () => { if (confirm('刪除此留言？')) { p.cmts.splice(i, 1); save(); openPost(p.id); } };
      acts.append(qBtn, dBtn);
      meta.append(el('span', '', '#' + (i + 1) + '樓 ' + c.user + ' (' + c.time + ')'), acts);
      item.appendChild(meta);

      const txt = el('div', '', c.text);
      txt.style.whiteSpace = 'pre-line';
      item.appendChild(txt);

      if (c.rep) {
        item.appendChild(el('div', 'owner-rep', '★ 樓主回覆：' + c.rep));
      } else {
        const rWrap = el('div');
        rWrap.style.textAlign = 'right';
        const rLink = el('a', '', '(樓主回覆)');
        rLink.style.cssText = 'font-size:11px;color:#888';
        rLink.onclick = () => { const r = prompt('輸入樓主回覆：'); if (r !== null) { c.rep = r; save(); openPost(p.id); } };
        rWrap.appendChild(rLink);
        item.appendChild(rWrap);
      }
      cmtsDiv.appendChild(item);
    });
  }

  const formBox = el('div');
  formBox.style.cssText = 'background:#fff0f3;padding:8px;border:1px solid #f8bbd0';
  const rUser = el('input'); rUser.id = 'r-user'; rUser.placeholder = '玩家暱稱'; rUser.style.cssText = 'width:140px;margin-bottom:6px;display:block';
  const rText = el('textarea'); rText.id = 'r-text'; rText.rows = 3; rText.placeholder = '輸入你的回覆或解答...'; rText.style.cssText = 'width:100%;margin-bottom:6px;display:block';
  const rBtn = el('button', 'btn', '送出回覆 ★');
  rBtn.onclick = () => {
    const t = rText.value.trim();
請謹慎使用程式碼。
if (!t) return alert('請輸入內容！');
p.cmts.push({ user: rUser.value.trim() || '路過玩家', time: nowStr(), text: t, rep: '' });
save();
openPost(p.id);
};
formBox.append(rUser, rText, rBtn);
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
document.getElementById('side-reset').onclick = () => { if (confirm('重置回預設討論串？')) { posts = JSON.parse(JSON.stringify(initData)); save(); showList(); } };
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
const title = document.getElementById('f-title').value.trim();
const body = document.getElementById('f-body').value.trim();
if (!title || !body) return alert('請輸入標題與內容！');
const np = {
id: Date.now(),
pin: document.getElementById('f-pin').checked,
cat: document.getElementById('f-cat').value,
askState: document.getElementById('f-is-ask').checked ? 'ask' : 'none',
bestCmt: '',
user: document.getElementById('f-user').value.trim() || '匿名冒險者',
pwd: document.getElementById('f-pwd').value.trim(),
gp: 1,
date: nowStr(),
title: title,
body: body,
views: 1,
cmts: new Array()
};
posts.unshift(np);
save();
document.getElementById('f-title').value = '';
document.getElementById('f-body').value = '';
document.getElementById('f-pwd').value = '';
openPost(np.id);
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
renderList();
