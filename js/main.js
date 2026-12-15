(function(){
  'use strict';
  var $ = function(s,c){return (c||document).querySelector(s);};
  var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
  var lang = function(){ return (window.PB && window.PB.lang && window.PB.lang()) || 'en'; };

  /* ---------- Menu ---------- */
  var menu = null;
  var TAGS = { best:['tag.best','Bestseller','tag-y'], hot:['tag.hot','Spicy','tag-hot'], veg:['tag.veg','No meat','tag-veg'] };
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function renderMenu(){
    if(!menu) return;
    var L = lang();
    $('#sizeNote').textContent = menu.sizeNote[L];
    $('#pizzaList').innerHTML = menu.pizzas.map(function(p,i){
      var tags = (p.tags||[]).map(function(t){ var T=TAGS[t]; return '<span class="tag '+T[2]+'">'+esc(L==='pl'?window.PB.t(T[0])||T[1]:T[1])+'</span>'; }).join(' ');
      return '<li class="item"><span class="idx">'+String(i+1).padStart(2,'0')+'</span><div class="item-main"><div class="item-head"><h3>'+esc(p.name)+'</h3>'+tags+'<span class="leader"></span><span class="price">'+p.price+' '+menu.currency+'</span></div><p>'+esc(p.desc[L])+'</p></div></li>';
    }).join('');
    $('#sauceList').innerHTML = menu.sauces.map(function(s){
      return '<li class="item item-sm"><div class="item-main"><div class="item-head"><h3>'+esc(s.name[L])+'</h3><span class="leader"></span><span class="price">'+s.price+' '+menu.currency+'</span></div><p>'+esc(s.desc[L])+'</p></div></li>';
    }).join('');
  }
  fetch('data/menu.json').then(function(r){return r.json();}).then(function(j){ menu=j; renderMenu(); }).catch(function(){ var n=$('#pizzaList'); if(n) n.innerHTML='<li class="item"><div class="item-main"><p>Menu unavailable right now. Please check Pyszne.pl or call us.</p></div></li>'; });
  document.addEventListener('langchange', renderMenu);

  /* ---------- Tabs ---------- */
  var tabs = $$('[role=tab]');
  function selectTab(t){
    tabs.forEach(function(x){ var on = x===t; x.setAttribute('aria-selected', on); x.tabIndex = on?0:-1; $('#'+x.getAttribute('aria-controls')).hidden = !on; });
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click', function(){ selectTab(t); });
    t.addEventListener('keydown', function(e){
      var n = e.key==='ArrowRight' ? (i+1)%tabs.length : e.key==='ArrowLeft' ? (i+tabs.length-1)%tabs.length : -1;
      if(n>=0){ e.preventDefault(); tabs[n].focus(); selectTab(tabs[n]); }
    });
  });

  /* ---------- Gallery + lightbox ---------- */
  var photos = [
    {src:'assets/img/pepperoni-closeup.webp', w:1100,h:1467, alt:'Close-up of a cheesy pepperoni pizza', by:'Foad Roshan', url:'https://unsplash.com/photos/a-close-up-shows-a-delicious-cheesy-pepperoni-pizza-0ixZx7iwgyc', cls:'tall'},
    {src:'assets/img/rectangular-pizzas.webp', w:1400,h:1050, alt:'Rectangular pizzas with various toppings', by:'Christopher Stites', url:'https://unsplash.com/photos/rechteckige-pizzen-mit-verschiedenen-belagen-darunter-kase-und-oliven-fAqPld8p0R8', cls:'wide'},
    {src:'assets/img/cheese-pull.webp', w:1000,h:1500, alt:'A slice of pizza being pulled with a string of cheese', by:'Wasim A. Elburawi', url:'https://unsplash.com/photos/a-slice-of-pizza-being-pulled-with-cheese-qejZbFkU8n4', cls:'tall'},
    {src:'assets/img/square-pizza-tray.webp', w:1300,h:1300, alt:'A square pizza with tomatoes and cheese on a wooden tray', by:'Abhishek Hajare', url:'https://unsplash.com/photos/a-square-pizza-with-tomatoes-and-cheese-on-a-wooden-tray-0UcHlaN-hgQ', cls:''},
    {src:'assets/img/lemonade.webp', w:1100,h:733, alt:'A tall glass of lemonade with fruit', by:'Ike Ellyana', url:'https://unsplash.com/photos/a-tall-glass-of-lemonade-with-fruit-garnish-Foc83_TsoJk', cls:''},
    {src:'assets/img/pizza-oven.webp', w:1400,h:933, alt:'A chef working at a pizza oven in a restaurant kitchen', by:'Adhitya Sibikumar', url:'https://unsplash.com/photos/chef-working-at-a-pizza-oven-in-a-restaurant-kitchen-n0YLKNwgbpI', cls:'full'}
  ];
  var grid = $('#galleryGrid');
  grid.innerHTML = photos.map(function(p,i){
    return '<button type="button" class="g-item '+p.cls+'" data-i="'+i+'" aria-label="Open photo: '+esc(p.alt)+'"><img src="'+p.src+'" width="'+p.w+'" height="'+p.h+'" alt="'+esc(p.alt)+'" loading="lazy"><span class="g-credit">'+esc(p.by)+' / Unsplash</span></button>';
  }).join('');
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), cur = 0;
  function show(i){
    cur = (i+photos.length)%photos.length; var p = photos[cur];
    lbImg.src = p.src; lbImg.alt = p.alt;
    lbCap.innerHTML = esc(p.alt)+' · <a href="'+p.url+'" target="_blank" rel="noopener">'+esc(p.by)+' on Unsplash</a>';
  }
  function openLb(i){ show(i); if(lb.showModal) lb.showModal(); else lb.setAttribute('open',''); }
  grid.addEventListener('click', function(e){ var b = e.target.closest('.g-item'); if(b) openLb(+b.dataset.i); });
  $('.lb-close').addEventListener('click', function(){ lb.close(); });
  $('.lb-prev').addEventListener('click', function(){ show(cur-1); });
  $('.lb-next').addEventListener('click', function(){ show(cur+1); });
  lb.addEventListener('click', function(e){ if(e.target===lb) lb.close(); });
  lb.addEventListener('keydown', function(e){ if(e.key==='ArrowLeft') show(cur-1); if(e.key==='ArrowRight') show(cur+1); });
  var sx=0; lb.addEventListener('touchstart', function(e){ sx=e.touches[0].clientX; }, {passive:true});
  lb.addEventListener('touchend', function(e){ var dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>50) show(cur+(dx<0?1:-1)); });

  /* ---------- Burger + header ---------- */
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function(){ var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  $$('#nav a').forEach(function(a){ a.addEventListener('click', function(){ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }); });
  var hdr = $('.site-header');
  function onScroll(){ hdr.classList.toggle('scrolled', window.scrollY>10); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
})();
