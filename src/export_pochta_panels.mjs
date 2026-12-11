// Bake the standard nine-story panel builder from Dvory for the view outside the post office.
import { readFileSync } from 'node:fs';
import * as THREE from '../garages/vendor/three/build/three.module.js';

const source = readFileSync(new URL('./tropa/t9e_dvory.js', import.meta.url), 'utf8');
const start = source.indexOf('  function panel(K,');
const end = source.indexOf('  function pavilion(', start);
if (start < 0 || end < 0) throw new Error('Cannot locate the Dvory panel builder');

const materials = { conc: 'concrete', metal: 'metal', paint: 'paint' };
const atlas = Symbol('panel atlas');
const facade = { userData: { wc: [.57, .54, .49], o: { panel: true } } };
const noop = () => {};
const dependencies = {
  THREE, V3: THREE.Vector3, UP: new THREE.Vector3(0, 1, 0), M: materials,
  FAC: [null, null, facade, null], PANELM: atlas, ALTDOM: null, DOM13: null,
  ALTPAN: null, ALT: false, ROOFM: null, PLINTH: null, GASM: null,
  D_AO: null, D_SH: null, D_LT: null, DEC: noop, wire: noop, PROTO: {},
  PAINT: { dark: [.13, .14, .14], galv: [.45, .47, .47] },
  lin: (rgb) => rgb, shade: (v) => [v, v, v], RUST: [.26, .21, .16],
  DV_STREETS: ['Героев Тулы'], WHW: null, ENTR: null, INTER: [], bench: noop,
  smell: noop, MPC: { notice: null }, plate: () => new THREE.MeshBasicMaterial(),
  lampOff: materials.metal, ihash: () => .5, GRN: null, peel: () => [.22, .30, .21],
  TORG: null,
};
const panel = new Function(...Object.keys(dependencies), source.slice(start, end) + '\nreturn panel;')(...Object.values(dependencies));

const meshes = [];
const facades = [];
const round = (x) => Math.round(x * 1e5) / 1e5;
let position = new THREE.Vector3();
let rotation = 0;
const world = (x, y, z) => new THREE.Vector3(
  position.x + x * Math.cos(rotation) + z * Math.sin(rotation),
  position.y + y,
  position.z - x * Math.sin(rotation) + z * Math.cos(rotation),
);
const b = {
  push(x, y, z, angle) { position.set(x, y, z); rotation = angle; },
  pop: noop,
  world,
  collide: noop,
  box(mat, x, y, z, width, height, depth, color) {
    meshes.push({ type: 'box', at: world(x, y, z).toArray().map(round),
      size: [width, height, depth].map(round), color, rotation: round(rotation), material: mat });
  },
  cyl(mat, x, y, z, top, bottom, height, sides, color, rx = 0, rz = 0) {
    meshes.push({ type: 'cylinder', at: world(x, y, z).toArray().map(round),
      size: [top, bottom, height], color, rotation: round(rotation), rx, rz, sides, material: mat });
  },
  pipe: noop,
  add(mat, geom, matrix) {
    if (mat !== atlas) return;
    const at = new THREE.Vector3().setFromMatrixPosition(matrix);
    const uv = [...geom.attributes.uv.array].map(round);
    const yaw = rotation + Math.atan2(matrix.elements[8], matrix.elements[0]);
    facades.push({ at: world(at.x, at.y, at.z).toArray().map(round), yaw: round(yaw),
      size: [geom.parameters.width, geom.parameters.height], uv });
  },
};
let seed = 1450;
const r = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
// Use the original nine-floor, 13 m deep section at two courtyard offsets.
const context = { b, group: { add: noop }, r };
panel(context, 27, -16, 36, 13, 9, -Math.PI / 2, facade, { st: 'Героев Тулы', n: 13 });
panel(context, 36, 25, 36, 13, 9, -Math.PI / 2, facade, { st: 'Героев Тулы', n: 15 });
process.stdout.write(JSON.stringify({ meshes, facades }));
