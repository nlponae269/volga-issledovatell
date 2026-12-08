/* ===================== ДРОН — общий для всех миров =====================
   G (или кнопка 🚁) — запустить / вернуть. WASD — лететь, Space — вверх, C/Ctrl — вниз, Shift — быстрее, мышь/палец — обзор.
   Чем дальше от тебя, тем хуже сигнал: картинка рассыпается квадратами, как лагающий стрим, замирает, рвётся, теряет цвет.
   Миру нужно передать: canvas (WebGL), range (м), player() → {x,y,z}, ground(x,z), setCam(x,y,z,yaw,pitch,roll), start yaw/pitch,
   и после рендера звать after(). */
(function () {
  'use strict';
  window.makeDrone = function (o) {
    const D = { on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0, q: 1, bat: 100, lost: 0, freeze: 0, last: performance.now(), t: 0, ping: 40 };
    const keys = {}; const TOUCH = matchMedia('(pointer:coarse)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
    // ---- интерфейс ----
    const css = document.createElement('style');
    css.textContent = '#drFx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;display:none;image-rendering:pixelated}' +
      '#drHud{position:fixed;left:14px;top:54px;z-index:4;font:600 13px ui-monospace,Menlo,Consolas,monospace;color:#e8f0e8;text-shadow:0 1px 3px #000;display:none;line-height:1.55;pointer-events:none}' +
      '#drHud b{color:#ff3b3b}#drWarn{position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:4;font:700 18px ui-monospace,Menlo,monospace;color:#ffd23a;text-shadow:0 2px 6px #000;display:none;pointer-events:none;text-align:center}' +
      '#drFrame{position:fixed;inset:6%;z-index:4;pointer-events:none;display:none;border:0}' +
      '#drFrame i{position:absolute;width:34px;height:34px;border-color:#e8f0e8cc;border-style:solid}' +
      '#drBtn{position:fixed;left:14px;bottom:50%;z-index:7;width:46px;height:46px;border-radius:50%;background:#0007;border:1px solid #fff5;color:#fff;font-size:22px;display:grid;place-items:center;cursor:pointer;user-select:none;-webkit-user-select:none}' +
      '.drT{position:fixed;z-index:7;display:none;border-radius:50%;background:#0006;border:2px solid #fff5;color:#fff;font-size:22px;place-items:center;user-select:none;-webkit-user-select:none;touch-action:none}';
    document.head.appendChild(css);
    const fx = document.createElement('canvas'); fx.id = 'drFx'; document.body.appendChild(fx); const g = fx.getContext('2d');
    const small = document.createElement('canvas'), sg = small.getContext('2d');
    const hud = document.createElement('div'); hud.id = 'drHud'; document.body.appendChild(hud);
    const warn = document.createElement('div'); warn.id = 'drWarn'; document.body.appendChild(warn);
    const frame = document.createElement('div'); frame.id = 'drFrame'; frame.innerHTML = '<i style="left:0;top:0;border-width:2px 0 0 2px"></i><i style="right:0;top:0;border-width:2px 2px 0 0"></i><i style="left:0;bottom:0;border-width:0 0 2px 2px"></i><i style="right:0;bottom:0;border-width:0 2px 2px 0"></i><i style="left:50%;top:50%;width:18px;height:18px;margin:-9px;border-width:1px;border-radius:50%"></i>'; document.body.appendChild(frame);
    const btn = document.createElement('div'); btn.id = 'drBtn'; btn.textContent = '🚁'; btn.title = 'Дрон (G)'; document.body.appendChild(btn);
    const tb = (txt, css2) => { const b = document.createElement('div'); b.className = 'drT'; b.textContent = txt; b.style.cssText += css2; document.body.appendChild(b); return b; };
    const stick = tb('', 'left:26px;bottom:26px;width:130px;height:130px'), knob = document.createElement('div'); knob.style.cssText = 'position:absolute;left:40px;top:40px;width:50px;height:50px;border-radius:50%;background:#fff5'; stick.appendChild(knob);
    const bUp = tb('▲', 'left:180px;bottom:100px;width:62px;height:62px'), bDn = tb('▼', 'left:180px;bottom:26px;width:62px;height:62px');
    const js = { id: -1, x: 0, y: 0, cx: 0, cy: 0 }, lk = { id: -1, x: 0, y: 0 }; let up = 0, dn = 0;
    function resize() { fx.width = Math.max(320, Math.round(innerWidth / 2)); fx.height = Math.max(180, Math.round(innerHeight / 2)); }
    addEventListener('resize', resize); resize();
    // ---- управление ----
    addEventListener('keydown', (e) => { if (e.code === 'KeyG' && !e.repeat && !(e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) { toggle(); return; } keys[e.code] = true; }, true);
    addEventListener('keyup', (e) => { keys[e.code] = false; }, true);
    addEventListener('mousemove', (e) => { if (!D.on || !document.pointerLockElement) return; D.yaw -= e.movementX * 0.0022; D.pitch = Math.max(-1.45, Math.min(1.45, D.pitch - e.movementY * 0.0022)); });
    btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); toggle(); });
    stick.addEventListener('pointerdown', (e) => { e.stopPropagation(); js.id = e.pointerId; js.cx = e.clientX; js.cy = e.clientY; stick.setPointerCapture(e.pointerId); });
    stick.addEventListener('pointermove', (e) => { if (e.pointerId !== js.id) return; js.x = Math.max(-1, Math.min(1, (e.clientX - js.cx) / 55)); js.y = Math.max(-1, Math.min(1, (e.clientY - js.cy) / 55)); knob.style.transform = `translate(${js.x * 40}px,${js.y * 40}px)`; });
    const jsUp = (e) => { if (e.pointerId === js.id) { js.id = -1; js.x = js.y = 0; knob.style.transform = ''; } }; stick.addEventListener('pointerup', jsUp); stick.addEventListener('pointercancel', jsUp);
    for (const [b, set] of [[bUp, (v) => (up = v)], [bDn, (v) => (dn = v)]]) { b.addEventListener('pointerdown', (e) => { e.stopPropagation(); set(1); }); b.addEventListener('pointerup', () => set(0)); b.addEventListener('pointercancel', () => set(0)); b.addEventListener('pointerleave', () => set(0)); }
    addEventListener('pointerdown', (e) => { if (!D.on || !TOUCH || e.clientX < innerWidth * 0.45 || lk.id >= 0) return; lk.id = e.pointerId; lk.x = e.clientX; lk.y = e.clientY; }, true);
    addEventListener('pointermove', (e) => { if (e.pointerId !== lk.id) return; D.yaw -= (e.clientX - lk.x) * 0.005; D.pitch = Math.max(-1.45, Math.min(1.45, D.pitch - (e.clientY - lk.y) * 0.005)); lk.x = e.clientX; lk.y = e.clientY; }, true);
    const lkUp = (e) => { if (e.pointerId === lk.id) lk.id = -1; }; addEventListener('pointerup', lkUp, true); addEventListener('pointercancel', lkUp, true);
    // ---- звук: пропеллеры ----
    let buzz = null;
    function sound(on) { const AC = o.ac && o.ac(); if (!AC) return;
      if (!buzz) { const gn = AC.createGain(); gn.gain.value = 0; const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 0.7; const o1 = AC.createOscillator(), o2 = AC.createOscillator(); o1.type = 'sawtooth'; o2.type = 'sawtooth'; o1.frequency.value = 182; o2.frequency.value = 189;
        o1.connect(f); o2.connect(f); f.connect(gn); gn.connect((o.out && o.out()) || AC.destination); o1.start(); o2.start(); buzz = { gn, o1, o2, AC }; }
      buzz.gn.gain.setTargetAtTime(on ? 0.035 : 0, buzz.AC.currentTime, 0.15); }
    function hiss(len, v) { const AC = o.ac && o.ac(); if (!AC) return; const n = AC.createBufferSource(), b = AC.createBuffer(1, AC.sampleRate * len, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      n.buffer = b; const gn = AC.createGain(); gn.gain.value = v; n.connect(gn); gn.connect((o.out && o.out()) || AC.destination); n.start(); }
    // ---- запуск / возврат ----
    function toggle() {
      if (D.on) { stop('Дрон вернулся.'); return; }
      const p = o.player(); D.x = p.x; D.y = p.y + 0.4; D.z = p.z; D.vx = D.vy = D.vz = 0; const lv = (o.look && o.look()) || { yaw: 0, pitch: 0 }; D.yaw = lv.yaw; D.pitch = Math.max(-0.4, lv.pitch); D.lost = 0; D.freeze = 0; D.on = true; D.last = performance.now();
      ui(true); sound(true); if (o.onToggle) o.onToggle(true); say('🚁 Дрон в воздухе. G — вернуть.');
    }
    function stop(msg) { D.on = false; ui(false); sound(false); if (o.onToggle) o.onToggle(false); if (msg) say(msg); }
    function ui(on) { for (const el of [hud, frame]) el.style.display = on ? 'block' : 'none'; fx.style.display = 'none'; warn.style.display = 'none'; for (const b of [stick, bUp, bDn]) b.style.display = on && TOUCH ? 'grid' : 'none'; btn.style.background = on ? '#b02a1acc' : '#0007'; }
    let sayT = 0; function say(t) { warn.textContent = t; warn.style.display = 'block'; warn.style.color = '#e8f0e8'; sayT = 2.2; }
    // ---- кадр: полёт ----
    function update() {
      const now = performance.now(), dt = Math.min(0.05, (now - D.last) / 1000); D.last = now; D.t += dt;
      if (sayT > 0) { sayT -= dt; if (sayT <= 0 && D.q > 0.35) warn.style.display = 'none'; }
      if (!D.on) return false;
      let fx2 = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - js.y, sx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + js.x;
      const l = Math.hypot(fx2, sx); if (l > 1) { fx2 /= l; sx /= l; }
      const vert = (keys.Space || up ? 1 : 0) - (keys.KeyC || keys.ControlLeft || dn ? 1 : 0), sp = keys.ShiftLeft || keys.ShiftRight ? 15 : 7;
      const fwx = -Math.sin(D.yaw), fwz = -Math.cos(D.yaw), tx = (fwx * fx2 + Math.cos(D.yaw) * sx) * sp, tz = (fwz * fx2 - Math.sin(D.yaw) * sx) * sp, k = 1 - Math.exp(-dt * 2.6);
      D.vx += (tx - D.vx) * k; D.vz += (tz - D.vz) * k; D.vy += (vert * 4 - D.vy) * k;
      D.x += D.vx * dt; D.z += D.vz * dt; D.y += D.vy * dt; const gy = o.ground ? o.ground(D.x, D.z) : 0; if (D.y < gy + 0.35) { D.y = gy + 0.35; D.vy = Math.max(0, D.vy); } if (o.ceil && D.y > o.ceil) D.y = o.ceil;
      // сигнал
      const p = o.player(), dist = Math.hypot(D.x - p.x, D.y - p.y, D.z - p.z); D.dist = dist; D.q = 1 - dist / o.range; D.bat -= dt * 0.28; if (D.bat < 0) D.bat = 0;
      if (D.q < 0 || D.bat <= 0) { D.lost += dt; if (D.lost > 2.6) { stop(D.bat <= 0 ? 'Батарея села. Дрон вернулся.' : 'Связь с дроном потеряна.\nДрон вернулся на точку взлёта.'); D.bat = Math.max(D.bat, 25); return false; } } else D.lost = 0;
      const bad = Math.max(0, 1 - D.q / 0.8);   // 0 — чисто, 1 — на пределе
      if (D.freeze <= 0 && Math.random() < dt * bad * bad * 1.4) { D.freeze = 0.15 + Math.random() * (0.3 + bad * 1.2); if (bad > 0.5) hiss(0.15, 0.04 * bad); }
      D.freeze -= dt;
      D.ping += ((30 + bad * bad * 1600 + Math.random() * bad * 400) - D.ping) * 0.1;
      // камера дрона: лёгкий крен по скорости, дрожание
      const roll = -(D.vx * Math.cos(D.yaw) - D.vz * Math.sin(D.yaw)) * 0.012, pt = D.pitch - (D.vx * fwx + D.vz * fwz) * 0.006;
      o.setCam(D.x + Math.sin(D.t * 23) * 0.004, D.y + Math.sin(D.t * 31) * 0.004, D.z, D.yaw, pt, roll);
      if (buzz) { const s = Math.hypot(D.vx, D.vy, D.vz); buzz.o1.frequency.value = 182 + s * 9; buzz.o2.frequency.value = 189 + s * 9.5; buzz.gn.gain.value = (0.03 + s * 0.002) * (D.freeze > 0 && bad > 0.5 ? 0.15 : 1); }
      // HUD
      const res = D.q > 0.8 ? '1080p' : D.q > 0.6 ? '720p' : D.q > 0.4 ? '480p' : D.q > 0.2 ? '360p' : D.q > 0 ? '144p' : '—', mb = Math.max(0, (D.q * 8.5)).toFixed(1);
      const bars = D.q > 0.75 ? '▂▄▆█' : D.q > 0.5 ? '▂▄▆_' : D.q > 0.25 ? '▂▄__' : D.q > 0 ? '▂___' : '____';
      hud.innerHTML = `<b>${Math.floor(D.t * 2) % 2 ? '●' : '○'} LIVE</b> · DRONE · CAM 47<br>сигнал ${bars} · ${res} · ${mb} Мбит/с<br>ping ${Math.round(D.ping)} мс · 🔋 ${Math.round(D.bat)}%<br>↔ ${Math.round(dist)} м · ↑ ${Math.max(0, D.y - gy).toFixed(1)} м`;
      if (D.q < 0) { warn.style.display = 'block'; warn.style.color = '#ff4a3a'; warn.textContent = 'СИГНАЛ ПОТЕРЯН'; }
      else if (D.freeze > 0 && bad > 0.4) { warn.style.display = 'block'; warn.style.color = '#ffd23a'; warn.textContent = '⏳ переподключение…'; }
      else if (D.q < 0.3) { warn.style.display = Math.floor(D.t * 3) % 2 ? 'block' : 'none'; warn.style.color = '#ffd23a'; warn.textContent = '⚠ СЛАБЫЙ СИГНАЛ — вернись ближе'; }
      else if (sayT <= 0) warn.style.display = 'none';
      return true;
    }
    // ---- кадр: глюки поверх картинки (вызывать сразу после рендера) ----
    function after() {
      if (!D.on) return; const bad = Math.max(0, 1 - D.q / 0.8);
      if (bad <= 0.02 && D.lost <= 0) { fx.style.display = 'none'; return; }
      fx.style.display = 'block'; const W = fx.width, H = fx.height;
      if (D.lost > 0) { const id = g.createImageData(W >> 2, H >> 2); for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } sg.canvas.width = W >> 2; sg.canvas.height = H >> 2; sg.putImageData(id, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, W, H); return; }
      if (D.freeze > 0) { if (Math.random() < 0.08) tear(bad); return; }   // кадр «завис» — оставляем старый
      const px = 1 + Math.floor(Math.pow(bad, 1.6) * 20), sw = Math.max(16, Math.round(W / px)), sh = Math.max(9, Math.round(H / px));
      if (small.width !== sw || small.height !== sh) { small.width = sw; small.height = sh; }
      sg.imageSmoothingEnabled = true; sg.drawImage(o.canvas, 0, 0, sw, sh);
      g.imageSmoothingEnabled = false; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(small, 0, 0, W, H);
      // квадраты-артефакты сжатия: съехавшие блоки, зелёные и фиолетовые пятна
      const nb = Math.floor(bad * bad * 46); for (let i = 0; i < nb; i++) { const bs = 8 << Math.floor(Math.random() * 3), x = Math.floor(Math.random() * W / bs) * bs, y = Math.floor(Math.random() * H / bs) * bs;
        const r = Math.random(); if (r < 0.55) g.drawImage(fx, x, y, bs, bs, x + (Math.random() - 0.5) * bs * 3, y + (Math.random() < 0.5 ? 0 : bs), bs, bs);
        else { g.globalAlpha = 0.18 + bad * 0.3; g.fillStyle = r < 0.8 ? '#1aff5a' : '#ff2ad8'; g.fillRect(x, y, bs, bs); g.globalAlpha = 1; } }
      if (Math.random() < bad * 0.5) tear(bad);
      if (bad > 0.6) { g.globalAlpha = (bad - 0.6) * 0.5; g.fillStyle = '#808080'; g.globalCompositeOperation = 'saturation'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }   // цвет «вымывается»
    }
    function tear(bad) { const W = fx.width, H = fx.height, y = Math.random() * H, h = 4 + Math.random() * 40 * bad; g.drawImage(fx, 0, y, W, h, (Math.random() - 0.5) * 120 * bad, y, W, h); }
    window.__drone = D; D.toggle = toggle; D.update = update; D.after = after; D.stop = stop;
    return D;
  };
})();
