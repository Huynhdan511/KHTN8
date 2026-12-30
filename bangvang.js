/* BẢNG VÀNG các trò chơi KHTN 8 – chỉ để khích lệ, không dùng để đánh giá.
   Dùng chung cho trang chủ (hiện bảng) và các trò chơi (gửi điểm).
   Chưa điền boardUrl trong config.js: chỉ hiện điểm của máy đang dùng. */
(function(){
  var URL_ = (window.KHTN_CONFIG || {}).boardUrl || '';
  var KEY = 'khtn8-bangvang';
  var GAMES = [
    { id:'khobau', ten:'Chinh phục kho báu', icon:'🗝️' },
    { id:'tayđua', ten:'Tay đua siêu hạng',  icon:'🏎️' },
    { id:'mario',  ten:'Mario KHTN 8',       icon:'🍄' }
  ];
  function local(){ try{ var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
  // Trang công khai: chỉ giữ 2 từ cuối của họ tên
  function tenGoi(s){ return String(s || '').trim().split(/\s+/).slice(-2).join(' ').slice(0,20); }
  // Riêng trò đua xe hiện đầy đủ họ tên
  function hoTen(s){ return String(s || '').trim().replace(/\s+/g,' ').slice(0,40); }
  // Mỗi người chỉ giữ điểm cao nhất ở mỗi trò
  function top(rows, game){
    var best = {};
    rows.forEach(function(r){
      if (r.game !== game) return;
      var k = (r.ten + '|' + r.lop).toLowerCase();
      if (!best[k] || r.diem > best[k].diem) best[k] = r;
    });
    return Object.keys(best).map(function(k){ return best[k]; })
      .sort(function(a,b){ return b.diem - a.diem; }).slice(0,5);
  }
  window.BangVang = {
    gui: function(game, ten, lop, diem){
      var r = { game:game, ten:(game === 'tayđua' ? hoTen : tenGoi)(ten), lop:String(lop || '').trim().toUpperCase().slice(0,6), diem:Math.round(diem) || 0 };
      if (!r.ten && !r.lop) return;
      try{ var a = local(); a.push(r); localStorage.setItem(KEY, JSON.stringify(a.slice(-200))); }catch(e){}
      if (URL_) fetch(URL_, { method:'POST', mode:'no-cors', keepalive:true,
        headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(r) }).catch(function(){});
    }
  };

  var home = document.getElementById('page-home');
  if (!home) return;   // đang ở trong trò chơi

  var css = document.createElement('style');
  css.textContent =
    '#page-home{position:relative}'+
    '.bv-col{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;max-width:1100px;margin:0 auto 24px;padding:0 12px;align-content:start}'+
    '.bv{background:var(--panel);border:2px solid var(--ink);border-radius:16px;box-shadow:4px 4px 0 #d9a400;overflow:hidden}'+
    '.bv h3{margin:0;padding:9px 12px;background:#ffd23f;color:#10204a;font:800 14.5px var(--head);line-height:1.3}'+
    '.bv ol{list-style:none;margin:0;padding:4px 10px 8px}'+
    '.bv li{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed var(--line);font-size:14px;font-weight:700}'+
    '.bv li:last-child{border:0}'+
    '.bv .h{width:22px;text-align:center}.bv .n{flex:1;min-width:0;overflow-wrap:anywhere;line-height:1.3}'+
    '.bv .n small{display:block;color:var(--muted);font-size:12px}'+
    '.bv p{margin:0;padding:12px;font-size:13px;color:var(--muted)}'+
    '.bv-note{grid-column:1/-1;margin:0;text-align:center;font-size:12px;color:var(--muted)}'+
    /* màn hình rộng: đưa ra hai bên lề */
    '@media (min-width:1580px){'+
      '.bv-wrap{display:contents}'+
      '.bv-col{position:absolute;top:92px;width:212px;margin:0;padding:0;display:block}'+
      '.bv-col .bv{margin-bottom:16px}'+
      '#bvL{right:calc(50% + 564px)}#bvR{left:calc(50% + 564px)}'+
    '}';
  document.head.appendChild(css);

  var L = document.createElement('aside'), R = document.createElement('aside');
  L.id = 'bvL'; R.id = 'bvR'; L.className = R.className = 'bv-col';
  L.setAttribute('aria-label','Bảng vàng'); R.setAttribute('aria-label','Bảng vàng');
  home.appendChild(L); home.appendChild(R);

  function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function board(g, rows){
    var box = el('div','bv'); box.appendChild(el('h3', null, g.icon + ' ' + g.ten));
    var list = top(rows, g.id);
    if (!list.length){ box.appendChild(el('p', null, 'Chưa có ai ghi danh. Bạn là người đầu tiên nhé!')); return box; }
    var ol = el('ol');
    list.forEach(function(r,i){
      var li = el('li'), n = el('span','n', r.ten || ('Lớp ' + r.lop));
      if (r.ten && r.lop) n.appendChild(el('small', null, r.lop));
      li.appendChild(el('span','h', ['🥇','🥈','🥉'][i] || String(i+1)));
      li.appendChild(n); li.appendChild(el('span', null, String(r.diem)));
      ol.appendChild(li);
    });
    box.appendChild(ol); return box;
  }
  function draw(rows){
    L.textContent = ''; R.textContent = '';
    L.appendChild(board(GAMES[0], rows)); L.appendChild(board(GAMES[1], rows));
    R.appendChild(board(GAMES[2], rows));
    R.appendChild(el('p','bv-note', URL_ ? 'Bảng vàng để cổ vũ tinh thần, không tính điểm môn học.'
      : 'Điểm trên máy này. Để cổ vũ tinh thần, không tính điểm môn học.'));
  }
  function load(){
    if (!URL_){ draw(local()); return; }
    fetch(URL_).then(function(r){ return r.json(); }).then(draw).catch(function(){ draw(local()); });
  }
  draw(URL_ ? [] : local()); load();
  // đóng trò chơi quay về trang chủ thì tải lại bảng
  window.addEventListener('popstate', load);
  document.getElementById('back').addEventListener('click', function(){ setTimeout(load, 1500); });
})();
