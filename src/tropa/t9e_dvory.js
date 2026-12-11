// ===================== ДВОРЫ: 415-й микрорайон, ул. Героев Тулы, 13. Ноябрь, 14:50 =====================
// Сюжет: после школы ты дошёл до своего двора. Ключа нет, домофон молчит, часы стоят на 14:50.
const DV_LORE = [
  '«Обед на плите, разогрей. Ключ у тёти Вали из 45-й. Буду в шесть.<br><i>— Мама</i>»<br><br><span style="font-size:14px">На обороте твоим почерком: «Тёти Вали нет дома. Никого нет дома».</span>',
  'Если ты читаешь это — значит, ты опять стоишь во дворе в 14:50.<br>Ты приходишь сюда каждый раз, когда засыпаешь.<br>И каждый раз не помнишь.',
  'Часы здесь не идут. Без десяти три, ноябрь, дождь только что кончился.<br>Это не день. Это фотография дня.',
  'Помнишь лужу у третьего подъезда? В ней вся девятиэтажка — вверх ногами.<br>Ты думал, что там, внизу, второй город.',
  'Весной вы уехали. Двор никуда не делся — это ты ушёл.<br>А кусок тебя так и стоит здесь с рюкзаком и без ключа.',
  'Тропа, дача, школа, лагерь, электричка — всё это отсюда.<br>Каждое место, куда ты так и не вернулся, прячет ключ.',
  'Подъезды открываются не все.<br>Те, что открыты, ведут не домой.',
  'Не стой на дороге. Машины здесь не тормозят —<br>им не для кого.',
  'В окнах горит свет. Из форточки первого этажа пахнет жареным луком.<br>Ни в одном окне тебя не ждут: там всё ещё 14:50.',
  'Один ключ — здесь, во дворах.<br>Ищи площадку, где у домика самая яркая крыша. Она к юго-западу: за детским садом, через дорогу.',
  'Бабушкины ворота на даче — единственная дверь, которая помнит, где ты живёшь на самом деле.',
  'Когда соберёшь все ключи и откроешь ворота — поднимись домой и ляг на свою кровать.<br>Минута пойдёт дальше. Мама придёт в шесть. Ты проснёшься. Обещаю.<br><i>— Ты</i>',
];
const DV_GREET = ['«Продам гараж. Звонить после шести».', '«Пропал кот. Серый, отзывается на Ваську. Нашедшему — спасибо».', '«Уважаемые жильцы! 15 ноября отключение горячей воды».', '«Куплю волосы, часы, значки». Телефон оторван.', '«Не ставьте машины на газон!!!» — буквы поплыли от дождя.'];
const DV_STREETS = ['Героев Тулы', 'Академика Бардина', 'Менжинского', 'Жолудева', 'Николая Отрады', 'Мясникова', 'Луговского', 'Клименко'];
const DV_HOME = { x: 20 - 40 / 3, z: 23.5 };
function dvLS(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
// звуки района: собака, трамвай с Тракторозаводской, скрип качелей, капли
function dvAmbient() { if (!AC) return; const t = Math.random(), pan = Math.random() * 2 - 1;
  if (t < 0.35) { for (let k = 0; k < 3 + ((Math.random() * 3) | 0); k++) setTimeout(() => burst(0.11, 'bandpass', 480 + Math.random() * 120, 3, 0.09, pan), k * 330); }
  else if (t < 0.65) { burst(3.5, 'lowpass', 90, 0.7, 0.35, pan); setTimeout(() => blip([1320, 1320], 0.5, 'sine', 0.012), 900); setTimeout(() => { for (let k = 0; k < 6; k++) setTimeout(() => burst(0.06, 'lowpass', 260, 1, 0.1, pan), k * 380); }, 300); }
  else if (t < 0.85) creak();
  else { for (let k = 0; k < 5; k++) setTimeout(() => blip([1500 + Math.random() * 900], 0.07, 'sine', 0.015), k * (180 + Math.random() * 300)); } }

if (DVOR) {
  if (ALT) DV_LORE.splice(0, DV_LORE.length,
    'Это не твой двор. Он просто так выглядит.<br><i>Посчитай окна. Их на одно больше, чем вчера.</i>',
    'Не смотри на них долго. И не отворачивайся.<br>Они ходят, только когда ты не видишь.',
    'Голуби не улетают. Они висят. Время здесь застряло между взмахами.',
    'Часы идут назад. Если дойдут до 14:50:00 — <b>что-то</b> начнётся заново.',
    'Дома не стоят на земле. Им здесь незачем.',
    'В окнах свет красный. Там кто-то стоит. Там всегда кто-то стоит.',
    'Чёрные шары — это дыры. Тронешь — окажешься где-то ещё. Может, ближе к выходу. Может, нет.',
    'Мама сказала: если двор станет красным — найди открытый подъезд и выходи.',
    'Домофон шепчет. Не называй ему своё имя.',
    'Ты уже был здесь. Ты всегда здесь был.',
    'Выход есть. Подъезд, у которого дверь не заперта.',
    '<i>14:50 · 14:50 · 14:50 · 14:50 · 14:50</i>');
  const homeRoute = !ALT && !FAR;
  if (homeRoute) DV_LORE[9] = 'Один ключ — здесь, во дворе дома № 13.<br>Иди по бетонной дорожке от доски объявлений мимо навеса к домику с пёстрой крышей.';
  KEY_POS.dvory = homeRoute ? [21.5, 0, -25.5] : [-187.5, 0, 100.5]; window.__game && (window.__game.home = { x: 36, z: 26, n: 'К дому 13' });
  const FINAL = dvLS('dream_final') === '1';
  SPAWN = { x: 8, z: 2, yaw: 0 };                       // спавн — во дворе дома № 13, лицом на север
  P.x = SPAWN.x; P.z = SPAWN.z; P.yaw = SPAWN.yaw; P.pitch = 0.04;
  // --- фасады: серый кирпич, окна с тюлем, редкий тёплый свет ---
  // пары окон, как в доме № 13: широкое (3 створки) и узкое (2 створки)
  const winW = (o, c) => o.pair ? (c % 2 === 0 ? 2.1 : 1.4) : o.ww;
  const mull = (g, x, y, ww, wh, wm) => { const n = wm > 1.8 ? 3 : 2; for (let k = 1; k < n; k++) g.fillRect(x + ww * k / n - 2, y, 4, wh); };
  // силикатный кирпич по фото: светлый серо-бежевый, тонкие тёмные швы, тычковый ряд через пять ложковых
  if (PBR.brick) { const S = 1024, rows = 20, rh = S / rows, bl = S / 6, r0 = rng(77);
    const col = document.createElement('canvas'), hgt = document.createElement('canvas'), rgh = document.createElement('canvas'); col.width = col.height = hgt.width = hgt.height = rgh.width = rgh.height = S;
    const g = col.getContext('2d'), h = hgt.getContext('2d'), q = rgh.getContext('2d');
    g.fillStyle = '#6e6660'; g.fillRect(0, 0, S, S); h.fillStyle = '#202020'; h.fillRect(0, 0, S, S); q.fillStyle = '#ff00ff'; q.fillRect(0, 0, S, S);
    for (let i = 0; i < rows; i++) { const hdr = i % 6 === 5, L = hdr ? bl * 0.48 : bl, off = hdr ? bl * 0.24 : (i % 2) * bl / 2, y = i * rh;
      for (let x = -L + off; x < S + L; x += L) { const v = (r0() - 0.5) * 22, pk = r0() < 0.25 ? 8 : 0, base = 196 + v; g.fillStyle = `rgb(${base + pk},${base - 6 + pk * 0.3},${base - 14})`;
        const draw = (dx) => { g.fillRect(x + dx + 2.5, y + 2.5, L - 5, rh - 5); h.fillStyle = `rgb(${200 + r0() * 40 | 0},0,0)`; h.fillRect(x + dx + 2.5, y + 2.5, L - 5, rh - 5); q.fillStyle = `rgb(0,${200 + r0() * 40 | 0},0)`; q.fillRect(x + dx + 2.5, y + 2.5, L - 5, rh - 5); };
        draw(0);
        for (let k = 0; k < 6; k++) { g.fillStyle = `rgba(${r0() < 0.5 ? '0,0,0' : '255,255,255'},${0.04 + r0() * 0.06})`; g.fillRect(x + r0() * L, y + 3 + r0() * (rh - 8), 3 + r0() * 14, 2 + r0() * 4); } } }
    for (let i = 0; i < 40; i++) { const x = r0() * S, w = 6 + r0() * 30, gr = g.createLinearGradient(0, 0, 0, S); gr.addColorStop(0, 'rgba(60,50,40,0)'); gr.addColorStop(0.5, `rgba(60,50,40,${0.05 + r0() * 0.08})`); gr.addColorStop(1, 'rgba(60,50,40,0)'); g.fillStyle = gr; g.fillRect(x, 0, w, S); }
    const tex = (c, srgb) => { const t = texFrom(c, srgb); return t; };
    PBR.brick = { map: tex(col, true), nor: tex(normalFromHeight(hgt, 2.2), false), arm: tex(rgh, false) }; }
  function facade(seed, o) {
    const W = 1024, H = 784, mx = W / 36, my = H / 28, r = rng(seed);
    const cc = document.createElement('canvas'), ec = document.createElement('canvas'); cc.width = ec.width = W; cc.height = ec.height = H;
    const g = cc.getContext('2d'), e = ec.getContext('2d');
    const PB = o.brick && PBR.brick;
    if (PB) g.clearRect(0, 0, W, H); else { g.fillStyle = o.wall; g.fillRect(0, 0, W, H); } e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
    if (o.brick && !PB) { for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < 0.55 ? '0,0,0' : '255,255,255'},${0.03 + r() * 0.07})`; g.fillRect(((r() * 128) | 0) * 8, ((r() * 262) | 0) * 3, 8, 3); }
      g.fillStyle = 'rgba(0,0,0,0.13)'; for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1); g.fillStyle = 'rgba(0,0,0,0.08)'; for (let y = 0, k = 0; y < H; y += 3, k++) for (let x = (k % 2) * 4; x < W; x += 8) g.fillRect(x, y, 1, 3); }
    for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < 0.6 ? '0,0,0' : '255,255,255'},${0.02 + r() * 0.04})`; g.fillRect(r() * W, r() * H, 6 + r() * 40, 6 + r() * 40); }
    const Y = (m) => H - m * my;
    g.fillStyle = o.plinth; g.fillRect(0, Y(o.base), W, o.base * my);
    { const gr = g.createLinearGradient(0, Y(o.base + 1.6), 0, H); gr.addColorStop(0, 'rgba(60,50,40,0)'); gr.addColorStop(0.45, 'rgba(60,50,40,0.18)'); gr.addColorStop(1, 'rgba(45,38,30,0.5)'); g.fillStyle = gr; g.fillRect(0, Y(o.base + 1.6), W, (o.base + 1.6) * my);
      for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(50,42,34,${0.1 + r() * 0.2})`; const x = r() * W, h = (0.1 + r() * 0.6) * my; g.fillRect(x, H - h, 1 + r() * 3, h); } }
    if (!PB) g.strokeStyle = 'rgba(0,0,0,0.22)'; else g.strokeStyle = 'rgba(0,0,0,0)'; g.lineWidth = 2; for (let f = 0; f <= o.floors; f++) { g.beginPath(); g.moveTo(0, Y(o.base + f * o.fh)); g.lineTo(W, Y(o.base + f * o.fh)); g.stroke(); }
    const ACC = ['#2f6fb0', '#e08a2a', '#6aa84f', '#c94a3a'];
    if (o.panel) { const SEC = o.sec || [o.wall];   // секции разного цвета по подъездам, как на фото
      for (let x = 0; x < 36; x += 12) { g.fillStyle = SEC[(x / 12) % SEC.length]; g.fillRect(x * mx, 0, 12 * mx, Y(o.base)); }
      for (let x = 0; x < 36; x += 3) for (let f = 0; f <= o.floors; f++) { g.fillStyle = `rgba(${r() < 0.5 ? '40,35,30' : '255,255,250'},${0.02 + r() * 0.05})`; g.fillRect(x * mx, Y(o.base + (f + 1) * o.fh), 3 * mx, o.fh * my); }
      for (let x = 0; x <= 36; x += 3) for (let f = 0; f <= o.floors; f++) if (r() < 0.45) { const y0 = Y(o.base + (f + 1) * o.fh), L = (0.4 + r() * 1.6) * my, gr = g.createLinearGradient(0, y0, 0, y0 + L); gr.addColorStop(0, 'rgba(40,36,30,0.22)'); gr.addColorStop(1, 'rgba(40,36,30,0)'); g.fillStyle = gr; g.fillRect(x * mx - 3, y0, 6 + r() * 6, L); }
      g.strokeStyle = 'rgba(60,55,48,0.45)'; g.lineWidth = 2.5; for (let x = 0; x <= 36; x += 3) { g.beginPath(); g.moveTo(x * mx, 0); g.lineTo(x * mx, Y(o.base)); g.stroke(); }
      for (let f = 0; f <= o.floors; f++) { g.beginPath(); g.moveTo(0, Y(o.base + f * o.fh)); g.lineTo(W, Y(o.base + f * o.fh)); g.stroke(); }
      g.fillStyle = 'rgba(30,28,25,0.08)'; for (let i = 0; i < 40; i++) g.fillRect(r() * W, 0, 2 + r() * 5, Y(o.base) * (0.2 + r() * 0.8)); }
    for (let f = 0; f < o.floors; f++) for (let c = 0; c < 36 / o.cw; c++) {
      if (o.balc && c % 4 === 1) { // лоджия: ниша на всю ячейку, остеклённая или открытая
        const lx0 = c * o.cw * mx + 3, lw = o.cw * mx - 6, ly0 = Y(o.base + (f + 1) * o.fh) + 3, lh = o.fh * my - 6, glz = r() < 0.65;
        g.fillStyle = '#3a3c3f'; g.fillRect(lx0, ly0, lw, lh); g.fillStyle = o.wall; g.fillRect(lx0, ly0 + lh * 0.55, lw, lh * 0.45); g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(lx0, ly0 + lh * 0.55, lw, 3);
        if (glz) { const gr = g.createLinearGradient(lx0, ly0, lx0 + lw, ly0 + lh * 0.55); gr.addColorStop(0, '#9aa6b2'); gr.addColorStop(1, '#5c6874'); g.fillStyle = gr; g.fillRect(lx0 + 2, ly0 + 2, lw - 4, lh * 0.55 - 2); g.fillStyle = '#f0f0ec'; for (let k = 0; k <= 4; k++) g.fillRect(lx0 + k * (lw - 4) / 4, ly0, 4, lh * 0.55); g.fillRect(lx0, ly0, lw, 4); g.fillRect(lx0, ly0 + lh * 0.55 - 3, lw, 4); }
        else if (r() < 0.3) for (let k = 0; k < 3 + ((r() * 3) | 0); k++) { g.globalAlpha = 0.45; g.fillStyle = ['#6a5450', '#545a66', '#9a968c', '#58605a', '#7a7262'][(r() * 5) | 0]; g.fillRect(lx0 + 8 + r() * (lw - 30), ly0 + 8, 6 + r() * 14, lh * (0.08 + r() * 0.14)); g.globalAlpha = 1; }
        continue; }
      const wm = winW(o, c), tall = false, ww = wm * mx, wh = (tall ? 2.15 : o.wh) * my, x = (c * o.cw + (o.cw - wm) / 2) * mx, y = Y(o.base + f * o.fh + (tall ? 0.1 : o.sill)) - wh;
      if (o.accent && r() < 0.3) { g.fillStyle = ACC[(r() * 4) | 0]; g.fillRect(c * o.cw * mx + 2, Y(o.base + (f + 1) * o.fh) + 2, o.cw * mx - 4, o.fh * my - 4); }
      g.fillStyle = 'rgba(25,22,18,0.12)'; g.fillRect(x + ww * 0.2, y + wh, ww * 0.6, 14 + r() * 40); if (r() < 0.35) { const sx2 = x + ww * (0.1 + r() * 0.8), sl = 20 + r() * 70, gr2 = g.createLinearGradient(0, y + wh, 0, y + wh + sl); gr2.addColorStop(0, 'rgba(110,60,30,0.35)'); gr2.addColorStop(1, 'rgba(110,60,30,0)'); g.fillStyle = gr2; g.fillRect(sx2, y + wh, 2 + r() * 3, sl); }                          // потёк под подоконником
      const lit = r() < o.lit, t = r(), glow = t < 0.08 ? '#a8c0ff' : t < 0.3 ? '#ffe6c0' : t < 0.7 ? '#ffcf8a' : '#ffbe6a';
      g.fillStyle = o.frame; g.fillRect(x - 4, y - 4, ww + 8, wh + 8);
      if (lit) { g.fillStyle = glow; g.fillRect(x, y, ww, wh); e.fillStyle = glow; e.fillRect(x, y, ww, wh);
        if (r() < 0.7) { const cw = ww * (0.15 + r() * 0.25), cl = ['#7a3a2a', '#8a6a3a', '#3a4a6a', '#6a6a4a'][(r() * 4) | 0]; for (const k of [0, 1]) { g.fillStyle = cl; e.fillStyle = 'rgba(80,40,15,0.85)'; const xx = k ? x + ww - cw : x; g.fillRect(xx, y, cw, wh); e.fillRect(xx, y, cw, wh); } }
        if (r() < 0.1) { const sx = x + ww * (0.3 + r() * 0.4), sy = y + wh * 0.45; for (const c2 of [g, e]) { c2.fillStyle = 'rgba(8,6,5,0.92)'; c2.beginPath(); c2.arc(sx, sy, ww * 0.1, 0, 6.28); c2.fill(); c2.fillRect(sx - ww * 0.2, sy + ww * 0.12, ww * 0.4, wh); } }
        e.fillStyle = 'rgba(0,0,0,0.35)'; mull(e, x, y, ww, wh, wm);
      } else { const gr = g.createLinearGradient(x, y, x + ww * 0.4, y + wh); gr.addColorStop(0, '#8793a0'); gr.addColorStop(0.55, '#4a5560'); gr.addColorStop(1, '#6b7782'); g.fillStyle = gr; g.fillRect(x, y, ww, wh);
        const cur = r(); if (cur < 0.55) { g.fillStyle = 'rgba(236,234,224,0.5)'; g.fillRect(x, y + wh * 0.1, ww, wh * 0.9); } else if (cur < 0.75) { g.fillStyle = ['rgba(150,90,70,0.6)', 'rgba(90,110,140,0.6)', 'rgba(140,130,90,0.6)'][(r() * 3) | 0]; g.fillRect(x, y, ww * 0.3, wh); g.fillRect(x + ww * 0.7, y, ww * 0.3, wh); }
        if (r() < 0.14) { g.fillStyle = '#3d6a3a'; g.beginPath(); g.arc(x + ww * (0.2 + r() * 0.6), y + wh - 9, 7, 0, 6.28); g.fill(); } }
      g.fillStyle = o.frame; mull(g, x, y, ww, wh, wm);
    }
    const mk = (c) => { const t = texFrom(c, true); t.repeat.set(1 / 36, 1 / 28); return t; };
    const m = std({ map: mk(cc), emissiveMap: mk(ec), emissive: 0xffffff, emissiveIntensity: o.ei || 1.3, roughness: 0.92 }); m.userData.wc = lin(hexc(parseInt(o.wall.slice(1), 16), 0.8));
    if (PB) { const rp = (t) => { const c = t.clone(); c.repeat.set(1 / 1.5, 1 / 1.5); c.needsUpdate = !!t.image; (_clones[Object.keys(PBR.tex).find((k) => PBR.tex[k] === t)] || []).push(c); return c; };
      m.normalMap = rp(PBR.brick.nor); m.roughnessMap = rp(PBR.brick.arm); m.roughness = 1; const tb = rp(PBR.brick.map), wallC = new THREE.Color(o.wall);
      m.onBeforeCompile = (sh) => { sh.uniforms.tBrick = { value: tb }; sh.uniforms.uWall = { value: wallC };
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tBrick; uniform vec3 uWall; float fWall = 0.0;')
          .replace('#include <map_fragment>', `#include <map_fragment>
            fWall = 1.0 - diffuseColor.a; vec3 brT = texture2D(tBrick, vNormalMapUv).rgb; float brL = dot(brT, vec3(0.299, 0.587, 0.114));
            vec3 brick = brT * 1.05; diffuseColor.rgb = mix(diffuseColor.rgb, brick, fWall); diffuseColor.a = 1.0;`)
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(0.22, roughnessFactor, fWall);')
          .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize(mix(nonPerturbedNormal, normal, fWall));'); }; }
    m.userData.o = o; return m;
  }
  const FAC = [  // светлый силикатный кирпич (как дом № 13), кремовые панельки, пятиэтажка
    facade(11, { pair: true, wall: '#cdcac2', plinth: '#8a8278', frame: '#f4f4f0', base: 1.6, fh: 2.8, floors: 9, cw: 3, ww: 1.5, wh: 1.45, sill: 0.85, lit: 0.1, balc: true, brick: true }),
    facade(23, { pair: true, wall: '#c4c1b9', plinth: '#7e776e', frame: '#f2f2ee', base: 1.6, fh: 2.8, floors: 9, cw: 3, ww: 1.5, wh: 1.45, sill: 0.85, lit: 0.12, balc: true, brick: true }),
    facade(37, { sec: ['#e7e5df', '#e2d5bd', '#dccfd6'], wall: '#e0d6bd', plinth: '#8a8070', frame: '#f4f2ea', base: 1.6, fh: 2.8, floors: 9, cw: 3, ww: 1.5, wh: 1.45, sill: 0.85, lit: 0.1, balc: true, panel: true }),
    facade(41, { pair: true, wall: '#c9c4b8', plinth: '#7a7268', frame: '#f0efe8', base: 1.2, fh: 2.8, floors: 5, cw: 3, ww: 1.4, wh: 1.4, sill: 0.85, lit: 0.12, balc: true, brick: true }),
    facade(47, { sec: ['#dccfd6', '#e9e7e2', '#e5dac6'], wall: '#e6e3da', plinth: '#8c8a84', frame: '#f6f6f2', base: 1.6, fh: 2.8, floors: 9, cw: 3, ww: 1.5, wh: 1.45, sill: 0.85, lit: 0.1, balc: true, panel: true }),
  ];
  // фасад дома 13 по фото автора (сгенерирован): атлас 4 варианта окон × 2 ряда = 24.8 × 11.2 м, бесшовный
  const DOM13 = PBR_ON ? (() => { const t = pbrT('tex/ai/dom13_facade_atlas.jpg', true, 1 / 24.8, 1 / 11.2); t.offset.set(0, -(1.6 - 0.15) / 11.2); return std({ map: t, roughness: 0.88 }); })() : null;
  // панельки по фото автора (сгенерированы): 3 цветные секции (белая, бежевая, сиренево-розовая) × 4 этажа = 36 × 11.2 м
  const PANELM = PBR_ON ? (() => { const t = pbrT('tex/ai/panel_atlas.jpg', true, 1 / 36, 1 / 11.2); t.offset.set(0, -1.6 / 11.2); return std({ map: t, roughness: 0.9 }); })() : null;
  // сгенерированные материалы двора: дверь подъезда, побелка портала, цоколь, контейнер, профнастил
  const AIM = (f, rx, ry, o = {}) => PBR_ON ? std(Object.assign({ map: pbrT('tex/ai/' + f, true, rx, ry), roughness: 0.9 }, o)) : null;
  const ENTR = AIM('dv_entr_door.jpg', 1 / 1.1, 1 / 2.14, { roughness: 0.55, metalness: 0.25 }), WHW = AIM('dv_whitewash.jpg', 1 / 1.5, 1 / 1.5), PLINTH = AIM('dv_plinth.jpg', 1 / 1.6, 1 / 1.6),
    CONT = AIM('dv_container.jpg', 1, 1, { roughness: 0.6, metalness: 0.35 }), PROFM = AIM('dv_prof.jpg', 1 / 2, 1 / 2, { roughness: 0.6, metalness: 0.3 });
  // дешёвые сгенерированные: второй кирпич, пятиэтажки, крыши, лавочки, газовая труба, щебень
  const BRICK2M = AIM('facade_brick2.jpg', 1 / 6, 1 / 5.6), FIVEM = AIM('facade_5et.jpg', 1 / 6, 1 / 5.6), ROOFM = AIM('dv_roof.jpg', 1 / 3, 1 / 3),
    BENCHM = AIM('dv_bench.jpg', 1, 1, { roughness: 0.8 }), GASM = AIM('dv_gaspipe.jpg', 1 / 0.5, 1 / 0.5, { roughness: 0.5, metalness: 0.4 }), BALLM = AIM('dv_ballast.jpg', 1 / 2, 1 / 2);
  if (BRICK2M) BRICK2M.map.offset.set(0, -1.6 / 5.6); if (FIVEM) FIVEM.map.offset.set(0, -1.2 / 5.6);
  // ALTERNATIVE: те же фасады, но «не те» (сгенерированы правкой оригиналов)
  const ALTDOM = ALT ? AIM('alt_dom13.jpg', 1 / 6.2, 1 / 5.6) : null, ALTPAN = ALT ? AIM('alt_panel.jpg', 1 / 12, 1 / 11.2) : null;
  if (ALTDOM) { ALTDOM.map.offset.set(0, -(1.6 - 0.15) / 5.6); ALTDOM.emissiveMap = ALTDOM.map; ALTDOM.emissive = new THREE.Color(0.5, 0.06, 0.04); }
  if (ALTPAN) { ALTPAN.map.offset.set(0, -1.6 / 11.2); ALTPAN.emissiveMap = ALTPAN.map; ALTPAN.emissive = new THREE.Color(0.5, 0.06, 0.04); }
  const SAD = facade(59, { wall: '#e4dac2', plinth: '#9a8a74', frame: '#f4f2ec', base: 0.6, fh: 3.3, floors: 2, cw: 3, ww: 1.6, wh: 1.5, sill: 0.9, lit: 0.08, balc: false });
  const mkWin = (key, W2, n) => { const H2 = 1.45, fw = 0.07, d = 0.1, frame = new Bag(), sill = new Bag(), glass = new Bag(), add = (bag, x, y, z, sx, sy, sz) => bag.add(new THREE.BoxGeometry(sx, sy, sz), new THREE.Matrix4().makeTranslation(x, y, z));
    add(frame, -W2 / 2 + fw / 2, H2 / 2, d / 2, fw, H2, d); add(frame, W2 / 2 - fw / 2, H2 / 2, d / 2, fw, H2, d); add(frame, 0, H2 - fw / 2, d / 2, W2, fw, d); add(frame, 0, fw / 2, d / 2, W2, fw, d);
    for (let k = 1; k < n; k++) add(frame, -W2 / 2 + W2 * k / n, H2 / 2, d * 0.45, 0.06, H2 - fw * 2, d * 0.7);
    add(sill, 0, -0.03, 0.12, W2 + 0.16, 0.035, 0.26); add(sill, 0, H2 + 0.06, 0.04, W2 + 0.2, 0.1, 0.08);
    glass.add(new THREE.PlaneGeometry(W2 - fw * 2, H2 - fw * 2), new THREE.Matrix4().makeTranslation(0, H2 / 2, 0.035));
    const mF = new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.35, metalness: 0 }), mS = new THREE.MeshStandardMaterial({ color: 0x9a9a98, roughness: 0.45, metalness: 0.6 });
    const mG = new THREE.MeshStandardMaterial({ color: 0x8a96a4, roughness: 0.04, metalness: 1, transparent: true, opacity: 0.32, envMapIntensity: 1.4, depthWrite: false });
    PROTO[key] = { parts: [[mF, frame.build()], [mS, sill.build()], [mG, glass.build()]], col: false }; };
  const mkBalc = (key, glazed) => { const wp = new Bag(), cs = new Bag(), fr = new Bag(), gl = new Bag(), add = (bag, x, y, z, sx, sy, sz) => bag.add(new THREE.BoxGeometry(sx, sy, sz), new THREE.Matrix4().makeTranslation(x, y, z));
    add(cs, 0, 0.06, 0.58, 2.9, 0.12, 1.16); add(wp, 0, 0.62, 1.12, 2.9, 1.0, 0.07); for (const s of [-1, 1]) add(wp, s * 1.42, 0.62, 0.58, 0.07, 1.0, 1.1);
    if (glazed) { add(fr, 0, 2.62, 1.12, 2.9, 0.08, 0.1); add(fr, 0, 1.14, 1.12, 2.9, 0.06, 0.1); for (let k = 0; k <= 4; k++) add(fr, -1.42 + k * 0.71, 1.88, 1.12, 0.06, 1.5, 0.08); for (const s of [-1, 1]) { add(fr, s * 1.42, 1.88, 0.15, 0.06, 1.5, 0.08); add(fr, s * 1.42, 2.62, 0.62, 0.08, 0.08, 1.0); }
      gl.add(new THREE.PlaneGeometry(2.8, 1.45), new THREE.Matrix4().makeTranslation(0, 1.88, 1.11)); for (const s of [-1, 1]) gl.add(new THREE.PlaneGeometry(0.95, 1.45), new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(s * 1.41, 1.88, 0.62));
      add(wp, 0, 2.72, 0.6, 2.96, 0.06, 1.22); }
    const mW = new THREE.MeshStandardMaterial({ color: 0xdedbd2, roughness: 0.75 }), mC = new THREE.MeshStandardMaterial({ color: 0x9a968e, roughness: 0.92 }), mF = new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.35 });
    const mG = new THREE.MeshStandardMaterial({ color: 0x8a96a4, roughness: 0.04, metalness: 1, transparent: true, opacity: 0.3, envMapIntensity: 1.4, depthWrite: false, side: THREE.DoubleSide });
    PROTO[key] = { parts: [[mW, wp.build()], [mC, cs.build()]].concat(glazed ? [[mF, fr.build()], [mG, gl.build()]] : []), col: false }; };
  if (!PROTO.m_balc) { mkBalc('m_balc', true); mkBalc('m_balc_o', false); }
  if (!PROTO.m_win) { mkWin('m_win', 1.5, 2); mkWin('m_win2', 1.4, 2); mkWin('m_win3', 2.1, 3); }
  const SCHOOL = facade(53, { wall: '#a8553c', plinth: '#6a6a66', frame: '#e8e4dc', base: 1.0, fh: 3.6, floors: 3, cw: 3, ww: 2.2, wh: 2.2, sill: 0.9, lit: 0.1, balc: false, brick: true, ei: 1.1 });
  const SCHOOL2 = facade(67, { wall: '#ecebe6', plinth: '#8a8d90', frame: '#3a4046', base: 0.8, fh: 3.6, floors: 3, cw: 3, ww: 2.5, wh: 2.1, sill: 0.9, lit: 0.3, balc: false, accent: true, ei: 1.0 });
  const lampOff = std({ color: 0x9a9a94, roughness: 0.5 });
  const shopGlass = std({ color: 0x555555, emissive: 0xfff4e0, emissiveIntensity: 0.9, map: texFrom(mkCanvas(256, 128, (g, w, h) => { g.fillStyle = '#ddd'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { g.fillStyle = '#556'; g.fillRect(0, 20 + i * 26, w, 5); for (let k = 0; k < 40; k++) { g.fillStyle = ['#c33', '#3a3', '#dd4', '#36c', '#fff'][(k * 7 + i) % 5]; g.fillRect(k * 6.4 + 1, 8 + i * 26, 4, 12); } } g.fillStyle = 'rgba(0,0,0,0.5)'; for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 4, h); })) });
  shopGlass.emissiveMap = shopGlass.map;
  const signCache = new Map();
  function sign(text, bg, fg, w = 512, font = 'bold 66px sans-serif', lit = 0) { const k = text + bg + lit; if (signCache.has(k)) return signCache.get(k); const m = signMat(text, bg, fg, w, 112, font); if (lit) { m.emissiveMap = m.map; m.emissive = new THREE.Color(0xffffff); m.emissiveIntensity = lit; } signCache.set(k, m); return m; }
  const plate = (text) => sign(text, '#1f3f8f', '#fff', 512, 'bold 44px sans-serif');
  const RED = lin([0.55, 0.2, 0.15]), YEL = lin([0.75, 0.6, 0.2]), BLU = lin([0.22, 0.36, 0.56]), GRN = lin([0.24, 0.42, 0.3]), CRM = lin([0.8, 0.76, 0.62]), RUST = lin([0.36, 0.2, 0.12]);
  const peel = (c, r) => c.map((v) => v * (0.7 + r() * 0.4));
  const SMELLS = [];
  const smell = (K, x, z, text) => SMELLS.push({ x, z, text, group: K.group });
  const PUT = (K, key, x, y, z, ry = 0, s = 1, sy = s) => K.put(key, new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromAxisAngle(UP, ry), new V3(s, sy, s)));

  // --- уличные фонари (днём не горят) и провода ---
  function lampPole(K, x, z, ax, az) { const { b } = K; if (window.__poles) window.__poles.push({ x, z, g: K.group }); if (PROTO.m_pole) PUT(K, 'm_pole', x, 0, z, K.r() * 6, 1.25, 0.95); else b.cyl(M.metal, x, 3.2, z, 0.09, 0.06, 6.4, 8, PAINT.dark); b.pipe(M.metal, new V3(x, 6.3, z), new V3(x + ax * 1.3, 6.45, z + az * 1.3), 0.04, PAINT.dark);
    b.box(lampOff, x + ax * 1.4, 6.38, z + az * 1.4, 0.55, 0.12, 0.28, null, 0, Math.atan2(az, ax) * -1); b.collide(x, z, 0.15, 0.15); K.take(x, z, 0.6); }
  function wire(b, a, c, sag) { if (window.__wireBuf) window.__wireBuf.push({ a: a.clone(), c: c.clone(), sag }); const N = 8; for (let k = 0; k < N; k++) { const t0 = k / N, t1 = (k + 1) / N, s0 = Math.sin(t0 * Math.PI) * sag, s1 = Math.sin(t1 * Math.PI) * sag; b.lines.push(new V3(lerp(a.x, c.x, t0), lerp(a.y, c.y, t0) - s0, lerp(a.z, c.z, t0)), new V3(lerp(a.x, c.x, t1), lerp(a.y, c.y, t1) - s1, lerp(a.z, c.z, t1))); } }
  function bench(K, x, z, ry) { const { b, r } = K; if (window.__benches) window.__benches.push({ x, z, ry, g: K.group }); b.push(x, 0, z, ry); b.box(BENCHM || M.plank, 0, 0.45, 0, 1.8, 0.05, 0.42, peel(GRN, r)); b.box(BENCHM || M.plank, 0, 0.8, -0.2, 1.8, 0.3, 0.05, peel(GRN, r)); for (const s of [-0.7, 0.7]) b.box(M.conc, s, 0.22, 0, 0.12, 0.44, 0.4, shade(0.7)); DEC(b, D_SH, 0, 0, 2.4, 1.0); b.collide(0, 0, 0.9, 0.25); b.pop(); K.take(x, z, 1.1); }
  // --- наземные декали: контактные тени, затенение у стен, опавшие листья, мусор ---
  const decM = (c) => { const t = texFrom(c, true); return new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); };
  const D_SH = decM(mkCanvas(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(8,7,6,0.78)'); gr.addColorStop(0.55, 'rgba(8,7,6,0.5)'); gr.addColorStop(1, 'rgba(8,7,6,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }));
  const D_AO = decM(mkCanvas(8, 64, (g) => { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(10,9,8,0.62)'); gr.addColorStop(0.35, 'rgba(10,9,8,0.25)'); gr.addColorStop(1, 'rgba(10,9,8,0)'); g.fillStyle = gr; g.fillRect(0, 0, 8, 64); }));
  const D_LF = decM(mkCanvas(512, 512, (g) => { const r = rng(42); for (let i = 0; i < 900; i++) { const a = r() * 6.283, d = Math.pow(r(), 0.7) * 240, x = 256 + Math.cos(a) * d, y = 256 + Math.sin(a) * d;
      g.save(); g.translate(x, y); g.rotate(r() * 6.3); g.globalAlpha = 0.55 + r() * 0.45; g.fillStyle = ['#b8892a', '#9a6a22', '#c9a040', '#7a5a2a', '#5e4a30', '#a8823a'][(r() * 6) | 0]; g.beginPath(); g.ellipse(0, 0, 4 + r() * 5, 2 + r() * 3, 0, 0, 6.3); g.fill(); g.restore(); } }));
  const D_LT = decM(mkCanvas(512, 512, (g) => { const r = rng(43); for (let i = 0; i < 70; i++) { const x = 30 + r() * 452, y = 30 + r() * 452; g.save(); g.translate(x, y); g.rotate(r() * 6.3); const t = r();
      g.fillStyle = t < 0.45 ? `rgba(235,233,226,${0.7 + r() * 0.3})` : t < 0.6 ? 'rgba(90,110,150,0.8)' : t < 0.75 ? 'rgba(160,130,90,0.85)' : t < 0.88 ? 'rgba(40,38,36,0.7)' : 'rgba(190,60,50,0.8)'; const w = 3 + r() * 12, h = 2 + r() * 7; g.fillRect(-w / 2, -h / 2, w, h); g.restore(); }
    for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(200,196,186,0.6)'; g.fillRect(r() * 512, r() * 512, 2, 2); } }));
  const D_MH = decM(mkCanvas(128, 128, (g) => { g.fillStyle = '#2a2826'; g.beginPath(); g.arc(64, 64, 62, 0, 6.3); g.fill(); g.strokeStyle = '#4a4440'; g.lineWidth = 5; g.beginPath(); g.arc(64, 64, 56, 0, 6.3); g.stroke(); g.lineWidth = 2.5;
    for (let r2 = 14; r2 < 52; r2 += 9) { g.beginPath(); g.arc(64, 64, r2, 0, 6.3); g.stroke(); } for (let a = 0; a < 16; a++) { g.beginPath(); g.moveTo(64 + Math.cos(a / 16 * 6.28) * 10, 64 + Math.sin(a / 16 * 6.28) * 10); g.lineTo(64 + Math.cos(a / 16 * 6.28) * 52, 64 + Math.sin(a / 16 * 6.28) * 52); g.stroke(); }
    const gr = g.createRadialGradient(64, 64, 30, 64, 64, 64); gr.addColorStop(0, 'rgba(120,70,40,0)'); gr.addColorStop(1, 'rgba(110,60,30,0.6)'); g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 62, 0, 6.3); g.fill(); }));
  const D_TR = decM(mkCanvas(64, 256, (g) => { const r = rng(9); for (const x0 of [12, 52]) for (let y = 0; y < 256; y += 2) { g.fillStyle = `rgba(30,24,18,${0.25 + r() * 0.3})`; const w = 7 + r() * 3; g.fillRect(x0 - w / 2 + Math.sin(y * 0.05) * 1.5, y, w, 2); if (r() < 0.3) { g.fillStyle = 'rgba(20,16,12,0.5)'; g.fillRect(x0 - 3, y, 6, 1); } }
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.15, 'rgba(0,0,0,0)'); gr.addColorStop(0.85, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gr; g.fillRect(0, 0, 64, 256); }));
  if (PBR_ON) { D_MH.map = pbrT('tex/ai/dv_manhole.png', true); D_MH.needsUpdate = true; D_LF.map = pbrT('tex/ai/dv_leaves_decal.png', true); D_LF.needsUpdate = true; }
  const TORG = new THREE.TorusGeometry(0.3, 0.1, 8, 16);
  const DECG = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const ALTSIL = std({ map: texFrom(mkCanvas(64, 160, (g) => { g.fillStyle = '#000'; g.beginPath(); g.ellipse(32, 26, 14, 18, 0, 0, 6.3); g.fill(); g.fillRect(14, 40, 36, 120); g.fillStyle = '#fff'; g.fillRect(25, 24, 4, 3); g.fillRect(36, 24, 4, 3); })), transparent: true, alphaTest: 0.3, emissive: 0x220000, roughness: 1 });
  const ALTSILG = new THREE.PlaneGeometry(0.55, 1.35);
  const DEC = (b, mat, x, z, w, d, ry = 0, y = 0.02) => b.add(mat, DECG, new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromAxisAngle(UP, ry), new V3(w, 1, d)));
  // --- машины во дворах: кроссовер (как «Дастер»), седан, «Нива»; кузов с арками, стёкла, фары, ручки, зеркала ---
  const CARM = new Map(), CDARK = std({ color: 0x1a1b1d, roughness: 0.65 }), CLITE = std({ color: 0xe0ddd4, roughness: 0.12, metalness: 0.4 }), CTAIL = std({ color: 0x7a0c0a, roughness: 0.25 }), CPLATE = std({ color: 0xeeeeea, roughness: 0.5 });
  const CT = {
    suv: { lo: [[-2.12, 0.42], [-2.17, 0.98], [-2.0, 1.07], [1.3, 1.07], [2.08, 0.9], [2.18, 0.62], [2.12, 0.42]], gh: [[-1.98, 1.04], [-1.86, 1.62], [0.7, 1.64], [1.36, 1.06]], W: 1.78, wr: 0.36, wx: [-1.33, 1.32], clad: 1, rails: 1 },
    sed: { lo: [[-2.42, 0.4], [-2.45, 0.86], [-1.35, 0.93], [1.32, 0.93], [2.4, 0.84], [2.45, 0.42]], gh: [[-1.4, 0.91], [-0.9, 1.42], [0.48, 1.44], [1.2, 0.91]], W: 1.76, wr: 0.33, wx: [-1.5, 1.5] },
    niva: { lo: [[-1.84, 0.46], [-1.87, 1.02], [0.98, 1.04], [1.82, 0.93], [1.87, 0.48]], gh: [[-1.84, 1.0], [-1.8, 1.66], [0.48, 1.67], [1.02, 1.03]], W: 1.68, wr: 0.37, wx: [-1.12, 1.08], clad: 1 } };
  function carProto(type, hex) { const key = `car_${type}_${hex}`; if (PROTO[key]) return key; const T = CT[type], W = T.W, R = T.wr + 0.07;
    const paint = CARM.get(hex) || CARM.set(hex, std({ color: hex, roughness: 0.3, metalness: 0.4, envMapIntensity: 1.25, vertexColors: true })).get(hex);
    const pb = new Bag(), db = new Bag(), lb = new Bag(), tb = new Bag(), gb = new Bag(), rb = new Bag(), wb = new Bag(), plb = new Bag(), I = new THREE.Matrix4();
    const T4 = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(1, 1, 1));
    const BX = (bag, sx, sy, sz, x, y, z, rz = 0) => bag.add(new THREE.BoxGeometry(sx, sy, sz), T4(x, y, z, 0, 0, rz));
    // профиль кузова с вырезами колёсных арок
    const lo = T.lo, yb = lo[lo.length - 1][1], pts = lo.slice(); const t0 = Math.asin(Math.min(0.99, (yb - T.wr) / R));
    for (const wx of [T.wx[1], T.wx[0]]) for (let k = 0; k <= 10; k++) { const t = t0 + (Math.PI - 2 * t0) * k / 10; pts.push([wx + R * Math.cos(t), T.wr + R * Math.sin(t)]); }
    const dirt = (p) => { const n = 0.5 + 0.5 * Math.sin(p.x * 7.3 + Math.sin(p.x * 2.1) * 3), k = Math.min(1, Math.max(0, (0.95 - p.y) / 0.55)) * (0.7 + 0.3 * n), sp = Math.max(0, Math.sin(p.x * 23.0) * Math.sin(p.x * 5.7)) * Math.max(0, (1.05 - p.y)) * 0.5;
      const d = Math.min(1, k + sp); return [1 - d * 0.36, 1 - d * 0.42, 1 - d * 0.5]; };
    pb.add(extrude(pts, W, 0.05), I, dirt);
    const g = T.gh; gb.add(extrude(g, W - 0.1), I);
    pb.add(new THREE.BoxGeometry(g[2][0] - g[1][0] + 0.08, 0.05, W - 0.06), T4((g[1][0] + g[2][0]) / 2, g[1][1] + 0.025, 0));
    const bx = (g[0][0] + g[3][0]) / 2 + 0.12; BX(pb, 0.09, g[1][1] - g[0][1], W - 0.06, bx, (g[1][1] + g[0][1]) / 2, 0);
    for (const [a, c] of [[g[0], g[1]], [g[2], g[3]]]) { const dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy); for (const sd of [-1, 1]) BX(pb, L, 0.07, 0.06, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, sd * (W / 2 - 0.08), Math.atan2(dy, dx)); }
    const fx = lo[lo.length - 1][0], rx = lo[0][0], top = Math.max(...lo.map((p) => p[1]));
    for (const sd of [-1, 1]) { const z = sd * (W / 2 + 0.051);
      for (const x of T.wx) { wb.add(new THREE.CylinderGeometry(T.wr, T.wr, 0.22, 22).rotateX(Math.PI / 2), T4(x, T.wr, sd * (W / 2 - 0.12))); rb.add(new THREE.CylinderGeometry(T.wr * 0.6, T.wr * 0.6, 0.03, 16).rotateX(Math.PI / 2), T4(x, T.wr, sd * (W / 2 - 0.01))); db.add(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 8).rotateX(Math.PI / 2), T4(x, T.wr, sd * (W / 2 + 0.01))); }
      // стыки дверей, ручки, зеркала, молдинги
      const dxs = type === 'niva' ? [g[3][0] - 0.05, g[0][0] + 0.25] : [g[3][0] - 0.05, bx, g[0][0] + 0.15];
      for (const x of dxs) BX(db, 0.012, top - yb - 0.12, 0.004, x, (top + yb) / 2 + 0.02, z);
      for (const x of type === 'niva' ? [g[0][0] + 0.45] : [bx + 0.25, g[0][0] + 0.4]) BX(db, 0.16, 0.035, 0.03, x, top - 0.16, z + sd * 0.01);
      BX(pb, 0.06, 0.11, 0.17, g[3][0] - 0.08, g[3][1] + 0.08, sd * (W / 2 + 0.14)); BX(db, 0.04, 0.04, 0.12, g[3][0] - 0.05, g[3][1] + 0.03, sd * (W / 2 + 0.08));
      BX(db, fx - rx - 0.3, 0.05, 0.02, (fx + rx) / 2, yb + 0.22, z);
      if (T.clad) { BX(db, fx - rx - 0.1, 0.13, 0.03, (fx + rx) / 2, yb + 0.03, z + sd * 0.005); for (const x of T.wx) for (let k = 0; k < 7; k++) { const t = t0 + (Math.PI - 2 * t0) * k / 6; BX(db, 0.07, 0.07, 0.03, x + (R + 0.02) * Math.cos(t), T.wr + (R + 0.02) * Math.sin(t), z + sd * 0.006, t); } }
      // фары и фонари
      BX(lb, 0.06, 0.15, 0.36, fx - 0.02 - (type === 'sed' ? 0.0 : 0.05), lo[lo.length - 2][1] - 0.13, sd * (W / 2 - 0.3));
      BX(tb, 0.06, 0.18, 0.3, rx + 0.02, lo[1][1] - 0.18, sd * (W / 2 - 0.25)); }
    BX(db, 0.1, 0.18, W - 0.4, fx + 0.0, yb + 0.25, 0); BX(db, 0.14, 0.18, W + 0.06, fx + 0.03, yb + 0.02, 0); BX(db, 0.14, 0.18, W + 0.06, rx - 0.03, yb + 0.04, 0);
    BX(plb, 0.02, 0.12, 0.52, fx + 0.1, yb + 0.05, 0); BX(plb, 0.02, 0.12, 0.52, rx - 0.1, yb + 0.25, 0);
    if (T.rails) for (const sd of [-1, 1]) { BX(db, g[2][0] - g[1][0] - 0.1, 0.035, 0.04, (g[1][0] + g[2][0]) / 2, g[1][1] + 0.1, sd * (W / 2 - 0.18)); for (const x of [g[1][0] + 0.1, g[2][0] - 0.1]) BX(db, 0.06, 0.08, 0.05, x, g[1][1] + 0.06, sd * (W / 2 - 0.18)); }
    if (type === 'niva') { db.add(new THREE.CylinderGeometry(0.33, 0.33, 0.2, 18).rotateZ(Math.PI / 2), T4(rx - 0.12, 0.78, 0)); }
    PROTO[key] = { parts: [[paint, pb.build()], [M.glass, gb.build()], [CDARK, db.build()], [CLITE, lb.build()], [CTAIL, tb.build()], [M.rubber, wb.build()], [rimMat, rb.build()], [CPLATE, plb.build()]].filter((p) => p[1]) }; return key; }
  const CAR_REAL = [[0xe9e9e6, 34], [0xb4b7ba, 22], [0x8a8d90, 8], [0x16171a, 12], [0x1e2b3e, 7], [0x2e3d30, 7], [0x5a1a18, 5], [0xb8ad94, 5]];
  const carCol = (r) => { let t = r() * 100; for (const [c, w] of CAR_REAL) { if ((t -= w) < 0) return c; } return 0xe9e9e6; };
  function parked(K, x, z, ry) { const { b, r } = K, c = lin(hexc(CAR_PAINT[(r() * CAR_PAINT.length) | 0])); if (PROTO.m_ccar && r() < 0.2) { PUT(K, 'm_ccar', x, 0, z, ry + Math.PI / 2); b.push(x, 0, z, ry); DEC(b, D_SH, 0, 0, 5.0, 2.5, 0, 0.025); b.collide(0, 0, 2.2, 0.9); b.pop(); K.take(x, z, 2.4); return; } const tp = r(), type = tp < 0.42 ? 'suv' : tp < 0.75 ? 'sed' : 'niva', hex = type === 'niva' && r() < 0.5 ? [0x2e3d30, 0xd8d4c8, 0x3a3f44][(r() * 3) | 0] : carCol(r);
    PUT(K, carProto(type, hex), x, 0, z, ry + (r() < 0.5 ? Math.PI : 0)); b.push(x, 0, z, ry); DEC(b, D_SH, 0, 0, type === 'sed' ? 5.4 : 4.9, 2.5, 0, 0.025); if (r() < 0.8) DEC(b, D_TR, (r() < 0.5 ? -1 : 1) * (4.5 + r()), (r() - 0.5) * 0.4, 1.7, 5 + r() * 3, Math.PI / 2 + (r() - 0.5) * 0.3, 0.021); b.collide(0, 0, type === 'sed' ? 2.45 : 2.15, 0.9); b.pop(); K.take(x, z, 2.5); void c; }
  // белая «Волга» восьмидесятых у обочины
  function volga(K, x, z, ry) { { const { b } = K; PUT(K, carProto('sed', 0xe4e2da), x, 0, z, ry); b.push(x, 0, z, ry); DEC(b, D_SH, 0, 0, 5.4, 2.5, 0, 0.025); b.collide(0, 0, 2.5, 0.95); b.pop(); K.take(x, z, 2.8); return; }
    const { b } = K, w = lin([0.86, 0.86, 0.82]), ch = PAINT.galv; b.push(x, 0, z, ry);
    b.box(M.paint, 0, 0.66, 0, 4.9, 0.5, 1.8, w); b.box(M.paint, 0, 0.4, 0, 4.7, 0.16, 1.72, shade(0.2)); b.box(M.paint, -0.25, 1.17, 0, 2.3, 0.52, 1.62, w); b.box(M.glass, -0.25, 1.19, 0, 2.2, 0.4, 1.64); b.box(M.glass, -0.25, 1.19, 0, 2.32, 0.38, 1.42);
    b.box(M.paint, 1.75, 0.93, 0, 1.4, 0.06, 1.74, w); b.box(M.paint, -1.9, 0.93, 0, 1.1, 0.06, 1.74, w);
    b.box(M.metal, 2.5, 0.5, 0, 0.12, 0.14, 1.86, ch); b.box(M.metal, -2.5, 0.5, 0, 0.12, 0.14, 1.86, ch); b.box(M.paint, 2.46, 0.72, 0, 0.04, 0.22, 1.0, shade(0.12)); b.box(M.metal, 2.47, 0.72, 0, 0.03, 0.03, 1.02, ch);
    for (const s of [-0.68, 0.68]) { b.cyl(M.metal, 2.46, 0.72, s, 0.11, 0.11, 0.05, 12, lin([0.9, 0.9, 0.85]), 0, Math.PI / 2); b.box(M.paint, -2.46, 0.72, s, 0.04, 0.14, 0.34, lin([0.5, 0.06, 0.05])); }
    for (const sx of [-1.5, 1.55]) for (const sz of [-0.82, 0.82]) { b.cyl(M.rubber, sx, 0.33, sz, 0.33, 0.33, 0.22, 12, null, Math.PI / 2); b.cyl(M.metal, sx, 0.33, sz * 1.14, 0.17, 0.17, 0.02, 10, ch, Math.PI / 2); }
    b.collide(0, 0, 2.5, 0.95); b.pop(); K.take(x, z, 2.8); }
  function fallenPole(K, x, z, ry) { const { b } = K; b.push(x, 0, z, ry); b.cyl(M.conc, 0, 0.16, 0, 0.13, 0.18, 6.5, 10, shade(0.75), 0, Math.PI / 2); b.box(M.conc, -3.6, 0.12, 0.3, 1.6, 0.24, 0.9, shade(0.7), 0, 0.3, 0); b.box(M.conc, -2.9, 0.35, -0.1, 0.5, 0.5, 0.5, shade(0.65), 0, 0.5, 0.1); b.collide(0, 0, 3.3, 0.22); b.pop(); K.take(x, z, 3.5); }
  // детская площадка с облезлой краской: горка, качели-балансиры, качели, песочница, домик с цветной крышей
  function playground(K, x, z, bright) { const { b, r } = K; K.take(x, z, 8);
    b.push(x - 4, 0, z - 1, r() * 0.4); for (const sx of [-0.4, 0.4]) for (const sz of [-0.4, 0.4]) b.cyl(M.metal, sx, 0.8, sz, 0.04, 0.04, 1.6, 6, peel(RED, r));
    b.box(M.plank, 0, 1.55, 0, 0.9, 0.06, 0.9, shade(0.5)); b.box(M.metal, 0, 0.85, 1.6, 0.6, 0.04, 2.4, peel(BLU, r), -0.62); for (let k = 0; k < 5; k++) b.box(M.metal, 0, 0.25 + k * 0.3, -0.45, 0.8, 0.03, 0.03, peel(YEL, r)); b.collide(0, 0.6, 0.5, 1.4); b.pop();
    for (let q = 0; q < 2; q++) { b.push(x + 0.5 + q * 1.6, 0, z - 3.2, 0.2); const tilt = q ? 0.22 : -0.22; b.box(M.metal, 0, 0.3, 0, 0.3, 0.6, 0.12, peel(RED, r)); b.box(M.plank, 0, 0.62, 0, 0.22, 0.05, 3.0, peel(q ? YEL : BLU, r), tilt); for (const s of [-1, 1]) b.box(M.metal, 0, 0.82 - s * tilt * 1.3, s * 1.3, 0.3, 0.03, 0.03, peel(RED, r)); b.pop(); }
    b.push(x + 3.6, 0, z - 0.5, 0); for (const s of [-1.1, 1.1]) { b.pipe(M.metal, new V3(s, 0, -0.7), new V3(s, 2.3, 0), 0.05, peel(YEL, r)); b.pipe(M.metal, new V3(s, 0, 0.7), new V3(s, 2.3, 0), 0.05, peel(YEL, r)); }
    b.pipe(M.metal, new V3(-1.1, 2.3, 0), new V3(1.1, 2.3, 0), 0.05, peel(YEL, r)); for (const s of [-0.25, 0.25]) b.pipe(M.metal, new V3(s, 2.3, 0), new V3(s + 0.06, 0.5, 0.18), 0.012, PAINT.galv); b.box(M.plank, 0.06, 0.48, 0.18, 0.6, 0.04, 0.3, shade(0.5)); b.collide(-1.1, 0, 0.1, 0.7); b.collide(1.1, 0, 0.1, 0.7); b.pop();
    for (const [dx, dz, sx, sz] of [[0, -1.2, 2.6, 0.12], [0, 1.2, 2.6, 0.12], [-1.25, 0, 0.12, 2.4], [1.25, 0, 0.12, 2.4]]) b.box(M.plank, x - 3.6 + dx, 0.15, z + 3.6 + dz, sx, 0.3, sz, peel(BLU, r));
    b.box(M.paint, x - 3.6, 0.1, z + 3.6, 2.4, 0.12, 2.3, lin([0.55, 0.47, 0.33]));
    // домик: четыре стойки, низкие стенки, двускатная крыша из цветного пластика
    b.push(x + 1.5, 0, z + 2.5, 0); const RC = bright ? [lin([0.95, 0.12, 0.1]), lin([1.0, 0.8, 0.05]), lin([0.1, 0.4, 0.95]), lin([0.1, 0.75, 0.25])] : [peel(RED, r), peel(YEL, r), peel(BLU, r), peel(GRN, r)];
    for (const sx of [-0.9, 0.9]) for (const sz of [-0.9, 0.9]) b.box(M.plank, sx, 0.85, sz, 0.09, 1.7, 0.09, shade(0.6)); b.box(M.plank, 0, 0.4, -0.9, 1.8, 0.7, 0.04, peel(YEL, r)); b.box(M.plank, -0.9, 0.4, 0, 0.04, 0.7, 1.8, peel(GRN, r)); b.box(M.plank, 0.9, 0.4, 0, 0.04, 0.7, 1.8, peel(RED, r));
    for (let k = 0; k < 4; k++) { b.box(M.paint, -0.75 + k * 0.5, 2.05, -0.5, 0.5, 0.03, 1.25, RC[k % 4], 0.62); b.box(M.paint, -0.75 + k * 0.5, 2.05, 0.5, 0.5, 0.03, 1.25, RC[(k + 2) % 4], -0.62); } b.pop(); }
  function trashSite(K, x, z, ry) { const { b, r } = K; b.push(x, 0, z, ry); for (const s of [-1.6, 0, 1.6]) b.box(CONT || M.metal, s, 0.6, 0, 1.4, 1.15, 1.0, peel(GRN, r));
    b.box(M.prof, 0, 1.0, -0.8, 5.2, 2.0, 0.05, shade(0.75)); b.box(M.prof, -2.6, 1.0, 0, 0.05, 2.0, 1.6, shade(0.75)); b.box(M.prof, 2.6, 1.0, 0, 0.05, 2.0, 1.6, shade(0.75));
    if (PROTO.m_bag) { for (let k = 0; k < 5; k++) { const w = b.world(-2.2 + r() * 4.4, 0, 0.75 + r() * 0.8); PUT(K, r() < 0.6 ? 'm_bag' : 'm_box', w.x, 0, w.z, r() * 6, 0.9 + r() * 0.4); } } else for (let k = 0; k < 3; k++) b.box(M.paint, -2 + r() * 4, 0.12 + k * 0.02, 0.9 + r() * 0.5, 0.6, 0.2 + r() * 0.2, 0.45, lin([0.42, 0.33, 0.22]), 0, r(), 0); b.collide(0, -0.1, 2.7, 0.8); b.pop(); K.take(x, z, 3.2); smell(K, x, z, 'Пахнет мокрым картоном.'); }
  // --- дом из серого кирпича: кондиционеры гроздьями, антенны, водостоки, полосатые козырьки ---
  function panel(K, cx, cz, len, dep, floors, ry, fac, home) {
    const { b, group, r } = K, base = floors === 9 ? 1.6 : 1.2, Hh = base + floors * 2.8 + 0.5, uo = ((r() * 12) | 0) * 3, wc = fac.userData.wc, PHM = fac === FAC[0] && floors === 9 ? (ALTDOM || DOM13) : fac === FAC[1] && floors === 9 ? (ALTDOM || BRICK2M) : fac === FAC[3] ? FIVEM : fac.userData.o && fac.userData.o.panel && floors === 9 ? (ALTPAN || PANELM) : null, PH = !!PHM;
    const FLY = ALT && PH && ihash(Math.round(cx), Math.round(cz), 999) < 0.35 ? 3 + ihash(Math.round(cz), Math.round(cx), 998) * 10 : 0;   // ALT: дом висит в воздухе
    b.push(cx, FLY, cz, ry);
    b.box(M.conc, 0, Hh / 2, 0, len, Hh, dep, wc); b.box(ROOFM || M.conc, 0, Hh + 0.1, 0, len + 0.3, 0.2, dep + 0.3, shade(ROOFM ? 1 : 0.4)); b.box(M.conc, len * 0.2, Hh + 1.2, 0, 4, 2.0, 3.5, shade(0.5));
    for (const s of [1, -1]) { const g = new THREE.PlaneGeometry(len, Hh); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * len + uo + (s < 0 ? 21 : 0), uv.getY(i) * Hh); b.add(PH ? PHM : fac, g, new THREE.Matrix4().makeRotationY(s > 0 ? 0 : Math.PI).setPosition(0, Hh / 2, s * (dep / 2 + 0.02))); }
    if (!FLY) b.collide(0, 0, len / 2, dep / 2);
    if (ALT && PH) for (const sd of [1, -1]) for (let q = 0; q < 7; q++) { const fx = -len / 2 + 1.5 + ((r() * (len / 3 - 1)) | 0) * 3, ff = (r() * floors) | 0;   // силуэты в окнах
      b.add(ALTSIL, ALTSILG, new THREE.Matrix4().compose(new V3(fx, base + ff * 2.8 + 1.5, sd * (dep / 2 + 0.04)), new THREE.Quaternion().setFromAxisAngle(UP, sd > 0 ? 0 : Math.PI), new V3(1, 1, 1))); }
    if (PH) for (const sd of [1, -1]) b.box(PLINTH || M.conc, 0, (base - 0.12) / 2, sd * (dep / 2 + 0.03), len + 0.02, base - 0.12, 0.06, shade(PLINTH ? 1 : 0.52));
    for (const sd of [1, -1]) { DEC(b, D_AO, 0, sd * (dep / 2 + 1.1), len + 2.2, 2.2, sd > 0 ? 0 : Math.PI); DEC(b, D_AO, sd * (len / 2 + 1.1), 0, dep, 2.2, sd > 0 ? Math.PI / 2 : -Math.PI / 2); }
    b.cyl(GASM || M.metal, 0, 2.95, dep / 2 + 0.12, 0.045, 0.045, len - 0.6, 8, lin([0.85, 0.72, 0.25]), 0, Math.PI / 2); for (let x = -len / 2 + 1; x < len / 2; x += 2.5) b.box(M.metal, x, 2.95, dep / 2 + 0.06, 0.04, 0.04, 0.12, PAINT.dark);
    { const o = fac.userData.o; if (o && PROTO.m_win && !PH) for (const s of [1, -1]) { const uo2 = uo + (s < 0 ? 21 : 0);
      for (let k = 0; k * 3 < len - 0.5; k++) { const col = ((k + uo2 / 3) % 12 + 12) % 12;
        if (o.balc && col % 4 === 1) { const xp = -len / 2 + k * 3 + 1.5, xl = s > 0 ? xp : -xp; for (let f = 1; f < floors; f++) { const y = o.base + f * o.fh, w = b.world(xl, y, s * (dep / 2 + 0.03)); K.put(ihash(Math.round(w.x * 3), f, Math.round(w.z * 3)) < 0.7 ? 'm_balc' : 'm_balc_o', new THREE.Matrix4().compose(new V3(w.x, y, w.z), new THREE.Quaternion().setFromAxisAngle(UP, ry + (s > 0 ? 0 : Math.PI)), new V3(1, 1, 1))); } continue; } const xp = -len / 2 + k * 3 + 1.5, xl = s > 0 ? xp : -xp;
        for (let f = 0; f < floors; f++) { const y = o.base + f * o.fh + o.sill, w = b.world(xl, y, s * (dep / 2 + 0.02));
          const wm = winW(o, col), key = o.pair ? (wm > 1.8 ? 'm_win3' : 'm_win2') : 'm_win'; K.put(key, new THREE.Matrix4().compose(new V3(w.x, y, w.z), new THREE.Quaternion().setFromAxisAngle(UP, ry + (s > 0 ? 0 : Math.PI)), new V3(o.pair ? 1 : o.ww / 1.5, o.wh / 1.45, 1))); } } } }
    // антенны и провода на крыше
    const ants = []; for (let q = 0; q < 6 + ((r() * 5) | 0); q++) { const ax = (r() - 0.5) * (len - 3), az = (r() - 0.5) * (dep - 2), h = 2 + r() * 2.2; b.cyl(M.metal, ax, Hh + 0.2 + h / 2, az, 0.02, 0.02, h, 5, RUST); for (let e2 = 0; e2 < 3; e2++) b.box(M.metal, ax, Hh + h - e2 * 0.32, az, 0.95 - e2 * 0.22, 0.02, 0.02, RUST, 0, r() * 3); ants.push(b.world(ax, Hh + 0.2 + h, az)); }
    for (let q = 1; q < ants.length; q++) if (r() < 0.6) wire(b, ants[q - 1], ants[q], 0.4);
    // водосточные трубы
    for (const sx of [-len / 2 + 0.4, len / 2 - 0.4]) for (const s of [1, -1]) { if (PROTO.m_gutter) { for (let y = 0; y < Hh - 0.5; y += 1) { const w = b.world(sx, y, s * (dep / 2 + 0.12)); PUT(K, 'm_gutter', w.x, y, w.z, 0, 1.3, 1.0); } } else b.cyl(M.metal, sx, Hh / 2, s * (dep / 2 + 0.12), 0.07, 0.07, Hh, 6, lin([0.42, 0.44, 0.45])); }
    // кондиционеры гроздьями
    if (!PH) for (const s of [1, -1]) { const ncl = 4 + ((r() * 5) | 0); for (let q = 0; q < ncl; q++) { const c = (r() * (len / 3)) | 0, f0 = 1 + ((r() * (floors - 2)) | 0), nf = 1 + ((r() * 4) | 0), off = r() < 0.5 ? 0.5 : 2.5;
      for (let f = f0; f < Math.min(floors, f0 + nf); f++) if (r() < 0.8) { const x = -len / 2 + c * 3 + off, y = base + f * 2.8 + 0.45, zz = s * (dep / 2 + 0.2);
        if (PROTO.m_ac) { const w = b.world(x, y - 0.45, s * (dep / 2 + 0.19)); PUT(K, 'm_ac', w.x, y - 0.45, w.z, ry + (s > 0 ? 0 : Math.PI), 0.95);
          const c1 = b.world(x + 0.45, y, s * (dep / 2 + 0.05)), c2 = b.world(x + 0.55 + r() * 0.3, y + 1.3 + r() * 0.6, s * (dep / 2 + 0.05)), c3 = b.world(x + 0.5, y - 0.6, s * (dep / 2 + 0.05)); b.lines.push(c1, c2); if (r() < 0.5) b.lines.push(c1, c3); }
        else { b.box(M.paint, x, y, zz, 0.78, 0.52, 0.32, shade(0.8 + r() * 0.12)); b.box(M.paint, x - 0.1, y, zz + s * 0.165, 0.42, 0.42, 0.01, shade(0.22)); } } } }
    // спутниковые тарелки на балконах и у окон
    if (!PH) for (const s of [1, -1]) for (let q = 0, nq = 2 + ((r() * 5) | 0); q < nq; q++) { const x = -len / 2 + (((r() * (len / 3)) | 0) * 3) + 1.5, y = base + (1 + ((r() * (floors - 1)) | 0)) * 2.8 + 1.2, zz = s * (dep / 2 + 0.25), a = (r() - 0.5) * 0.6;
      b.cyl(M.paint, x, y, zz, 0.3, 0.27, 0.05, 16, shade(0.82 + r() * 0.1), Math.PI / 2 - 0.25 * s, a); b.box(M.metal, x, y - 0.32, s * (dep / 2 + 0.1), 0.04, 0.4, 0.04, shade(0.4)); b.box(M.metal, x, y - 0.05, zz + s * 0.25, 0.03, 0.03, 0.45, shade(0.4)); b.box(M.paint, x, y - 0.05, zz + s * 0.47, 0.06, 0.06, 0.08, shade(0.3)); }
    // подъезды
    const AD = home && typeof home === 'object' ? home : null; const n = Math.max(1, Math.round(len / 12)); const street = AD ? AD.st : home ? DV_STREETS[0] : DV_STREETS[(r() * DV_STREETS.length) | 0]; let num = 1 + ((r() * 60) | 0); if (num === 13) num = 15; if (home) num = AD ? AD.n : 13;
    for (let i = 0; i < n; i++) { const lx = -len / 2 + len / (2 * n) * (2 * i + 1), fz = dep / 2;
      // портал: белёные пилоны, дверь утоплена
      const WH = lin([0.86, 0.85, 0.82]), BL = lin([0.24, 0.34, 0.48]), YG = lin([0.85, 0.72, 0.25]);
      for (const sx of [-0.85, 0.85]) b.box(WHW || M.paint, lx + sx, 1.3, fz + 0.18, 0.5, 2.6, 0.36, WH); b.box(WHW || M.paint, lx, 2.45, fz + 0.18, 1.2, 0.3, 0.36, WH);
      b.box(ENTR || M.metal, lx, 1.07, fz + 0.04, 1.1, 2.14, 0.06, BL); if (!ENTR) b.box(M.metal, lx + 0.4, 1.0, fz + 0.08, 0.04, 0.2, 0.04, PAINT.galv); b.box(M.metal, lx + 0.72, 1.35, fz + 0.37, 0.14, 0.24, 0.03, PAINT.galv);
      if (r() < 0.6) b.add(MPC.notice, new THREE.PlaneGeometry(0.24, 0.32), new THREE.Matrix4().makeRotationZ((r() - 0.5) * 0.1).setPosition(lx - 0.2, 1.45, fz + 0.08));
      // бетонный козырёк, ступени, перила
      b.box(M.conc, lx, 2.68, fz + 0.85, 2.6, 0.12, 1.7, shade(0.75)); b.box(M.paint, lx, 2.75, fz + 1.69, 2.6, 0.14, 0.04, WH);
      for (let k = 0; k < 3; k++) b.box(M.conc, lx, 0.07 + k * 0.14, fz + 1.3 - k * 0.3 + 0.15, 2.0, 0.14, 1.6 - k * 0.6 + 0.3, shade(0.62 + k * 0.04));
      for (const sx of [-1.0, 1.0]) { b.pipe(M.metal, new V3(lx + sx, 0.95, fz + 0.4), new V3(lx + sx, 0.95, fz + 1.75), 0.025, PAINT.dark); b.pipe(M.metal, new V3(lx + sx, 0.95, fz + 1.75), new V3(lx + sx, 0.3, fz + 2.05), 0.025, PAINT.dark);
        for (let k = 0; k < 7; k++) { const z = fz + 0.45 + k * 0.22; b.box(M.metal, lx + sx, 0.62, z, 0.02, 0.66, 0.02, PAINT.dark); } }
      b.collide(lx, fz + 1.3, 1.0, 0.75);
      // газовая труба: жёлтый стояк у подъезда
      b.cyl(GASM || M.metal, lx + 1.25, Hh / 2, fz + 0.12, 0.04, 0.04, Hh - 1, 8, YG);
      // иногда — подвальная синяя дверь и розовый цоколь
      if (i < n - 1 && r() < 0.55) { const dx = lx + len / (2 * n); b.box(M.metal, dx, 0.95, fz + 0.03, 0.9, 1.9, 0.05, BL); b.box(M.paint, dx, 0.5, fz + 0.015, 2.4, 1.0, 0.03, lin([0.62, 0.36, 0.34])); }
      if (PROTO.m_slight) { const w = b.world(lx, 2.3, fz + 0.02); PUT(K, 'm_slight', w.x, 2.3, w.z, ry, 1.1); } else b.box(lampOff, lx, 2.52, fz + 0.3, 0.3, 0.08, 0.18);
      const pn = b.world(lx, 0, fz + 1.1); const id = `${Math.round(pn.x)},${Math.round(pn.z)}`, isHome = home === true && i === n - 1, open = !isHome && ihash(Math.round(pn.x), Math.round(pn.z), 5) < 0.2;
      const pm = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), plate(String(i + 1))); const pp = b.world(lx, 2.2, fz + 0.03); pm.position.copy(pp); pm.rotation.y = ry; group.add(pm);
      INTER.push({ x: pn.x, z: pn.z, r: 1.6, group, label: () => isHome ? 'E — домой, кв. 47' : 'E — домофон', act: () => dvDoor(isHome, open, id) });
      if (isHome) smell(K, pn.x, pn.z - 1.5, 'Из форточки первого этажа пахнет жареным луком.');
      if (!isHome && r() < 0.85) { const bp = b.world(lx + 2.3, 0, fz + 1.6); b.pop(); bench(K, bp.x, bp.z, ry + Math.PI); b.push(cx, 0, cz, ry); }
      if (r() < 0.8) { b.cyl(M.metal, lx - 1.55, 0.36, fz + 1.9, 0.19, 0.23, 0.72, 12, peel(GRN, r)); b.cyl(M.metal, lx - 1.55, 0.73, fz + 1.9, 0.2, 0.2, 0.03, 12, shade(0.25)); DEC(b, D_SH, lx - 1.55, fz + 1.9, 0.9, 0.9); DEC(b, D_LT, lx - 1.3, fz + 2.1, 1.6, 1.6, r() * 6); }
      for (let k = 0, nk = (r() * 6) | 0; k < nk; k++) { const sx = (r() < 0.5 ? -1 : 1) * 0.85, t = r(); b.box(M.paint, lx + sx + (r() - 0.5) * 0.3, 1.1 + r() * 0.7, fz + 0.365, 0.12 + r() * 0.1, 0.1 + r() * 0.16, 0.004, t < 0.6 ? shade(0.95) : t < 0.8 ? lin([0.95, 0.9, 0.6]) : lin([0.75, 0.85, 0.95])); }
      // 9 клумбы из старых шин, крашеных
      if (r() < 0.55) { const TC = [lin([0.92, 0.92, 0.9]), lin([0.3, 0.5, 0.8]), lin([0.9, 0.75, 0.2]), lin([0.4, 0.65, 0.35]), lin([0.8, 0.3, 0.25])]; const tx0 = lx + 3.6, c0 = (r() * 5) | 0;
        for (let k = 0; k < 4 + ((r() * 4) | 0); k++) { const tx = tx0 + k * 0.72; if (tx > lx + len / n - 3) break; b.add(M.paint, TORG, new THREE.Matrix4().compose(new V3(tx, 0.1, fz + 2.4), new THREE.Quaternion(), new V3(1, 1, 1)), TC[(c0 + (k % 2)) % 5]); } }
    }
    const am = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.35), plate(`ул. ${street}, ${num}`)); const ap = b.world(len / 2 + 0.03, 3.2, dep / 2 - 1.3); am.position.copy(ap); am.rotation.y = ry + Math.PI / 2; group.add(am);
    b.pop();
  }
  function pavilion(K, cx, cz, ry, kind, truck) { const { b, group, r } = K; const S = { 5: ['ПЯТЁРОЧКА', '#ffffff', '#d4202a', 'magazin', '«Пятёрочку»'], m: ['МАГНИТ', '#d8202a', '#ffffff', 'magazin', '«Магнит»'], p: ['ПРОДУКТЫ', '#1a2a6a', '#ffd23a', 'magazin', 'магазин'], a: ['АПТЕКА', '#1a8a3a', '#ffffff', 'bolnica', 'аптеку'], f: ['ЦВЕТЫ', '#d0307a', '#ffffff', 'magazin', '«Цветы»'] }[kind];
    b.push(cx, 0, cz, ry); b.box(M.conc, 0, 2.1, 0, 18, 4.2, 10, lin([0.72, 0.7, 0.66])); b.box(M.conc, 0, 4.28, 0, 18.4, 0.16, 10.4, shade(0.4));
    b.box(shopGlass, -3.5, 1.6, 5.02, 9, 2.4, 0.04); b.box(shopGlass, 6, 1.6, 5.02, 4, 2.4, 0.04); b.box(M.glass, 2.2, 1.15, 5.03, 1.6, 2.3, 0.04);
    b.box(M.conc, 0, 0.08, 6.0, 7, 0.16, 2.0, shade(0.5)); b.collide(0, 0, 9, 5);
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.3), sign(S[0], S[1], S[2], 768, 'bold 78px sans-serif', 0.5)); const sp = b.world(0, 3.45, 5.06); sm.position.copy(sp); sm.rotation.y = ry; group.add(sm);
    const dp = b.world(2.2, 0, 6.3); INTER.push({ x: dp.x, z: dp.z, r: 1.8, group, label: `E — зайти в ${S[4]}`, act: () => goWorld(S[3], S[3] === 'bolnica' ? 'В аптеке пахнет хлоркой. Коридор уходит дальше, чем должен.' : 'Внутри магазин оказался больше, чем снаружи.') });
    if (truck) { // к четырём часам у магазина разгружается машина
      b.push(-12.5, 0, 8.2, 0); const cab = lin([0.2, 0.32, 0.5]); b.box(M.paint, 2.3, 1.2, 0, 1.7, 1.6, 2.0, cab); b.box(M.glass, 3.16, 1.6, 0, 0.03, 0.7, 1.8); b.box(M.paint, -0.9, 1.75, 0, 4.4, 2.5, 2.2, shade(0.8)); b.box(M.paint, -0.9, 0.45, 0, 6.0, 0.2, 1.9, shade(0.15));
      for (const sx of [2.2, -2.2]) for (const sz of [-0.95, 0.95]) b.cyl(M.rubber, sx, 0.38, sz, 0.38, 0.38, 0.26, 10, null, Math.PI / 2);
      for (const s of [-1, 1]) b.box(M.paint, -3.5, 1.75, s * 1.55, 0.04, 2.4, 1.05, shade(0.75), 0, s * 0.5, 0);
      for (let k = 0; k < 6; k++) b.box(M.plank, -4.6 - (k % 3) * 0.55, 0.18 + ((k / 3) | 0) * 0.34, -0.6 + (k % 2) * 0.7, 0.5, 0.32, 0.4, shade(0.6 + r() * 0.3));
      b.collide(-0.5, 0, 3.2, 1.15); b.pop(); }
    b.pop(); }
  function schoolBody(K, cx, cz, ry, fac, name, L, D) { const { b, group } = K, Hh = fac === SCHOOL2 ? 0.8 + 3 * 3.6 + 0.5 : 1.0 + 3 * 3.6 + 0.6;
    b.push(cx, 0, cz, ry); b.box(M.conc, 0, Hh / 2, 0, L, Hh, D, fac.userData.wc); b.box(M.conc, 0, Hh + 0.1, 0, L + 0.3, 0.2, D + 0.3, shade(0.4));
    for (const s of [1, -1]) { const g = new THREE.PlaneGeometry(L, Hh); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L, uv.getY(i) * Hh); b.add(fac, g, new THREE.Matrix4().makeRotationY(s > 0 ? 0 : Math.PI).setPosition(0, Hh / 2, s * (D / 2 + 0.02))); }
    b.collide(0, 0, L / 2, D / 2); b.box(M.conc, 0, 3.3, D / 2 + 1.5, 6, 0.25, 3, shade(0.7)); for (const s of [-2.6, 2.6]) b.cyl(M.conc, s, 1.65, D / 2 + 2.7, 0.18, 0.18, 3.3, 10, shade(0.8)); b.box(M.glass, 0, 1.2, D / 2 + 0.03, 2.2, 2.4, 0.04);
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(6, 0.9), sign(name, fac === SCHOOL2 ? '#2f6fb0' : '#e8e4d8', fac === SCHOOL2 ? '#ffffff' : '#1a3a7a')); const sp = b.world(0, 4.3, D / 2 + 0.04); sm.position.copy(sp); sm.rotation.y = ry; group.add(sm);
    const dp = b.world(0, 0, D / 2 + 1.4); INTER.push({ x: dp.x, z: dp.z, r: 1.8, group, label: 'E — войти в школу', act: () => goWorld('shkola', fac === SCHOOL2 ? 'Новая школа. Внутри пахнет краской и резиной. Коридоры те же.' : 'Дверь школы не заперта. Уроки давно кончились.') });
    return () => b.pop(); }
  const paverMat = rep(std({ roughness: 0.8, map: texFrom(mkCanvas(256, 256, (g, w, h) => { const r = rng(83); g.fillStyle = '#6a625a'; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { g.fillStyle = ['#b8a89a', '#a89688', '#c6b8a8', '#9a7a6a', '#b0a090'][(r() * 5) | 0]; g.fillRect(x * 32 + (y % 2) * 16 + 1, y * 16 + 1, 30, 14); } })) }), 2, 2);
  function kindergarten(K, cx, cz, ry) { const { b, r } = K, L = 40, D = 12, Hh = 0.6 + 2 * 3.3 + 0.5, OR = lin([0.82, 0.42, 0.22]), WH = shade(0.92);
    b.push(cx, 0, cz, ry); b.box(M.conc, 0, Hh / 2, 0, L, Hh, D, SAD.userData.wc); b.box(M.conc, 0, Hh + 0.1, 0, L + 0.4, 0.22, D + 0.4, shade(0.35));
    for (const s of [1, -1]) { const g = new THREE.PlaneGeometry(L, Hh); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L, uv.getY(i) * Hh); b.add(SAD, g, new THREE.Matrix4().makeRotationY(s > 0 ? 0 : Math.PI).setPosition(0, Hh / 2, s * (D / 2 + 0.02))); }
    b.collide(0, 0, L / 2, D / 2);
    for (const sx of [-13, 0, 13]) { b.box(M.paint, sx, 3.4, D / 2 + 1.2, 3.2, 6.8, 2.4, OR); b.box(M.paint, sx - 1.0, 1.0, D / 2 + 3.0, 1.2, 2.0, 1.4, OR);   // оранжевые лестничные блоки
      for (const q of [-0.5, 0.5]) b.pipe(M.metal, new V3(sx + 1.6 + q * 0.3, 0.2, D / 2 + 4.4), new V3(sx + 1.6 + q * 0.3, 3.6, D / 2 + 1.2), 0.05, WH); b.box(M.paint, sx + 1.6, 1.9, D / 2 + 2.8, 0.5, 0.1, 3.6, WH, Math.atan2(3.4, 3.2)); b.collide(sx, D / 2 + 2.2, 1.9, 2.2); }
    // площадка с плиткой, газон-овал, веранды
    b.box(paverMat, 0, 0.03, D / 2 + 5.7, L - 4, 0.06, 10); const lawn = new THREE.CylinderGeometry(1, 1, 0.08, 24); b.add(M.paint, lawn, new THREE.Matrix4().compose(new V3(-6, 0.06, D / 2 + 7.5), new THREE.Quaternion(), new V3(6.5, 1, 2.6)), lin([0.3, 0.42, 0.2]));
    for (const [px, pc] of [[10, lin([0.55, 0.22, 0.2])], [-16, lin([0.42, 0.24, 0.18])], [3, lin([0.6, 0.6, 0.62])]]) { const pz = D / 2 + 6.5 + r() * 1.5; for (const dx of [-2, 2]) for (const dz of [-1.5, 1.5]) b.box(M.metal, px + dx, 1.2, pz + dz, 0.08, 2.4, 0.08, shade(0.3)); b.box(M.prof, px, 2.45, pz, 4.6, 0.06, 3.6, pc, 0.06); b.collide(px, pz, 2.3, 1.8); }
    b.pop(); }
  function profFence(b, x0, x1, z, gap) { for (let x = x0; x < x1 - 0.1; x += 2.5) { if (gap && Math.abs(x + 1.25 - gap) < 2) continue; b.box(PROFM || M.prof, x + 1.25, 1.0, z, 2.45, 2.0, 0.04, lin([0.16, 0.36, 0.26])); b.box(M.metal, x, 1.05, z, 0.06, 2.1, 0.06, shade(0.25)); } }
  function fenceRun(b, x0, x1, z, c) { for (let x = x0; x < x1 - 0.1; x += 2.5) { b.box(M.metal, x, 0.8, z, 0.05, 1.6, 0.05, c); b.box(M.metal, x + 1.25, 1.5, z, 2.5, 0.04, 0.04, c); b.box(M.metal, x + 1.25, 0.3, z, 2.5, 0.04, 0.04, c); for (let k = 1; k < 8; k++) b.box(M.metal, x + 0.31 * k, 0.9, z, 0.02, 1.2, 0.02, c); } }
  function school(K, cx, cz, ry, num) { const end = schoolBody(K, cx, cz, ry, SCHOOL, `ШКОЛА № ${num}`, 36, 14), { b } = K; fenceRun(b, -21, 21, -12, GRN); fenceRun(b, -21, -3, 15, GRN); fenceRun(b, 3, 21, 15, GRN); b.collide(-12, 15, 9, 0.1); b.collide(12, 15, 9, 0.1); b.collide(0, -12, 21, 0.1); end(); }
  // новая школа № 121: светлые панели с цветными вставками и резиновый стадион
  function school2(K, cx, cz, ry) { const end = schoolBody(K, cx, cz, ry, SCHOOL2, 'ШКОЛА № 121', 36, 14), { b } = K;
    b.box(M.paint, 0, 0.02, -20, 34, 0.04, 16, lin([0.62, 0.2, 0.16])); b.box(M.paint, 0, 0.035, -20, 28, 0.04, 10, lin([0.2, 0.45, 0.22])); b.box(M.paint, 0, 0.045, -20, 0.1, 0.04, 10, shade(0.9));
    for (const s of [-1, 1]) { b.box(M.paint, 0, 0.045, -20 + s * 6.5, 34, 0.04, 0.08, shade(0.9)); for (const q of [-1.5, 1.5]) b.cyl(M.metal, s * 13.6, 1.0, -20 + q, 0.04, 0.04, 2, 6, shade(0.9)); b.box(M.metal, s * 13.6, 2.0, -20, 0.06, 0.06, 3.0, shade(0.9)); }
    fenceRun(b, -18, 18, -28.5, lin([0.3, 0.3, 0.32])); b.collide(0, -28.5, 18, 0.1); end(); }
  function busStop(K, x, z, ry, name) { const { b, group } = K; b.push(x, 0, z, ry); b.box(M.conc, 0, 0.06, 0, 5.4, 0.12, 2.4, shade(0.6)); b.box(M.prof, 0, 1.3, -1.0, 5.0, 2.4, 0.05, lin([0.25, 0.4, 0.55])); for (const s of [-2.5, 2.5]) b.box(M.glass, s, 1.3, -0.3, 0.05, 2.2, 1.4);
    b.box(M.prof, 0, 2.55, -0.2, 5.4, 0.06, 2.0, shade(0.5)); b.box(M.plank, 0, 0.5, -0.7, 3.6, 0.06, 0.38, shade(0.6)); for (const s of [-1.5, 1.5]) b.box(M.metal, s, 0.25, -0.7, 0.06, 0.5, 0.3, PAINT.dark);
    b.cyl(M.metal, 3.2, 1.3, 0.9, 0.04, 0.04, 2.6, 8, PAINT.galv); const am = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), sign('А', '#f0f0f0', '#1a3a8a', 128, 'bold 90px sans-serif')); am.position.copy(b.world(3.2, 2.5, 0.92)); am.rotation.y = ry; group.add(am);
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.42), sign(name, '#f4f4f0', '#1a3a7a', 768, 'bold 54px sans-serif')); nm.position.copy(b.world(0, 2.78, 0.82)); nm.rotation.y = ry; group.add(nm);
    b.cyl(M.metal, -3.0, 0.4, 0.3, 0.22, 0.26, 0.8, 10, GRN); b.collide(0, -1.0, 2.5, 0.12);
    const p = b.world(0, 0, 0.6); INTER.push({ x: p.x, z: p.z, r: 2.0, group, label: 'E — ждать автобус', act: () => goWorld('ostanovka', 'Автобус на Тракторозаводскую. Двери закрываются.') }); b.pop(); K.take(x, z, 3.5); }
  // --- записки и каштаны ---
  const cardMat = std({ roughness: 0.9, map: texFrom(mkCanvas(128, 160, (g, w, h) => { g.fillStyle = '#eeeade'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,120,170,0.5)'; g.lineWidth = 1; for (let i = 8; i < w; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); } for (let i = 8; i < h; i += 8) { g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } g.strokeStyle = 'rgba(200,60,60,0.6)'; g.beginPath(); g.moveTo(w - 22, 0); g.lineTo(w - 22, h); g.stroke(); g.fillStyle = '#2a3a7a'; for (let i = 0; i < 7; i++) g.fillRect(10, 22 + i * 16, 50 + ((i * 37) % 40), 2); })) });
  const nutMat = std({ color: 0x5a2a12, roughness: 0.25 });
  function addCard(K, x, z, id) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.004, 0.19), cardMat); m.rotation.y = K.r() * 6; addItem(K.group, m, x, 0.02, z, id, 'Записка'); coinsLive[coinsLive.length - 1].kind = 'card'; }
  function addNut(K, x, z, id) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), nutMat); m.position.y = 0.03; addItem(K.group, m, x, 0.0, z, id, 'Каштан'); coinsLive[coinsLive.length - 1].kind = 'mand'; }
  let CARDS = +dvLS('dvory_cards') || 0, MAND = +dvLS('dvory_mand') || 0;
  const showDv = () => { const a = $('f_cards'), m = $('f_mand'); if (a) a.textContent = Math.min(CARDS, DV_LORE.length); if (m) m.textContent = MAND; }; showDv();
  const baseItem = itemPicked;
  itemPicked = function (c, T) {
    if (c.kind === 'mand') { MAND++; dvLS('dvory_mand', MAND); showDv(); burst(0.08, 'bandpass', 1600, 1.2, 0.25); blip([784], 0.18, 'sine', 0.05); toast('Каштан <b style="color:#c98a5a">+1</b>'); return; }
    if (c.kind === 'card') { burst(0.1, 'bandpass', 2400, 1, 0.25); blip([659, 988], 0.3, 'triangle', 0.05);
      if (CARDS < DV_LORE.length) { showNote(`<b>Записка ${CARDS + 1} / ${DV_LORE.length}</b><br><br>${DV_LORE[CARDS]}`); CARDS++; dvLS('dvory_cards', CARDS); } else showNote(DV_GREET[(Math.random() * DV_GREET.length) | 0]);
      showDv(); return; }
    baseItem(c, T); };
  const INTERCOM = ['Домофон пищит. Никто не отвечает.', '— Кто там?.. — и короткие гудки.', 'В трубке шипит радио. Дверь не открывается.', 'Код не подходит. Ты точно помнил этот код.', 'Домофон играет мелодию. Долго. Слишком долго.', 'Тишина. Только капает с козырька.'];
  function dvDoor(isHome, open, id) {
    blip([1046, 784, 1046, 784], 0.25, 'square', 0.025);
    if (ALT) { if (open || isHome) { setTimeout(() => goWorld('dvory', 'Ты вывалился из подъезда.<br><span style="font-size:14px">Ноябрь. 14:50. Всё как обычно. Почти.</span>'), 500); return; }
      toast(['За дверью кто-то дышит.', 'Домофон шепчет твоё имя.', 'Ты слышишь, как за дверью кто-то тоже нажимает кнопки.', 'Код не тот. Код никогда не тот.', '<i>«не открывай»</i>'][(Math.random() * 5) | 0]); return; }
    if (isHome) { try { sessionStorage.setItem('pod_home', '1'); } catch (e) {} setTimeout(() => goWorld('podezd', 'Домофон пискнул. Дверь открылась.<br><span style="font-size:14px">Твой подъезд.</span>'), 500); return; }
    if (open) { setTimeout(() => goWorld('podezd', 'Дверь подъезда поддалась.<br><span style="font-size:14px">Это не твой подъезд.</span>'), 500); return; }
    toast(INTERCOM[(ihash(id.length, Math.floor(clock * 3)) * INTERCOM.length) | 0]); }
  let clockStop = false;
  function dvFinal() { clockStop = true; if ($('f_clock')) $('f_clock').textContent = 'ноябрь · 14:51'; blip([523, 659, 784, 1047], 1.5, 'sine', 0.07);
    const day = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
    setTimeout(() => wakeUp(['Домофон пискнул. Дверь открылась.', 'На лестнице пахло жареным луком.', 'Часы показали 14:51.', 'Ты поднялся на свой этаж, открыл дверь —', '— и открыл глаза.', `Утро. ${day}. Будильник на семь.`, 'Ты проснулся.']), 1200); }

  // ================= реальная планировка (по спутниковой карте) =================
  // бетонный забор ПО-2 с «пирамидками»
  const PO2 = (() => { const W = 512, H = 320, cs = 32;
    const cmap = mkCanvas(W, H, (g) => { g.fillStyle = '#b9b5ac'; g.fillRect(0, 0, W, H); const r = rng(5);
      for (let y = 16; y < H - 16; y += cs) for (let x = 16; x < W - 16; x += cs) { const c = x + cs / 2, d = y + cs / 2, h = cs / 2 - 3;
        for (const [pts, col] of [[[[c - h, d - h], [c + h, d - h], [c, d]], '#c9c5bc'], [[[c - h, d - h], [c, d], [c - h, d + h]], '#c2beb5'], [[[c + h, d - h], [c + h, d + h], [c, d]], '#a19d95'], [[[c - h, d + h], [c, d], [c + h, d + h]], '#96928a']]) { g.fillStyle = col; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[1][0], pts[1][1]); g.lineTo(pts[2][0], pts[2][1]); g.fill(); } }
      for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < 0.6 ? '50,45,40' : '255,255,250'},${r() * 0.1})`; g.fillRect(r() * W, r() * H, 2 + r() * 6, 2 + r() * 6); }
      for (let i = 0; i < 20; i++) { const x = r() * W, gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(50,45,38,0.25)'); gr.addColorStop(1, 'rgba(50,45,38,0)'); g.fillStyle = gr; g.fillRect(x, 0, 4 + r() * 10, H * (0.3 + r() * 0.6)); }
      const gr = g.createLinearGradient(0, H * 0.75, 0, H); gr.addColorStop(0, 'rgba(60,50,40,0)'); gr.addColorStop(1, 'rgba(60,50,40,0.4)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
    const nmap = mkCanvas(W, H, (g) => { g.fillStyle = 'rgb(128,128,255)'; g.fillRect(0, 0, W, H);
      for (let y = 16; y < H - 16; y += cs) for (let x = 16; x < W - 16; x += cs) { const c = x + cs / 2, d = y + cs / 2, h = cs / 2 - 3;
        for (const [pts, col] of [[[[c - h, d - h], [c + h, d - h], [c, d]], 'rgb(128,200,220)'], [[[c - h, d - h], [c, d], [c - h, d + h]], 'rgb(56,128,220)'], [[[c + h, d - h], [c + h, d + h], [c, d]], 'rgb(200,128,220)'], [[[c - h, d + h], [c, d], [c + h, d + h]], 'rgb(128,56,220)']]) { g.fillStyle = col; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[1][0], pts[1][1]); g.lineTo(pts[2][0], pts[2][1]); g.fill(); } } });
    if (PBR_ON) return std({ map: pbrT('tex/ai/dv_po2.jpg', true, 1 / 4, 1 / 2.5), normalMap: texFrom(nmap, false), normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.95 });
    return std({ color: 0xd2cfc8, map: texFrom(cmap, true), normalMap: texFrom(nmap, false), normalScale: new THREE.Vector2(1.2, 1.2), roughness: 0.95 }); })();
  function concFence(b, x0, x1, z) { for (let x = x0; x < x1 - 0.5; x += 4.05) { if (dvRoadD(x + 2, z) < 7.5 || ihash(Math.round(x), z | 0, 31) < 0.04) continue; b.collide(x + 2, z, 2.05, 0.12); b.add(PO2, new THREE.BoxGeometry(4, 2.5, 0.14), new THREE.Matrix4().makeTranslation(x + 2.0, 1.32, z)); b.box(M.conc, x, 1.35, z, 0.22, 2.7, 0.24, shade(0.62)); } }
  function rails(K) { const { b, x0, x1 } = K; for (const zt of [DV_RAIL - 5, DV_RAIL, DV_RAIL + 5]) { b.box(BALLM || M.conc, (x0 + x1) / 2, 0.1, zt, x1 - x0, 0.2, 3.4, lin([0.3, 0.28, 0.26]));
      for (const s2 of [-0.76, 0.76]) b.box(M.metal, (x0 + x1) / 2, 0.32, zt + s2, x1 - x0, 0.14, 0.07, lin([0.32, 0.22, 0.16]));
      for (let x = x0 + 0.3; x < x1; x += 0.6) b.box(M.plank, x, 0.22, zt, 0.24, 0.12, 2.6, shade(0.32)); }
    concFence(b, x0, x1, DV_RAIL - 9.8);
    for (let x = Math.ceil(x0 / 48) * 48; x < x1; x += 48) { b.cyl(M.metal, x, 4.5, DV_RAIL - 9, 0.12, 0.1, 9, 8, shade(0.35)); b.box(M.metal, x, 8.4, DV_RAIL - 2, 0.1, 0.1, 14, shade(0.35)); }
    for (const zt of [DV_RAIL - 5, DV_RAIL, DV_RAIL + 5]) b.lines.push(new V3(x0, 7.6, zt), new V3(x1, 7.6, zt), new V3(x0, 8.3, zt), new V3(x1, 8.3, zt)); }
  function wing(K, x, z, L, D, Hh, ry, fac) { const { b } = K; b.push(x, 0, z, ry); b.box(M.conc, 0, Hh / 2, 0, L, Hh, D, fac.userData.wc); b.box(M.conc, 0, Hh + 0.1, 0, L + 0.3, 0.2, D + 0.3, shade(0.4));
    for (const s2 of [1, -1]) { const g = new THREE.PlaneGeometry(L, Hh); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L, uv.getY(i) * Hh); b.add(fac, g, new THREE.Matrix4().makeRotationY(s2 > 0 ? 0 : Math.PI).setPosition(0, Hh / 2, s2 * (D / 2 + 0.02))); }
    b.collide(0, 0, L / 2, D / 2); b.pop(); }
  const DVB = [], DVI = [];   // прямоугольники зданий и предметы района
  const bld = (x, z, hx, hz) => DVB.push([x, z, hx, hz]);
  const item = (x, z, f) => DVI.push({ x, z, f });
  const SEC = (x, z, len, ry, fac, addr, fl = 9, dep = 13) => { const ns = Math.abs(Math.sin(ry)) > 0.5; bld(x, z, ns ? dep / 2 + 1.5 : len / 2 + 0.5, ns ? len / 2 + 0.5 : dep / 2 + 1.5); item(x, z, (K) => panel(K, x, z, len, dep, fl, ry, fac, addr)); };
  const E = -Math.PI / 2, Wd = Math.PI / 2, N = Math.PI, S = 0;   // куда смотрит фасад со входами
  // Маршрут к дому № 13. Постройки и записки закреплены за своими чанками.
  if (homeRoute) {
    const stops = [
      { x: 10, z: -6, label: 'Доска объявлений', guide: 'Прочитай записку на доске объявлений',
        note: '«Буду в шесть. Запасной ключ у тёти Вали». Ты уже звонил в её дверь, а потом записал на обороте: «Никого нет».<br><br>На бетонной дорожке видны мокрые следы. Они ведут к навесу.' },
      { x: 21, z: -15, label: 'Записка под навесом', guide: 'Иди по дорожке к навесу',
        note: 'На штемпеле открытки — 14:50. На часах над лавкой столько же. Ты помнишь, как оставлял здесь портфель, пока бегал в домик на площадке. Крыша у него пёстрая.<br><br>Отсюда можно зайти на почту и узнать, кому адресована открытка.' },
      { x: 21.5, z: -23.6, label: 'Записка у домика', guide: 'Найди домик с пёстрой крышей',
        note: '«Когда уедем, спрячь здесь ключ от дачи. Чтобы знать, куда возвращаться». Это твой почерк.<br><br>Загляни под пёструю крышу. Ключ поможет открыть бабушкины ворота, когда найдёшь остальные ключи.' },
    ];
    let read = Number(dvLS('dvory_home_route')) & 7;
    const goal = document.createElement('span');
    goal.style.cssText = 'display:block;margin-top:6px;max-width:min(38vw,16rem);color:#fff2c8;font-size:12px;line-height:1.35';
    $('hud')?.append(goal);
    function refreshRoute() {
      const haveKey = keysGot().includes('dvory');
      const next = stops.find((stop, index) => !(read & (1 << index)));
      goal.textContent = FINAL ? 'Вернись к своему подъезду дома № 13' : haveKey
        ? 'Ключ двора найден. Остальные — в других мирах.'
        : next?.guide || 'Возьми ключ под пёстрой крышей';
    }
    const routeSigns = [
      signMat('ДОМ № 13', '#334852', '#f7eed6'),
      signMat('ПОЧТА', '#334852', '#f7eed6'),
      signMat('ПЛОЩАДКА', '#334852', '#f7eed6'),
    ];
    const cream = lin([.63, .60, .51]), steel = lin([.16, .26, .24]);
    const pavement = [[8, 1], [10, -5], [21, -13], [21.5, -23.1]];
    for (let i = 1; i < pavement.length; i++) {
      const [x0, z0] = pavement[i - 1], [x1, z1] = pavement[i];
      const length = Math.hypot(x1 - x0, z1 - z0), steps = Math.ceil(length / 1.15);
      for (let j = 0; j < steps; j++) {
        const t = (j + .5) / steps, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
        item(x, z, (K) => {
          K.b.box(paverMat, x, .031, z, 1.55, .058, length / steps - .023, cream,
            0, Math.atan2(x1 - x0, z1 - z0), 0);
          K.take(x, z, .85);
        });
      }
    }
    stops.forEach(({ x, z, label, note }, index) => {
      item(x, z, (K) => {
        INTER.push({ x, z, r: 1.75, group: K.group, label: 'E — ' + label.toLowerCase(), act: () => {
          read |= 1 << index;
          dvLS('dvory_home_route', read);
          refreshRoute();
          showNote('<b>' + label + '</b><br><br>' + note);
        } });
      });
    });
    item(10, -7, (K) => {
      const { b, group } = K;
      b.push(10, 0, -7, 0);
      b.box(M.paint, 0, 1.43, 0, 2.45, 1.22, .13, steel);
      b.box(M.plank, 0, 1.40, .08, 2.27, .99, .035, cream);
      b.box(M.metal, 0, 2.08, .08, 2.65, .075, .57, steel, -.12);
      for (const x of [-1.04, 1.04]) b.box(M.metal, x, .46, 0, .095, .92, .11, steel);
      for (let j = 0; j < 5; j++) b.box(M.paint, -.78 + .39 * j, 1.27, .103, .23, .29, .016, shade(.88 - .05 * j));
      b.collide(0, 0, 1.23, .15); b.pop();
      K.take(10, -7, 1.35);
      signAt(group, routeSigns[0], 1.75, .37, 10, 1.77, -6.89, 0);
    });
    item(23, -15.4, (K) => {
      const { b, group } = K;
      b.push(23, 0, -15.4, 0);
      b.box(paverMat, 0, .05, 0, 5.2, .10, 3.8, cream);
      b.box(ROOFM || M.prof, 0, 2.52, -.08, 5.37, .095, 3.57, steel, -.10);
      b.box(M.conc, 0, .55, -1.60, 4.65, 1.10, .20, cream);
      b.box(M.plank, 0, .51, -1.23, 3.65, .075, .44, steel);
      for (const x of [-2.27, 2.27]) for (const z of [-1.47, 1.40]) {
        b.box(M.metal, x, 1.23, z, .115, 2.46, .115, steel);
        b.collide(x, z, .10, .10);
      }
      b.collide(0, -1.60, 2.33, .10);
      b.collide(0, -1.23, 1.83, .20);
      b.box(M.metal, 1.8, 1.48, -.35, .39, .50, .17, lin([.19, .32, .44]));
      b.box(M.paint, 1.8, 1.58, -.25, .26, .023, .017, shade(.18));
      b.box(M.metal, 0, 2.37, 1.36, .07, .27, .08, steel);
      b.cyl(M.metal, 0, 2.14, 1.33, .244, .244, .09, 24, steel, Math.PI / 2);
      const clockFace = new THREE.Mesh(new THREE.CircleGeometry(.21, 28), new THREE.MeshBasicMaterial({ color: 0xe9e5cd }));
      clockFace.position.copy(b.world(0, 2.14, 1.383)); group.add(clockFace);
      for (const [angle, length] of [[85, .09], [300, .15]]) {
        const a = angle * Math.PI / 180;
        b.box(M.metal, Math.sin(a) * length / 2, 2.14 + Math.cos(a) * length / 2, 1.395,
          .014, length, .02, shade(.16), 0, 0, -a);
      }
      b.pop();
      K.take(23, -15.4, 3.0);
      signAt(group, routeSigns[1], 1.37, .28, 24.7, 2.27, -13.91, 0);
      INTER.push({ x: 24.8, z: -14.1, r: 1.55, group, label: 'E — зайти на почту',
        act: () => goWorld('pochta', 'На почте ждёт недоставленная открытка.') });
    });
    item(23.8, -24.3, (K) => {
      const { b, group } = K;
      b.box(M.metal, 23.8, .76, -24.3, .075, 1.52, .075, steel);
      b.collide(23.8, -24.3, .07, .07);
      signAt(group, routeSigns[2], 1.44, .29, 23.8, 1.37, -24.25, 0);
      K.take(23.8, -24.3, .7);
    });
    const beforeKey = addKey;
    addKey = function () { beforeKey(); refreshRoute(); };
    refreshRoute();
  }
  // --- район А: двор дома № 13 ---
  const A13 = { st: 'Героев Тулы', n: 13 };
  [-102.75, -62.25, -21.75].forEach((z) => SEC(46, z, 40.5, E, FAC[0], A13)); SEC(46, 18.75, 40.5, E, FAC[0], true);           // восточный дом — твой (вход с запада, во двор)
  [-117, -71, -25].forEach((z) => SEC(-39, z, 46, Wd, FAC[1], { st: 'Героев Тулы', n: 11 }));                                    // западный дом
  [-36, 12].forEach((x) => SEC(x, -146, 48, S, FAC[1], { st: 'Героев Тулы', n: 9 }));                                              // северный дом
  [74, 114].forEach((z) => SEC(40, z, 40, E, FAC[0], { st: 'Героев Тулы', n: 15 }));                                              // юго-восточный
  [-97, -57].forEach((z) => SEC(-100, z, 40, Wd, FAC[2], { st: 'Академика Бардина', n: 17 }));
  [-112, -72].forEach((x) => SEC(x, 128, 40, N, FAC[3], { st: 'Академика Бардина', n: 19 }, 5, 11));
  for (const z of [56, 96]) { bld(-80, z - 2, 21, 9); item(-80, z, (K) => kindergarten(K, -80, z, N)); }
  item(-80, 37, (K) => { const { b } = K; b.push(-80, 0, 37, 0); profFence(b, -30, 30, 0, 0); b.collide(-16.5, 0, 13.5, 0.1); b.collide(16.5, 0, 13.5, 0.1); b.pop();
    for (const sx of [-110, -50]) { b.push(sx, 0, 37, Math.PI / 2); profFence(b, -75, 0, 0, 0); b.collide(-37.5, 0, 37.5, 0.1); b.pop(); } });
  bld(-58, 24, 10, 6); item(-58, 24, (K) => pavilion(K, -58, 24, N, 'p', true));
  item(8, -60, (K) => playground(K, 0, -60, false)); item(20, -28, (K) => playground(K, 20, -28, homeRoute)); bld(0, -60, 8, 8); bld(20, -28, 8, 8);
  item(-8, -6, (K) => { volga(K, -8, -6, 0.35); fallenPole(K, -1, -14, -0.6); }); bld(-8, -6, 3, 3); bld(-1, -14, 3.5, 1.5);
  item(30, 4, (K) => trashSite(K, 30, 4, 0)); bld(30, 4, 3, 1.5);
  item(96, -20, (K) => busStop(K, 96, -20, Wd, 'ул. Героев Тулы')); bld(96, -20, 3, 3);
  if (homeRoute) item(9.3, -4.7, (K) => addCard(K, 9.3, -4.7, 'cdHome'));
  else item(12, -4, (K) => addCard(K, 12, -4, 'cdHome'));
  for (const x of [-28, -22, -16]) item(x, 6.4, (K) => parked(K, x, 6.4, 0));
  for (let x = -26; x <= 26; x += 3.4) for (const z of [-118.5, -99.5]) if (ihash(x * 10, z, 4) < 0.55) item(x, z, (K) => parked(K, x, z, Math.PI / 2));
  for (let z = -84; z <= 24; z += 6) if (ihash(z, 3, 5) < 0.45) item(68.2, z, (K) => parked(K, 68.2, z, Math.PI / 2));
  const poleRun = (pts, ax, az) => pts.forEach((p, i) => item(p[0], p[1], (K) => { lampPole(K, p[0], p[1], ax, az); const q = pts[i + 1]; if (q) wire(K.b, new V3(p[0], 6.2, p[1]), new V3(q[0], 6.2, q[1]), 0.6); }));
  poleRun([-120, -96, -72, -48, -24, 0, 24].map((x) => [x, 15.6]), 0, -1); poleRun([-180, -156, -132, -108, -84, -60, -36, -12, 12, 36, 60, 84, 108, 132].map((z) => [68.4, z]), 1, 0);
  poleRun([-130, -106, -82, -58, -34, -10, 14, 38, 62, 86].map((x) => [x, -199]), 0, 1); poleRun([-180, -150, -120, -90, -60, -30, 0, 30, 60, 90, 120].map((z) => [97, z]), 1, 0);
  for (let x = -132; x < 96; x += 21) item(x + 6, -216, (K) => { const { b, r } = K; house(b, r, x + 6, -216, ((r() * 2) | 0) * Math.PI); for (let k = 0; k < 9; k++) b.box(M.plank, x + 0.5 + k * 2.2, 0.8, -204, 2.1, 1.6, 0.04, shade(0.4 + r() * 0.3)); }), bld(x + 6, -216, 6, 6);
  // --- район Б: новая школа № 121, дома рядом, частный сектор, гаражи ---
  bld(1008, -94, 52, 41); bld(938, -100, 13, 18);
  item(1008, -64.5, (K) => { schoolBody(K, 1008, -64.5, S, SCHOOL2, 'ШКОЛА № 121', 100, 18)(); wing(K, 1008, -123.5, 100, 18, 11.9, N, SCHOOL2); });
  item(967, -94, (K) => { wing(K, 967, -94, 41, 18, 11.9, E, SCHOOL2); wing(K, 938, -100, 34, 24, 9, E, SCHOOL); K.b.box(M.paint, 938, 9.1, -100, 24.4, 0.2, 34.4, shade(0.95)); });
  item(1049, -94, (K) => wing(K, 1049, -94, 41, 18, 11.9, Wd, SCHOOL2));
  item(1088, -110, (K) => { const { b } = K; b.box(M.paint, 1088, 0.03, -110, 46, 0.06, 62, lin([0.6, 0.24, 0.18])); for (const [x, z, sx, sz] of [[1088, -140.5, 44, 0.12], [1088, -79.5, 44, 0.12], [1066.5, -110, 0.12, 61], [1109.5, -110, 0.12, 61], [1088, -110, 44, 0.12]]) b.box(M.paint, x, 0.065, z, sx, 0.02, sz, shade(0.92));
    const ring = new THREE.TorusGeometry(7, 0.08, 4, 40).rotateX(Math.PI / 2); b.add(M.paint, ring, new THREE.Matrix4().makeTranslation(1088, 0.07, -110), shade(0.92));
    for (const z of [-140, -80]) { for (const s2 of [-3.7, 3.7]) b.cyl(M.metal, 1088 + s2, 1.2, z, 0.06, 0.06, 2.4, 8, shade(0.95)); b.box(M.metal, 1088, 2.4, z, 7.5, 0.1, 0.1, shade(0.95)); } });
  item(980, -152, (K) => { const { b } = K; b.box(M.paint, 980, 0.03, -152, 24, 0.06, 33, lin([0.55, 0.22, 0.2])); b.box(M.paint, 980, 0.05, -152, 20, 0.06, 28, lin([0.2, 0.45, 0.48]));
    for (const z of [-165, -139]) { b.cyl(M.metal, 980, 1.6, z, 0.07, 0.07, 3.2, 8, shade(0.3)); b.box(M.paint, 980, 3.2, z + Math.sign(-152 - z) * -0.2, 1.8, 1.1, 0.06, shade(0.95)); } });
  item(1078, -60, (K) => { for (const x of [1066, 1080, 1094]) { K.b.box(paverMat, x, 0.04, -60, 12, 0.08, 12); K.b.add(M.paint, new THREE.CylinderGeometry(3, 3, 0.1, 24), new THREE.Matrix4().makeTranslation(x, 0.06, -60), lin([0.7, 0.55, 0.3])); } });
  item(1008, -172, (K) => { const { b } = K; b.push(1008, 0, -172, 0); fenceRun(b, -83, 110, 0, lin([0.3, 0.3, 0.32])); b.collide(13.5, 0, 96.5, 0.1); b.pop(); b.push(1008, 0, -46, 0); fenceRun(b, -83, -3, 0, lin([0.3, 0.3, 0.32])); fenceRun(b, 3, 110, 0, lin([0.3, 0.3, 0.32])); b.collide(-43, 0, 40, 0.1); b.collide(56.5, 0, 53.5, 0.1); b.pop();
    for (const x of [925, 1118]) { b.push(x, 0, -109, Math.PI / 2); fenceRun(b, -63, 63, 0, lin([0.3, 0.3, 0.32])); b.collide(0, 0, 63, 0.1); b.pop(); } });
  const B12 = { st: 'Академика Бардина', n: 23 };
  SEC(922, 16, 40, Wd, FAC[4], B12); SEC(994, 16, 40, E, FAC[4], B12); SEC(958, 32, 56, N, FAC[2], B12, 9, 12); SEC(1062, 12, 44, Wd, FAC[4], { st: 'Академика Бардина', n: 25 }); SEC(1104, 20, 36, E, FAC[2], { st: 'Академика Бардина', n: 25 });
  item(958, 8, (K) => playground(K, 958, 6, false)); bld(958, 6, 8, 8);
  for (let x = 1008; x <= 1042; x += 3.4) for (const z of [-26, 36]) if (ihash(x * 10, z, 6) < 0.6) item(x, z, (K) => parked(K, x, z, Math.PI / 2));
  for (let x = 884; x < 1032; x += 22) for (const z of [70, 98, 124]) if (ihash(x, z, 7) < 0.8) { item(x + 9, z, (K) => { const { b, r } = K; house(b, r, x + 9, z, ((r() * 2) | 0) * Math.PI); for (let k = 0; k < 9; k++) b.box(M.plank, x + 0.5 + k * 2.2, 0.8, z - 9, 2.1, 1.6, 0.04, shade(0.4 + r() * 0.3)); if (r() < 0.6) shed(b, r, x + 17, z + 5, r() * 6); }); bld(x + 9, z, 7, 7); }
  item(1046, 70, (K) => INTER.push({ x: 1046, z: 70, r: 3, group: K.group, label: 'E — в гаражный кооператив', act: () => goWorld('garages/index', 'Ворота кооператива открыты. Сторожа нет. Темнеет.') }));
  for (let x = 1050; x < 1140; x += 19) for (const z of [62, 78, 98, 114]) { item(x, z, (K) => garages(K.b, K.r, x, z, z % 2 ? 0 : Math.PI)); bld(x, z, 9, 3.5); }
  poleRun([884, 908, 932, 956, 980, 1004, 1028, 1052, 1076, 1100, 1124].map((x) => [x, -35]), 0, -1);
  const DIST = (cx, cz) => (cx >= -3 && cx <= 2 && cz >= -5 && cz <= 2) || (cx >= 18 && cx <= 23 && cz >= -5 && cz <= 2);
  const dvBldg = (x, z, pad) => { for (const q of DVB) if (Math.abs(x - q[0]) < q[2] + pad && Math.abs(z - q[1]) < q[3] + pad) return true; return false; };
  function clutter(K, fr) { const { r, b } = K; for (let i = 0; i < 2; i++) { const x = K.x0 + r() * CS, z = K.z0 + r() * CS; if (fr(x, z, 0.6) && r() < 0.6) DEC(b, D_MH, x, z, 0.8, 0.8, r() * 6, 0.023); } if (!PROTO.m_tyre) return;
    for (let i = 0; i < 7; i++) { const x = K.x0 + r() * CS, z = K.z0 + r() * CS; if (!fr(x, z, 0.6)) continue; const t = r(); K.take(x, z, 0.6);
      if (t < 0.25) PUT(K, 'm_tyre', x, 0.0, z, r() * 6, 1, 1); else if (t < 0.45) PUT(K, 'm_box', x, 0, z, r() * 6, 1 + r() * 0.5); else if (t < 0.6) PUT(K, 'm_crate', x, 0, z, r() * 6, 1.2); else if (t < 0.75) PUT(K, 'm_bag', x, 0, z, r() * 6, 1); else if (t < 0.85) { PUT(K, 'm_can', x, 0, z, r() * 6, 1); b.collide(x, z, 0.3, 0.3); } else { PUT(K, 'm_shrub', x, 0, z, r() * 6, 0.6 + r() * 0.3); } }
    if (r() < 0.35) { const x = K.x0 + r() * CS, z = K.z0 + r() * CS; if (fr(x, z, 1)) { K.take(x, z, 1); PUT(K, 'm_ubox', x, 0, z, ((r() * 4) | 0) * Math.PI / 2, 1.1); b.collide(x, z, 0.5, 0.5); } } }

  // --- бетонный лом как на фото: ряд разбитых блоков старого бордюра, плита, бетонная труба ---
  // обломок: коробка с рваными краями и выбитым углом; uv в метрах (бетон не растягивается)
  function rubG(L, H, D, seed) { const g = new THREE.BoxGeometry(L, H, D, 3, 2, 2), pa = g.attributes.position, uv = g.attributes.uv, rr = rng(seed);
    const bite = [(rr() - 0.5) * L, H / 2, (rr() - 0.5) * D], br = Math.min(L, D) * 0.6;
    for (let i = 0; i < pa.count; i++) { let x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i); const j = 0.035;
      x += (rr() - 0.5) * j; y += (rr() - 0.5) * j; z += (rr() - 0.5) * j;
      if (Math.hypot(x - bite[0], y - bite[1], z - bite[2]) < br) y -= H * (0.3 + rr() * 0.25);
      pa.setXYZ(i, x, y, z); }
    g.computeVertexNormals(); const n = g.attributes.normal;
    for (let i = 0; i < pa.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
      if (ay > ax && ay > az) uv.setXY(i, x + seed * 0.37, z); else if (ax > az) uv.setXY(i, z + seed * 0.21, y); else uv.setXY(i, x + seed * 0.13, y); }
    return g; }
  const RUBG = [0, 1, 2, 3].map((k) => rubG(1, 1, 1, 900 + k));
  function rubble(K, x0, z0, ry, fr) { const { b, r } = K, dx = Math.sin(ry), dz = Math.cos(ry); let t = 0, n = 0;
    while (t < 14 && n < 9) { const x = x0 + dx * t + (r() - 0.5) * 0.4, z = z0 + dz * t + (r() - 0.5) * 0.4; t += 1.1 + r() * 0.9;
      if (!fr(x, z, 0.6)) continue; n++; const L = 0.9 + r() * 0.7, H = 0.32 + r() * 0.22, D = 0.35 + r() * 0.15, tilt = r() < 0.35 ? (r() - 0.5) * 0.9 : (r() - 0.5) * 0.15;
      b.add(M.conc, rubG(L, H, D, (r() * 1e5) | 0), new THREE.Matrix4().compose(new V3(x, H * 0.42, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt * 0.4, ry + Math.PI / 2 + (r() - 0.5) * 0.5, tilt)), new V3(1, 1, 1)), shade(0.72 + r() * 0.2));
      if (r() < 0.5) { const sx = x + (r() - 0.5) * 1.4, sz = z + (r() - 0.5) * 1.4, q = 0.12 + r() * 0.15; b.add(M.conc, RUBG[(r() * 4) | 0], new THREE.Matrix4().compose(new V3(sx, q * 0.4, sz), new THREE.Quaternion().setFromEuler(new THREE.Euler(r(), r() * 6, r())), new V3(q * 1.6, q, q * 1.2)), shade(0.7 + r() * 0.2)); }
      b.collide(x, z, L * 0.45, D * 0.5, ry + Math.PI / 2); K.take(x, z, 0.7); }
    if (r() < 0.6) { const ox = x0 + dz * 3.5 + dx * (t + 1), oz = z0 - dx * 3.5 + dz * (t + 1); if (fr(ox, oz, 2)) { const a = ry + 0.6 + r() * 0.6;   // плита, наклонённая на обломок
      b.box(M.conc, ox, 0.22, oz, 3.2, 0.16, 1.4, shade(0.66), 0.02, a, 0.12); b.add(M.conc, RUBG[1], new THREE.Matrix4().compose(new V3(ox + Math.cos(a) * 1.0, 0.25, oz - Math.sin(a) * 1.0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, 0)), new V3(0.8, 0.5, 0.6)), shade(0.62));
      b.collide(ox, oz, 1.6, 0.7, a); K.take(ox, oz, 2); } }
    if (r() < 0.55) { const a = ry - 0.5 - r() * 0.5, px = x0 + dz * 2 + dx * 1.5, pz = z0 - dx * 2 + dz * 1.5, L = 6 + r() * 3, cx = px + Math.sin(a) * L / 2, cz = pz + Math.cos(a) * L / 2;   // старая труба, крашеная, ржавые пятна
      if (fr(cx, cz, 1.2)) { b.push(cx, 0, cz, a); b.cyl(M.paint, 0, 0.17, 0, 0.17, 0.17, L, 12, lin([0.8, 0.79, 0.74]), Math.PI / 2, 0); b.cyl(M.metal, 0, 0.17, L / 2 - 0.4, 0.172, 0.172, 0.3, 12, lin([0.55, 0.3, 0.2]), Math.PI / 2, 0);
        b.collide(0, 0, 0.2, L / 2); b.pop(); K.take(cx, cz, 1); } } }
  // --- бордюры: бетонные камни по метру вдоль дорог; щербатые, просевшие, местами выбиты ---
  const CURBG = rubG(0.15, 0.3, 0.98, 4242);
  function curbs(K) { const { b, x0, z0, x1, z1 } = K, R = 4.1;
    const lines = []; for (let c = Math.floor((x0 - 60) / 96) * 96 + 48; c < x1 + 60; c += 96) lines.push([0, c - R], [0, c + R]);
    for (let c = Math.floor((z0 - 60) / 96) * 96 + 48; c < z1 + 60; c += 96) lines.push([1, c - R], [1, c + R]);
    lines.push([0, DV_AVE - 10.1], [0, DV_AVE + 10.1]);
    for (const [ax, v] of lines) { if (ax === 0 ? v < x0 || v >= x1 : v < z0 || v >= z1) continue;
      for (let t = ax === 0 ? z0 : x0; t < (ax === 0 ? z1 : x1); t += 1) { const x = ax === 0 ? v : t + 0.5, z = ax === 0 ? t + 0.5 : v;
        if (Math.abs(dvRoadD(x, z) - R) > 0.2 || !inWorld(x, z)) continue; const h = ihash(Math.round(x * 3), Math.round(z * 3), 57); if (h < 0.04) continue;
        const sink = h < 0.12 ? 0.08 + h : 0, tilt = h > 0.94 ? (h - 0.94) * 4 : 0;
        if (h > 0.55 && h < 0.75) DEC(b, D_LF, x + (ax === 0 ? (dvRoadD(x - 0.5, z) < R ? -0.45 : 0.45) : 0), z + (ax === 1 ? (dvRoadD(x, z - 0.5) < R ? -0.45 : 0.45) : 0), ax === 0 ? 0.7 : 2.2, ax === 0 ? 2.2 : 0.7, h * 9, 0.019);
        if (h > 0.985) DEC(b, D_MH, x + (ax === 0 ? (dvRoadD(x - 1, z) < R ? -2.2 : 2.2) : 0), z + (ax === 1 ? (dvRoadD(x, z - 1) < R ? -2.2 : 2.2) : 0), 0.8, 0.8, h * 20, 0.023);
        b.add(M.conc, CURBG, new THREE.Matrix4().compose(new V3(x, 0.05 - sink, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(ax === 0 ? 0 : tilt, ax === 0 ? (h - 0.5) * 0.04 : Math.PI / 2 + (h - 0.5) * 0.04, ax === 0 ? tilt : 0)), new V3(1, 1, 1)), shade(0.62 + h * 0.22)); } } }
  function dvDistrict(cx, cz) {
    const K = kit(cx, cz, 0xa1b2), { r } = K; K.block = (x, z, rad) => dvBldg(x, z, rad);
    for (const it of DVI) if (K.inb(it.x, it.z)) it.f(K);
    const fr = (x, z, rad) => K.free(x, z, rad) && dvRoadD(x, z) > 7 + rad && dvDriveD(x, z) > 0.5 + rad;
    clutter(K, fr); curbs(K);
    if (cx === 0 && cz === 0) rubble(K, 13, 6, 0.55, fr); else if (r() < 0.45) rubble(K, K.x0 + 6 + r() * 30, K.z0 + 6 + r() * 30, r() * 6.28, fr);
    for (let i = 0; i < 9; i++) { const x = K.x0 + r() * CS, z = K.z0 + r() * CS; if (fr(x, z, 1.5) && K.plant(K.pick(['poplar0', 'poplar1', 'elm0', 'elm1', 'birch0', 'birch1', 'birch0', 'shrubY0', 'sticks0']), x, z, 0.9 + r() * 0.5)) { const q = 4 + r() * 4; DEC(K.b, D_LF, x, z, q, q, r() * 6.3, 0.018); DEC(K.b, D_SH, x, z, 1.6, 1.6); } }
    for (let i = 0; i < 5; i++) { const x = K.x0 + r() * CS, z = K.z0 + r() * CS; if (fr(x, z, 1)) { const q = 2.5 + r() * 3; DEC(K.b, D_LT, x, z, q, q, r() * 6.3, 0.022); } }
    if (r() < 0.35) for (let t = 0; t < 8; t++) { const x = K.x0 + r() * CS, z = K.z0 + r() * CS; if (fr(x, z, 0.3)) { addCard(K, x, z, `cd${cx},${cz}`); break; } }
    for (let i = 0; i < 4; i++) { const x = K.x0 + r() * CS, z = K.z0 + r() * CS; if (r() < 0.6 && fr(x, z, 0.3)) addNut(K, x, z, `md${cx},${cz},${i}`); }
    return K.finish(); }

  // --- чанк: квартал 96×96, дороги по краям; каждый чанк — четверть квартала ---
  OUT_BUILD = (cx, cz) => {
    if (DIST(cx, cz)) return dvDistrict(cx, cz);
    const K = kit(cx, cz, 0xd0e1), { b, r } = K; const bx = Math.floor((cx + 1) / 2), bz = Math.floor((cz + 1) / 2), ex = cx - 2 * bx === 0 ? 1 : -1, ez = cz - 2 * bz === 0 ? 1 : -1;
    const X0 = bx * 96, Z0 = bz * 96, W = (a, c) => [X0 + ex * a, Z0 + ez * c];
    const home = false, keyQ = cx === -4 && cz === 2, shopQ = false, oldQ = cx === -5 && cz === -1, newQ = false, stopQ = cx === 4 && cz === 0;
    const h = ihash(bx * 2 + (ex > 0), bz * 2 + (ez > 0), 77); const mode = bx === 0 && bz === 0 ? true : ihash(bx, bz, 3) < 0.5; const along = home || shopQ || oldQ || newQ ? true : mode ? ez > 0 : ez < 0;
    const sadQ = false;
    const type = home ? 'p9' : keyQ ? 'p5' : cx === 2 || cz === 3 ? 'strip' : shopQ ? 'shop' : sadQ ? 'sad' : oldQ ? 'school' : newQ ? 'school2' : bx <= -11 ? 'waste' : bx <= -6 ? 'private' : h < 0.5 ? 'p9' : h < 0.72 ? 'p5' : h < 0.86 ? 'shop' : h < 0.93 ? 'sad' : 'school';
    const ryA = Math.atan2(0, -ez), ryB = Math.atan2(-ex, 0);
    if (type === 'p9' || type === 'p5') { const nine = type === 'p9', len = 40, dep = nine ? 12 : 11, fl = nine ? 9 : 5, fac = nine ? FAC[home ? 0 : [0, 1, 2, 4][(ihash(bx, bz, 17 + (ez > 0)) * 4) | 0]] : FAC[3];
      if (along) { const [x, z] = W(20, 29.5); panel(K, x, z, len, dep, fl, ryA, fac, home); K.block = (px, pz) => Math.abs(px - x) < len / 2 + 1 && Math.abs(pz - z) < dep / 2 + 2; }
      else { const [x, z] = W(29.5, 20); panel(K, x, z, len, dep, fl, ryB, fac, false); K.block = (px, pz) => Math.abs(px - x) < dep / 2 + 2 && Math.abs(pz - z) < len / 2 + 1; } }
    else if (type === 'shop') { const kinds = ['5', 'm', '5', 'm', 'p', 'a', 'f']; const kind = shopQ ? 'p' : kinds[(r() * kinds.length) | 0];
      if (along) { const [x, z] = W(22, 33.5); pavilion(K, x, z, Math.atan2(0, ez), kind, shopQ); K.block = (px, pz) => Math.abs(px - x) < 16 && Math.abs(pz - z) < 11; }
      else { const [x, z] = W(33.5, 22); pavilion(K, x, z, Math.atan2(ex, 0), kind, false); K.block = (px, pz) => Math.abs(px - x) < 7.5 && Math.abs(pz - z) < 10; } }
    else if (type === 'school' || type === 'school2') { const [x, z] = W(22, type === 'school2' ? 31 : 24); if (type === 'school2') school2(K, x, z, Math.atan2(0, ez)); else school(K, x, z, Math.atan2(0, ez), oldQ ? 87 : 3 + ((r() * 80) | 0)); K.block = (px, pz) => { const a = (px - X0) * ex, c = (pz - Z0) * ez; return a > 0 && a < 44 && c > (type === 'school2' ? 1 : 11) && c < 41; }; }
    else if (type === 'sad') { const [x, z] = W(22, 33); kindergarten(K, x, z, Math.atan2(0, -ez)); const { b: bb } = K; bb.push(X0, 0, Z0 + ez * 15.6, 0); profFence(bb, ex > 0 ? 1 : -44, ex > 0 ? 44 : -1, 0, ex * 30); bb.collide(ex * 22.5, 0, 21.5, 0.1); bb.pop();
      K.block = (px, pz) => { const a = (px - X0) * ex, c = (pz - Z0) * ez; return a > 0 && a < 44 && c > 15 && c < 41; }; }
    else if (type === 'private') { for (const [a, c] of [[12, 13], [34, 14], [14, 34], [35, 33]]) if (r() < 0.8) { const [x, z] = W(a + r() * 3, c + r() * 3); K.take(x, z, 8); house(b, r, x, z, ((r() * 4) | 0) * Math.PI / 2); if (r() < 0.6) { const [sx, sz] = W(a + 8, c + 7); if (K.free(sx, sz, 3)) { K.take(sx, sz, 3); shed(b, r, sx, sz, r() * 6); } } }
      for (let a = 2; a < 40; a += 2.2) { const [x, z] = W(a, 24); b.box(M.plank, x, 0.75, z, 0.1, 1.5, 0.03, shade(0.45 + r() * 0.3)); } }
    const fb = K.block; const freeY = (x, z, rad) => K.free(x, z, rad) && dvRoadD(x, z) > 7 + rad && dvDriveD(x, z) > 0.5 + rad && Math.abs(z - DV_RAIL) > 11 + rad;
    if (cz === 3) rails(K); if (cx === 2) for (let z = K.z0 + 12; z < K.z1; z += 24) { lampPole(K, DV_AVE - 11.5, z, 1, 0); lampPole(K, DV_AVE + 11.5, z, -1, 0); }
    // столбы вдоль улиц и провода «сажей через небо»
    const tops = []; for (const c of [12, 36]) { const [x, z] = W(c, 42.6); lampPole(K, x, z, 0, ez); tops.push(new V3(x, 6.2, z)); const [x2, z2] = W(42.6, c); lampPole(K, x2, z2, ex, 0); tops.push(new V3(x2, 6.2, z2)); }
    wire(b, tops[0], tops[2], 0.7); wire(b, tops[1], tops[3], 0.7); { const [x, z] = W(60, 42.6), [x2, z2] = W(42.6, 60); wire(b, tops[2], new V3(x, 6.2, z), 0.7); wire(b, tops[3], new V3(x2, 6.2, z2), 0.7); }
    if (type === 'p9' || type === 'p5') { const [x, z] = along ? W(20, 29.5) : W(29.5, 20); wire(b, tops[0], new V3(x, type === 'p9' ? 27 : 15.5, z), 1.2); }
    if (stopQ || (type !== 'school' && type !== 'school2' && ihash(cx, cz, 91) < 0.1)) { const [x, z] = W(14, 43.3); if (K.free(x, z, 3)) busStop(K, x, z, Math.atan2(0, ez), stopQ ? 'ул. Героев Тулы' : 'ул. ' + DV_STREETS[1 + ((r() * 7) | 0)]); }
    if (home) { const [x, z] = W(13, 9); parked(K, x, z, 0.35); const [px, pz] = W(19, 5); fallenPole(K, px, pz, -0.6); }
    // двор
    if (type === 'p9' || type === 'p5' || type === 'shop' || type === 'sad') {
      if (keyQ) playground(K, -189, 98, true);
      else if (home) playground(K, 30, 9, false);
      else if (r() < 0.5) { const [x, z] = W(16 + r() * 10, 9 + r() * 4); if (freeY(x, z, 8)) playground(K, x, z, false); }
      if (r() < 0.45) { const [x, z] = W(36 + r() * 3, 6 + r() * 6); if (freeY(x, z, 3.2)) trashSite(K, x, z, Math.atan2(-ex, 0)); }
      const nc = home ? 2 : (r() * 3) | 0; for (let i = 0; i < nc; i++) { const a = (home ? 27 : 9) + i * 5.2 + r() * 0.6, c = 19; const [x, z] = along ? W(a, c) : W(c, a); if (freeY(x, z, 2.2)) parked(K, x, z, along ? Math.PI / 2 : 0); }
      for (let i = 0; i < 2; i++) { const [x, z] = W(5 + r() * 34, 3 + r() * 14); if (freeY(x, z, 1.1)) bench(K, x, z, r() * 6.28); }
      if (r() < 0.55) { const [x, z] = W(4 + r() * 20, 4 + r() * 10); rubble(K, x, z, r() * 6.28, freeY); }
    }
    const nt = type === 'waste' ? 5 : type === 'private' ? 12 : 8;
    for (let i = 0; i < nt; i++) { const [x, z] = W(3 + r() * 40, 3 + r() * 39); if (freeY(x, z, 1.2)) { const ok = K.plant(K.pick(['poplar0', 'poplar1', 'elm0', 'elm1', 'birch0', 'birch1', 'birch0', 'shrubY0', 'sticks0']), x, z, 0.9 + r() * 0.5); if (ok) { const q = 4 + r() * 4; DEC(b, D_LF, x, z, q, q, r() * 6.3, 0.018); DEC(b, D_SH, x, z, 1.6, 1.6); } if (ok && i === 0) smell(K, x, z, 'Пахнет мокрой землёй и тополиной гнилью.'); } }
    for (let i = 0; i < 6; i++) { const [x, z] = W(3 + r() * 40, 3 + r() * 39); if (freeY(x, z, 1)) { const q = 2.5 + r() * 3; DEC(b, D_LT, x, z, q, q, r() * 6.3, 0.022); } }
    if (type === 'waste') for (let i = 0; i < 3; i++) { const [x, z] = W(5 + r() * 36, 5 + r() * 36); if (freeY(x, z, 2)) b.box(M.conc, x, 0.15, z, 3, 0.3, 1.2, shade(0.6 + r() * 0.2), 0, r() * 3, (r() - 0.5) * 0.2); }
    // находки
    if (r() < 0.45 || home) { for (let t = 0; t < 8; t++) { const [x, z] = home ? W(13 + r() * 5, 14 + r() * 3) : W(4 + r() * 36, 3 + r() * 16); if (freeY(x, z, 0.3)) { addCard(K, x, z, `cd${cx},${cz}`); break; } } }
    for (let i = 0; i < 4; i++) { const [x, z] = W(3 + r() * 40, 3 + r() * 38); if (r() < 0.6 && freeY(x, z, 0.3)) addNut(K, x, z, `md${cx},${cz},${i}`); }
    clutter(K, freeY); curbs(K); K.block = fb; return K.finish(); };

  // --- редкие машины и автобус; не тормозят ---
  const DC = []; for (let i = 0; i < (MOBILE ? 3 : 4); i++) { let c; if (i === 0) { c = makePaz(); c.g.visible = true; c.len = 7.6; c.wheels = []; } else { c = makeCar(); scene.add(c.g); } DC.push(Object.assign(c, { s: 0, lane: 0, ax: 0, dir: 1, v: 10, passed: false, honk: 0 })); }
  function carSpawn(c, first) { c.ax = Math.random() < 0.5 ? 0 : 1; c.dir = Math.random() < 0.5 ? 1 : -1; c.v = 8 + Math.random() * 6; c.passed = false;
    const k = Math.round(((c.ax ? P.x : P.z) - 48) / 96) + ((Math.random() * 3) | 0) - 1, line = 48 + k * 96, along = c.ax ? P.z : P.x;
    c.av = c.ax && Math.random() < 0.55 && Math.abs(P.x - DV_AVE) < 260; c.lane = c.av ? DV_AVE - c.dir * (Math.random() < 0.5 ? 2.5 : 7.5) : c.ax ? line - c.dir * 1.9 : line + c.dir * 1.9; c.s = first ? along + (Math.random() - 0.5) * 300 : along - c.dir * (140 + Math.random() * 120); }
  DC.forEach((c) => carSpawn(c, true));
  function carsUpdate(dt) {
    for (const c of DC) { c.s += c.dir * c.v * dt; const along = c.ax ? P.z : P.x, side = c.ax ? P.x : P.z; if (c.dir * (c.s - along) > 170 || Math.abs(side - c.lane) > 280) carSpawn(c, false);
      if (c.ax) { c.g.position.set(c.lane, 0, c.s); c.g.rotation.y = -c.dir * Math.PI / 2; } else { c.g.position.set(c.s, 0, c.lane); c.g.rotation.y = c.dir > 0 ? 0 : Math.PI; }
      for (const w of c.wheels) w.rotation.z -= c.v * dt / 0.32;
      c.g.visible = c.av || !dvSup(c.g.position.x, c.g.position.z); if (!c.g.visible) continue;
      if (!started || dead) continue; const da = (along - c.s) * c.dir, dl = Math.abs(side - c.lane), d = Math.hypot(da, dl);
      if (da > -c.len / 2 - 0.3 && da < c.len / 2 + 0.5 && dl < 1.3 && P.y < 1.2) { die(); continue; }
      if (da > 4 && da < 30 && dl < 2.5 && c.honk <= 0) { horn(); c.honk = 6; } c.honk -= dt;
      if (d < 16 && !c.passed) { c.passed = true; const v = 0.6 * (1 - d / 16); burst(1.8, 'lowpass', 340, 0.6, v); burst(1.1, 'highpass', 3200, 0.5, v * 0.5); } if (d > 34) c.passed = false; } }
  // --- дождь: редкие косые штрихи вокруг игрока ---
  const RN = MOBILE ? 500 : 1400, rp = new Float32Array(RN * 6), rb = new Float32Array(RN * 3); for (let i = 0; i < RN; i++) { rb[i * 3] = (Math.random() - 0.5) * 30; rb[i * 3 + 1] = Math.random() * 14; rb[i * 3 + 2] = (Math.random() - 0.5) * 30; }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xc8d0d6, transparent: true, opacity: 0.28, depthWrite: false })); rain.frustumCulled = false; rain.visible = false;   // дождя нет (кончился) — в сцену не добавляем
  let rainSnd = null, dripT = 2;
  function rainUpdate(dt) { if (!rain.visible) { dripT -= dt; if (dripT < 0 && started) { dripT = 0.9 + Math.random() * 3; blip([1200 + Math.random() * 1300], 0.05, 'sine', 0.008 + Math.random() * 0.012); } return; } for (let i = 0; i < RN; i++) { let y = rb[i * 3 + 1] - dt * (11 + (i % 5)); if (y < 0) { y += 14; rb[i * 3] = (Math.random() - 0.5) * 30; rb[i * 3 + 2] = (Math.random() - 0.5) * 30; } rb[i * 3 + 1] = y; const j = i * 6, x = rb[i * 3], z = rb[i * 3 + 2]; rp[j] = x; rp[j + 1] = y; rp[j + 2] = z; rp[j + 3] = x + 0.05; rp[j + 4] = y + 0.45; rp[j + 5] = z; }
    if (!rain.visible) { dripT -= dt; if (dripT < 0 && started) { dripT = 0.9 + Math.random() * 3; blip([1200 + Math.random() * 1300], 0.05, 'sine', 0.008 + Math.random() * 0.012); } return; }
    rg.attributes.position.needsUpdate = true; rain.position.set(P.x, 0, P.z);
    if (AC && !rainSnd) { const s = loopSrc(AC._white, 1), f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 5200; f.Q.value = 0.4; const g = AC.createGain(); g.gain.value = 0.035; s.connect(f).connect(g).connect(master); rainSnd = g; }
    dripT -= dt; if (dripT < 0 && started) { dripT = 0.6 + Math.random() * 2.2; blip([1300 + Math.random() * 1100], 0.06, 'sine', 0.012 + Math.random() * 0.012); } }
  // --- прохожий вдалеке под зонтом: уходит и пропадает, если подойти ---
  const walker = new THREE.Group(); { const coat = std({ color: 0x2a2d33, roughness: 0.9 }), skin = std({ color: 0xb89a84, roughness: 0.8 }), um = std({ color: 0x15171a, roughness: 0.6, side: THREE.DoubleSide });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.23, 1.0, 4, 10), coat); body.position.y = 0.8; const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), skin); head.position.y = 1.58;
    const umb = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.26, 10, 1, true), um); umb.position.set(0.1, 2.05, 0); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.9, 5), um); st.position.set(0.1, 1.6, 0); walker.add(body, head, umb, st); }
  walker.visible = false; scene.add(walker); let wkT = 14, wkA = 0;
  function walkerUpdate(dt) { if (!started) return; wkT -= dt;
    if (walker.visible) { const d = Math.hypot(walker.position.x - P.x, walker.position.z - P.z); walker.position.x -= Math.sin(wkA) * 0.9 * dt; walker.position.z -= Math.cos(wkA) * 0.9 * dt; walker.position.y = Math.abs(Math.sin(clock * 5)) * 0.03; walker.rotation.y = wkA + Math.PI; if (d < 13 || wkT < 0 || d > 90) { walker.visible = false; wkT = 30 + Math.random() * 40; } return; }
    if (wkT < 0) { const a = P.yaw + (Math.random() - 0.5) * 1.0, d = 34 + Math.random() * 16, x = P.x - Math.sin(a) * d, z = P.z - Math.cos(a) * d; if (dvRoadD(x, z) > 4.6 && dvRoadD(x, z) < 6.2) { walker.position.set(x, 0, z); wkA = a + (Math.random() - 0.5); walker.visible = true; wkT = 45; } else wkT = 1.5; } }
  // --- часы, запахи ---
  let secs = 0, lastS = -1, smT = 3, smLast = '', interT = 0;
  if (FINAL) { const st = $('start'); const p = st && st.querySelector('p'); if (p) p.innerHTML = '<b>Ноябрь. 14:50:59.</b><br>Ворота открылись. Ты снова у своего подъезда. Поднимись домой.'; }

  // --- голуби (и вороны): стаи бродят и клюют в грязи, вспархивают, если подойти ---
  const PG = (() => { const N = MOBILE ? 72 : 150, F = MOBILE ? 4 : 7, per = Math.floor(N / F);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
    const geo = { body: new THREE.SphereGeometry(1, 14, 10).scale(0.078, 0.072, 0.15).rotateX(0.18).translate(0, 0.13, 0),
      tail: new THREE.SphereGeometry(1, 10, 6).scale(0.048, 0.012, 0.085).translate(0, 0, -0.07),
      neck: new THREE.SphereGeometry(1, 10, 8).scale(0.048, 0.07, 0.052),
      wing: new THREE.SphereGeometry(1, 12, 6).scale(0.12, 0.013, 0.07).translate(0.115, 0, 0), leg: new THREE.CylinderGeometry(0.006, 0.006, 0.08, 4).translate(0, 0.04, 0) };
    geo.head = new THREE.SphereGeometry(0.038, 12, 9); geo.beak = new THREE.ConeGeometry(0.01, 0.032, 6).rotateX(Math.PI / 2).translate(0, -0.006, 0.045);
    const mk = (g, m) => { const im = new THREE.InstancedMesh(g, m || mat, N); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false; im.castShadow = Q.shadows; scene.add(im); return im; };
    const beakM = new THREE.MeshStandardMaterial({ color: 0x3a3330, roughness: 0.6 }), legM = new THREE.MeshStandardMaterial({ color: 0xb05a50, roughness: 0.7 });
    const I = { body: mk(geo.body), tail: mk(geo.tail), neck: mk(geo.neck), head: mk(geo.head), wl: mk(geo.wing), wr: mk(geo.wing), beak: mk(geo.beak, beakM), l1: mk(geo.leg, legM), l2: mk(geo.leg, legM) };
    const col = new THREE.Color(), B = [], FL = [];
    for (let f = 0; f < F; f++) FL.push({ x: 0, z: 0, on: false, t: 0, gone: 0 });
    for (let i = 0; i < N; i++) { const crow = Math.random() < 0.07, t = Math.random();
      const c = crow ? [0.07, 0.07, 0.08] : t < 0.62 ? [0.3, 0.31, 0.34] : t < 0.8 ? [0.2, 0.2, 0.22] : t < 0.9 ? [0.42, 0.34, 0.3] : [0.62, 0.62, 0.6];
      col.setRGB(c[0], c[1], c[2], THREE.SRGBColorSpace); for (const k of ['body', 'tail', 'wl', 'wr']) I[k].setColorAt(i, col); col.multiplyScalar(crow ? 1 : 0.75); I.head.setColorAt(i, col); if (!crow && t < 0.8) col.lerp(new THREE.Color(Math.random() < 0.5 ? 0x2a4a3a : 0x4a2a4a), 0.45); I.neck.setColorAt(i, col);
      B.push({ f: Math.floor(i / per) % F, x: 0, y: 0, z: 0, yaw: Math.random() * 6.28, st: 0, t: Math.random() * 3, ph: Math.random() * 6, sp: 0, vx: 0, vy: 0, vz: 0, s: crow ? 1.45 : 0.9 + Math.random() * 0.2, crow, vis: false }); }
    const Mb = new THREE.Matrix4(), Mp = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new V3(), one = new V3(1, 1, 1), sc = new V3(), hide = new THREE.Matrix4().makeScale(0, 0, 0);
    const okAt = (x, z) => { if (!inWorld(x, z) || dvRoadD(x, z) < 4.6) return false; const c = collide(x, z); return Math.abs(c[0] - x) < 1e-4 && Math.abs(c[1] - z) < 1e-4; };
    function place(fl) { for (let tr = 0; tr < 12; tr++) { const a = Math.random() * 6.283, d = 16 + Math.random() * 38, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d; if (!okAt(x, z)) continue;
        fl.x = x; fl.z = z; fl.on = true; const fi = FL.indexOf(fl);
        for (const b of B) if (b.f === fi) { let ok = false; for (let k = 0; k < 6 && !ok; k++) { const rr = Math.sqrt(Math.random()) * 4.5, aa = Math.random() * 6.283; b.x = x + Math.cos(aa) * rr; b.z = z + Math.sin(aa) * rr; ok = okAt(b.x, b.z); }
          b.vis = ok; b.st = 0; b.y = groundH(b.x, b.z); b.t = Math.random() * 2; } return; } }
    function flush(i, b, flap) { const s = b.s;
      e.set(b.st === 2 ? -0.25 : 0, b.yaw, 0); q.setFromEuler(e); Mb.compose(v.set(b.x, b.y, b.z), q, sc.set(s, s, s));
      I.body.setMatrixAt(i, Mb); Mp.makeTranslation(0, 0.15, -0.13); Mp.premultiply(Mb); I.tail.setMatrixAt(i, Mp);
      const peck = b.st === 1 ? Math.max(0, Math.sin(b.ph * 9)) : 0, bob = b.st === 0 && b.sp > 0 ? Math.sin(b.ph * 14) * 0.02 : 0;
      e.set(peck * 1.1, 0, 0); q.setFromEuler(e); Mp.compose(v.set(0, 0.235 - peck * 0.11, 0.135 + bob + peck * 0.05), q, one); Mp.premultiply(Mb); I.head.setMatrixAt(i, Mp); I.beak.setMatrixAt(i, Mp);
      e.set(0.35 + peck * 0.6, 0, 0); q.setFromEuler(e); Mp.compose(v.set(0, 0.19 - peck * 0.05, 0.1 + bob * 0.5 + peck * 0.03), q, one); Mp.premultiply(Mb); I.neck.setMatrixAt(i, Mp);
      const wa = b.st === 2 ? Math.sin(flap) * 1.0 + 0.2 : 0, fold = b.st === 2 ? 1 : 0.35;
      for (const [k, sd] of [['wl', -1], ['wr', 1]]) { e.set(0, sd < 0 ? Math.PI : 0, wa); q.setFromEuler(e); Mp.compose(v.set(sd * 0.05, 0.17, 0.0), q, sc.set(fold, 1, 1)); if (b.st !== 2) { e.set(0, Math.PI / 2, sd * 0.55); q.setFromEuler(e); Mp.compose(v.set(sd * 0.065, 0.165, 0.09), q, sc.set(0.7, 1.6, 0.6)); } Mp.premultiply(Mb); I[k].setMatrixAt(i, Mp); }
      const lg = b.st === 2 ? hide : null; for (const [k, sd] of [['l1', -1], ['l2', 1]]) { if (lg) { I[k].setMatrixAt(i, hide); continue; } Mp.makeTranslation(sd * 0.025, 0.0, 0.0); Mp.premultiply(Mb); I[k].setMatrixAt(i, Mp); } }
    function flutter(x, z) { if (!AC) return; const d = Math.hypot(x - P.x, z - P.z), vol = Math.min(0.5, 2.5 / (d + 1)); for (let k = 0; k < 7; k++) setTimeout(() => burst(0.09, 'bandpass', 700 + Math.random() * 500, 0.8, vol * (0.6 + Math.random() * 0.4)), k * 55 + Math.random() * 40); }
    let coo = 6;
    return { update(dt) { const run = typeof running !== 'undefined' && running;
      for (const fl of FL) { const fi = FL.indexOf(fl); if (fl.gone > 0) { fl.gone -= dt; if (fl.gone <= 0) fl.on = false; }
        if (!fl.on) { place(fl); continue; } const d = Math.hypot(fl.x - P.x, fl.z - P.z); if (d > 85 && fl.gone <= 0) { fl.on = false; continue; }
        if (fl.gone <= 0 && !ALT) { let near = 99; for (const b of B) if (b.f === fi && b.vis && b.st !== 2) near = Math.min(near, Math.hypot(b.x - P.x, b.z - P.z));
          if (near < (run ? 6.5 : 3.6)) { fl.gone = 9; flutter(fl.x, fl.z); for (const b of B) if (b.f === fi && b.vis) { const a = Math.atan2(b.x - P.x, b.z - P.z) + (Math.random() - 0.5) * 1.2, sp = 4 + Math.random() * 3; b.st = 2; b.vx = Math.sin(a) * sp; b.vz = Math.cos(a) * sp; b.vy = 2.5 + Math.random() * 2; b.yaw = a; b.t = Math.random() * 0.25; } } } }
      coo -= dt; if (coo < 0) { coo = 4 + Math.random() * 7; const fl = FL.find((f) => f.on && f.gone <= 0 && Math.hypot(f.x - P.x, f.z - P.z) < 25); if (fl && AC) { const t = AC.currentTime; for (let k = 0; k < 3; k++) { const o = AC.createOscillator(), g = AC.createGain(), tt = t + k * 0.32; o.frequency.setValueAtTime(330, tt); o.frequency.linearRampToValueAtTime(260, tt + 0.28); g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(0.018, tt + 0.05); g.gain.exponentialRampToValueAtTime(0.0005, tt + 0.3); o.connect(g).connect(master); o.start(tt); o.stop(tt + 0.32); } } }
      if (ALT) { for (let i = 0; i < N; i++) { const b = B[i], fl = FL[b.f]; if (!b.vis || !fl.on) { for (const k in I) I[k].setMatrixAt(i, hide); continue; } if (b.fz !== fl.x) { b.fz = fl.x; b.st = 2; b.y = groundH(b.x, b.z) + 1.2 + Math.random() * 6; b.yaw = Math.random() * 6.28; b.ph = Math.random() * 3; } flush(i, b, b.ph); } for (const k in I) I[k].instanceMatrix.needsUpdate = true; return; }
      for (let i = 0; i < N; i++) { const b = B[i], fl = FL[b.f]; if (!b.vis || !fl.on) { for (const k in I) I[k].setMatrixAt(i, hide); continue; }
        b.ph += dt; b.t -= dt;
        if (b.st === 2) { b.vy -= dt * 0.6; b.vy = Math.max(b.vy, 0.6); b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; if (b.y > 24 || fl.gone < 0.1) b.vis = false; flush(i, b, b.ph * 26); continue; }
        if (b.t < 0) { const k = Math.random(); b.st = k < 0.5 ? 1 : 0; b.sp = b.st === 0 && Math.random() < 0.7 ? 0.25 + Math.random() * 0.25 : 0; b.t = 0.6 + Math.random() * 2.2; if (Math.random() < 0.5) { const tc = Math.atan2(fl.x - b.x, fl.z - b.z); b.yaw = Math.hypot(fl.x - b.x, fl.z - b.z) > 4 ? tc : b.yaw + (Math.random() - 0.5) * 2.4; } }
        if (b.sp > 0) { const nx = b.x + Math.sin(b.yaw) * b.sp * dt, nz = b.z + Math.cos(b.yaw) * b.sp * dt; if (okAt(nx, nz)) { b.x = nx; b.z = nz; } else b.yaw += 2; }
        b.y = groundH(b.x, b.z); flush(i, b, 0); }
      for (const k in I) I[k].instanceMatrix.needsUpdate = true; }, dbg: () => ({ fl: FL.map((f) => [f.on, Math.round(f.x), Math.round(f.z), f.gone.toFixed(1)]), vis: B.filter((b) => b.vis).length }) };
  })();

  // ====== вайб: звуки района, листья в воздухе, прохожие, интерфейс прячется ======
  const VIBE = (() => { let hum = null, evT = 8;
    const pan = (v) => { const p = AC.createStereoPanner(); p.pan.value = v; p.connect(master); return p; };
    function tone(type, f0, f1, t0, dur, vol, filt, fq, out) { const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter(); o.type = type; o.frequency.setValueAtTime(f0, t0); o.frequency.linearRampToValueAtTime(f1, t0 + dur); f.type = 'bandpass'; f.frequency.value = filt; f.Q.value = fq;
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.03, dur * 0.2)); g.gain.setValueAtTime(vol, t0 + dur * 0.7); g.gain.linearRampToValueAtTime(0, t0 + dur); o.connect(f).connect(g).connect(out); o.start(t0); o.stop(t0 + dur + 0.05); }
    const EV = {
      dog() { const out = pan(Math.random() * 2 - 1), t = AC.currentTime, n = 2 + ((Math.random() * 4) | 0), f = 380 + Math.random() * 200; for (let k = 0; k < n; k++) { const tt = t + k * (0.28 + Math.random() * 0.2); tone('sawtooth', f * 1.3, f * 0.8, tt, 0.13, 0.03, 900, 1.5, out); } },
      door() { const p = Math.random() * 2 - 1; burst(0.35, 'lowpass', 140, 0.9, 0.5, p); burst(0.08, 'bandpass', 2400, 2, 0.06, p); setTimeout(() => burst(0.25, 'lowpass', 300, 1, 0.08, p), 180); },
      alarm() { const out = pan(Math.random() * 2 - 1), t = AC.currentTime; for (let k = 0; k < 10; k++) tone('square', k % 2 ? 900 : 1250, k % 2 ? 900 : 1250, t + k * 0.32, 0.28, 0.006, 1100, 1.2, out); },
      train() { const out = pan(Math.random() < 0.5 ? -0.7 : 0.7), t = AC.currentTime; for (const f of [311, 370]) tone('sawtooth', f, f * 0.98, t, 2.2, 0.009, 700, 0.8, out); burst(6, 'lowpass', 120, 0.5, 0.12); },
      car() { const p = Math.random() * 2 - 1; burst(4.5, 'lowpass', 260, 0.6, 0.18, p); setTimeout(() => burst(2.5, 'bandpass', 900, 0.6, 0.04, p), 800); },
      kids() { const out = pan(Math.random() * 2 - 1), t = AC.currentTime; for (let k = 0; k < 4; k++) { const f = 500 + Math.random() * 300; tone('triangle', f, f * (0.8 + Math.random() * 0.5), t + k * 0.35 + Math.random() * 0.2, 0.25 + Math.random() * 0.2, 0.006, 1400, 0.7, out); } },
      crowF() { crow(); } };
    // листья в воздухе
    const NL = MOBILE ? 24 : 48, lg = new THREE.PlaneGeometry(0.075, 0.05), lm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide });
    const LI = new THREE.InstancedMesh(lg, lm, NL); LI.instanceMatrix.setUsage(THREE.DynamicDrawUsage); LI.frustumCulled = false; scene.add(LI); REFL.hide.push(LI);
    const LV = []; const lc = new THREE.Color(); for (let i = 0; i < NL; i++) { lc.set(['#b8892a', '#9a6a22', '#c9a040', '#7a5a2a', '#a8823a'][i % 5]).convertSRGBToLinear(); LI.setColorAt(i, lc); LV.push({ x: 0, y: -1, z: 0, ph: Math.random() * 6, sp: 0.5 + Math.random() }); }
    const lmx = new THREE.Matrix4(), lq = new THREE.Quaternion(), le = new THREE.Euler(), lv = new V3(), l1 = new V3(1, 1, 1);
    // прохожие: обычные люди в куртках, идут по тротуарам вдалеке
    const people = []; const COATS = [0x2a2d33, 0x3a3020, 0x1f2a3a, 0x4a4a48, 0x5a2a2a, 0x22261e];
    for (let i = 0; i < 4; i++) { const g = new THREE.Group(), coat = std({ color: COATS[i % COATS.length], roughness: 0.9 }), pants = std({ color: 0x1a1b1e, roughness: 0.9 }), skin = std({ color: 0xb89a84, roughness: 0.8 }), hat = std({ color: i % 2 ? 0x1a1a1a : 0x3a3a40, roughness: 0.9 });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.62, 4, 10), coat); body.position.y = 1.15; body.scale.z = 0.75; const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 9), skin); head.position.y = 1.66; const cap = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 6, 0, 6.3, 0, 1.6), hat); cap.position.y = 1.68;
      const legs = [], arms = []; for (const sx of [-0.09, 0.09]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.82, 8).translate(0, -0.41, 0), pants); l.position.set(sx, 0.84, 0); g.add(l); legs.push(l); const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.5, 3, 6).translate(0, -0.3, 0), coat); a.position.set(sx * 2.6, 1.42, 0); g.add(a); arms.push(a); }
      if (i === 1) { const bag = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 0.12), std({ color: 0xd8d4c8, roughness: 0.7 })); bag.position.set(0.3, 0.75, 0); g.add(bag); }
      g.add(body, head, cap); g.traverse((o) => { o.castShadow = Q.shadows; }); g.visible = false; scene.add(g); people.push({ g, legs, arms, a: 0, t: Math.random() * 20, ph: 0, v: 1.1 + Math.random() * 0.4 }); }
    // интерфейс: прячется, появляется только когда что-то меняется
    let hudT = 9, mus = null; const hud = $('hud'); if (hud) { hud.style.transition = 'opacity 1.2s'; new MutationObserver((ms) => { if (ms.some((m) => !(m.target.id === 'f_clock' || (m.target.parentNode && m.target.parentNode.id === 'f_clock')))) hudT = 5; }).observe(hud, { subtree: true, childList: true, characterData: true }); }
    addEventListener('keydown', (e) => { if (e.code === 'Tab') { hudT = 5; e.preventDefault(); } });
    addEventListener('touchstart', (e) => { for (const t of e.touches) if (t.clientY < innerHeight * 0.18 && t.clientX > innerWidth * 0.6) hudT = 5; }, { passive: true });
    return { update(dt) { if (!started) return;
      if (AC) { if (!hum) { const s2 = loopSrc(noiseBuf(4, true), 1), f = AC.createBiquadFilter(), g = AC.createGain(); f.type = 'lowpass'; f.frequency.value = 180; g.gain.value = 0.09; s2.connect(f).connect(g).connect(master); hum = { g, f }; }
        hum.g.gain.value = 0.07 + Math.sin(clock * 0.07) * 0.025 + Math.sin(clock * 0.23) * 0.015;
        if (ALT) { hum.f.frequency.value = 90; hum.g.gain.value = 0.16 + Math.sin(clock * 0.31) * 0.06; evT -= dt; if (evT < 0) { evT = 3 + Math.random() * 9; ALTSND(); } }
        else { evT -= dt; if (evT < 0) { evT = 5 + Math.random() * 14; const k = Math.random(); (k < 0.25 ? EV.dog : k < 0.42 ? EV.door : k < 0.52 ? EV.alarm : k < 0.6 ? EV.train : k < 0.8 ? EV.car : k < 0.9 ? EV.kids : EV.crowF)(); } } }
      // листья
      const wx = Math.sin(clock * 0.13) * 1.2 + 0.6, wz = Math.cos(clock * 0.09) * 0.8;
      for (let i = 0; i < NL; i++) { const L = LV[i]; L.ph += dt * L.sp * 3;
        if (L.y < 0.02 || Math.hypot(L.x - P.x, L.z - P.z) > 22) { const a = Math.random() * 6.28, d = 3 + Math.random() * 18; L.x = P.x + Math.cos(a) * d; L.z = P.z + Math.sin(a) * d; L.y = 3 + Math.random() * 9; }
        L.x += (wx + Math.sin(L.ph) * 0.6) * dt; L.z += (wz + Math.cos(L.ph * 0.7) * 0.6) * dt; L.y -= (0.45 + Math.sin(L.ph * 1.3) * 0.3) * dt;
        le.set(L.ph, L.ph * 0.7, L.ph * 1.3); lq.setFromEuler(le); lmx.compose(lv.set(L.x, L.y, L.z), lq, l1); LI.setMatrixAt(i, lmx); }
      LI.instanceMatrix.needsUpdate = true;
      // прохожие
      for (const p of people) { p.t -= dt; const g = p.g;
        if (g.visible) { g.position.x += Math.sin(p.a) * p.v * dt; g.position.z += Math.cos(p.a) * p.v * dt; g.rotation.y = p.a; p.ph += dt * p.v * 5.2; const sw = Math.sin(p.ph) * 0.45;
          p.legs[0].rotation.x = sw; p.legs[1].rotation.x = -sw; p.arms[0].rotation.x = -sw * 0.6; p.arms[1].rotation.x = sw * 0.6; g.position.y = Math.abs(Math.cos(p.ph)) * 0.03;
          const d = Math.hypot(g.position.x - P.x, g.position.z - P.z); if (d > 95 || p.t < 0 || dvRoadD(g.position.x, g.position.z) < 4.3) { g.visible = false; p.t = 4 + Math.random() * 15; } continue; }
        if (p.t < 0) { const a = Math.random() * 6.28, d = 25 + Math.random() * 40, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d, rd = dvRoadD(x, z);
          if (rd > 4.7 && rd < 6.2 && inWorld(x, z)) { const along = Math.abs(((x - 48) % 96 + 96) % 96 - 48) > Math.abs(((z - 48) % 96 + 96) % 96 - 48); p.a = (along ? 0 : Math.PI / 2) + (Math.random() < 0.5 ? 0 : Math.PI); g.position.set(x, 0, z); g.visible = true; p.t = 40 + Math.random() * 30; } else p.t = 0.5; } }
      // интерфейс
      hudT -= dt; const op = hudT > 0 ? '1' : '0'; if (hud && hud.style.opacity !== op) hud.style.opacity = op;
      if (!mus) mus = [...document.querySelectorAll('button')].find((b) => /^♪/.test(b.textContent || '')); if (mus) { mus.style.transition = 'opacity 1.2s'; const mo = hudT > 0 ? '0.8' : '0.12'; if (mus.style.opacity !== mo) mus.style.opacity = mo; }
    } };
  })();

  // ====== ALTERNATIVE: аномалии ======
  const ALTSND = () => { if (!AC) return; const k = Math.random(), p = Math.random() * 2 - 1;
    if (k < 0.3) { for (let i = 0; i < 6; i++) setTimeout(() => burst(0.25 + Math.random() * 0.3, 'bandpass', 900 + Math.random() * 1400, 4, 0.05, p), i * 160); }        // шёпот
    else if (k < 0.45) { const t = AC.currentTime, o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(950, t); o.frequency.exponentialRampToValueAtTime(260, t + 1.6); f.type = 'lowpass'; f.frequency.value = 1400; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.03, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0005, t + 1.7); o.connect(f).connect(g).connect(master); o.start(t); o.stop(t + 1.8); }   // далёкий крик
    else if (k < 0.65) { for (let i = 0; i < 3; i++) setTimeout(() => burst(0.2, 'lowpass', 110, 1, 0.55, p), i * 420); }   // стук
    else if (k < 0.8) { const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(320, t); for (let i = 1; i <= 4; i++) o.frequency.linearRampToValueAtTime(i % 2 ? 680 : 320, t + i * 1.4); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.012, t + 0.8); g.gain.linearRampToValueAtTime(0, t + 5.6); o.connect(g).connect(master); o.start(t); o.stop(t + 5.7); }   // сирена
    else { burst(2.5, 'lowpass', 70, 0.6, 0.5, p); } };                                                                                                   // гул из-под земли
  const ALTRUN = (() => { if (!ALT) return null;
    const BG = new THREE.Color(0x1c0806); M.leafAutumn.color.setRGB(0.22, 0.04, 0.03); M.bark.color.setRGB(0.28, 0.25, 0.25);
    for (const f of FAC) { f.emissive.setRGB(1, 0.08, 0.04); f.emissiveIntensity = 1.6; }
    const black = new THREE.MeshBasicMaterial({ color: 0x000000 }), eye = new THREE.MeshBasicMaterial({ color: 0xffffff });
    // безликие: стоят, пока на них смотришь
    const FG = []; for (let i = 0; i < 3; i++) { const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.45, 4, 10), black); body.position.y = 1.05; body.scale.z = 0.7;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), black); head.position.y = 2.05; head.scale.y = 1.25;
      for (const sx of [-0.05, 0.05]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), eye); e.position.set(sx, 2.08, 0.13); g.add(e); }
      for (const sx of [-0.27, 0.27]) { const a = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.95, 3, 6), black); a.position.set(sx, 1.3, 0); a.rotation.z = sx * 0.12; g.add(a); }
      g.add(body, head); g.visible = false; scene.add(g); REFL.hide.push(g); FG.push({ g, t: 2 + i * 4 }); }
    // аномалии: чёрные сферы с красным ореолом
    const ORB = []; const orbM = new THREE.MeshBasicMaterial({ color: 0x000000 }), haloM = new THREE.MeshBasicMaterial({ color: 0xff2010, transparent: true, opacity: 0.35, side: THREE.BackSide, depthWrite: false });
    for (let i = 0; i < 6; i++) { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.SphereGeometry(0.7, 20, 14), orbM), h = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 14), haloM); g.add(c, h); g.visible = false; scene.add(g); ORB.push({ g, h, ph: Math.random() * 6 }); }
    const camDir = new V3(), tmp = new V3(); let shake = 0, scareT = 0;
    const place = (o, dmin, dmax, front) => { for (let k = 0; k < 10; k++) { const a = (front ? P.yaw + Math.PI + (Math.random() - 0.5) * 1.6 : Math.random() * 6.28), d = dmin + Math.random() * (dmax - dmin), x = P.x - Math.sin(a + Math.PI) * d * -1, z = P.z - Math.cos(a + Math.PI) * d * -1;
      const c = collide(x, z); if (Math.abs(c[0] - x) < 1e-3 && Math.abs(c[1] - z) < 1e-3 && inWorld(x, z)) { o.g.position.set(x, groundH(x, z), z); o.g.visible = true; return true; } } return false; };
    setTimeout(() => toast('<b style="color:#ff5040">ALTERNATIVE</b><br><span style="font-size:14px">Это твой двор. Только не тот.<br>Не отворачивайся от них надолго.</span>'), 1800);
    return { update(dt) { if (scene.background !== BG) { scene.background = BG; hemi.intensity = 0.28; hemi.color.setRGB(0.9, 0.55, 0.5); }
      if (!started) return; camera.getWorldDirection(camDir);
      // безликие
      for (const f of FG) { const g = f.g; f.t -= dt;
        if (!g.visible) { if (f.t < 0 && place(f, 22, 40, Math.random() < 0.5)) f.t = 0; continue; }
        tmp.set(g.position.x - P.x, 0, g.position.z - P.z); const d = tmp.length(); g.rotation.y = Math.atan2(-tmp.x, -tmp.z);
        tmp.normalize(); const seen = tmp.x * camDir.x + tmp.z * camDir.z > 0.62;
        if (d > 80) { g.visible = false; f.t = 3; continue; }
        if (!seen) { const sp = Math.min(6, 2.2 + 30 / (d + 2)) * dt, nx = g.position.x - tmp.x * sp, nz = g.position.z - tmp.z * sp, c = collide(nx, nz); g.position.x = c[0]; g.position.z = c[1]; }
        if (d < 1.4 && scareT <= 0) { scareT = 3; flash = 1; shake = 1.2; if (AC) { burst(1.2, 'highpass', 1800, 0.5, 0.9); burst(0.9, 'lowpass', 300, 0.6, 1.2); }
          const sp = SPAWN || { x: 0, z: 0 }; Object.assign(P, { x: sp.x, z: sp.z, y: 0, vy: 0 }); toast('<b style="color:#ff3020">ОН ТЕБЯ НАШЁЛ</b>'); for (const q of FG) { q.g.visible = false; q.t = 6 + Math.random() * 6; } } }
      scareT -= dt; flash = Math.max(0, flash - dt * 1.5);
      // аномалии
      for (const o of ORB) { o.ph += dt; if (!o.g.visible || Math.hypot(o.g.position.x - P.x, o.g.position.z - P.z) > 90) { place(o, 15, 70, false); continue; }
        o.g.position.y = groundH(o.g.position.x, o.g.position.z) + 1.6 + Math.sin(o.ph * 1.3) * 0.3; o.h.scale.setScalar(1 + Math.sin(o.ph * 7) * 0.08); o.g.rotation.y += dt;
        const d = Math.hypot(o.g.position.x - P.x, o.g.position.z - P.z);
        if (d < 7) shake = Math.max(shake, (7 - d) / 7 * 0.6);
        if (d < 1.2) { flash = 0.8; const a = Math.random() * 6.28, r2 = 60 + Math.random() * 90; P.x += Math.sin(a) * r2; P.z += Math.cos(a) * r2; if (AC) burst(0.6, 'bandpass', 400, 0.5, 0.7); toast('<span style="color:#ff6050">Тебя выбросило где-то ещё.</span>'); o.g.visible = false; } }
      if (shake > 0) { shake = Math.max(0, shake - dt * 0.8); camera.rotation.z += (Math.random() - 0.5) * 0.03 * shake; camera.rotation.x += (Math.random() - 0.5) * 0.02 * shake; } } };
  })();

  // секрет: в обычных Дворах где-то между домами висит чёрный шар — вход в ALTERNATIVE
  const PORTAL = (() => { if (ALT) return null; const g = new THREE.Group(), h = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 14), new THREE.MeshBasicMaterial({ color: 0xff2010, transparent: true, opacity: 0.3, side: THREE.BackSide, depthWrite: false }));
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.6, 20, 14), new THREE.MeshBasicMaterial({ color: 0x000000 })), h); scene.add(g); REFL.hide.push(g);
    const CAND = [[-118, -180], [95, -205], [-125, 55], [118, -70], [-20, 120]]; let ci = 0, ok = false, hint = false; g.position.set(CAND[0][0], 1.8, CAND[0][1]);
    return { update(dt) { h.scale.setScalar(1 + Math.sin(clock * 6) * 0.08); g.rotation.y += dt; g.position.y = groundH(g.position.x, g.position.z) + 1.8 + Math.sin(clock * 1.2) * 0.25;
      const d = Math.hypot(g.position.x - P.x, g.position.z - P.z);
      if (!ok && d < 70) { const c = collide(g.position.x, g.position.z); if (Math.abs(c[0] - g.position.x) > 1e-3 || Math.abs(c[1] - g.position.z) > 1e-3) { ci = (ci + 1) % CAND.length; g.position.x = CAND[ci][0]; g.position.z = CAND[ci][1]; } else ok = true; }
      if (!hint && d < 35 && started) { hint = true; toast('<span style="color:#ff6050">Между домами висит что-то чёрное.</span>'); }
      if (d < 10 && AC && Math.random() < dt * 2) burst(0.3, 'lowpass', 60, 0.6, 0.15);
      if (d < 1.3 && started && !goWorld.busy) goWorld('alt', 'Чёрный шар втянул тебя.<br><span style="font-size:14px;color:#ff6050">Двор тот же. Двор не тот.</span>'); } }; })();
  WORLD_UPDATE = (dt) => {
    carsUpdate(dt); rainUpdate(dt); PG.update(dt); VIBE.update(dt); if (ALTRUN) ALTRUN.update(dt); if (PORTAL) PORTAL.update(dt);
    if (started && !clockStop) { secs += dt; const s = FINAL ? 59 : ALT ? 59 - (Math.floor(secs) % 60) : Math.floor(secs) % 60; if (s !== lastS) { lastS = s; const e = $('f_clock'); if (e) e.textContent = ALT && Math.random() < 0.25 ? ['ноябрь · 14:5Ø:', 'нояб̷рь · 41:05:', 'ноябрь · 14:50:', 'ты · 14:50:'][(Math.random() * 4) | 0] + String(s).padStart(2, '0') : `ноябрь · 14:50:${String(s).padStart(2, '0')}`; } }
    smT -= dt; if (smT < 0 && started) { smT = 1; for (let k = SMELLS.length - 1; k >= 0; k--) { const m = SMELLS[k]; if (!m.group.parent) { SMELLS.splice(k, 1); continue; } if (m.text !== smLast && Math.hypot(m.x - P.x, m.z - P.z) < 4.5) { smLast = m.text; smT = 25; toast(`<span style="font-size:15px;font-style:italic;color:#d8d2c4">${m.text}</span>`); break; } } }
    interT -= dt; if (interT < 0) { interT = 5; for (let k = INTER.length - 1; k >= 0; k--) if (INTER[k].group && !INTER[k].group.parent) INTER.splice(k, 1); }
  };
  if (TEST) window.__dv = { INTER, DC, PG, scene, camera };
  if (FINAL) setTimeout(() => toast('<b style="color:#ffd35a">Ворота открылись.</b><br><span style="font-size:14px">Поднимись домой, в квартиру 47, и ляг спать.</span>'), 2500);
}
