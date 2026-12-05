// ===================== Дворы: ивент «Первый снег» (по видео автора из окна: двор присыпало, машины в белой пудре) =====================
// Случайно (≈35% заходов) через 25–85 с начинается снегопад; за ~2 минуты двор, машины, лавочки и крыши присыпает.
// Принудительно: адрес с #snow (сразу присыпано) или localStorage.snow = '1'. Отладка: window.__snow.
if (DVOR && !ALT) {
  let forced = /snow/.test(location.hash); try { if (localStorage.getItem('snow') === '1') forced = true; } catch (e) {}
  const S = { t: forced ? 0.01 : (Math.random() < 0.35 ? 25 + Math.random() * 60 : -1), on: false, fall: forced ? 1 : 0, acc: forced ? 0.85 : 0, age: 0 };
  // снег на всём, что смотрит вверх: крыши машин, капоты, лавочки, козырьки, бортики крыш
  const patch = (m) => {
    if (!m || !m.isMeshStandardMaterial || m.userData.snowP || m === groundMat || m.alphaTest > 0 || m.transparent) return;   /* листва-карточки не трогаем */
    m.userData.snowP = 1;
    const ob = m.onBeforeCompile, ok = m.customProgramCacheKey;
    m.onBeforeCompile = function (sh, r) {
      if (ob) ob.call(this, sh, r);
      sh.uniforms.uSnowFx = SNOWFX;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSnowFx;')
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          { float upS = dot(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
            float sn = uSnowFx * smoothstep(0.45, 0.85, upS);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.88, 0.92), sn);
            roughnessFactor = mix(roughnessFactor, 0.85, sn); metalnessFactor = mix(metalnessFactor, 0.0, sn); }`);
    };
    m.customProgramCacheKey = function () { return (ok ? ok.call(this) : '') + '|snow'; };
    m.needsUpdate = true;
  };
  const scan = () => scene.traverse((o) => { if (o.isMesh || o.isInstancedMesh) { if (Array.isArray(o.material)) o.material.forEach(patch); else patch(o.material); } });
  // хлопья: точки в коробке вокруг камеры, падение и ветер считаются в шейдере
  const N = MOBILE ? 2600 : 7000, B = 46, H = 22, pos = new Float32Array(N * 3), rnd = new Float32Array(N);
  for (let i = 0; i < N; i++) { pos[i * 3] = Math.random() * B; pos[i * 3 + 1] = Math.random() * H; pos[i * 3 + 2] = Math.random() * B; rnd[i] = Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aR', new THREE.BufferAttribute(rnd, 1));
  const fm = new THREE.ShaderMaterial({
    uniforms: { uCam: { value: new V3() }, uT: { value: 0 }, uFall: { value: 0 }, uPx: { value: renderer.getPixelRatio() } },
    vertexShader: `attribute float aR; uniform vec3 uCam; uniform float uT, uFall, uPx; varying float vA;
      void main() {
        float sp = 0.75 + aR * 0.6;
        vec3 p = position;
        p.y = mod(p.y - uT * sp, ${H.toFixed(1)});
        p.x += uT * 0.55 + sin(uT * (0.6 + aR) + aR * 40.0) * 0.45;          // ветер и покачивание
        p.z += uT * 0.18 + cos(uT * (0.5 + aR * 0.7) + aR * 17.0) * 0.4;
        p.xz = mod(p.xz - uCam.xz + ${(B / 2).toFixed(1)}, ${B.toFixed(1)}) + uCam.xz - ${(B / 2).toFixed(1)};
        p.y += uCam.y - ${(H * 0.35).toFixed(1)};
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = -mv.z;
        gl_PointSize = uPx * (0.028 + aR * 0.03) * 520.0 / max(d, 0.5);
        vA = uFall * step(aR, uFall * 0.85 + 0.15) * smoothstep(0.3, 1.2, d) * (1.0 - smoothstep(${(B * 0.32).toFixed(1)}, ${(B * 0.5).toFixed(1)}, d));
      }`,
    fragmentShader: `varying float vA; void main() { vec2 c = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(c)) * vA * 0.85; if (a < 0.01) discard; gl_FragColor = vec4(0.93, 0.95, 0.98, a); }`,
    transparent: true, depthWrite: false, fog: false,
  });
  const flakes = new THREE.Points(g, fm); flakes.frustumCulled = false; flakes.renderOrder = 5; flakes.visible = false; scene.add(flakes);
  const dens0 = post.U.dens.value;
  let scanT = 0; if (forced) SNOWFX.value = S.acc;
  const begin = () => { S.on = true; scan(); toast('Пошёл снег.<br><span style="font-size:14px;opacity:.7">Первый в этом году.</span>'); };
  window.__snow = { S, begin, set(a) { S.acc = a; SNOWFX.value = a; } };
  const prev = WORLD_UPDATE;
  WORLD_UPDATE = (dt) => {
    if (prev) prev(dt);
    if (!started) return;
    if (!S.on) { if (S.t < 0) return; S.t -= dt; if (S.t <= 0) begin(); return; }
    S.age += dt;
    // снегопад: разгон ~15 с, густой ~2.5 мин, потом редкие хлопья
    const want = S.age < 170 ? 1 : 0.3;
    S.fall += (want - S.fall) * Math.min(1, dt * 0.07);
    S.acc = Math.min(1, S.acc + dt * S.fall / 110);
    SNOWFX.value = S.acc;
    flakes.visible = S.fall > 0.01;
    fm.uniforms.uFall.value = S.fall; fm.uniforms.uT.value += dt; fm.uniforms.uCam.value.copy(camera.position);
    post.U.dens.value = dens0 * (1 + S.fall * 1.6);                    // в снегопад дальние дома тонут в белой дымке
    if ((scanT -= dt) <= 0) { scanT = 3; scan(); }                     // новые чанки — тоже под снег
  };
}
