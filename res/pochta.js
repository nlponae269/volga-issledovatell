import * as THREE from 'three';
import { GLTFLoader } from '../garages/vendor/three/examples/jsm/loaders/GLTFLoader.js';

const byId = (id) => document.getElementById(id);
const story = JSON.parse(byId('story').textContent);
const dialog = byId('detail');
const form = byId('unlock');
const code = byId('code');
const feedback = byId('feedback');
const play = byId('play');
const sceneHost = byId('scene');
const prompt = byId('prompt');
const pressed = new Set();
const touchMoves = new Map();
const touchMode = matchMedia('(any-pointer:coarse)').matches;
const targets = [];
let started = false;
let finished = false;
let drag = null;
let yaw = 0;
let pitch = -.06;
let current = null;

byId('intro-text').textContent = story.intro;
if (touchMode) byId('instructions').textContent = 'Кнопки со стрелками — движение · свайп по сцене — обзор · «Осмотреть» — действие';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x899490);
scene.fog = new THREE.Fog(0x899490, 12, 72);
const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, .045, 90);
camera.position.set(0, 1.62, 3.7);
camera.rotation.order = 'YXZ';
scene.add(camera);

const obstacles = [
  [-3.55, -2.05, -.53, 1.24],
  [-2.84, -2.29, 1.40, 2.01],
  [2.01, 3.39, -2.46, -.74],
  [-2.28, 1.78, -4.95, -4.10],
  [-.29, .82, -4.49, -3.69],
];
const radius = .22;

function canStand(x, z) {
  return Math.abs(x) < 3.93 - radius && Math.abs(z) < 4.93 - radius &&
    !obstacles.some(([left, right, back, front]) =>
      x > left - radius && x < right + radius && z > back - radius && z < front + radius);
}

const hemi = new THREE.HemisphereLight(0xc9dedb, 0x535147, 1.6);
scene.add(hemi);
const lamp = new THREE.PointLight(0xffddb4, 33, 11, 2);
lamp.position.set(-.1, 2.90, -1.65);
scene.add(lamp);
const daylight = new THREE.DirectionalLight(0xcddcda, .62);
daylight.position.set(12, 26, -8);
scene.add(daylight);
const windowLight = new THREE.PointLight(0xc2e6ff, 19, 9, 2);
windowLight.position.set(3.66, 2.1, -.4);
scene.add(windowLight);

function updateLook(dx, dy) {
  yaw -= dx;
  pitch = THREE.MathUtils.clamp(pitch - dy, -1.4, 1.4);
}

let renderer;
const direction = new THREE.Vector3();
const toTarget = new THREE.Vector3();
const motion = new THREE.Vector2();

function targetInView() {
  camera.getWorldDirection(direction);
  let nearest = null;
  let best = -Infinity;
  for (const target of targets) {
    toTarget.subVectors(target.position, camera.position);
    const distance = toTarget.length();
    const angle = toTarget.dot(direction) / distance;
    if (distance > 2.45 || (distance > 1.15 && angle < .68)) continue;
    const score = angle - distance * .12;
    if (score > best) {
      nearest = target;
      best = score;
    }
  }
  return nearest;
}

function move(dt) {
  const keys = new Set([...pressed, ...touchMoves.values()]);
  updateLook((Number(keys.has('arrowright')) - Number(keys.has('arrowleft'))) * dt * 1.8,
    (Number(keys.has('arrowdown')) - Number(keys.has('arrowup'))) * dt * 1.5);
  motion.set(Number(keys.has('d')) - Number(keys.has('a')), Number(keys.has('s')) - Number(keys.has('w')));
  if (!motion.lengthSq()) return;
  motion.normalize().multiplyScalar(2.4 * dt);
  const x = camera.position.x + Math.cos(yaw) * motion.x + Math.sin(yaw) * motion.y;
  const z = camera.position.z - Math.sin(yaw) * motion.x + Math.cos(yaw) * motion.y;
  if (canStand(x, camera.position.z)) camera.position.x = x;
  if (canStand(camera.position.x, z)) camera.position.z = z;
}

function clearInput() {
  pressed.clear();
  touchMoves.clear();
  drag = null;
}

