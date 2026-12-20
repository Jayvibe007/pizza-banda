/* EN/PL instant bilingual toggle */
(function(){
  var PL = {
    "nav.finder":"Wybierz & Box",
    "nav.menu":"Menu",
    "nav.club":"Banda Club",
    "nav.room":"Lokal",
    "nav.visit":"Dojazd",
    "nav.finderShort":"Box / Pizza",
    "nav.clubShort":"Klub",
    "cta.order":"Zamów",
    "cta.buildBox":"Złóż Box",
    "cta.call":"Zadzwoń",
    "cta.directions":"Dojazd",
    "hero.badge":"JEDYNA TAKA PIZZA DETROIT W TRÓJMIEŚCIE",
    "hero.eyebrow":"ul. Szeroka 121/122 · Stare Miasto Gdańsk",
    "hero.l1":"Kwadratowa.",
    "hero.l2":"Chrupiąca.",
    "hero.l3":"Głośna.",
    "hero.lede":"Pieczona w stalowych blaszkach, aż ser zamieni się w ciemną, koronkową, chrupiącą koronę frico. Puszysty środek, sos pomidorowy na wierzchu i 10 domowych dipów — w samym sercu Starego Miasta.",
    "hero.ctaBox":"Wybierz pizzę lub złóż Box",
    "hero.ctaPickup":"Zadzwoń po odbiór",
    "hero.ctaClub":"Karta Banda Club",
    "hero.tGoogle":"Google · 324 opinie",
    "hero.tTroj":"Trojmiasto.pl",
    "hero.tPan":"4 chrupiące rogi w blaszce",
    "hero.tHours":"Codziennie na Szerokiej",
    "hero.hours":"Codziennie 12:00–22:00",
    "hero.hoursShort":"Codziennie 12:00–22:00",
    "open.now":"OTWARTE · DO 22:00",
    "open.closed":"OTWIERAMY O 12:00",
    "man.kicker":"Czym jest styl Detroit?",
    "man.text":"Jedna stalowa blaszka. Ser dociśnięty aż do ścianek, aż zamieni się w ciemną, chrupiącą, złotą ramkę frico. Puszysty, lekki środek. Sos pomidorowy na wierzchu, żeby spód został chrupiący. Krojona w kwadraty, żeby każdy dostał róg. No, prawie każdy.",
    "an.s1h":"Stalowa blaszka",
    "an.s1p":"Pieczemy w prostokątnej blaszce 25 × 20 cm, dlatego każda pizza daje cztery chrupiące rogi. Ciasto rośnie w blaszce w lekką, puszystą płytę z chrupiącym spodem.",
    "an.s2h":"Korona frico",
    "an.s2p":"Ser sięga aż do gorących ścianek i karmelizuje się w ciemną, koronkową ramkę. O ten kawałek zawsze toczy się walka.",
    "an.s3h":"Sos na wierzchu i dipy",
    "an.s3p":"Pomidory idą na wierzch, nigdy pod spód, więc spód zostaje chrupiący. Potem maczaj każdy róg w Hot Honey, Blue Cheese, Sweet Home Alabama albo siedmiu innych dipach po 5 zł.",
    "fy.kicker":"Interaktywny doradca zamówienia",
    "fy.h2":"Znajdź swoją pizzę. Albo złóż Box.",
    "fy.sub":"Kliknij, na co masz ochotę, albo dobierz zestaw kwadratowych pizz dla ekipy z podziałem na osobę.",
    "fy.tabPie":"Znajdź swoją pizzę",
    "fy.tabBox":"Złóż Box dla ekipy",
    "crave.pep":"Chrupiące Pepperoni",
    "crave.veg":"Bez mięsa / Vege",
    "crave.hot":"Ostre i konkretne",
    "crave.cheese":"Maksimum sera",
    "crave.sweet":"Słodko i dymnie",
    "crave.wild":"Szalone hity",
    "fy.order":"Zamów na Pyszne.pl ↗",
    "fy.addBox":"+ Dodaj do Boxa",
    "fy.added":"Dodano do Boxa ✓",
    "fy.bestDip":"Polecany dip (5 zł):",
    "box.sizeLabel":"Dla ilu osób?",
    "box.vibeLabel":"Klimat stołu",
    "box.vCrowd":"Pewniaki dla wszystkich",
    "box.vMixed":"Pół mięsne / pół vege",
    "box.vHeat":"Dla fanów ostrości",
    "box.vVeg":"100% Vege",
    "box.sumKicker":"Twój Kwadratowy Box",
    "box.total":"Szacowana suma",
    "box.perPerson":"Na osobę",
    "box.corners":"Chrupiących rogów",
    "box.note":"Wyliczone według publicznych cen Pyszne.pl (pizze 46–59 zł, dipy 5 zł). Zadzwoń bezpośrednio po gorący odbiór na Szerokiej.",
    "box.callBtn":"Zadzwoń po odbiór · +48 729 776 193",
    "box.copyBtn":"Skopiuj listę zamówienia",
    "box.copied":"Skopiowano listę zamówienia!",
    "menu.kicker":"Tablica · Blaszki Detroit 25 × 20 cm",
    "menu.h2":"Menu.",
    "f.all":"Wszystkie (14)",
    "f.best":"Bestsellery",
    "f.hot":"Ostre",
    "f.veg":"Bez mięsa",
    "menu.tip":"Kliknij pizzę, żeby zobaczyć składniki, albo + Box, żeby dodać ją do zestawu.",
    "menu.dipsH":"Dziesięć domowych dipów · 5 zł",
    "menu.dipsP":"Maczaj brzegi, maczaj rogi, maczaj wszystko.",
    "menu.morep":"Na miejscu przy Szerokiej czekają też sałatki, lemoniady, koktajle i piwo.",
    "menu.source":"Ceny według publicznej oferty <a href=\"https://www.pyszne.pl/menu/pizza-banda-gdansk\" target=\"_blank\" rel=\"noopener\">Pyszne.pl</a> i <a href=\"https://glovoapp.com/en/pl/trojmiasto/stores/pizza-banda-detroit-classic-style-pizza-gdn\" target=\"_blank\" rel=\"noopener\">Glovo</a> (grudzień 2026); karta lokalna i napoje potwierdzane przy starcie.",
    "club.badge":"BANDA CLUB · KARTA PIECZĄTKOWA BEZ APLIKACJI",
    "club.h2":"Skanuj. Zbieraj. Jedz darmowe rogi.",
    "club.lede":"Bez instalowania aplikacji, bez papierowych kartek i bez miesięcznych abonamentów. Goście skanują kod QR przy ladzie na Szerokiej, zbierają 8 pieczątek w telefonie i odbierają nagrodę jednorazowym kodem.",
    "club.p1":"Działa na iPhone i Android w 2 sekundy — zero barier z App Store.",
    "club.p2":"Zamienia klientów z aplikacji dostawczych w stałych gości na miejscu.",
    "club.p3":"100% własny system bez abonamentu — przykładowa zasada nagrody do ustawienia na start.",
    "club.revText":"Smakowały chrupiące rogi na Szerokiej? Szczera opinia pomaga lokalnym miejscom.",
    "club.revBtn":"Zostaw opinię w Google",
    "club.cardTitle":"KARTA BANDA CLUB",
    "club.ruleTag":"PRZYKŁADOWA ZASADA · DO USTAWIENIA NA START",
    "club.ruleDesc":"Zbierz 8 kwadratowych pieczątek → odbierz darmowy kawałek lub zestaw dipów przy 9. wizycie.",
    "club.redeemLbl":"JEDNORAZOWY KOD DLA OBSŁUGI",
    "club.stampBtn":"Przybij pieczątkę (+1)",
    "club.resetBtn":"Resetuj demo",
    "room.kicker":"Szeroka 121/122 · Stare Miasto Gdańsk",
    "room.h2":"Czerwona cegła.<br>Stalowe blaszki.<br>Klimat amerykańskiego dinera.",
    "room.p1":"Gdańska cegła spotyka granatowe loże, czerwone akcenty i ogródek na ciepłe wieczory na Starym Mieście. Siadajcie razem, zamówcie dwie prostokątne blaszki i podajcie dipy.",
    "room.p2":"Pizza Banda wystartowała 25 lutego 2025 na ul. Cedrowej, a w 2026 roku przeniosła się w serce Starego Miasta na ul. Szeroką. Zespół szkolił się w USA, a pizza Milly's nawiązuje do lokalu z Chicago.",
    "room.src":"Wnętrze i przeprowadzka opisane przez <a href=\"https://www.trojmiasto.pl/kulinaria/Nowe-lokale-kuchnia-kaszubska-pizza-kawa-i-kolacze-n225792.html\" target=\"_blank\" rel=\"noopener\">Trojmiasto.pl</a> (wrzesień 2026). Zdjęcia koncepcyjne gotowe do podmiany po sesji w lokalu.",
    "gal.h2":"Kwadrat to nowe koło.",
    "gal.note":"Edytorialowe zdjęcia koncepcyjne — gotowe do podmiany własną sesją z ul. Szerokiej przy starcie.",
    "rev.kicker":"Zweryfikowane oceny publiczne",
    "rev.reviews":"opinii",
    "rev.ratings":"ocen",
    "rev.viaRG":"wg Restaurant Guru, paź 2026",
    "rev.viaTM":"Trójmiejski przewodnik",
    "rev.viaOrly":"Zbiorczy wynik ocen",
    "ord.kicker":"Prosto ze stalowej blaszki",
    "ord.h2":"Odbierz bezpośrednio. Lub zamów z dostawą.",
    "ord.sub":"Jesteś na Starym Mieście? Zadzwoń po gorący odbiór na Szerokiej bez prowizji aplikacji — albo zamów dowóz w całym Gdańsku.",
    "ord.bestTag":"NAJŚWIEŻSZE · BEZ PROWIZJI APLIKACJI",
    "ord.directH":"Odbiór osobisty i stolik",
    "ord.directP":"Zadzwoń wcześniej, wpadnij na ul. Szeroką 121/122 i odbierz pizzę prosto z pieca.",
    "ord.callNow":"Zadzwoń +48 729 776 193",
    "ord.delivTag":"DOSTAWA W GDAŃSKU",
    "ord.appsH":"Platformy dostawcze",
    "ord.appsP":"Zostajesz w domu? Zamów Pizza Banda w ulubionej aplikacji.",
    "visit.kicker":"Znajdź nas na Starym Mieście",
    "visit.h2":"Szeroka 121/122.",
    "visit.addr":"Adres",
    "visit.copy":"Kopiuj",
    "visit.copied":"Skopiowano!",
    "visit.hours":"Godziny",
    "visit.phone":"Telefon",
    "visit.social":"Social media",
    "visit.gmaps":"Otwórz w Google Maps",
    "visit.mapLoading":"Ładowanie mapy…",
    "foot.tag":"Pizza w stylu Detroit · ul. Szeroka 121/122 · Stare Miasto Gdańsk",
    "foot.fine":"Flagowy projekt strony dla Pizza Banda Gdańsk. Dane zweryfikowane z publicznych źródeł (grudzień 2026); wizualizacje koncepcyjne i zasady Banda Club w pełni konfigurowalne przy wdrożeniu. Pełna lista źródeł w SOURCES.md."
  };

  var EN = {}, cur = 'en';
  function capture(){
    document.querySelectorAll('[data-i18n]').forEach(function(el){ EN[el.dataset.i18n] = el.textContent; });
    document.querySelectorAll('[data-i18n-html]').forEach(function(el){ EN[el.dataset.i18nHtml] = el.innerHTML; });
  }
  function apply(l){
    cur = l === 'pl' ? 'pl' : 'en';
    document.documentElement.lang = cur;
    var dict = cur === 'pl' ? PL : EN;
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k = el.dataset.i18n;
      if(dict[k] != null) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function(el){
      var k = el.dataset.i18nHtml;
      if(dict[k] != null) el.innerHTML = dict[k];
    });
    document.querySelectorAll('.lang button').forEach(function(b){
      b.setAttribute('aria-pressed', String(b.dataset.lang === cur));
    });
    try { localStorage.setItem('pb-lang', cur); } catch(e){}
    window.dispatchEvent(new CustomEvent('pb:lang', { detail: cur }));
  }
  window.PB = {
    lang: function(){ return cur; },
    t: function(k, fallback){
      if(cur === 'pl' && PL[k] != null) return PL[k];
      if(EN[k] != null) return EN[k];
      return fallback != null ? fallback : k;
    },
    setLang: apply
  };
  document.addEventListener('DOMContentLoaded', function(){
    capture();
    document.querySelectorAll('.lang button').forEach(function(b){
      b.addEventListener('click', function(){ apply(b.dataset.lang); });
    });
    var q = new URLSearchParams(location.search).get('lang');
    var saved = null;
    try { saved = localStorage.getItem('pb-lang'); } catch(e){}
    if(q === 'pl' || q === 'en') apply(q);
    else if(saved === 'pl') apply('pl');
  });
})();
