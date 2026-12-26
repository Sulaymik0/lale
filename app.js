(() => {
  const SHOP = window.SHOP, ITEMS = window.PRODUCTS, SEAL = window.SEAL;
  // кольца из каталога, на камне которых можно вырезать имя
  const SEALS = SEAL.rings.map(r => { const p = ITEMS.find(i => i.id === r.id); return p && { ...p, seal: r, id: 'imya-' + r.id, name: `${p.name}, с именем`, price: p.price + SEAL.add, img: `images/imya-${r.id}.webp`, sizes: SEAL.sizes }; }).filter(Boolean);
  const markOf = c => `${byId(c.id).seal ? 'имя на камне' : 'гравировка'} «${c.engraving}»`;
  // добавки: гравировка (у перстня с именем она уже в цене) и подарочная коробка
  const engraveCost = c => c.engraving && !byId(c.id).seal ? SHOP.engravingPrice : 0;
  const unitPrice = c => byId(c.id).price + engraveCost(c) + (c.box ? SHOP.boxPrice : 0);
  const linePrice = c => unitPrice(c) * c.qty;
  const plus = n => n ? ` (+${rub(n)})` : '';
  const extras = c => [c.engraving && markOf(c) + plus(engraveCost(c)), c.box && 'подарочная коробка' + plus(SHOP.boxPrice)].filter(Boolean);
  const $ = id => document.getElementById(id);
  const byId = id => ITEMS.find(p => p.id === id) || SEALS.find(p => p.id === id);
  const rub = n => new Intl.NumberFormat('ru-RU').format(n) + '\u00a0₽';
  const num = n => String(n).replace('.', ',');
  const NO_ENGRAVING = ['noch', 'sinyaya', 'kosa', 'dorozhka', 'nezhnost', 'kovka', 'tochka'];
  const isSample = p => !!p.photo && !p.own;
  const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? b : c;

  // создать элемент: el('p', {className: 'x'}, 'текст', узел)
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const tile = (p, alt, lazy) => el('span', { className: 'tile' + (p.gender === 'women' ? ' w' : '') + (p.photo ? ' photo' : '') },
    el('img', { loading: lazy ? 'lazy' : 'eager', width: 900, height: 900, alt, src: p.img }));

  /* ---------- анимации ---------- */
  // calm: в системе включено «уменьшить движение», тогда ничего не двигаем
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SOFT = 'cubic-bezier(.2, .7, .2, 1)';
  // выполнить один раз, когда элемент появится на экране
  const whenSeen = (e, f, threshold = 0) => { if (calm) return; const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { o.disconnect(); f(); } }, { threshold }); o.observe(e); };
  // плавное появление, соседи по ряду чуть позже друг друга
  const reveal = list => [...list].forEach((e, i) => whenSeen(e, () => e.animate([{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }], { duration: 650, delay: i % 4 * 80, easing: SOFT, fill: 'backwards' })));
  // свет, который скользит по перстню на первом экране
  function startLight() {
    const hero = $('light').parentElement, box = $('light');
    const put = (x, y) => { box.style.setProperty('--x', x + 'px'); box.style.setProperty('--y', y + 'px'); };
    if (calm) return;
    const w = hero.offsetWidth, h = hero.offsetHeight, wide = w > 900;
    let own = false;
    const t0 = performance.now() + 700, T = 2600;
    const sweep = t => { if (own) return; const q = Math.min(1, Math.max(0, (t - t0) / T)), k = q * q * (3 - 2 * q);
      put(w * (wide ? .4 : 0) + w * (wide ? .42 : .75) * k, h * (wide ? .8 : .42) - h * (wide ? .42 : .24) * k); if (q < 1) requestAnimationFrame(sweep); };
    requestAnimationFrame(sweep);
    hero.addEventListener('pointermove', e => { own = true; const r = hero.getBoundingClientRect(); put(e.clientX - r.left, e.clientY - r.top); });
  }

  // у письменного шрифта цитаты широкие пробелы: сужаем их, только когда он загрузился, иначе слова слипнутся
  const tight = () => { if (document.fonts && [...document.fonts].some(f => /Marck/.test(f.family) && f.status === 'loaded')) document.documentElement.classList.add('marck'); };
  document.fonts?.addEventListener('loadingdone', tight); tight();

  /* ---------- общие надписи ---------- */
  document.querySelectorAll('[data-shop-name]').forEach(e => { e.textContent = SHOP.name; });
  document.title = $('grid') ? 'Каталог колец | ' + SHOP.name : SHOP.name + ': кольца в османском стиле';
  $('year').textContent = new Date().getFullYear();
  $('sampleNote').hidden = !ITEMS.some(isSample);
  const digits = s => String(s || '').replace(/\D/g, '');
  const wa = digits(SHOP.whatsapp), tg = String(SHOP.telegram || '').replace(/^@/, '');
  const contact = (text, href) => $('contacts').append(el('a', { href }, text));
  if (SHOP.phone) contact(SHOP.phone, 'tel:+' + digits(SHOP.phone));
  if (SHOP.email) contact(SHOP.email, 'mailto:' + SHOP.email);
  if (wa) contact('WhatsApp', 'https://wa.me/' + wa);
  if (tg) contact('Написать в Telegram', 'https://t.me/' + tg);
  if (tg && $('ask')) { $('askTg').href = 'https://t.me/' + tg; $('ask').hidden = false; }

  const card = p => el('li', {}, el('button', { className: 'card', type: 'button', onclick: () => openProduct(p) },
    tile(p, '', true), el('b', {}, p.name), el('span', { className: 'price' }, rub(p.price))));

  /* ---------- лента популярных колец ---------- */
  // Лента медленно плывёт сама и не кончается: кольцо, уехавшее влево, встаёт в конец ряда.
  const SPEED = 32;  // скорость, пикселей в секунду
  const SPARE = 3;   // сколько колец всегда спрятано слева, чтобы ленту можно было листать назад
  function startStrip(box) {
    const n = box.children.length;
    if (n < SPARE + 6) { reveal(box.children); return; }
    const step = () => box.children[1].offsetLeft - box.children[0].offsetLeft;
    const inUse = () => document.querySelector('dialog[open]') || box.querySelector(':focus-visible');
    let pos = 0, mine = -1, touch = false, seen = false, wait = 0, was = performance.now();
    const put = x => { pos = x; box.scrollLeft = x; mine = box.scrollLeft; };
    function wrap() {
      const w = step();
      let x = pos;
      while (x >= (SPARE + 1) * w) { box.append(box.firstElementChild); x -= w; }
      while (x < SPARE * w - 1) { box.prepend(box.lastElementChild); x += w; }
      if (x !== pos) put(x);
    }
    function frame(t) {
      requestAnimationFrame(frame);
      const dt = Math.min(50, t - was) / 1000; was = t;
      if (seen && !touch && t > wait && !inUse()) { put(pos + SPEED * dt); wrap(); }
    }
    put(0); wrap();
    reveal([...box.children].slice(SPARE, SPARE + 4));
    if (!calm) requestAnimationFrame(frame);
    new IntersectionObserver(([x]) => { seen = x.isIntersecting; }).observe(box);
    box.addEventListener('touchstart', () => { touch = true; }, { passive: true });
    for (const k of ['touchend', 'touchcancel']) box.addEventListener(k, () => { touch = false; wait = performance.now() + 900; });
    let idle; // листали пальцем или колесом: ждём, пока лента остановится, и плывём дальше с этого места
    box.addEventListener('scroll', () => {
      if (Math.abs(box.scrollLeft - mine) < 1.5) return;
      pos = mine = box.scrollLeft; wait = performance.now() + 900;
      clearTimeout(idle); idle = setTimeout(() => { if (!touch && !box.querySelector(':focus-visible')) wrap(); }, 200);
    }, { passive: true });
    addEventListener('resize', () => put(SPARE * step()));
  }

  /* ---------- главная: популярные кольца ---------- */
  function startHome() {
    const list = SHOP.popular.map(byId).filter(Boolean);
    $('popGrid').replaceChildren(...list.map(card));
    startStrip($('popGrid'));
    reveal(document.querySelectorAll('.pop-head, #sealForm, .dial-head, .dial-steps, .way li, .faq details'));
    startLight();
  }

  /* ---------- главная: перстень с именем ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const svg = (tag, attrs, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.append(...kids); return e; };
  // имя и веточки на камне: светлый или тёмный край со сдвигом даёт вид вырезанных букв
  function drawMark(text, { x, y, turn, width, ink, edge }) {
    const art = (dx, dy, color, opacity) => svg('g', { transform: `translate(${x + dx} ${y + dy}) rotate(${turn})`, style: `color:${color}`, fill: color, opacity },
      svg('use', { href: '#sprig', transform: 'translate(0 -72) scale(.62)' }),
      svg('use', { href: '#sprig', transform: 'translate(0 72) scale(.62 -.62)' }),
      svg('text', { 'text-anchor': 'middle', 'font-size': 100, class: 'mark' }, text));
    $('sStone').replaceChildren(art(1.5, 2.5, edge, .75), art(0, 0, ink, .93));
    $('sStone').querySelectorAll('text').forEach(t => t.setAttribute('transform', `scale(${Math.min(1, width / (t.getBBox().width || 1))}) translate(0 31)`));
  }
  // имя вырезается слева направо, по краю бежит искра
  function carve({ x, y, turn, width }) {
    if (calm) return;
    const half = Math.max(width, 190) / 2 + 12, a = turn * Math.PI / 180, dx = half * Math.cos(a), dy = half * Math.sin(a);
    const pc = v => v / 10 + '%', o = { duration: 1300, easing: 'linear' };
    $('sStone').animate([{ clipPath: `inset(0 ${pc(1000 - x + dx)} 0 0)` }, { clipPath: `inset(0 ${pc(1000 - x - dx)} 0 0)` }], o);
    $('spark').animate([{ left: pc(x - dx), top: pc(y - dy), opacity: 0 }, { opacity: 1, offset: .06 }, { opacity: 1, offset: .92 }, { left: pc(x + dx), top: pc(y + dy), opacity: 0 }], o);
  }
  function startSeal() {
    $('sStones').append(...SEALS.map((p, i) => { return el('label', {}, el('input', { type: 'radio', name: 'sStone', value: p.id, checked: !i, onchange: change }), el('span', {}, el('b', {}, p.stone))); }));
    $('sSize').append(el('option', { value: '' }, 'Выберите'), ...SEAL.sizes.map(s => el('option', { value: s }, num(s))));
    if (SEAL.sizes.includes(mySize())) $('sSize').value = mySize();
    const item = () => byId(picked('sStone'));
    function show() {
      const p = item(), text = $('sName').value.trim() || $('sName').placeholder;
      $('sRing').src = p.img; $('sPrice').textContent = rub(p.price);
      drawMark(text, p.seal);
    }
    function change() {
      show();
      if (!calm) $('sRing').animate([{ opacity: .15, transform: 'scale(1.06)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: SOFT });
      carve(item().seal);
    }
    whenSeen($('sRing'), () => carve(item().seal), .5);
    $('sName').placeholder = SHOP.name;
    $('sName').oninput = () => { $('sNameErr').textContent = ''; $('sName').removeAttribute('aria-invalid'); show(); };
    $('sSize').onchange = () => { $('sSize').removeAttribute('aria-invalid'); $('sSizeErr').textContent = ''; };
    $('sealForm').onsubmit = e => {
      e.preventDefault();
      const name = $('sName').value.trim(), size = Number($('sSize').value);
      if (!name) { $('sNameErr').textContent = 'Напишите имя, которое вырезать на камне'; $('sName').setAttribute('aria-invalid', 'true'); return $('sName').focus(); }
      if (!size) { $('sSizeErr').textContent = 'Выберите размер'; $('sSize').setAttribute('aria-invalid', 'true'); return $('sSize').focus(); }
      addToCart({ id: item().id, size, engraving: name, box: false, qty: 1 });
    };
    show(); document.fonts?.load('600 130px "Lora"', 'Лале').then(show, () => {});
    document.fonts?.addEventListener('loadingdone', show); // шрифт догрузился позже: подгоняем имя заново
  }

  /* ---------- страница каталога ---------- */
  function startCatalog() {
    let gender = 'all';
    const segs = [...document.querySelectorAll('[data-g]')];
    function draw() {
      const t = $('fType').value, m = $('fMetal').value, s = $('fSort').value;
      const list = ITEMS.filter(p => (gender === 'all' || p.gender === gender) && (t === 'all' || p.type === t) && (m === 'all' || p.metal === m));
      if (s !== 'default') list.sort((a, b) => s === 'asc' ? a.price - b.price : b.price - a.price);
      segs.forEach(b => b.setAttribute('aria-pressed', b.dataset.g === gender));
      $('found').textContent = list.length ? `${list.length} ${plural(list.length, 'кольцо', 'кольца', 'колец')}` : '';
      $('none').hidden = list.length > 0;
      const on = [t, m].filter(v => v !== 'all').length;
      $('more').textContent = on ? `Фильтры: ${on}` : 'Фильтры';
      const split = gender === 'all' && s === 'default';
      $('grid').replaceChildren(...list.flatMap((p, i) => [split && p.gender !== list[i - 1]?.gender ? el('li', { className: 'group' }, el('h3', {}, p.gender === 'women' ? 'Женские' : 'Мужские')) : null, card(p)]).filter(Boolean));
      fitRows();
      reveal($('grid').querySelectorAll('li:not(.group)'));
    }
    // берём столько колец в ряд, чтобы последний ряд у женских и у мужских был полным или почти полным
    function fitRows() {
      const w = innerWidth, wall = $('grid').classList.contains('wall'), sizes = [0];
      for (const li of $('grid').children) if (!li.classList.contains('group')) sizes[sizes.length - 1]++; else if (!wall) sizes.push(0);
      const most = Math.max(...sizes);
      const [min, best, max] = wall ? (w <= 760 ? [2, 3, 3] : w <= 1080 ? [3, 4, 6] : [4, 6, 7]) : w <= 760 ? [2, 2, 2] : w <= 1080 ? [2, 3, 4] : [3, 4, 5];
      const empty = c => sizes.reduce((sum, n) => sum + (c - n % c) % c, 0), far = c => Math.abs(c - best);
      let c = most;
      if (most > max) { c = best; for (let k = min; k <= max; k++) if (empty(k) < empty(c) || (empty(k) === empty(c) && far(k) <= far(c))) c = k; }
      $('grid').style.setProperty('--c', Math.max(wall ? 1 : 2, c));
    }
    addEventListener('resize', fitRows);
    // вид каталога: рядами или стеной (ссылка katalog.html#stena сразу открывает стену)
    const views = [...document.querySelectorAll('[data-view]')];
    function setView(v) {
      $('grid').classList.toggle('wall', v === 'wall');
      fitRows();
      views.forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v));
    }
    views.forEach(b => { b.onclick = () => setView(b.dataset.view); });
    const setGender = g => { gender = g; draw(); };
    segs.forEach(b => { b.onclick = () => setGender(b.dataset.g); });
    ['fType', 'fMetal', 'fSort'].forEach(id => { $(id).onchange = draw; });
    $('reset').onclick = () => { $('fType').value = $('fMetal').value = 'all'; setGender('all'); };

    // katalog.html?dlya=women или ?dlya=men сразу показывает нужные кольца
    const g = new URLSearchParams(location.search).get('dlya');
    setGender(g === 'women' || g === 'men' ? g : 'all');
    if (location.hash === '#stena') setView('wall');
  }

  /* ---------- размер ---------- */
  function sizer(input, out) {
    if (!$(input)) return;
    const calc = () => {
      const v = $(input).value.trim(), mm = parseFloat(v.replace(',', '.'));
      if (!v) return $(out).replaceChildren();
      if (!(mm >= 44 && mm <= 73)) return $(out).replaceChildren('Введите длину от 44 до 73 мм');
      $(out).replaceChildren('Ваш размер', el('strong', {}, num(Math.ceil(mm / Math.PI * 2 - 0.02) / 2)));
    };
    $(input).oninput = calc; calc();
  }
  sizer('mm2', 'sizeOut2');
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* хранилище недоступно */ } } };
  const mySize = () => Number(store.get('rings-size')) || 0;

  /* ---------- главная: кольцо на экране ---------- */
  function startDial() {
    const COIN = 22, MIN = 14, MAX = 23;            // 10 рублей: 22 мм в диаметре
    let way = 'ring', size = 17, known = false;     // known: размер уже измерен, а не стоит по умолчанию
    const saved = store.get('rings-scale');         // сколько точек экрана в миллиметре; при другом масштабе страницы настраиваем заново
    let ready = !!saved && saved.dpr === devicePixelRatio && saved.k >= 2.6 && saved.k <= 8;
    let k = ready ? saved.k : matchMedia('(pointer: coarse)').matches || innerWidth < 600 ? 6.2 : 3.78;
    $('coin').value = k;
    const angle = s => (s - MIN) / (MAX - MIN) * 270 - 135;
    const marks = [];
    for (let s = MIN; s <= MAX; s += .5) {
      const whole = s % 1 === 0;
      const g = svg('g', { transform: `rotate(${angle(s)} 200 200)` }, svg('line', { x1: 200, x2: 200, y1: 12, y2: whole ? 32 : 24 }));
      if (whole) g.append(svg('text', { x: 200, y: 58, 'text-anchor': 'middle', transform: `rotate(${-angle(s)} 200 52)` }, String(s)));
      marks.push([s, g]);
    }
    const hand = svg('path', { d: 'M200 72L191 89Q200 84 209 89Z', class: 'hand' });
    $('dialSvg').append(...marks.map(m => m[1]), hand);

    function show() {
      const coin = way === 'ring' && !ready, d = coin ? COIN : size;
      $('stepCoin').hidden = !coin; $('stepRing').hidden = way !== 'ring' || !ready; $('stepStrip').hidden = way !== 'strip';
      document.querySelectorAll('[data-way]').forEach(b => b.setAttribute('aria-pressed', b.dataset.way === way));
      $('dial').classList.toggle('is-coin', coin);
      $('liveIn').textContent = coin ? '10' : '';
      $('liveIn').style.width = $('liveIn').style.height = d * k + 'px';
      $('live').style.padding = (coin ? 0 : 1.6 * k) + 'px';
      hand.style.transform = `rotate(${angle(size)}deg)`;
      marks.forEach(([s, g]) => g.classList.toggle('on', !coin && s === size));
      $('dialRes').hidden = coin || !known;
      $('sizeOut').textContent = num(size); $('ringSize').value = size;
      $('ringSize').setAttribute('aria-valuetext', 'Размер ' + num(size));
    }
    const setSize = s => { size = Math.min(MAX, Math.max(MIN, s)); known = true; $('keepDone').textContent = ''; show(); };
    document.querySelectorAll('[data-way]').forEach(b => { b.onclick = () => { way = b.dataset.way; known = false; $('keepDone').textContent = ''; if (way === 'strip') readStrip(); show(); }; });
    $('coin').oninput = () => { k = Number($('coin').value); show(); };
    $('coinOk').onclick = () => { ready = true; store.set('rings-scale', { k, dpr: devicePixelRatio }); show(); $('ringSize').focus({ preventScroll: true }); };
    $('coinAgain').onclick = () => { ready = false; known = false; show(); $('coin').focus({ preventScroll: true }); };
    $('ringSize').oninput = () => setSize(Number($('ringSize').value));
    function readStrip() {
      const v = $('mm').value.trim(), mm = parseFloat(v.replace(',', '.')), ok = mm >= 44 && mm <= 73;
      $('mmErr').textContent = v.length > 1 && !ok ? 'Введите длину от 44 до 73 мм' : '';
      if (ok) setSize(Math.ceil(mm / Math.PI * 2 - 0.02) / 2); else { known = false; show(); }
    }
    $('mm').oninput = readStrip;
    // по шкале можно нажимать
    $('dial').onclick = e => {
      if (way !== 'ring' || !ready) return;
      const r = $('dial').getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      if (Math.hypot(x, y) < r.width * .3) return;
      const a = Math.atan2(x, -y) * 180 / Math.PI;
      if (Math.abs(a) <= 145) setSize(Math.round(((a + 135) / 270 * (MAX - MIN) + MIN) * 2) / 2);
    };
    whenSeen($('dial'), () => hand.animate([{ transform: 'rotate(-135deg)' }, { transform: 'rotate(135deg)', offset: .55 }, { transform: `rotate(${angle(size)}deg)` }], { duration: 1900, easing: 'ease-in-out' }), .5);
    $('keep').onclick = () => {
      store.set('rings-size', size);
      if (SEAL.sizes.includes(size)) $('sSize').value = size;
      $('keepDone').textContent = `Размер ${num(size)} запомнили.`;
    };
    show();
  }

  /* ---------- окна ---------- */
  document.querySelectorAll('dialog').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } });
    d.querySelector('[data-close]').onclick = () => d.close();
  });

  let current;
  function openProduct(p) {
    current = p;
    $('pImg').src = p.img; $('pImg').alt = 'Кольцо «' + p.name + '»';
    $('pImg').parentElement.className = 'pic' + (p.gender === 'women' ? ' w' : '') + (p.photo ? ' photo' : '');
    $('pSample').hidden = !isSample(p);
    $('pName').textContent = p.name;
    $('pMaterial').textContent = p.material; $('pStone').textContent = p.stone; $('pWidth').textContent = p.width;
    $('pStoneRow').hidden = p.stone === 'Без камня';
    $('pWidthRow').hidden = /уточним/i.test(p.width);
    $('pSizes').replaceChildren(...p.sizes.map(s => el('label', {}, el('input', { type: 'radio', name: 'size', value: s, onchange: () => { $('sizeErr').textContent = ''; } }), el('span', {}, num(s)))));
    const mine = [...$('pSizes').querySelectorAll('input')].find(i => Number(i.value) === mySize());
    if (mine) mine.checked = true;
    $('sizeErr').textContent = '';
    $('engrave').value = ''; $('box').checked = false; count();
    $('engraveBox').hidden = NO_ENGRAVING.includes(p.id);
    $('product').showModal(); $('product').scrollTop = 0;
  }
  const count = () => { const n = $('engrave').value.length; $('engraveCount').textContent = n ? `${n} из 20` : ''; $('pPrice').textContent = rub(unitPrice(chosen())); };
  const chosen = () => ({ id: current.id, engraving: $('engrave').value.trim(), box: $('box').checked });
  $('engravePrice').textContent = '+' + rub(SHOP.engravingPrice); $('boxPrice').textContent = '+' + rub(SHOP.boxPrice);
  $('engrave').oninput = $('box').onchange = count;
  $('mm2').onkeydown = e => { if (e.key === 'Enter') e.preventDefault(); };
  $('pForm').onsubmit = e => {
    e.preventDefault();
    const s = $('pSizes').querySelector(':checked');
    if (!s) { $('sizeErr').textContent = 'Выберите размер'; $('pSizes').querySelector('input').focus(); return; }
    $('product').close();
    addToCart({ ...chosen(), size: Number(s.value), qty: 1 });
  };
  function addToCart(line) {
    const same = cart.find(c => c.id === line.id && c.size === line.size && c.engraving === line.engraving && c.box === line.box);
    if (same) same.qty++; else cart.push(line);
    save(); openCart();
  }

  /* ---------- корзина ---------- */
  let cart = [];
  try {
    const raw = JSON.parse(localStorage.getItem('rings-cart'));
    if (Array.isArray(raw)) cart = raw.filter(c => c && byId(c.id) && byId(c.id).sizes.includes(c.size) && c.qty > 0)
      .map(c => ({ id: c.id, size: c.size, engraving: String(c.engraving || '').slice(0, 20), box: c.box === true, qty: Math.floor(c.qty) || 1 }));
  } catch { /* хранилище недоступно: корзина живёт до закрытия страницы */ }
  function save() { try { localStorage.setItem('rings-cart', JSON.stringify(cart)); } catch { /* см. выше */ } drawCart(); }
  const sum = () => cart.reduce((a, c) => a + linePrice(c), 0);

  function drawCart() {
    const n = cart.reduce((a, c) => a + c.qty, 0);
    if (!calm && n > Number($('cartCount').textContent || n)) $('cartCount').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 450, delay: 300 });
    $('cartCount').hidden = !n; $('cartCount').textContent = n;
    $('cartEmpty').hidden = n > 0; $('cartFull').hidden = !n;
    $('total').textContent = $('coTotal').textContent = rub(sum());
    showForm();
    $('coList').replaceChildren(...cart.map(c => { const p = byId(c.id); return el('li', {}, tile(p, ''), el('div', {}, el('b', {}, p.name),
      el('span', {}, `Размер ${num(c.size)}${c.qty > 1 ? `, ${c.qty} шт.` : ''}`), ...extras(c).map(t => el('span', {}, t[0].toUpperCase() + t.slice(1))), el('strong', {}, rub(linePrice(c))))); }));
    $('cartList').replaceChildren(...cart.map((c, i) => {
      const p = byId(c.id);
      const step = (d, label, sign) => el('button', { type: 'button', ariaLabel: `${label}: ${p.name}`, onclick: () => {
        c.qty += d; if (c.qty < 1) cart.splice(i, 1); save();
        const li = $('cartList').children[i]; (li ? li.querySelectorAll('.qty button')[d < 0 ? 0 : 1] : $('cartTitle')).focus();
      } }, sign);
      return el('li', {}, tile(p, ''), el('div', {},
        el('div', { className: 'row' }, el('b', {}, p.name), el('span', {}, rub(linePrice(c)))),
        el('p', { className: 'muted' }, ['Размер ' + num(c.size), ...extras(c)].join(', ')),
        el('div', { className: 'qty' }, step(-1, 'Меньше', '−'), el('span', {}, String(c.qty)), step(1, 'Больше', '+'),
          el('button', { type: 'button', className: 'link', ariaLabel: 'Удалить: ' + p.name, onclick: () => { cart.splice(i, 1); save(); $('cartTitle').focus(); } }, 'Удалить'))));
    }));
  }
  function openCart() { $('cart').showModal(); $('cart').scrollTop = 0; $('cartTitle').focus(); }
  $('cartOpen').onclick = openCart;
  $('toCatalog').onclick = () => { $('cart').close(); if (!$('grid')) location.href = 'katalog.html'; };
  $('clear').onclick = () => { cart = []; save(); $('cartTitle').focus(); };

  /* ---------- заказ ---------- */
  const picked = name => document.querySelector(`[name=${name}]:checked`).value;
  function step(n) { [$('step2'), $('step3')].forEach((e, i) => { if (i + 2 === n) e.setAttribute('aria-current', 'step'); else e.removeAttribute('aria-current'); }); }
  function showForm() { $('order').hidden = false; $('done').hidden = true; step(2); }
  $('toCheckout').onclick = () => { if (!cart.length) return; $('orderErr').textContent = ''; $('cart').close(); showForm(); $('checkout').showModal(); $('checkout').scrollTop = 0; $('coTitle').focus(); };
  $('backToCart').onclick = () => { $('checkout').close(); openCart(); };
  $('edit').onclick = () => { showForm(); $('oName').focus(); };
  $('finish').onclick = () => { cart = []; save(); $('checkout').close(); };
  document.querySelectorAll('[name=ship]').forEach(r => { r.onchange = () => {
    $('addrLabel').textContent = picked('ship') === 'Курьером' ? 'Улица, дом, квартира' : 'Адрес или район пункта выдачи';
    $('oAddrErr').textContent = ''; $('oAddr').removeAttribute('aria-invalid');
  }; });
  const RULES = [
    ['oName', v => v.trim() ? '' : 'Напишите, как к вам обращаться'],
    ['oPhone', v => digits(v).length >= 10 && digits(v).length <= 15 ? '' : 'Введите номер полностью, не меньше 10 цифр'],
    ['oCity', v => v.trim() ? '' : 'Укажите город доставки'],
    ['oAddr', v => v.trim() ? '' : picked('ship') === 'Курьером' ? 'Укажите, куда привезти заказ' : 'Укажите, где вам удобно забрать']
  ];
  const check = ([id, f]) => { const m = f($(id).value); $(id + 'Err').textContent = m; $(id).setAttribute('aria-invalid', !!m); return !m; };
  RULES.forEach(r => { $(r[0]).oninput = () => { if ($(r[0]).getAttribute('aria-invalid') === 'true') check(r); }; });

  function orderText() {
    const note = $('oNote').value.trim();
    return ['Здравствуйте! Хочу заказать:',
      ...cart.map((c, i) => `${i + 1}. ${byId(c.id).name} (${byId(c.id).material}), ${[`размер ${num(c.size)}`, ...extras(c)].join(', ')}, ${c.qty} шт., ${rub(linePrice(c))}`),
      `Итого: ${rub(sum())}`, '', `Имя: ${$('oName').value.trim()}`, `Телефон: ${$('oPhone').value.trim()}`, `Доставка: ${picked('ship').toLowerCase()}, ${$('oCity').value.trim()}, ${$('oAddr').value.trim()}`, `Связь: ${picked('via')}`,
      ...(note ? [`Комментарий: ${note}`] : [])].join('\n');
  }
  async function copy(text) {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch { $('orderText').select(); try { ok = document.execCommand('copy'); } catch { ok = false; } }
    $('orderDone').textContent = ok ? 'Текст заказа скопирован. Отправьте его нам в мессенджере: без этого мы не увидим заказ.' : 'Скопируйте текст ниже и отправьте его нам в мессенджере: без этого мы не увидим заказ.';
  }
  const viaLink = (base, app) => text => { window.open(base + encodeURIComponent(text), '_blank', 'noopener'); $('orderDone').textContent = `Мы открыли ${app} с готовым сообщением. Нажмите там «Отправить»: без этого мы не увидим заказ.`; };
  const ways = [];
  if (wa) ways.push(['Отправить заказ в WhatsApp', viaLink(`https://wa.me/${wa}?text=`, 'WhatsApp')]);
  if (tg) ways.push(['Отправить заказ в Telegram', viaLink(`https://t.me/${tg}?text=`, 'Telegram')]);
  if (!ways.length) ways.push(['Составить заказ', copy]);
  $('orderButtons').append(...ways.map(([label], i) => el('button', { className: 'btn wide', type: 'submit', value: String(i) }, label)));
  $('order').onsubmit = e => {
    e.preventDefault();
    $('orderErr').textContent = cart.length ? '' : 'Корзина пуста. Сначала добавьте кольцо.';
    if (!cart.length) return;
    const bad = RULES.filter(r => !check(r));
    if (bad.length) return $(bad[0][0]).focus();
    const way = ways[Number(e.submitter?.value || 0)], text = orderText();
    $('orderText').value = text;
    $('order').hidden = true; $('done').hidden = false; step(3);
    $('checkout').scrollTop = 0; $('doneTitle').focus();
    $('again').textContent = way[1] === copy ? 'Скопировать ещё раз' : 'Открыть мессенджер ещё раз';
    $('again').onclick = () => way[1](text);
    // запасной путь: ссылка tg:// открывает приложение без сайта t.me, а текст можно скопировать
    $('viaApp').hidden = !tg;
    if (tg) $('viaApp').href = `tg://resolve?domain=${tg}&text=${encodeURIComponent(text)}`;
    $('copyText').onclick = () => copy(text).then(() => $('orderDone').scrollIntoView({ block: 'center' }));
    way[1](text);
  };

  if ($('grid')) startCatalog(); else { startHome(); startSeal(); startDial(); }
  drawCart();
  // ссылка с другой страницы на раздел (#imya, #size, #delivery): кольца уже вставлены, встаём точно на место
  const goTo = () => { const t = location.hash.length > 1 && $(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: 'instant' }); };
  goTo(); addEventListener('load', goTo, { once: true });
})();
