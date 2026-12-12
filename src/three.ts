import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { palette, type State, type Technique } from './model.ts';
import type { Part, View } from './workshop';

const woodLight = 0xa6734d;
const woodDark = 0x65442e;
const warpColor = 0xd8b78b;
const weftColor = 0x426676;
const accent = 0xd18a46;

export function makeLoom(host: HTMLElement, select: (part: Part) => void) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.domElement.setAttribute('aria-label', 'Döndürülebilir 3B dokuma tezgâhı');
  renderer.domElement.setAttribute('role', 'img');
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(6, 3, 10);
  scene.add(new THREE.HemisphereLight(0xfff5df, 0xb38f71, 2));
  const light = new THREE.DirectionalLight(0xffefdd, 2.5);
  light.position.set(-5, 7, 8);
  scene.add(light);
  const structure = new THREE.Group();
  const textile = new THREE.Group();
  scene.add(structure, textile);
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.enablePan = false;
  orbit.minDistance = 4;
  orbit.maxDistance = 16;
  orbit.minPolarAngle = .28;
  orbit.maxPolarAngle = Math.PI * .78;
  const redraw = () => renderer.render(scene, camera);
  orbit.addEventListener('change', redraw);
  const resize = new ResizeObserver(() => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.fov = width < height ? 46 : 35;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    redraw();
  });
  resize.observe(host);

  function material(color: number | string) {
    return new THREE.MeshStandardMaterial({ color, roughness: .87 });
  }

  function block(group: THREE.Group, part: Part, xyz: [number, number, number], size: [number, number, number], color: number | string) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material(color));
    mesh.userData.part = part;
    mesh.position.set(...xyz);
    group.add(mesh);
  }

  function thread(group: THREE.Group, part: Part, path: number[][], radius: number, color: number | string) {
    const points = path.map(point => new THREE.Vector3(...point));
    const line = new THREE.CatmullRomCurve3(points);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(line, Math.max(7, points.length * 4), radius, 7, false), material(color));
    mesh.userData.part = part;
    group.add(mesh);
  }

  function clear(group: THREE.Group) {
    for (const object of [...group.children]) {
      const mesh = object as THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
      mesh.geometry.dispose();
      mesh.material.dispose();
      group.remove(mesh);
    }
  }

  const cast = new THREE.Raycaster();
  let down: [number, number] | undefined;
  renderer.domElement.addEventListener('pointerdown', (event) => { down = [event.clientX, event.clientY]; });
  renderer.domElement.addEventListener('pointerup', (event) => {
    if (!down || Math.hypot(event.clientX - down[0], event.clientY - down[1]) > 6) return;
    const rect = renderer.domElement.getBoundingClientRect();
    cast.setFromCamera(new THREE.Vector2(
      (event.clientX - rect.left) / rect.width * 2 - 1,
      1 - (event.clientY - rect.top) / rect.height * 2,
    ), camera);
    const part = cast.intersectObjects([...structure.children, ...textile.children])[0]?.object.userData.part as Part | undefined;
    if (part) select(part);
  });

  let separation = 0;
  function positionLayers() {
    for (const mesh of textile.children) {
      const offset = mesh.userData.part === 'warp' ? -.65 : mesh.userData.part === 'pile' ? .8 : .1;
      mesh.position.z = priorView === 'section' ? offset * separation : 0;
    }
  }

  let priorView: View | undefined;
  let priorState: State | undefined;
  let priorPart: Part | undefined;
  let priorTechnique: Technique | undefined;
  let priorProgress: number | undefined;
  let priorColor: number | undefined;

  function draw(state: State, selected: Part, view: View, technique: Technique, progress?: number, selectedColor?: number) {
    const color = (part: Part, base: number | string) => selected === part ? accent : base;
    const section = view === 'section';
    if (view !== priorView || selected !== priorPart || technique !== priorTechnique) {
      clear(structure);
      if (!section) {
        for (const x of [-2.35, 2.35]) {
          block(structure, 'frame', [x, 0, 0], [.2, 3.65, .25], color('frame', woodDark));
          block(structure, 'frame', [x, -1.86, 0], [.32, .16, 1.4], color('frame', woodLight));
        }
        for (const y of [-1.53, 1.53]) {
          block(structure, 'frame', [0, y, 0], [4.95, .22, .3], color('frame', woodLight));
          block(structure, 'frame', [0, y + .069, .156], [4.92, .025, .02], 0xcea174);
        }
        const count = technique === 'jufti' ? 32 : 16;
        for (let index = 0; index < count; index++) {
          const x = ((index + .5) / count - .5) * 4.128;
          thread(structure, 'warp', [[x, -1.51, .17], [x, 0, .1], [x, 1.51, .17]], .019, color('warp', warpColor));
        }
      }
    }

    if (state !== priorState || selected !== priorPart || view !== priorView || technique !== priorTechnique
      || progress !== priorProgress || selectedColor !== priorColor) {
      clear(textile);
      if (section) {
        const warps = technique === 'spanish' ? [0] : technique === 'jufti' ? [-.86,-.42,.42,.86] : [-.64,.64];
        for (const x of warps) thread(textile, 'warp', [[x, -1.2, 0], [x, 0, 0], [x, 1.2, 0]], .115, color('warp', warpColor));
        const show = progress ?? 2;
        const yarn = progress !== undefined && selectedColor !== undefined ? palette[selectedColor].hex : undefined;
        if (technique === 'flat') {
          const points = [[-1.65, 0, -.03], [-.63, 0, .16], [0, 0, 0], [.64, 0, -.16], [1.65, 0, -.02]];
          if (show > 0) thread(textile, 'weft', show === 1 ? points.slice(0, 3) : points, .095, yarn ?? color('weft', weftColor));
        } else if (technique === 'spanish' || technique === 'jufti') {
          const single = technique === 'spanish';
          const weft = warps.map((x,i) => [x,-.42,i%2 ? -.24 : .24]);
          thread(textile, 'weft', [[-1.6,-.42,0], ...weft,[1.6,-.42,0]], .07, color('weft',weftColor));
          const path = single
            ? [[-.12,0,.88],[-.25,0,.22],[-.26,0,-.1],[0,0,-.26],[.26,0,-.1],[.25,0,.22],[.12,0,.88]]
            : [[-.17,.11,.88],[-.17,.11,0],[-.42,.11,-.25],[-.86,.11,-.25],[-1.12,0,0],[-.86,-.11,.25],[-.42,-.11,.25],[0,-.11,.16],[.42,-.11,.25],[.86,-.11,.25],[1.12,0,0],[.86,.11,-.25],[.42,.11,-.25],[.17,.11,0],[.17,.11,.88]];
          if (show) thread(textile, 'pile', show===1 ? path.slice(0,Math.ceil(path.length/2)) : path, .07, yarn ?? color('pile',0xa94436));
        } else {
          thread(textile, 'weft', [[-1.65, -.27, -.03], [-.63, -.27, .15], [0, -.27, -.13], [.64, -.27, .15], [1.65, -.27, -.02]], .07, color('weft', weftColor));
          const symmetric = technique === 'symmetric';
          const first = [
            [-.31, .04, .73], [-.37, 0, .08], [-.51, -.04, -.16],
            [-.80, -.08, -.12], [-.84, -.06, .12], [-.64, -.04, .20], [0, .01, .08],
          ];
          const second = symmetric
            ? [[.63, .05, .17], [.82, .05, .03], [.71, .05, -.17], [.49, .04, -.1], [.36, .06, .17], [.29, .04, .71]]
            : [[.63, .05, .17], [.90, .05, .18], [.94, .04, .71]];
          if (show > 0) thread(textile, 'pile', show === 1 ? first : [...first, ...second], .073, yarn ?? color('pile', 0xa94436));
        }
      } else {
        state.grid.forEach((row, rowIndex) => {
          const y = -1.39 + rowIndex * .28;
          row.forEach((index, column) => {
            if (index === null) return;
            const x = (column - 3.5) * .516;
            const hex = color('pile', palette[index].hex);
            if (technique === 'spanish') {
              const center = x + (rowIndex % 2 ? .129 : -.129);
              thread(textile, 'pile', [[center-.04,y,.31],[center-.08,y,.1],[center,y,.03],[center+.08,y,.1],[center+.04,y,.31]], .04, hex);
            } else if (technique === 'jufti') {
              thread(textile, 'pile', [[x-.035,y,.34],[x-.1,y,.04],[x-.245,y,.11],[x-.12,y,.22],[x+.12,y,.22],[x+.245,y,.11],[x+.1,y,.04],[x+.035,y,.34]],.035,hex);
            } else if (technique === 'flat') {
              thread(textile, 'weft', [[x - .26, y, .12], [x - .12, y, .2], [x + .12, y, .07], [x + .26, y, .12]], .06, hex);
            } else {
              thread(textile, 'pile', [[x - .05, y + .075, .24], [x - .13, y, .03], [x, y - .06, .15], [x + .13, y, .03], [x + (technique === 'symmetric' ? .05 : .20), y + .075, .24]], .065, hex);
            }
          });
          if (rowIndex < state.row || (rowIndex === state.row && state.weft)) {
            const count = technique === 'jufti' ? 32 : 16;
            const points = Array.from({ length: count }, (_, index) => [((index+.5)/count-.5)*4.128, y + .10, index % 2 ? .15 : .05]);
            thread(textile, 'weft', points, .022, color('weft', warpColor));
          }
        });
      }
    }
    if (view !== priorView) {
      orbit.target.set(0, 0, 0);
      if (section) camera.position.set(3.1, 3.2, 4.5);
      else if (view === 'front') camera.position.set(0, .15, 10.5);
      else camera.position.set(5.5, 2.4, 8.3);
      orbit.update();
    }
    priorState = state;
    priorPart = selected;
    priorView = view;
    priorTechnique = technique;
    priorProgress = progress;
    priorColor = selectedColor;
    positionLayers();
    redraw();
  }

  return {
    draw,
    separate(value: number) {
      separation = value;
      positionLayers();
      redraw();
    },
    destroy() {
      resize.disconnect();
      orbit.dispose();
      clear(structure);
      clear(textile);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}

export function makeArtifact(host: HTMLElement, url: string, ratio: number) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.domElement.setAttribute('aria-label', 'Eserin ön fotoğrafıyla hazırlanan 3B görselleştirme');
  renderer.domElement.setAttribute('role', 'img');
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 30);
  camera.position.set(1.8, 1.3, 6.2);
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.enablePan = false;
  orbit.minAzimuthAngle = -.75;
  orbit.maxAzimuthAngle = .75;
  orbit.minPolarAngle = .75;
  orbit.maxPolarAngle = 1.9;
  orbit.minDistance = 3;
  orbit.maxDistance = 10;
  const plane = new THREE.PlaneGeometry(Math.min(3, ratio * 3), Math.min(3, 3 / ratio));
  const material = new THREE.MeshBasicMaterial({ color: 0xffffff });
  scene.add(new THREE.Mesh(plane, material));
  const draw = () => renderer.render(scene, camera);
  orbit.addEventListener('change', draw);
  let destroyed = false;
  const texture = new THREE.TextureLoader().load(url, (image) => {
    if (destroyed) { image.dispose(); return; }
    image.colorSpace = THREE.SRGBColorSpace;
    material.map = image;
    material.needsUpdate = true;
    draw();
  }, undefined, () => { if (!destroyed) host.dataset.textureError = 'true'; });
  const size = new ResizeObserver(() => {
    if (!host.clientWidth || !host.clientHeight) return;
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    draw();
  });
  size.observe(host);
  orbit.update();
  return {
    front() { camera.position.set(0, 0, 6.5); orbit.update(); draw(); },
    angle() { camera.position.set(1.8, 1.3, 6.2); orbit.update(); draw(); },
    destroy() {
      destroyed = true;
      size.disconnect();
      orbit.dispose();
      plane.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