function lockPointer() {
  if (touchMode || !sceneHost.requestPointerLock) return;
  try { sceneHost.requestPointerLock()?.catch(() => {}); } catch (error) {}
}

function inspect() {
  if (!started || dialog.open || !current) return;
  clearInput();
  if (document.pointerLockElement === sceneHost) document.exitPointerLock();
  byId('detail-title').textContent = current.name;
  byId('detail-text').textContent = current.text;
  form.hidden = current.id !== 'Lock' || finished;
  feedback.hidden = true;
  if (!form.hidden) {
    form.reset();
    feedback.textContent = 'На замке две цифры.';
    feedback.hidden = false;
  }
  dialog.showModal();
  (form.hidden ? byId('close') : code).focus();
}

form.onsubmit = (event) => {
  event.preventDefault();
  if (code.value !== '47') {
    feedback.textContent = 'Замок не поддаётся. Сверь номер с адресом на конверте.';
    code.select();
    return;
  }
  finished = true;
  try { localStorage.setItem('pochta_done', '1'); } catch (error) {}
  const letter = targets.find((target) => target.id === 'Lock');
  letter.name = 'Открытка';
  letter.text = story.ending;
  byId('detail-title').textContent = letter.name;
  byId('detail-text').textContent = letter.text;
  form.hidden = true;
  feedback.hidden = true;
  byId('close').focus();
};

play.onclick = () => {
  started = true;
  byId('start').hidden = true;
  byId('reticle').hidden = false;
  byId('touch').hidden = false;
  lockPointer();
};
byId('close').onclick = () => dialog.close();
byId('use').onclick = inspect;

const movementKeys = new Set(['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright']);
const physicalKeys = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyE: 'e' };
const inputKey = (event) => physicalKeys[event.code] || event.key.toLowerCase();
window.addEventListener('keydown', (event) => {
  if (!started || dialog.open || event.altKey || event.ctrlKey || event.metaKey) return;
  const key = inputKey(event);
  if (key === 'e' && !event.repeat) inspect();
  if (movementKeys.has(key)) {
    event.preventDefault();
    pressed.add(key);
  }
});
window.addEventListener('keyup', (event) => pressed.delete(inputKey(event)));
window.addEventListener('blur', clearInput);

