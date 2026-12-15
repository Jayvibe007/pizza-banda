/* Seasonal themes: reads data/themes.json, evaluates dates in Europe/Warsaw. Preview: ?theme=winter,christmas | ?theme=none */
(function(){
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function warsawNow(){
    var p = new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-');
    return {y:+p[0], m:+p[1], d:+p[2]};
  }
  function easterSunday(y){ // Meeus/Jones/Butcher
    var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;
    return Date.UTC(y,mo-1,da);
  }
  function mmdd(s){ var p=s.split('-'); return +p[0]*100+ +p[1]; }
  function active(t, now){
    if(t.easter){
      var base = easterSunday(now.y), today = Date.UTC(now.y,now.m-1,now.d), day=86400000;
      return today >= base + (t.easterFrom||0)*day && today <= base + (t.easterTo||0)*day;
    }
    var n = now.m*100+now.d, f = mmdd(t.from), to = mmdd(t.to);
    return f <= to ? (n>=f && n<=to) : (n>=f || n<=to);
  }
  var lang = function(){ return (window.PB && window.PB.lang && window.PB.lang())||'en'; };
  var current = [];
  function banner(){
    var b = document.getElementById('themeBanner'); if(!b) return;
    var withB = current.filter(function(t){return t.banner;});
    if(!withB.length){ b.hidden = true; return; }
    try{ if(sessionStorage.getItem('pb-banner-x')) { b.hidden = true; return; } }catch(e){}
    var t = withB[withB.length-1].banner, L = lang();
    document.getElementById('bannerTitle').textContent = t.title[L] || t.title.en;
    document.getElementById('bannerText').textContent = ' ' + (t.text[L] || t.text.en);
    b.hidden = false;
  }
  document.addEventListener('langchange', banner);
  function bannerIn(){ var b = document.getElementById('themeBanner'); if(b) b.classList.toggle('in', window.scrollY > window.innerHeight * 0.7); }
  addEventListener('scroll', bannerIn, {passive:true});
  var bx = document.getElementById('bannerClose');
  if(bx) bx.addEventListener('click', function(){ document.getElementById('themeBanner').hidden = true; try{ sessionStorage.setItem('pb-banner-x','1'); }catch(e){} });

  /* ---- effects ---- */
  var cv = document.getElementById('fx'), ctx = cv.getContext('2d'), parts = [], raf = null, kind = null, W=0, H=0;
  function size(){ var r = window.devicePixelRatio||1; W = cv.width = innerWidth*r; H = cv.height = innerHeight*r; cv.style.width = innerWidth+'px'; cv.style.height = innerHeight+'px'; }
  addEventListener('resize', size); size();
  var EMOJI = {hearts:['💗','💘','❤️'], eggs:['🥚','🐣','🌷'], pumpkins:['🎃','🦇','👻'], flags:['🇵🇱','⚪','🔴']};
  var COLORS = ['#c8201c','#f2b134','#f6eedc','#0f1e3d','#e8573d'];
  function spawn(first){
    var r = window.devicePixelRatio||1;
    var p = {x:Math.random()*W, y: first? Math.random()*H : -20*r, s:(kind==='snow'?2+Math.random()*3.5:12+Math.random()*14)*r, v:(0.6+Math.random()*1.4)*r, w:Math.random()*Math.PI*2, a:Math.random()*6.28, c:COLORS[Math.floor(Math.random()*COLORS.length)]};
    if(EMOJI[kind]) p.e = EMOJI[kind][Math.floor(Math.random()*EMOJI[kind].length)];
    if(kind==='confetti'){ p.v*=1.6; }
    return p;
  }
  function tick(){
    ctx.clearRect(0,0,W,H);
    var N = kind==='snow' ? 90 : 36;
    while(parts.length < N) parts.push(spawn(parts.length < N-1 && parts.firstDone !== true));
    parts.firstDone = true;
    for(var i=0;i<parts.length;i++){
      var p = parts[i]; p.y += p.v; p.w += 0.02; p.x += Math.sin(p.w)*0.7; p.a += 0.03;
      if(p.y > H+30 || p.x < -40 || p.x > W+40){ parts[i] = spawn(false); continue; }
      if(kind==='snow'){ ctx.globalAlpha=.85; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,6.283); ctx.fill(); }
      else if(kind==='confetti'){ ctx.globalAlpha=.9; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.a); ctx.fillStyle=p.c; ctx.fillRect(-p.s/3,-p.s/6,p.s*0.66,p.s/3); ctx.restore(); }
      else { ctx.globalAlpha=.9; ctx.font=p.s+'px serif'; ctx.fillText(p.e,p.x,p.y); }
    }
    raf = requestAnimationFrame(tick);
  }
  function startEffect(k){ if(reduce) return; kind=k; parts=[]; if(!raf) raf=requestAnimationFrame(tick); }

  function lights(){
    var el = document.getElementById('themeLights'); if(!el) return;
    var n = Math.ceil(innerWidth/38), h = '', cols=['#c8201c','#f2b134','#2e9d5b','#f6eedc'];
    for(var i=0;i<n;i++) h += '<i style="--c:'+cols[i%4]+';animation-delay:'+((i%4)*0.35)+'s"></i>';
    el.innerHTML = h; el.classList.add('on'); document.body.classList.add('has-lights');
  }

  function load(){
    fetch('data/themes.json').then(function(r){return r.json();}).then(function(cfg){
      var q = new URLSearchParams(location.search).get('theme');
      var now = warsawNow();
      if(q === 'none' || cfg.enabled === false && !q) return;
      var list = q ? cfg.themes.filter(function(t){ return q.split(',').indexOf(t.id) >= 0; }) : cfg.themes.filter(function(t){ return active(t, now); });
      current = list;
      var fx = [];
      list.forEach(function(t){ document.body.classList.add('theme-'+t.id); (t.effects||[]).forEach(function(e){ if(fx.indexOf(e)<0) fx.push(e); }); });
      if(fx.indexOf('lights')>=0) lights();
      var canvasFx = fx.filter(function(e){ return e!=='lights'; });
      if(canvasFx.length) startEffect(canvasFx[canvasFx.length-1]);
      banner();
    }).catch(function(){});
  }
  load();
})();
