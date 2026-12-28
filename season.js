/* Giao diện Noel – Năm mới 2027. Tự tắt từ ngày 11/01/2027.
   Muốn tắt sớm: xoá dòng <script src="season.js"></script> trong index.html. */
(function(){
  if (new Date() >= new Date(2027,0,11)) return;
  var css = document.createElement('style');
  css.textContent =
    '.hero{background-color:#7a1022;background-image:radial-gradient(circle at 12% 20%,rgba(255,255,255,.16) 0 2px,transparent 3px),radial-gradient(circle at 70% 60%,rgba(255,255,255,.12) 0 2px,transparent 3px);background-size:90px 90px,130px 130px}'+
    'nav.nav,#vbar{background:#0d4a33}:root{--band:#0f4d37}'+
    '.hero .lever circle[cx="180"]{fill:#7a1022}'+
    '#tet{margin:0 0 10px;display:inline-block;background:rgba(0,0,0,.28);border:2px solid #ffd23f;border-radius:14px;padding:6px 14px;font-weight:800;color:#fff}'+
    '#tet small{display:block;font-weight:700;color:#ffe58a;font-size:13px}'+
    '#lights{display:flex;justify-content:space-between;height:14px;overflow:hidden;background:#0d4a33;padding:0 6px}'+
    '#lights i{width:9px;height:13px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;animation:blink 1.6s infinite alternate}'+
    '@keyframes blink{to{opacity:.35}}'+
    '#snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}'+
    '#snowbtn{position:fixed;right:10px;bottom:10px;z-index:9;border:2px solid #fff;background:#0d4a33;color:#fff;border-radius:999px;padding:8px 14px;font:700 13px system-ui;cursor:pointer}'+
    '#viewer.on~#snow,#viewer.on~#snowbtn{display:none}'+
    '@media (prefers-reduced-motion:reduce){#lights i{animation:none}}';
  document.head.appendChild(css);

  var h1 = document.querySelector('.hero h1'), nav = document.getElementById('nav');
  if (!h1 || !nav) return;

  var box = document.createElement('div');
  box.innerHTML = '<p id="tet"></p>';
  h1.parentNode.insertBefore(box, h1);
  function greet(){
    var now = new Date(), days = Math.ceil((new Date(2027,0,1) - now) / 864e5);
    document.getElementById('tet').innerHTML = days > 0
      ? '🎄 Giáng sinh vui vẻ – Sắp sang năm 2027!<small>Còn ' + days + ' ngày nữa đến năm mới 🎆</small>'
      : '🎆 Chúc mừng năm mới 2027!<small>Chúc các em học tốt, khám phá thật nhiều điều hay 🎄</small>';
  }
  greet(); setInterval(greet, 60000);

  var l = document.createElement('div'); l.id = 'lights'; l.setAttribute('aria-hidden','true');
  var col = ['#ff5252','#ffd23f','#40c4ff','#69f0ae'];
  for (var i=0;i<28;i++){ var b=document.createElement('i'); b.style.background=col[i%4]; b.style.animationDelay=(i%4)*.4+'s'; l.appendChild(b); }
  nav.parentNode.insertBefore(l, nav);

  var cv = document.createElement('canvas'); cv.id='snow'; cv.setAttribute('aria-hidden','true');
  var bt = document.createElement('button'); bt.id='snowbtn'; bt.type='button';
  document.body.appendChild(cv); document.body.appendChild(bt);
  var g = cv.getContext('2d'), F = [], on;
  try { on = localStorage.getItem('khtn8-snow'); } catch(e){}
  on = on ? on === '1' : !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){ cv.width = innerWidth; cv.height = innerHeight; }
  size(); addEventListener('resize', size);
  for (var k=0;k<45;k++) F.push({x:Math.random(),y:Math.random(),r:1+Math.random()*2.5,v:.0006+Math.random()*.0012});
  function draw(){
    if (!on) return;
    g.clearRect(0,0,cv.width,cv.height);
    g.fillStyle='#fff'; g.strokeStyle='rgba(60,100,180,.5)';
    F.forEach(function(f){
      f.y = (f.y + f.v) % 1; f.x = (f.x + Math.sin(f.y*12)*.0004 + 1) % 1;
      g.beginPath(); g.arc(f.x*cv.width, f.y*cv.height, f.r, 0, 7); g.fill(); g.stroke();
    });
    requestAnimationFrame(draw);
  }
  function set(v){ on=v; bt.textContent = v?'❄️ Tắt tuyết':'❄️ Bật tuyết'; cv.hidden=!v; if(v) draw(); }
  set(on);
  bt.onclick = function(){ set(!on); try{ localStorage.setItem('khtn8-snow', on?'1':'0'); }catch(e){} };
})();
