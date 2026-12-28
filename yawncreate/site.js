{
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- content ---------- */
const JOBS = [ // image, name, what, filters, size
  ['work-hudhud', 'HUDHUD', 'Coffee roastery concept', 'brand pack', 'w new', 'brand.html?b=hudhud'],
  ['work-jalebi-jameel', 'Jalebi Jameel', 'Sweet shop concept', 'brand pack', '', 'brand.html?b=jalebi-jameel'],
  ['work-masla', 'Masla', 'Sauce and achaar concept', 'pack brand', '', 'brand.html?b=masla'],
  ['work-khan-kulfi', 'Khan Kulfi', 'Rebrand and packaging', 'brand pack', 's', 'brand.html?b=khan-kulfi'],
  ['dunk-storefront', 'DUNK', 'Identity, mascot, packaging, signage', 'brand pack', 's', 'dunk.html'],
  ['work-thicc', 'THICC', 'Smash burger identity', 'brand', 's'],
  ['work-lap-two', 'Lap Two', 'Running brand concept', 'brand', '', 'brand.html?b=lap-two'],
  ['work-unpale', 'Unpale', 'Skincare concept', 'brand pack', '', 'brand.html?b=unpale'],
  ['work-millers', 'Millers', 'Retro beer packaging', 'pack brand', 's'],
  ['work-xyric', 'Xyric', 'AI brand identity', 'brand', 's'],
  ['work-type-a', 'TYPE A', 'Skincare packaging', 'pack', 's'],
  ['work-mocha-mania', 'Mocha Mania', 'Coffee identity', 'brand', ''],
  ['work-balencia', 'Balencia', 'Branding, social, website and app', 'brand social web', ''],
  ['work-team99', 'TEAM99', 'Visual universe', 'brand', 's'],
  ['social-elson', 'Elson', 'Social campaign', 'social', 's'],
  ['social-noventix', 'Noventix', 'Social communication', 'social', 's'],
  ['social-socialx', 'SocialX', 'Digital marketing system', 'social', 's'],
  ['work-set-padel', 'Set Padel', 'Community website', 'web', 's'],
  ['social-sharknest', 'Sharknest', 'Social campaigns', 'social', 's'],
  ['social-engine-media', 'Engine Media', 'Mascot-led social', 'social', 's'],
  ['social-chomp-chomp', 'Chomp Chomp', 'Food social grid', 'social', 's'],
  ['social-spiritual', 'Spiritual Reflections', 'Carousel design', 'social', 's'],
  ['work-heritage-menswear', 'Autumn Registry', 'Menswear campaign', 'brand', ''],
  ['bal-web', 'Balencia', 'Website', 'web', ''],
  ['social-edhi', 'Edhi Foundation', 'Grid redesign', 'social', 'q'],
  ['social-cricket', 'Cricket graphics', 'Match-day posts', 'social', 'q'],
  ['work-mews-n-woofs', "Mews 'n' Woofs", 'Pet shop website', 'web', 'q'],
  ['work-university-profile', 'University Profile', 'Education website', 'web', 'q'],
  ['social-green-ride', 'Green ride', 'Launch posts', 'social', 'q'],
  ['social-vgf24', 'VGF24', 'Event social', 'social', 'q'],
  ['social-cricket-2', 'Cricket squad', 'Player cards', 'social', 'q'],
  ['social-sports', 'Sports social', 'Game-day post', 'social', 'q'],
];
const NUMS = [['$2M+', 'raised in token presales'], ['25K+', 'token holders in 90 days'], ['+250%', 'beta sign-ups, month on month'], ['3x', 'ROAS on Meta and Google'], ['+80%', 'daily users in 4 weeks'], ['3,000+', 'new users for an AI product'], ['−30%', 'cost per click, with better leads'], ['+28%', 'conversion rate from creative and UI']];
const CASES = [
  ['Lumishare', 'Web3, Dubai', '$2M+', 'They needed presale funds and a community that trusted them. We ran an educational series, online and in-person events, and more than 20 regional community leaders. 1M+ tokens sold and community engagement up 85%.'],
  ['HockeyManager.io', 'Gaming, Web3', '25K+', 'The game was moving to Solana and needed holders fast. We ran the performance and community campaign with a global ambassador network. Engagement rose 60%.'],
  ['Dragons of Midgard', 'Blockchain game', '+250%', 'Demand had to exist before launch day. We did the go-to-market campaign, influencer outreach, weekly community events and Meta Ads for early access.'],
  ['Beanbee Bot AI', 'AI product', '3,000+', 'The brief was growth that didn’t depend only on paid ads. We used ambassador funnels, KOL marketing, AMAs and partnerships, including a ChainGPT integration.'],
  ['Tupack', 'Telegram game', '+80%', 'Daily users had stalled. We rebuilt the growth plan around gamification and micro-influencers.'],
];
const SERV = [['Branding', 'Names, identities, packaging and rebrands. The part people recognise before they read it.'], ['Social', 'Content systems, campaigns, community and motion. Feeds that look like one brand made them.'], ['Ads', 'Meta and Google ads, funnels and creators. Tested in small amounts, then turned up.'], ['Web & app', 'Business sites, landing pages, online shops and app screens, designed and built here.']];

const TICK = ['Branding', 'Packaging', 'Social', 'Campaigns', 'Ads', 'Websites', 'Motion', 'Apps'];
$('ticker').innerHTML = [...TICK, ...TICK, ...TICK, ...TICK].map((t) => `<span>${t}<img src="img/create-mouth.webp" alt=""></span>`).join('');
const HOW = [ // word, how far it stretches, text
  ['Yawn', 0.2, 'We look at your brand and your market and write down everything that puts people to sleep.'],
  ['Stretch', 0.42, 'We pull the one good idea as far as it goes. You see two or three directions, not twenty.'],
  ['Wake', 0.68, 'Logo, packaging, posts, site. The whole brand gets up on the same morning.'],
  ['Stay up', 0.97, 'Social, ads and new campaigns keep it from nodding off after launch.'],
];
$('how').innerHTML = HOW.map(([w, k, t]) => `<li><div class="w"><b data-k="${k}">${w}</b></div><p>${t}</p></li>`).join('');
{
  const bs = [...document.querySelectorAll('.how b')];
  let on = calm;
  const set = () => bs.forEach((b, i) => { // every word fills its column, each one stands taller
    const w = b.parentNode.clientWidth / (b.getBoundingClientRect().width / (b._sx || 1)), h = b.parentNode.clientHeight * +b.dataset.k / 70;
    b._sx = w; b.style.transform = `scale(${w.toFixed(3)},${(on ? h : h * 0.25).toFixed(3)})`;
  });
  document.fonts.ready.then(() => {
    set(); requestAnimationFrame(() => bs.forEach((b, i) => { if (!calm) b.style.transition = `transform 1.5s cubic-bezier(.5,0,.1,1) ${i * 0.16}s`; }));
    if (!calm) new IntersectionObserver(([e]) => { on = e.isIntersecting; set(); }, { threshold: 0.25 }).observe($('how'));
    addEventListener('resize', set);
  });
}

const SIZE = {"dunk-storefront":[960,1500],"work-thicc":[960,1200],"work-khan-kulfi":[960,1200],"work-millers":[960,1200],"work-xyric":[960,1200],"work-type-a":[808,808],"work-team99":[808,808],"work-mocha-mania":[960,1200],"social-elson":[808,808],"social-noventix":[808,808],"social-socialx":[808,808],"work-balencia":[960,1200],"work-set-padel":[808,808],"social-sharknest":[808,808],"social-engine-media":[808,808],"social-chomp-chomp":[808,808],"work-heritage-menswear":[960,1080],"bal-web":[960,1300],"social-edhi":[499,499],"social-spiritual":[808,808],"social-cricket":[404,404],"work-mews-n-woofs":[404,404],"work-university-profile":[404,404],"social-green-ride":[404,404],"social-vgf24":[404,404],"social-cricket-2":[404,404],"social-sports":[404,404],"work-hudhud":[960,2000],"work-jalebi-jameel":[960,1200],"work-masla":[960,1200],"work-lap-two":[960,1200],"work-unpale":[960,1200]}; // real pixel widths, so the browser picks the sharp one
const SW = (n) => SIZE[n][0], FW = (n) => SIZE[n][1];
$('grid').innerHTML = JOBS.map(([img, n, t, f, s, href], i) => `<${href ? `a href="${href}"` : 'article'} class="job ${s}" data-f="${f}" data-i="${i}"><figure><img loading="lazy" decoding="async" srcset="img/s/${img}.webp ${SW(img)}w, img/${img}.webp ${FW(img)}w" sizes="(max-width:900px) 94vw, ${s === 'q' ? '24vw' : s === 's' ? '32vw' : s ? '94vw' : '47vw'}" src="img/${img}.webp" alt="${n}: ${t}"></figure><div><h3>${n}</h3><span>${t}</span></div></${href ? 'a' : 'article'}>`).join('');
$('nums').innerHTML = NUMS.map(([b, t]) => `<div><b>${b}</b><span>${t}</span></div>`).join('');
$('cases').innerHTML = CASES.map(([n, k, b, t]) => `<details><summary><h3>${n}</h3><span>${k}</span><b>${b}</b></summary><p>${t}</p></details>`).join('');
$('serv').innerHTML = SERV.map(([n, t]) => `<div><h3>${n}</h3><p>${t}</p></div>`).join('');
const SHOTS = ['m-billboard', 'm-tote-night', 'm-street', 'm-phone', 'm-studio', 'm-card-lens', 'm-tee-sun', 'm-box', 'm-shirt-night', 'm-tote-street'];
$('strip').innerHTML = [...SHOTS, ...SHOTS].map((s, i) => `<img loading="lazy" decoding="async" src="img/${s}.webp" alt="${i < SHOTS.length ? s.slice(2).replace('-', ' ') + ' mockup' : ''}">`).join('');

/* ---------- websites: a plain portfolio, every site plays while it is on screen ---------- */
const SITES = [ // file, name, what it is, tile colour
  ['balencia', 'Balencia', 'Our client’s website. Designed and built here.', 'g'],
  ['umbrella', 'Drizzlo', 'Umbrella shop. It rains on this page all day.', 'p'],
  ['rope', 'Knottle', 'Climbing school. Four ropes become one, then get tied.', 'o'],
  ['bridge', 'Archello', 'River walks. An engraved bridge with people crossing it.', 'r'],
  ['record', 'Crumbly', 'Bakery. Tomorrow’s bake ticks itself off.', 'g'],
  ['verc', 'Tilewerk', 'Handmade tiles. The page lays itself, piece by piece.', 'o'],
  ['pencil', 'Grafito', 'Architects. Every drawing sketches itself.', 'p'],
];
$('sites').innerHTML = SITES.map(([f, n, t, c], i) => `<article class="site ${i ? '' : 'w'}"><figure class="t-${c}"><div class="scr"><img loading="lazy" decoding="async" src="img/site-${f}.webp" width="1920" height="1200" alt="${n} website${i ? ' concept' : ''} on a laptop screen"><video muted loop playsinline preload="none" aria-hidden="true" data-v="${f}"></video></div><div class="scr ph"><img loading="lazy" decoding="async" src="img/site-${f}-m.webp" width="780" height="1688" alt="${n} website on a phone"><video muted loop playsinline preload="none" aria-hidden="true" data-v="${f}-m"></video></div></figure><div><h3>${n}</h3><span>${t}</span></div></article>`).join('');
if (!calm && !(navigator.connection && navigator.connection.saveData)) {
  const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => {
    if (on && v.offsetWidth) { if (!v.src) { v.src = `vid/${v.dataset.v}.mp4`; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); } v.play().catch(() => {}); } else v.pause();
  }), { threshold: 0.2 });
  const small = innerWidth < 700; // one film per card: the phone version on phones, the laptop version elsewhere
  document.querySelectorAll('.site video').forEach((v) => { if (v.dataset.v.endsWith('-m') === small) io.observe(v); });
}