sceneHost.addEventListener('pointerdown', (event) => {
  if (!started || dialog.open || event.button !== 0 || drag) return;
  if (document.pointerLockElement === sceneHost) {
    inspect();
    return;
  }
  if (!touchMode && event.pointerType === 'mouse') {
    lockPointer();
    return;
  }
  sceneHost.setPointerCapture(event.pointerId);
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
document.addEventListener('pointermove', (event) => {
  if (!started || dialog.open) return;
  if (document.pointerLockElement === sceneHost) {
    updateLook(event.movementX * .0024, event.movementY * .0024);
  } else if (drag?.id === event.pointerId) {
    updateLook((event.clientX - drag.x) * .004, (event.clientY - drag.y) * .004);
    drag.x = event.clientX;
    drag.y = event.clientY;
  }
});
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  sceneHost.addEventListener(event, (e) => { if (drag?.id === e.pointerId) drag = null; });
}
for (const button of document.querySelectorAll('[data-move]')) {
  button.addEventListener('pointerdown', (event) => {
    button.setPointerCapture(event.pointerId);
    touchMoves.set(event.pointerId, button.dataset.move);
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    button.addEventListener(event, (e) => touchMoves.delete(e.pointerId));
  }
}

function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
}

function markerTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.beginPath();
  ctx.arc(32, 32, 22, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffe4ae';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(32, 32, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#ffe4ae';
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

// Blender shares cube geometry across the tiles, boards and window frames.
function batchRoom(room) {
  room.updateMatrixWorld(true);
  const groups = new Map();
  room.traverse((object) => {
    if (!object.isMesh) return;
    const key = object.geometry.uuid + ':' + object.material.uuid;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(object);
  });
  for (const meshes of groups.values()) {
    if (meshes.length < 2) continue;
    const { geometry, material } = meshes[0];
    const batch = new THREE.InstancedMesh(geometry, material, meshes.length);
    meshes.forEach((mesh, index) => {
      batch.setMatrixAt(index, mesh.matrixWorld);
      mesh.removeFromParent();
    });
    batch.computeBoundingSphere();
    room.add(batch);
  }
}

async function loadSurface(url) {
  const map = await new THREE.TextureLoader().loadAsync(url);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.flipY = false; // Match the UV convention of the Blender glTF export.
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return map;
}

function applySurfaces(room, ceramic, panelAtlas, timber) {
  room.traverse((object) => {
    if (!object.isMesh) return;
    const material = object.material;
    if (material.name === 'Post office ceramic') {
      material.map = ceramic;
      material.color.set(0xffffff);
    } else if (material.name === 'Dvory panel atlas') {
      material.map = panelAtlas;
      material.color.set(0xffffff);
    } else if (material.name.startsWith('Дерево ')) {
      material.map = timber;
      material.color.lerp(new THREE.Color(0xb28152), .27);
    }
  });
}

function populate(room) {
  batchRoom(room);
  scene.add(room);
  const getPosition = (name) => room.getObjectByName(name).getWorldPosition(new THREE.Vector3());
  const marker = markerTexture();
  const objects = [...story.clues, ['Ящик с недоставленной почтой', 'Письмо осталось в запертом ящике.']];
  for (const [index, id] of ['Journal', 'Envelope', 'Clock', 'Lock'].entries()) {
    const [name, text] = objects[index];
    const position = getPosition(id);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: marker, transparent: true }));
    sprite.position.copy(position);
    sprite.position.y += .14;
    sprite.scale.set(.16, .16, 1);
    scene.add(sprite);
    targets.push({ name, text, id, position, sprite });
  }
  const photograph = new THREE.TextureLoader().load('res/pochta.webp');
  photograph.colorSpace = THREE.SRGBColorSpace;
  const picture = new THREE.Mesh(new THREE.PlaneGeometry(1.30, .71),
    new THREE.MeshBasicMaterial({ map: photograph, color: 0xbbc5b6 }));
  picture.position.copy(getPosition('Photo'));
  scene.add(picture);
  const clock = getPosition('Clock');
  for (const [angle, length, width] of [[85, .135, .023], [300, .213, .012]]) {
    const radians = THREE.MathUtils.degToRad(angle);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(width, length, .02),
      new THREE.MeshStandardMaterial({ color: 0x191c17 }));
    hand.position.set(clock.x + Math.sin(radians) * length / 2,
      clock.y + Math.cos(radians) * length / 2, clock.z);
    hand.rotation.z = -radians;
    scene.add(hand);
  }
}

function animate() {
  let previous = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min((now - previous) / 1000, .1);
    previous = now;
    if (started && !dialog.open) move(dt);
    camera.rotation.set(pitch, yaw, 0, 'YXZ');
    current = started && !dialog.open ? targetInView() : null;
    prompt.hidden = !current;
    if (current) prompt.textContent = touchMode ? current.name : 'E · ' + current.name;
    for (const target of targets) {
      target.sprite.visible = started && camera.position.distanceTo(target.position) < 5;
      target.sprite.material.opacity = current === target ? 1 : .72;
    }
    renderer.render(scene, camera);
  });
}

async function start() {
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    sceneHost.append(renderer.domElement);
    resize();
    const [gltf, ceramic, panelAtlas, timber] = await Promise.all([
      new GLTFLoader().loadAsync('res/pochta.glb?v=facades'),
      loadSurface('res/pochta-ceramic.webp'),
      loadSurface('res/tex/ai/panel_atlas.jpg'),
      loadSurface('res/tex/ai/dv2_plank.jpg'),
    ]);
    applySurfaces(gltf.scene, ceramic, panelAtlas, timber);
    populate(gltf.scene);
    window.addEventListener('resize', resize);
    animate();
    byId('loading').hidden = true;
    play.disabled = false;
  } catch (error) {
    byId('loading').textContent = 'Не удалось открыть 3D-сцену. Обнови страницу или проверь поддержку WebGL.';
    console.error(error);
  }
}
start();
