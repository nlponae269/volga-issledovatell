// ===================== Дрон (G / 🚁) — во всех мирах основного движка, даже в подъезде =====================
// Общий модуль — src/drone.js. Здесь только подключение: игрок замирает, чанки грузятся вокруг дрона, глюки — после рендера.
if (window.makeDrone) {
  let FP = null;
  const DRONE = window.makeDrone({
    canvas: renderer.domElement,
    range: PODEZD ? 13 : INDOOR ? 40 : 150,                 // бетон подъезда глушит сигнал сильнее
    player: () => ({ x: FP ? FP.x : P.x, y: (FP ? FP.y : P.y) + (PODEZD || TRAIN || STROY ? 0 : groundH(FP ? FP.x : P.x, FP ? FP.z : P.z)) + 1.6, z: FP ? FP.z : P.z }),
    ground: (x, z) => (PODEZD || TRAIN || STROY ? -1e9 : groundH(x, z)),
    look: () => ({ yaw: P.yaw, pitch: P.pitch }),
    setCam: (x, y, z, yaw, pitch, roll) => { camera.position.set(x, y, z); camera.rotation.set(pitch, yaw, roll, 'YXZ'); },
    ac: () => AC, out: () => master,
    onToggle: (on) => { FP = on ? { x: P.x, y: P.y, z: P.z, yaw: P.yaw, pitch: P.pitch } : null; HERO.visible = !!on && !PODEZD && !INDOOR && !TRAIN; if (on) HERO.position.set(P.x, P.y + (STROY ? 0 : groundH(P.x, P.z)), P.z); },
  });
  // главный герой (Тёма, 11 лет, синий пуховик, красный шарф) — пока летает дрон, он стоит там, где ты его оставил
  const HERO = new THREE.Mesh(new THREE.PlaneGeometry(0.47, 1.43).translate(0, 0.715, 0), new THREE.MeshStandardMaterial({ transparent: true, alphaTest: 0.5, roughness: 0.9, side: THREE.DoubleSide }));
  HERO.material.userData.snowP = 1; HERO.visible = false; HERO.castShadow = true; scene.add(HERO);
  new THREE.TextureLoader().load('res/tex/hero/hero.png', (t) => { t.colorSpace = THREE.SRGBColorSpace; HERO.material.map = t; HERO.material.needsUpdate = true; });
  const prevWU = WORLD_UPDATE;
  WORLD_UPDATE = function (dt) { if (prevWU) prevWU(dt); if (DRONE.on && FP) { P.x = FP.x; P.y = FP.y; P.z = FP.z; P.vy = 0; P.speed = 0; } if (HERO.visible) HERO.rotation.y = Math.atan2(camera.position.x - HERO.position.x, camera.position.z - HERO.position.z); };
  const basePC = placeCamera;
  placeCamera = function () { if (!DRONE.on || !DRONE.update()) basePC(); };
  const baseUC = updateChunks;
  updateChunks = function (px, pz, force) { return DRONE.on ? baseUC(DRONE.x, DRONE.z, force) : baseUC(px, pz, force); };
  const baseRender = post.render;
  post.render = function (c) { baseRender(c); DRONE.after(); };
}