/* ---------- our own posts ---------- */
const FEED = [['scream-1', ''], ['scream-2', 'A woman yawning wide across three posts, our name in her mouth'], ['scream-3', ''], ['card-bite', 'Biting our business card'], ['make-it-pop', 'Make it pop, with a mouth between the words'], ['billboard', 'Our billboard at dusk'], ['mostly-empty', 'This post is mostly empty. You still stopped.'], ['card-lens', 'Our red card from below'], ['four-faces-one-yawn', 'Four faces, one yawn'], ['still-awake', 'Still awake'], ['tee', 'We yaaawn at boring, on a T-shirt'], ['bigger-logo', 'Can the logo be bigger?']];
$('feed').innerHTML = FEED.map(([f, t]) => `<img loading="lazy" decoding="async" width="1080" height="1350" srcset="img/s/feed-${f}.webp 480w, img/feed-${f}.webp 1080w" sizes="32vw" src="img/feed-${f}.webp" alt="${t}">`).join('');

/* ---------- filters ---------- */
{
  let all = false, now = 'all';
  const show = () => {
    for (const j of $('grid').children) j.hidden = now === 'all' ? !all && j.dataset.i > 12 : !j.dataset.f.split(' ').includes(now);
    $('more').hidden = now !== 'all' || all;
  };
  document.querySelectorAll('.filters button').forEach((b) => b.addEventListener('click', () => {
    now = b.dataset.f;
    document.querySelectorAll('.filters button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    show();
  }));
  $('more').addEventListener('click', () => { all = true; show(); });
  show();
}

/* ---------- stickers ---------- */
{
  const S = [['face-fish', 24, 3, 6, -4], ['contagious', 23, 4, 62, -3], ['soarewe', 17, 19, 78, 2], ['face-y2', 17, 33, 30, 5], ['nobody', 22, 27, 2, -2], ['seal', 16, 51, 4, 9], ['cure', 17, 50, 47, -6], ['face-y3', 17, 66, 38, 4], ['awake', 18, 80, 66, 6], ['wake', 17, 46, 80, -4], ['face-y4', 13, 18, 34, -8]];
  const wall = $('wall');
  let z = 1;
  const phone = innerWidth < 700;
  S.forEach(([n, w, x, y, r], i) => {
    const m = new Image();
    m.src = `img/st-${n}.webp`; m.alt = 'Sticker'; m.loading = 'lazy'; m.draggable = false;
    const X = phone ? (i % 2) * 48 + 2 + (i % 3) * 2 : x, Y = phone ? Math.floor(i / 2) * 12.4 + 1 : y;
    m.style.cssText = `width:${phone ? Math.min(w * 2.1, 44) : w}%;left:${X}%;top:${Y}%;transform:rotate(${r}deg)`;
    m.addEventListener('pointerdown', (e) => {
      e.preventDefault(); m.setPointerCapture(e.pointerId); m.style.zIndex = ++z;
      const dx = e.clientX - m.offsetLeft, dy = e.clientY - m.offsetTop;
      const mv = (v) => { m.style.left = v.clientX - dx + 'px'; m.style.top = v.clientY - dy + 'px'; };
      const up = () => { m.removeEventListener('pointermove', mv); m.removeEventListener('pointerup', up); m.removeEventListener('pointercancel', up); };
      m.addEventListener('pointermove', mv); m.addEventListener('pointerup', up); m.addEventListener('pointercancel', up);
    });
    wall.append(m);
  });
}

/* ---------- the yawn: scroll drives a frame sequence ----------
   Files are downloaded coarse-to-fine, so scrolling works at once and gets smoother.
   Only frames near the current one are kept decoded, so memory stays low. */
{
  const cv = $('face'), c = cv.getContext('2d', { alpha: false }), top = $('top');
  const tall = innerWidth < innerHeight, N = tall ? 80 : 160, dir = tall ? 'm' : 'd';
  const LAST = N - 2, NEAR = tall ? 9 : 13;
  const src = (i) => `seq/${dir}/${String(i + 1).padStart(3, '0')}.webp`;
  const web = location.protocol.startsWith('http'), STEP = web || tall ? 1 : 2; // opened as a plain file, decoding is slower: use every second frame and blend
  const file = new Array(N), pic = new Array(N), busy = new Set();
  let cur = 0, want = 0, drawn = -1, dirty = true;

  const order = [];
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < N; i += step) if (!order.includes(i)) order.push(i);
  const load = async (i) => {
    try { if (web) { const r = await fetch(src(i)); if (!r.ok) throw 0; file[i] = await r.blob(); } } catch { /* fall back to a plain image */ }
    if (!file[i]) { const m = new Image(); m.src = src(i); await m.decode(); file[i] = m; }
    if (i % 16 === 0) await decode(i); else dirty = true;
  };
  const decode = async (i) => {
    if (i % STEP || pic[i] || busy.has(i) || !file[i]) return;
    busy.add(i);
    try { pic[i] = await createImageBitmap(file[i]); dirty = true; } catch { /* the nearest frame is shown instead */ }
    busy.delete(i);
  };
  let at = 0;
  const worker = async () => { while (at < order.length) { const i = order[at++]; try { await load(i); } catch { /* skip a missing frame */ } } };
  if (calm) worker(); else for (let k = 0; k < 6; k++) worker();

  const nearest = (i) => { for (let d = 0; d < N; d++) { if (pic[i - d]) return i - d; if (pic[i + d]) return i + d; } return -1; };
  const size = () => { const r = Math.min(devicePixelRatio || 1, 2, 2560 / Math.max(cv.clientWidth, cv.clientHeight)); cv.width = Math.round(cv.clientWidth * r); cv.height = Math.round(cv.clientHeight * r); dirty = true; };
  addEventListener('resize', size); size();
  const ease = (t, a, b) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;
  const { lips, words } = window.YAWN, LIPS = lips[dir], NL = LIPS.length;
  const OR = '#FF6A1F', CR = '#FFF6E8', COLS = 121;
  const name = document.querySelector('.name');

  /* where the photo sits: k = cover scale * z, moved so the mouth goes to the middle */
  let view = { x: 0, y: 0, w: 1, h: 1 };
  const paint = (m, a) => { c.globalAlpha = a; c.drawImage(m, view.x, view.y, view.w, view.h); c.globalAlpha = 1; };

  /* letters drawn between two curves: up(u) and lo(u) are screen heights, u runs 0..1 across the row */
  const row = (word, x0, wd, up, lo, col) => {
    const at = (a, u) => { const q = u * (COLS - 1), i = Math.min(COLS - 2, q | 0); return a[i] + (a[i + 1] - a[i]) * (q - i); };
    c.fillStyle = col;
    for (const l of words[word]) {
      c.beginPath();
      for (const s of l) { s.forEach(([u, v], i) => { const b = at(lo, u), y = b + (at(up, u) - b) * v, x = x0 + u * wd; if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.closePath(); }
      c.fill();
    }
  };
  const soft = (a, pick) => { // one gentle swell instead of a tight wrap, so letters stay readable
    const r = 2, b = a.map((_, i) => { let m = a[i]; for (let d = -r; d <= r; d++) m = pick(m, a[Math.min(COLS - 1, Math.max(0, i + d))]); return m; });
    return b.map((_, i) => { let s = 0, n = 0; for (let d = -4; d <= 4; d++) { const g = Math.exp(-d * d / 4); s += g * b[Math.min(COLS - 1, Math.max(0, i + d))]; n += g; } return s / n; });
  };

  /* phones open on the whole man; the camera then moves in until the picture sits exactly on film frame 1 */
  const PUSH = tall ? 0.11 : 0, far = new Image();
  if (tall) { far.src = 'img/wide-m.webp'; far.decode().then(() => { far.ok = true; dirty = true; }, () => {}); }
  const wideShot = (p) => {
    const w = cv.width, h = cv.height, aw = view.w * 2.5488, ah = view.h * 2.6962, ax = view.x - view.w * 0.797, ay = view.y - view.h * 0.8422;
    const q0 = Math.max(0.42, w / aw * 1.02, h / ah * 1.02), e = p * p * (3 - 2 * p), q = Math.exp(Math.log(q0) * (1 - e));
    const sx = w / 2 - aw * q0 * 0.479, sy = Math.max(h - ah * q0, -h * 0.03), fx = (sx - ax * q0) / (1 - q0), fy = (sy - ay * q0) / (1 - q0);
    c.drawImage(far, fx + (ax - fx) * q, fy + (ay - fy) * q, aw * q, ah * q);
    const g = c.createLinearGradient(0, h * 0.62, 0, h); g.addColorStop(0, 'rgba(20,24,10,0)'); g.addColorStop(1, `rgba(20,24,10,${0.6 * (1 - e)})`);
    c.fillStyle = g; c.fillRect(0, h * 0.62, w, h * 0.38);
  };
  const scene = (f, q, push) => { // f: frame as 0..1 of the film, q: how far the last words have opened
    const w = cv.width, h = cv.height, r = w / cv.clientWidth, F = cur * (tall ? 2 : 1); // F counts in desktop frames
    const phone = w < h, iw = tall ? 720 : 1600, ih = tall ? 1162 : 900, k = Math.max(w / iw, h / ih);
    const li = Math.min(NL - 1, cur), la = LIPS[Math.floor(li)], lb = LIPS[Math.min(NL - 1, Math.floor(li) + 1)], lt = li % 1;
    const P = la.map((v, i) => mix(v, lb[i], lt));
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    for (let i = 0; i < P.length; i += 2) { x0 = Math.min(x0, P[i]); x1 = Math.max(x1, P[i]); y0 = Math.min(y0, P[i + 1]); y1 = Math.max(y1, P[i + 1]); }
    const T = (phone ? 76 : 80) * r, B = h - (phone ? 18 : 26) * r, mid = (T + B) / 2;
    const dive = Math.exp(Math.pow(ease(F, 112, 156), 1.25) * 3.2); // the camera goes in through the open mouth and never comes back out
    const hold = ease(F, 46, 72), z = (1 + (phone ? -0.04 : 0.34) * hold) * dive, wide = 1 + (phone ? 0 : 0.36) * hold;
    view.w = iw * k * z * wide; view.h = ih * k * z;
    const mx = (x0 + x1) / 2, my = mix((y0 + y1) / 2, y0 + (y1 - y0) * 0.46, ease(F, 108, 130));
    view.x = mix((w - view.w) / 2, w / 2 - mx * view.w, hold); view.y = mix((h - view.h) / 2, mid - my * view.h, hold);

    const lean = ease(F, 44, 80), sl = (w - 56 * r) * (phone ? 0.1 : 0.085) * lean, ang = -Math.atan(2 * sl / (w - 56 * r));
    const cx = view.x + mx * view.w, cy = view.y + my * view.h, ca = Math.cos(ang), sa = Math.sin(ang);
    c.fillStyle = F > 140 ? '#000' : OR; c.fillRect(0, 0, w, h);
    const a = Math.floor(cur / STEP) * STEP, b = Math.min(LAST, a + STEP);
    c.save(); c.translate(cx, cy); c.rotate(ang); c.translate(-cx, -cy);
    if (pic[a] && pic[b]) { paint(pic[a], 1); if (cur > a) paint(pic[b], (cur - a) / STEP); } else { const n = nearest(Math.round(cur)); if (n >= 0) paint(pic[n], 1); }
    c.restore();
    if (push < 1 && far.ok) { c.globalAlpha = 1 - ease(push, 0.8, 1); wideShot(push); c.globalAlpha = 1; }

    if (F > 18 && F < 156) { // orange closes in around the lips, then everything goes down the throat
      const S = Math.exp(mix(Math.log(7), 0, ease(F, 18, 58)));
      const pts = [];
      for (let i = 0; i < P.length; i += 2) { const dx = (view.x + P[i] * view.w - cx) * S, dy = (view.y + P[i + 1] * view.h - cy) * S; pts.push([cx + dx * ca - dy * sa, cy + dx * sa + dy * ca]); }
      const line = () => { const n = pts.length; pts.forEach((p, i) => { const q2 = pts[(i + 1) % n], X = (p[0] + q2[0]) / 2, Y = (p[1] + q2[1]) / 2; if (i) c.quadraticCurveTo(p[0], p[1], X, Y); else c.moveTo(X, Y); }); const p = pts[0], q2 = pts[1]; c.quadraticCurveTo(p[0], p[1], (p[0] + q2[0]) / 2, (p[1] + q2[1]) / 2); c.closePath(); };
      c.beginPath(); c.rect(0, 0, w, h); line(); c.fillStyle = OR; c.fill('evenodd');
      c.beginPath(); line(); c.lineWidth = (phone ? 7 : 11) * r; c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.stroke();

      const grow = ease(F, 40, 70);
      if (grow > 0) {
        const X0 = (phone ? 12 : 28) * r, wd = w - 2 * X0, gap = (phone ? 9 : 15) * r, up = [], lo = [];
        for (let i = 0; i < COLS; i++) { const m = mid + sl * (1 - 2 * i / (COLS - 1)); up.push(m - gap * 0.45); lo.push(m + gap * 0.45); }
        const n = pts.length;
        for (let i = 0; i < n; i++) { // highest and lowest lip edge above every column
          const p = pts[i], q2 = pts[(i + 1) % n];
          const ns = Math.min(COLS, 2 + Math.ceil(Math.abs(q2[0] - p[0]) / wd * COLS)); // no column is skipped
          for (let s = 0; s <= ns; s++) { const X = mix(p[0], q2[0], s / ns), Y = mix(p[1], q2[1], s / ns), j2 = Math.round((X - X0) / wd * (COLS - 1)); if (j2 >= 0 && j2 < COLS) { up[j2] = Math.min(up[j2], Y - gap); lo[j2] = Math.max(lo[j2], Y + gap); } }
        }
        const u2 = soft(up, Math.min).map((y) => Math.max(T, T + (y - T) * grow)), l2 = soft(lo, Math.max).map((y) => Math.min(B, B - (B - y) * grow));
        row('YAWN’N', X0, wd, new Array(COLS).fill(T), u2, CR); row('CREATE', X0, wd, l2, new Array(COLS).fill(B), CR);
      }
    }
    if (F > 126) { c.fillStyle = `rgba(0,0,0,${ease(F, 128, 150)})`; c.fillRect(0, 0, w, h); }
    if (F > 50) made();
    if (q > 0) FLY.forEach((o) => { // out of the dark: our work, and small lines from the night shift
      const t = (q - o.at) / o.len;
      if (t <= 0 || t >= 1) return;
      if (o.say) {
        const g = 0.82 + t * 0.26, px = (phone ? 17 : 24) * r * g, x = w * (0.5 + (o.x - 0.5) * g), y = h * (0.5 + (o.y - 0.5) * g);
        c.globalAlpha = ease(t, 0, 0.16) * (1 - ease(t, 0.8, 1)); c.fillStyle = o.col; c.font = `700 ${px.toFixed(1)}px Arc, Arial`; c.textAlign = o.x === 0.5 ? 'center' : o.x < 0.5 ? 'left' : 'right';
        o.say.split('|').forEach((s, i) => c.fillText(s, x, y + i * px * 1.15)); c.globalAlpha = 1;
        return;
      }
      if (!o.m.ok) return;
      const m = o.m, deep = 0.16 / (1.16 - t), s = Math.max(w * 0.34, h * 0.4) * deep * 2.5, r2 = Math.max(w, h) * 0.62 * deep * 1.25;
      c.save(); c.translate(w / 2 + Math.cos(o.an) * r2, h / 2 + Math.sin(o.an) * r2 * 0.8); c.rotate(o.rot);
      c.globalAlpha = ease(t, 0, 0.12); c.drawImage(m, -s / 2, -s * m.naturalHeight / m.naturalWidth / 2, s, s * m.naturalHeight / m.naturalWidth); c.restore();
    });
  };
  const FLY = [];
  const made = () => {
    if (FLY.length) return;
    const pic2 = (n) => { const m = new Image(); m.src = `img/${tall ? 's/' : ''}${n}.webp`; m.decode().then(() => { m.ok = true; dirty = true; }, () => {}); return m; };
    ['work-thicc', 'work-masla', 'work-khan-kulfi', 'work-hudhud', 'dunk-blade', 'work-jalebi-jameel', 'work-lap-two', 'work-unpale'].forEach((n, i) => FLY.push({ m: pic2(n), at: 0.47 + i * 0.033, len: 0.3, an: i * 2.4 + 0.5, rot: Math.sin(i * 5) * 0.16 }));
    [ // line, where it sits, when it shows
      ['It’s 3 am in Lahore.', 0.14, 0.3, 0], ['The lights are still on.', 0.86, 0.66, 0.04], ['Can the logo|be bigger?', 0.84, 0.24, 0.09], ['Yes. It can.', 0.2, 0.76, 0.13],
      ['final_final_v7', 0.12, 0.52, 0.17], ['“Make it pop.”', 0.88, 0.45, 0.21], ['One more idea,|then we sleep.', 0.18, 0.24, 0.26], ['We didn’t sleep.', 0.82, 0.8, 0.29], ['Fine. Look at this.', 0.5, 0.5, 0.33],
    ].forEach(([say, x, y, at], i) => FLY.push({ say, x, y, at, len: 0.25, col: i % 3 === 2 ? '#EE92C6' : CR }));
    FLY.sort((x, y) => (x.say ? 1 : 0) - (y.say ? 1 : 0) || y.at - x.at); // words stay on top
  };

  const CUT = 0.61;
  let sp = 0, then = performance.now();
  const tick = (now) => {
    requestAnimationFrame(tick);
    const dt = Math.min(64, now - then); then = now;
    const run = top.offsetHeight - innerHeight, y = scrollY;
    document.body.classList.toggle('moving', y > run * 0.02);
    document.body.classList.toggle('past', y > run + innerHeight * 0.7);
    if (y > run + innerHeight) return;
    want = Math.min(1, Math.max(0, y / run));
    sp += (want - sp) * (calm ? 1 : 1 - Math.exp(-dt / 110));
    if (Math.abs(want - sp) < 0.00004) sp = want;
    if (sp === drawn && !dirty) return;
    dirty = false; drawn = sp;
    const push = PUSH ? Math.min(1, sp / PUSH) : 1, s2 = Math.max(0, (sp - PUSH) / (1 - PUSH)), f = Math.min(1, s2 / CUT); cur = f * LAST;
    const base = Math.round(cur);
    for (let i = Math.max(0, base - NEAR); i <= Math.min(LAST + 1, base + NEAR); i++) decode(i);
    for (let i = 0; i < N; i++) if (pic[i] && i % 16 && Math.abs(i - base) > NEAR + 4) { pic[i].close(); pic[i] = null; }
    scene(f, Math.max(0, (s2 - CUT + 0.04) / (1.04 - CUT)), push);
    name.style.transform = `translateY(${ease(f, 0.015, 0.16) * 115}%)`;
  };
  requestAnimationFrame(tick);
}
}
