(function(){
  'use strict';
  var $ = function(s,c){return (c||document).querySelector(s);};
  var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
  var lang = function(){ return (window.PB && window.PB.lang && window.PB.lang()) || 'en'; };
  var T = function(k, en){ return (window.PB && window.PB.t && window.PB.t(k)) || en; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PYS = 'https://www.pyszne.pl/menu/pizza-banda-gdansk';
  var idle = window.requestIdleCallback ? function(f){ requestIdleCallback(f, {timeout:1500}); } : function(f){ setTimeout(f, 300); };
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

  /* ---------- Header ---------- */
  var hdr = $('#hdr'), lastY = 0, burger = $('#burger'), nav = $('#nav'), fab = $('#fab');
  function onScroll(){
    var y = window.scrollY;
    hdr.classList.toggle('solid', y > 40);
    if(!nav.classList.contains('open')) hdr.classList.toggle('hide', y > 600 && y > lastY + 4);
    if(y < lastY - 4) hdr.classList.remove('hide');
    fab.classList.toggle('show', y > window.innerHeight * 0.8 && hdr.classList.contains('hide'));
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  function setNav(open){
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
    hdr.classList.toggle('menu-open', open); document.body.style.overflow = open ? 'hidden' : '';
    if(open) hdr.classList.remove('hide');
  }
  burger.addEventListener('click', function(){ setNav(!nav.classList.contains('open')); });
  $$('#nav a').forEach(function(a){ a.addEventListener('click', function(){ setNav(false); }); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && nav.classList.contains('open')) setNav(false); });

  /* ---------- Reveal ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {rootMargin:'0px 0px -8% 0px', threshold:0.08}) : null;
  function observe(el){ if(io && !reduce) io.observe(el); else el.classList.add('in'); }
  $$('.reveal').forEach(function(el,i){ el.style.transitionDelay = ((i % 3) * 0.08) + 's'; observe(el); });

  /* ---------- Manifesto word reveal ---------- */
  var mt = $('#manifestoText'), words = [];
  var HL = /^(pan|edge|golden|crunchy|corner|patelnia|brzegu|złotą|chrupiącą|róg|blacha|blaszka)/i;
  function splitManifesto(){
    var txt = mt.textContent.trim();
    mt.innerHTML = '<span class="sr">' + esc(txt) + '</span>' + txt.split(/\s+/).map(function(w){
      var clean = w.replace(/[.,!?]/g,'');
      return '<span class="w' + (HL.test(clean) ? ' hl' : '') + '" aria-hidden="true">' + esc(w) + '</span>';
    }).join(' ');
    words = $$('.w', mt);
    paintWords();
  }
  function paintWords(){
    if(!words.length) return;
    if(reduce){ words.forEach(function(w){ w.classList.add('lit'); }); return; }
    var r = mt.getBoundingClientRect(), vh = window.innerHeight;
    var p = (vh * 0.85 - r.top) / (r.height + vh * 0.25);
    var n = Math.round(Math.max(0, Math.min(1, p)) * words.length);
    for(var i=0;i<words.length;i++) words[i].classList.toggle('lit', i < n);
  }

  /* ---------- Parallax ---------- */
  var px = $$('.parallax');
  function paintParallax(){
    if(reduce) return;
    px.forEach(function(el){
      var host = el.closest('section'); var r = host.getBoundingClientRect();
      if(r.bottom < 0 || r.top > window.innerHeight) return;
      var sp = parseFloat(el.dataset.speed || 0.15);
      var off = (r.top + r.height/2 - window.innerHeight/2) * -sp;
      el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0) scale(1.05)';
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function(){ if(!ticking){ ticking = true; requestAnimationFrame(function(){ paintWords(); paintParallax(); ticking = false; }); } }, {passive:true});
  window.addEventListener('resize', function(){ paintWords(); paintParallax(); });

  /* ---------- Anatomy sticky steps ---------- */
  var steps = $$('.an-step'), anImgs = $$('.an-img'), anNum = $('#anNum');
  if('IntersectionObserver' in window){
    var sio = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        var s = e.target.dataset.step;
        steps.forEach(function(x){ x.classList.toggle('is-on', x === e.target); });
        anImgs.forEach(function(x){ x.classList.toggle('is-on', x.dataset.step === s); });
        anNum.textContent = '0' + s;
      });
    }, {rootMargin:'-45% 0px -45% 0px'});
    steps.forEach(function(s){ sio.observe(s); });
  }

  /* ---------- Menu ---------- */
  var menu = null, filter = 'all', openName = null;
  var TAG = { best:['f.best','Bestseller','tag-best'], hot:['f.hot','Spicy','tag-hot'], veg:['f.veg','No meat','tag-veg'] };
  var DIPC = ['#e9a23b','#f3e3b3','#dfe7ee','#b9d68f','#c8642d','#e0491f','#c9261b','#e8b26a','#e1b93a','#5a2a1c'];
  function slug(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,'-'); }
  function renderMenu(){
    if(!menu) return;
    var L = lang();
    $('#sizeNote').textContent = menu.sizeNote[L];
    $('#pizzaList').innerHTML = menu.pizzas.map(function(p,i){
      var tags = (p.tags||[]).map(function(t){ var x = TAG[t]; return '<span class="tag ' + x[2] + '">' + esc(T(x[0], x[1])) + '</span>'; }).join('');
      var id = 'pz-' + slug(p.name), open = openName === p.name;
      return '<li class="mi' + (open ? ' open' : '') + '" id="' + id + '" data-tags="' + (p.tags||[]).join(' ') + '">' +
        '<button class="mi-btn" type="button" aria-expanded="' + open + '" aria-controls="' + id + '-b"><span class="mi-n">' + String(i+1).padStart(2,'0') + '</span><span class="mi-name">' + esc(p.name) + tags + '</span><span class="mi-price">' + p.price + ' ' + menu.currency + '</span><span class="mi-plus" aria-hidden="true"></span></button>' +
        '<div class="mi-body" id="' + id + '-b"><div><p>' + esc(p.desc[L]) + '</p><ul class="chips">' + p.toppings[L].map(function(t,j){ return '<li style="animation-delay:' + (j*0.04) + 's">' + esc(t) + '</li>'; }).join('') + '</ul></div></div></li>';
    }).join('');
    $('#sauceList').innerHTML = menu.sauces.map(function(s,i){
      return '<li class="dip"><div class="pot" style="--c:' + DIPC[i % DIPC.length] + '"></div><b>' + esc(s.name[L]) + '</b><span>' + esc(s.desc[L]) + '</span></li>';
    }).join('');
    applyFilter();
  }
  function applyFilter(){
    $$('#pizzaList .mi').forEach(function(li){
      var tags = li.dataset.tags.split(' ');
      li.hidden = !(filter === 'all' || tags.indexOf(filter) >= 0);
    });
  }
  $('#pizzaList').addEventListener('click', function(e){
    var b = e.target.closest('.mi-btn'); if(!b) return;
    var li = b.parentNode, open = !li.classList.contains('open');
    li.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
    openName = open ? li.querySelector('.mi-name').firstChild.textContent : null;
  });
  $$('.filters button').forEach(function(b){
    b.addEventListener('click', function(){
      filter = b.dataset.f;
      $$('.filters button').forEach(function(x){ x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
      applyFilter();
    });
  });
  idle(function(){ fetch('data/menu.json').then(function(r){ return r.json(); }).then(function(j){ menu = j; renderMenu(); }).catch(function(){
    $('#pizzaList').innerHTML = '<li class="mi"><p style="padding:1rem 0">Menu unavailable right now. See Pyszne.pl or call +48 729 776 193.</p></li>';
  }); });

  /* ---------- Find your pie ---------- */
  var card = $('#finderCard'), qs = $$('.fy-q', card), bars = $$('.fy-progress i', card), ans = {}, qi = 0;
  function showQ(i){
    qi = i;
    qs.forEach(function(q,j){ q.classList.toggle('is-on', j === i); });
    bars.forEach(function(b,j){ b.classList.toggle('on', j < i || ($('#fyResult').hidden === false)); });
    var first = qs[i] && qs[i].querySelector('button'); if(first && i > 0) first.focus({preventScroll:true});
  }
  function pick(){
    var veg = ans.meat === 'veg', heat = +ans.heat, mood = ans.mood;
    var pool = menu.pizzas.filter(function(p){ return veg ? !p.meat : p.meat; });
    var scored = pool.map(function(p){
      var s = 0;
      s -= Math.abs(p.heat - heat) * 3;
      if(p.moods.indexOf(mood) >= 0) s += 4;
      if(p.moods[0] === mood) s += 1;
      if((p.tags||[]).indexOf('best') >= 0) s += 0.5;
      return {p:p, s:s};
    }).sort(function(a,b){ return b.s - a.s; });
    return scored;
  }
  function why(p){
    var L = lang(), bits = [];
    var heatTxt = [T('fy.w.mild','mild'), T('fy.w.kick','a little kick'), T('fy.w.fire','proper fire')][p.heat];
    var veg = !p.meat;
    bits.push(veg ? T('fy.w.veg','No meat') : T('fy.w.meat','Meaty'));
    bits.push(heatTxt);
    var moodName = {classic:T('fy.q3a','Classic'), cheesy:T('fy.q3b','Extra cheesy'), sweet:T('fy.q3c','Sweet & smoky'), wild:T('fy.q3d','Something wild')};
    bits.push(p.moods.map(function(m){ return moodName[m]; }).join(' / '));
    return bits.join(' · ');
  }
  function showResult(){
    if(!menu) return;
    var L = lang(), list = pick(), best = list[0].p;
    $('#fyName').textContent = best.name;
    $('#fyPrice').textContent = best.price + ' ' + menu.currency;
    $('#fyChips').innerHTML = best.toppings[L].map(function(t,j){ return '<li style="animation-delay:' + (j*0.06) + 's">' + esc(t) + '</li>'; }).join('');
    var note = '';
    if(+ans.heat > best.heat) note = ' ' + T('fy.w.addHeat','Want more heat? Add a Hot Honey or Buffalo dip.');
    $('#fyWhy').textContent = why(best) + '.' + note;
    var alts = list.slice(1,3).map(function(x){ return x.p.name; });
    $('#fyAlt').textContent = alts.length ? T('fy.alsoTry','Also try:') + ' ' + alts.join(', ') : '';
    $('#fyMenu').setAttribute('href', '#pz-' + slug(best.name));
    $('#fyMenu').dataset.name = best.name;
    qs.forEach(function(q){ q.classList.remove('is-on'); });
    $('#fyResult').hidden = false;
    bars.forEach(function(b){ b.classList.add('on'); });
  }
  qs.forEach(function(q,i){
    q.addEventListener('submit', function(e){ e.preventDefault(); });
    q.addEventListener('click', function(e){
      var b = e.target.closest('button'); if(!b) return;
      ans[q.dataset.q] = b.dataset.v;
      if(i < qs.length - 1) showQ(i + 1); else showResult();
    });
  });
  $('#fyAgain').addEventListener('click', function(){ ans = {}; $('#fyResult').hidden = true; showQ(0); qs[0].querySelector('button').focus({preventScroll:true}); });
  $('#fyMenu').addEventListener('click', function(){
    openName = this.dataset.name; filter = 'all';
    $$('.filters button').forEach(function(x){ x.classList.toggle('is-on', x.dataset.f === 'all'); });
    renderMenu();
  });
  showQ(0);

  /* ---------- Gallery + lightbox ---------- */
  var photos = [
    {n:'square-slices', w:[600,1000,1400], r:[3,4], alt:'Square-cut pizza slices with pepperoni, peppers and olives', by:'Sadia Alam', site:'Unsplash', url:'https://unsplash.com/photos/a-variety-of-different-pizzas-cut-into-squares-to58jbQ2ElM'},
    {n:'square-plate', w:[600,1000,1400], r:[2,3], alt:'A square pepperoni pizza cut into squares on a dark plate', by:'khezez', site:'Pexels', url:'https://www.pexels.com/photo/appetizing-square-pepperoni-pizza-on-plate-29966770/'},
    {n:'rectangular-pizzas', w:[600,1000,1400], r:[4,3], alt:'Rectangular pan pizzas with different toppings', by:'Christopher Stites', site:'Unsplash', url:'https://unsplash.com/photos/rechteckige-pizzen-mit-verschiedenen-belagen-darunter-kase-und-oliven-fAqPld8p0R8'},
    {n:'pan-tray', w:[800,1200,1600], r:[16,9], alt:'A rectangular pizza in a metal baking pan', by:'Anna Guerrero', site:'Pexels', url:'https://www.pexels.com/photo/pizza-dish-on-metal-tray-10802337/'},
    {n:'square-tomato', w:[600,1000], r:[1,1], alt:'A square pizza with tomatoes and cheese on a wooden tray', by:'Abhishek Hajare', site:'Unsplash', url:'https://unsplash.com/photos/a-square-pizza-with-tomatoes-and-cheese-on-a-wooden-tray-0UcHlaN-hgQ'},
    {n:'pepperoni-texture', w:[600,1000], r:[2,3], alt:'Close-up of melted cheese and pepperoni', by:'Polina Tankilevitch', site:'Pexels', url:'https://www.pexels.com/photo/sliced-pepperoni-pizza-in-close-up-view-4109085/'},
    {n:'cheese-edge', w:[600,1000], r:[3,4], alt:'Close-up of a golden, blistered cheese crust', by:'Diana', site:'Pexels', url:'https://www.pexels.com/photo/cheese-pizza-13214436/'}
  ];
  function srcset(p){ return p.w.map(function(w){ return 'assets/img/' + p.n + '-' + w + '.webp ' + w + 'w'; }).join(', '); }
  var grid = $('#galleryGrid');
  idle(function(){ grid.innerHTML = photos.map(function(p,i){
    var W = p.w[p.w.length-1], H = Math.round(W * p.r[1] / p.r[0]);
    return '<button type="button" class="g" data-i="' + i + '" style="aspect-ratio:' + p.r[0] + '/' + p.r[1] + '"><img src="assets/img/' + p.n + '-' + p.w[0] + '.webp" srcset="' + srcset(p) + '" sizes="(max-width:760px) 80vw, 45vw" width="' + W + '" height="' + H + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async"><figcaption>' + esc(p.by) + ' / ' + p.site + '</figcaption></button>';
  }).join(''); });
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), cur = 0;
  function show(i){
    cur = (i + photos.length) % photos.length; var p = photos[cur];
    lbImg.src = 'assets/img/' + p.n + '-' + p.w[p.w.length-1] + '.webp'; lbImg.alt = p.alt;
    lbCap.innerHTML = esc(p.alt) + ' · ' + esc(T('gal.illus','Illustrative photo')) + ' · <a href="' + p.url + '" target="_blank" rel="noopener">' + esc(p.by) + ' / ' + p.site + '</a>';
  }
  grid.addEventListener('click', function(e){ var b = e.target.closest('.g'); if(!b) return; show(+b.dataset.i); if(lb.showModal) lb.showModal(); else lb.setAttribute('open',''); });
  $('.lb-close').addEventListener('click', function(){ lb.close(); });
  $('.lb-prev').addEventListener('click', function(){ show(cur-1); });
  $('.lb-next').addEventListener('click', function(){ show(cur+1); });
  lb.addEventListener('click', function(e){ if(e.target === lb) lb.close(); });
  lb.addEventListener('keydown', function(e){ if(e.key === 'ArrowLeft') show(cur-1); if(e.key === 'ArrowRight') show(cur+1); });
  var sx = 0;
  lb.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, {passive:true});
  lb.addEventListener('touchend', function(e){ var dx = e.changedTouches[0].clientX - sx; if(Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });

  /* ---------- Count-up ratings ---------- */
  $$('[data-count]').forEach(function(el){
    if(reduce || !('IntersectionObserver' in window)) return;
    var target = parseFloat(el.dataset.count); el.textContent = '0.0';
    var cio = new IntersectionObserver(function(es){
      if(!es[0].isIntersecting) return; cio.disconnect();
      var t0 = performance.now();
      (function step(t){ var k = Math.min(1, (t - t0) / 1200); var e = 1 - Math.pow(1 - k, 3); el.textContent = (target * e).toFixed(1); if(k < 1) requestAnimationFrame(step); })(t0);
    }, {threshold:0.5});
    cio.observe(el);
  });

  /* ---------- Map: load when near ---------- */
  var map = $('#map');
  function loadMap(){ if(map.dataset.loaded) return; map.dataset.loaded = 1; var f = document.createElement('iframe'); f.title = 'Map: Pizza Banda, Szeroka 121/122, Gdańsk'; f.src = map.dataset.src; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true; map.appendChild(f); }
  if('IntersectionObserver' in window){ var mio = new IntersectionObserver(function(es){ if(es[0].isIntersecting){ loadMap(); mio.disconnect(); } }, {rootMargin:'400px'}); mio.observe(map); } else loadMap();

  /* ---------- Language ---------- */
  document.addEventListener('langchange', function(){
    splitManifesto(); renderMenu();
    if(!$('#fyResult').hidden) showResult();
  });
  idle(function(){ splitManifesto(); paintParallax(); });
})();
