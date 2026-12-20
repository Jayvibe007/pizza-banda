(function(){
  'use strict';
  var $ = function(s,c){ return (c||document).querySelector(s); };
  var $$ = function(s,c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
  var lang = function(){ return (window.PB && window.PB.lang && window.PB.lang()) || 'en'; };
  var T = function(k, en){ return (window.PB && window.PB.t && window.PB.t(k, en)) || en; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PYS = 'https://www.pyszne.pl/menu/pizza-banda-gdansk';
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

  /* ---------- Live Warsaw Open/Closed Pill ---------- */
  function updateOpenStatus(){
    var pill = $('#openPill'), txt = $('#openPillText');
    if(!pill || !txt) return;
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var h = parseInt(parts.find(function(p){ return p.type === 'hour'; }).value, 10);
      var open = h >= 12 && h < 22;
      pill.classList.toggle('closed', !open);
      txt.textContent = open
        ? T('open.now', 'OPEN NOW · UNTIL 22:00')
        : T('open.closed', 'OPENS DAILY AT 12:00');
    } catch(e){}
  }
  updateOpenStatus();

  /* ---------- Header & Mobile Nav ---------- */
  var hdr = $('#hdr'), lastY = 0, burger = $('#burger'), nav = $('#nav'), fab = $('#fab');
  function onScroll(){
    var y = window.scrollY;
    hdr.classList.toggle('solid', y > 36);
    if(!nav.classList.contains('open')) hdr.classList.toggle('hide', y > 640 && y > lastY + 5);
    if(y < lastY - 5) hdr.classList.remove('hide');
    if(fab) fab.classList.toggle('show', y > window.innerHeight * 0.75);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  function setNav(open){
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if(open) hdr.classList.remove('hide');
  }
  if(burger) burger.addEventListener('click', function(){ setNav(!nav.classList.contains('open')); });
  $$('#nav a').forEach(function(a){ a.addEventListener('click', function(){ setNav(false); }); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && nav.classList.contains('open')) setNav(false); });

  /* ---------- Reveal ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }) : null;
  $$('.reveal').forEach(function(el, i){
    el.style.transitionDelay = ((i % 3) * 0.07) + 's';
    if(io && !reduce) io.observe(el); else el.classList.add('in');
  });

  /* ---------- Manifesto Word Reveal ---------- */
  var mt = $('#manifestoText'), words = [];
  var HL = /^(blue-steel|pan|frico|golden|crunchy|corner|squares|stalowa|blaszka|brzegu|złotą|chrupiącą|róg|kwadraty)/i;
  function splitManifesto(){
    if(!mt) return;
    var txt = mt.textContent.trim();
    mt.innerHTML = '<span class="sr">' + esc(txt) + '</span>' + txt.split(/\s+/).map(function(w){
      var clean = w.replace(/[.,!?]/g, '');
      return '<span class="w' + (HL.test(clean) ? ' hl' : '') + '" aria-hidden="true">' + esc(w) + '</span>';
    }).join(' ');
    words = $$('.w', mt);
    paintWords();
  }
  function paintWords(){
    if(!words.length || !mt) return;
    if(reduce){ words.forEach(function(w){ w.classList.add('lit'); }); return; }
    var r = mt.getBoundingClientRect(), vh = window.innerHeight;
    var p = (vh * 0.86 - r.top) / (r.height + vh * 0.25);
    var n = Math.round(Math.max(0, Math.min(1, p)) * words.length);
    for(var i=0;i<words.length;i++) words[i].classList.toggle('lit', i < n);
  }

  /* ---------- Parallax ---------- */
  var px = $$('.parallax');
  function paintParallax(){
    if(reduce) return;
    px.forEach(function(el){
      var host = el.closest('section'); if(!host) return;
      var r = host.getBoundingClientRect();
      if(r.bottom < 0 || r.top > window.innerHeight) return;
      var sp = parseFloat(el.dataset.speed || '0.15');
      var off = (r.top + r.height/2 - window.innerHeight/2) * -sp;
      el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0) scale(1.06)';
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function(){
    if(!ticking){
      ticking = true;
      requestAnimationFrame(function(){ paintWords(); paintParallax(); ticking = false; });
    }
  }, { passive: true });
  splitManifesto();

  /* ---------- Anatomy Sticky Progress ---------- */
  var steps = $$('.an-step'), anImgs = $$('.an-img'), anNum = $('#anNum'), anFill = $('#anFill');
  if('IntersectionObserver' in window && steps.length){
    var sio = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        var idx = parseInt(e.target.dataset.step || '0', 10);
        anImgs.forEach(function(im){ im.classList.toggle('active', parseInt(im.dataset.step, 10) === idx); });
        if(anNum) anNum.textContent = '0' + (idx + 1) + ' / 03';
        if(anFill) anFill.style.width = (((idx + 1) / 3) * 100).toFixed(1) + '%';
      });
    }, { rootMargin: '-32% 0px -38% 0px', threshold: 0.1 });
    steps.forEach(function(s){ sio.observe(s); });
  }

  /* ---------- Menu + Finder + Group Box State ---------- */
  var MENU = null;
  var activeCrave = 'pepperoni';
  var activeFilter = 'all';
  var partySize = 4;
  var boxVibe = 'crowd';
  var boxCounts = {}; // name -> qty
  var boxDips = 2;

  function pickDipFor(p){
    if(p.heat >= 2) return 'Blue Cheese';
    if(!p.meat) return 'Sweet Home Alabama';
    return 'Hot Honey';
  }

  function matchCraving(crave, pizzas){
    return pizzas.filter(function(p){
      if(crave === 'pepperoni') return p.name === 'Classic Detroit' || p.name === 'Banda Detroit' || p.name === 'New Yorker';
      if(crave === 'veggie') return !p.meat;
      if(crave === 'spicy') return p.heat >= 1;
      if(crave === 'cheesy') return (p.moods || []).indexOf('cheesy') >= 0 || p.name === 'Serowa';
      if(crave === 'sweet') return (p.moods || []).indexOf('sweet') >= 0;
      if(crave === 'wild') return (p.moods || []).indexOf('wild') >= 0;
      return true;
    }).slice(0, 3);
  }

  function renderCraving(){
    if(!MENU) return;
    var host = $('#craveResults'); if(!host) return;
    var l = lang();
    var list = matchCraving(activeCrave, MENU.pizzas);
    host.innerHTML = list.map(function(p){
      var tags = [];
      if(p.name === 'Classic Detroit' || p.name === 'Banda Detroit') tags.push('<span class="ptag">Bestseller</span>');
      if(p.heat >= 2) tags.push('<span class="ptag hot">' + (l==='pl'?'Ogień':'Fire') + '</span>');
      else if(p.heat === 1) tags.push('<span class="ptag hot">' + (l==='pl'?'Pikantna':'Spicy') + '</span>');
      if(!p.meat) tags.push('<span class="ptag veg">' + (l==='pl'?'Vege':'Veggie') + '</span>');
      var dip = pickDipFor(p);
      return '<article class="pie-card">'
        + '<div><div class="pie-card-top"><h3>' + esc(p.name) + '</h3><span class="pie-price">' + p.price + ' zł</span></div>'
        + '<div class="pie-tags">' + tags.join('') + '</div>'
        + '<p class="pie-desc">' + esc((p.desc && p.desc[l]) || (p.desc && p.desc.en) || '') + '</p>'
        + '<p class="pie-dip">' + esc(T('fy.bestDip', 'Best dip (5 zł):')) + ' ' + esc(dip) + '</p></div>'
        + '<div class="pie-actions">'
        + '<button type="button" class="btn btn-red add-box-btn" data-pizza="' + esc(p.name) + '">' + esc(T('fy.addBox', '+ Add to Box')) + '</button>'
        + '<a class="btn btn-line-cream" href="' + PYS + '" target="_blank" rel="noopener">Pyszne.pl ↗</a>'
        + '</div></article>';
    }).join('');
    $$('.add-box-btn', host).forEach(function(btn){
      btn.addEventListener('click', function(){
        var name = btn.dataset.pizza;
        boxCounts[name] = (boxCounts[name] || 0) + 1;
        btn.textContent = T('fy.added', 'Added to Box ✓');
        renderBox();
        setTimeout(function(){ btn.textContent = T('fy.addBox', '+ Add to Box'); }, 1100);
      });
    });
  }

  function seedBox(){
    if(!MENU) return;
    boxCounts = {};
    var piesNeeded = Math.max(1, Math.ceil(partySize / 2));
    var presets = {
      crowd: ['Classic Detroit', 'Banda Detroit', 'Margi', 'Big Mack'],
      mixed: ['Classic Detroit', 'Margi', 'Banda Detroit', 'Veggie Reggie'],
      heat: ['Hellboy', 'Buffalo', 'Classic Detroit', 'Magiczne Grzybki'],
      veggie: ['Margi', 'Serowa', 'Veggie Reggie', 'Salt & Pepper']
    };
    var picks = presets[boxVibe] || presets.crowd;
    for(var i = 0; i < piesNeeded; i++){
      var nm = picks[i % picks.length];
      boxCounts[nm] = (boxCounts[nm] || 0) + 1;
    }
    boxDips = piesNeeded;
    renderBox();
  }

  function renderBox(){
    if(!MENU) return;
    var host = $('#boxItems'); if(!host) return;
    var l = lang();
    var total = 0, totalPies = 0;
    var activeNames = Object.keys(boxCounts).filter(function(k){ return boxCounts[k] > 0; });
    if(!activeNames.length) activeNames = ['Classic Detroit'];
    host.innerHTML = activeNames.map(function(name){
      var p = MENU.pizzas.find(function(x){ return x.name === name; }) || MENU.pizzas[0];
      var q = boxCounts[name] || 0;
      total += p.price * q;
      totalPies += q;
      return '<div class="box-row"><div class="box-row-info"><strong>' + esc(p.name) + ' · ' + p.price + ' zł</strong>'
        + '<span>' + esc((p.desc && p.desc[l]) || '') + '</span></div>'
        + '<div class="box-qty">'
        + '<button type="button" class="qty-btn" data-act="dec" data-name="' + esc(p.name) + '" aria-label="Remove one">−</button>'
        + '<b>' + q + '</b>'
        + '<button type="button" class="qty-btn" data-act="inc" data-name="' + esc(p.name) + '" aria-label="Add one">+</button>'
        + '</div></div>';
    }).join('')
    + '<div class="box-row"><div class="box-row-info"><strong>' + (l==='pl'?'Domowe dipy (Hot Honey / Blue Cheese) · 5 zł':'House Dips (Hot Honey / Blue Cheese) · 5 zł') + '</strong>'
    + '<span>' + (l==='pl'?'Idealne do chrupiących rogów frico':'Built for dipping crispy frico corners') + '</span></div>'
    + '<div class="box-qty">'
    + '<button type="button" class="qty-btn" data-act="dip-dec" aria-label="Remove dip">−</button>'
    + '<b>' + boxDips + '</b>'
    + '<button type="button" class="qty-btn" data-act="dip-inc" aria-label="Add dip">+</button>'
    + '</div></div>';

    total += boxDips * 5;
    var split = Math.round(total / Math.max(1, partySize));
    if($('#sumTotal')) $('#sumTotal').textContent = total + ' zł';
    if($('#sumSplit')) $('#sumSplit').textContent = '~' + split + ' zł';
    if($('#sumCorners')) $('#sumCorners').textContent = String(totalPies * 4);

    $$('.qty-btn', host).forEach(function(b){
      b.addEventListener('click', function(){
        var act = b.dataset.act, nm = b.dataset.name;
        if(act === 'inc') boxCounts[nm] = (boxCounts[nm] || 0) + 1;
        else if(act === 'dec') boxCounts[nm] = Math.max(0, (boxCounts[nm] || 0) - 1);
        else if(act === 'dip-inc') boxDips++;
        else if(act === 'dip-dec') boxDips = Math.max(0, boxDips - 1);
        renderBox();
      });
    });
  }

  function renderMenu(){
    if(!MENU) return;
    var ul = $('#menuList'); if(!ul) return;
    var l = lang();
    var list = MENU.pizzas.filter(function(p){
      if(activeFilter === 'best') return p.name === 'Classic Detroit' || p.name === 'Banda Detroit' || p.name === 'Big Mack' || p.name === 'Milly’s Pizza';
      if(activeFilter === 'hot') return p.heat >= 1;
      if(activeFilter === 'veg') return !p.meat;
      return true;
    });
    ul.innerHTML = list.map(function(p, idx){
      var tops = (p.toppings && p.toppings[l]) || (p.toppings && p.toppings.en) || [];
      return '<li class="m-item">'
        + '<button type="button" class="m-head" aria-expanded="false" aria-controls="mb-' + idx + '">'
        + '<div><span class="m-name">' + esc(p.name) + '</span><span class="m-sub">' + esc((p.desc && p.desc[l]) || '') + '</span></div>'
        + '<div class="m-right"><span class="m-price">' + p.price + ' zł</span><span aria-hidden="true">+</span></div>'
        + '</button>'
        + '<div class="m-body" id="mb-' + idx + '" hidden>'
        + '<p class="m-toppings"><strong>' + (l==='pl'?'Składniki: ':'Toppings: ') + '</strong>' + esc(Array.isArray(tops) ? tops.join(', ') : String(tops)) + '</p>'
        + '<button type="button" class="btn btn-red m-add" data-pizza="' + esc(p.name) + '">' + esc(T('fy.addBox', '+ Add to Box')) + '</button>'
        + '</div></li>';
    }).join('');

    $$('.m-head', ul).forEach(function(btn){
      btn.addEventListener('click', function(){
        var body = $('#' + btn.getAttribute('aria-controls'));
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        if(body) body.hidden = open;
      });
    });
    $$('.m-add', ul).forEach(function(btn){
      btn.addEventListener('click', function(){
        var nm = btn.dataset.pizza;
        boxCounts[nm] = (boxCounts[nm] || 0) + 1;
        renderBox();
        btn.textContent = T('fy.added', 'Added to Box ✓');
        setTimeout(function(){ btn.textContent = T('fy.addBox', '+ Add to Box'); }, 1000);
      });
    });

    var sUl = $('#saucesList');
    if(sUl && MENU.sauces){
      sUl.innerHTML = MENU.sauces.map(function(s){
        var nm = typeof s.name === 'string' ? s.name : (s.name[l] || s.name.en);
        var ds = typeof s.desc === 'string' ? s.desc : (s.desc[l] || s.desc.en);
        return '<li><strong>' + esc(nm) + '<b>' + s.price + ' zł</b></strong><span>' + esc(ds) + '</span></li>';
      }).join('');
    }
  }

  /* ---------- Mode Tabs, Cravings, Filters ---------- */
  $$('.mode-tab').forEach(function(tab){
    tab.addEventListener('click', function(){
      var m = tab.dataset.mode;
      $$('.mode-tab').forEach(function(t){
        var on = t.dataset.mode === m;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
      });
      if($('#panelPie')) $('#panelPie').hidden = m !== 'pie';
      if($('#panelBox')) $('#panelBox').hidden = m !== 'box';
    });
  });

  $$('.crave-pill').forEach(function(p){
    p.addEventListener('click', function(){
      activeCrave = p.dataset.crave;
      $$('.crave-pill').forEach(function(x){ x.classList.toggle('active', x === p); });
      renderCraving();
    });
  });

  $$('#partyPills .pill').forEach(function(p){
    p.addEventListener('click', function(){
      partySize = parseInt(p.dataset.people, 10) || 4;
      $$('#partyPills .pill').forEach(function(x){ x.classList.toggle('active', x === p); });
      seedBox();
    });
  });
  $$('#vibePills .pill').forEach(function(p){
    p.addEventListener('click', function(){
      boxVibe = p.dataset.vibe;
      $$('#vibePills .pill').forEach(function(x){ x.classList.toggle('active', x === p); });
      seedBox();
    });
  });

  $$('.filters button').forEach(function(b){
    b.addEventListener('click', function(){
      activeFilter = b.dataset.filter;
      $$('.filters button').forEach(function(x){ x.setAttribute('aria-selected', String(x === b)); });
      renderMenu();
    });
  });

  var copyBoxBtn = $('#copyBoxBtn');
  if(copyBoxBtn){
    copyBoxBtn.addEventListener('click', function(){
      var lines = ['Pizza Banda · Szeroka 121/122 (' + partySize + ' ppl):'];
      Object.keys(boxCounts).forEach(function(k){ if(boxCounts[k] > 0) lines.push('- ' + boxCounts[k] + 'x ' + k); });
      if(boxDips > 0) lines.push('- ' + boxDips + 'x House Dips (5 zł)');
      lines.push('Total: ' + ($('#sumTotal') ? $('#sumTotal').textContent : ''));
      if(navigator.clipboard) navigator.clipboard.writeText(lines.join('\n')).catch(function(){});
      var toast = $('#copyBoxToast');
      if(toast){ toast.textContent = T('box.copied', 'Order summary copied!'); setTimeout(function(){ toast.textContent = ''; }, 2400); }
    });
  }

  /* ---------- BANDA CLUB DIGITAL STAMP CARD ---------- */
  var stamps = 3;
  try {
    var sv = parseInt(localStorage.getItem('pb-stamps') || '3', 10);
    if(!isNaN(sv) && sv >= 0 && sv <= 8) stamps = sv;
  } catch(e){}
  var timerInt = null;

  function startRedeemTimer(){
    clearInterval(timerInt);
    var sec = 599;
    var code = 'BANDA-' + String(Math.floor(1000 + Math.random() * 9000));
    if($('#redeemCode')) $('#redeemCode').textContent = code;
    function tick(){
      var m = String(Math.floor(sec / 60)).padStart(2, '0');
      var s = String(sec % 60).padStart(2, '0');
      if($('#redeemTimer')) $('#redeemTimer').textContent = (lang()==='pl' ? 'Ważny ' : 'Valid ') + m + ':' + s + (lang()==='pl' ? ' · Pokaż przy ladzie na Szerokiej' : ' · Show at Szeroka counter');
      if(sec > 0) sec--;
    }
    tick();
    timerInt = setInterval(tick, 1000);
  }

  function renderStamps(){
    var grid = $('#stampGrid'), cnt = $('#stampCount'), rBox = $('#redeemBox');
    if(!grid) return;
    grid.innerHTML = '';
    for(var i = 1; i <= 8; i++){
      var on = i <= stamps;
      var slot = document.createElement('div');
      slot.className = 'sc-slot' + (on ? ' stamped' : '');
      slot.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4V4zm3 3v4h4V7H7zm6 0v4h4V7h-4zm-6 6v4h4v-4H7zm6 0v4h4v-4h-4z"/></svg><span>' + (on ? '★' : '#' + i) + '</span>';
      grid.appendChild(slot);
    }
    if(cnt) cnt.textContent = stamps + ' / 8';
    if(rBox){
      var unlocked = stamps >= 8;
      if(unlocked && rBox.hidden) startRedeemTimer();
      rBox.hidden = !unlocked;
    }
    try { localStorage.setItem('pb-stamps', String(stamps)); } catch(e){}
  }
  renderStamps();

  if($('#stampBtn')){
    $('#stampBtn').addEventListener('click', function(){
      if(stamps < 8){ stamps++; renderStamps(); }
    });
  }
  if($('#resetStampBtn')){
    $('#resetStampBtn').addEventListener('click', function(){
      stamps = 0; clearInterval(timerInt); renderStamps();
    });
  }

  /* ---------- Gallery & Lightbox ---------- */
  var GAL = [
    { src: 'assets/img/v3-hero-wide-1280.webp', cap: 'Detroit-style square pepperoni in blue-steel pan · Concept visual' },
    { src: 'assets/img/v3-frico-1200.webp', cap: 'Caramelized frico cheese crown & airy crumb · Concept visual' },
    { src: 'assets/img/v3-diner-1600.webp', cap: 'Szeroka 121/122 brick & navy diner mood · Concept visual' },
    { src: 'assets/img/pan-tray-1200.webp', cap: 'Straight out of the rectangular pan · Illustrative' },
    { src: 'assets/img/square-slices-1000.webp', cap: 'Square cuts built for sharing · Illustrative' },
    { src: 'assets/img/cheese-edge-1000.webp', cap: 'Golden blistered cheese border · Illustrative' }
  ];
  var gHost = $('#galleryGrid'), lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbIdx = 0;
  if(gHost){
    gHost.innerHTML = GAL.map(function(g, i){
      return '<button type="button" class="gal-card" data-idx="' + i + '"><img src="' + g.src + '" loading="lazy" alt="' + esc(g.cap) + '"></button>';
    }).join('');
    $$('.gal-card', gHost).forEach(function(c){
      c.addEventListener('click', function(){ openLb(parseInt(c.dataset.idx, 10)); });
    });
  }
  function openLb(i){
    lbIdx = (i + GAL.length) % GAL.length;
    if(lbImg) lbImg.src = GAL[lbIdx].src;
    if(lbCap) lbCap.textContent = GAL[lbIdx].cap;
    if(lb && lb.showModal && !lb.open) lb.showModal();
  }
  if(lb){
    $('.lb-close', lb).addEventListener('click', function(){ lb.close(); });
    $('.lb-prev', lb).addEventListener('click', function(){ openLb(lbIdx - 1); });
    $('.lb-next', lb).addEventListener('click', function(){ openLb(lbIdx + 1); });
  }

  /* ---------- Copy Address ---------- */
  var copyAddrBtn = $('#copyAddrBtn');
  if(copyAddrBtn){
    copyAddrBtn.addEventListener('click', function(){
      if(navigator.clipboard) navigator.clipboard.writeText('ul. Szeroka 121/122, 80-835 Gdańsk').catch(function(){});
      copyAddrBtn.textContent = T('visit.copied', 'Copied!');
      setTimeout(function(){ copyAddrBtn.textContent = T('visit.copy', 'Copy'); }, 1800);
    });
  }

  /* ---------- Lazy Google Map ---------- */
  var mapEl = $('#map');
  if(mapEl && 'IntersectionObserver' in window){
    var mio = new IntersectionObserver(function(es){
      if(es[0].isIntersecting){
        mapEl.innerHTML = '<iframe title="Pizza Banda Szeroka 121/122 Gdańsk" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + mapEl.dataset.src + '"></iframe>';
        mio.disconnect();
      }
    }, { rootMargin: '200px' });
    mio.observe(mapEl);
  }

  /* ---------- Load Menu JSON ---------- */
  fetch('data/menu.json').then(function(r){ return r.json(); }).then(function(d){
    MENU = d;
    renderCraving();
    seedBox();
    renderMenu();
  }).catch(function(err){ console.error('Menu load error:', err); });

  /* ---------- Re-render on Language Switch ---------- */
  window.addEventListener('pb:lang', function(){
    updateOpenStatus();
    splitManifesto();
    renderCraving();
    renderBox();
    renderMenu();
  });
})();
