import * as THREE from 'three';

export interface SceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
}

export function createScene(container: HTMLElement): SceneContext {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0a0f);
  scene.fog = new THREE.FogExp2(0x0a0a0f, 0.015);

  const camera = new THREE.PerspectiveCamera(
    70,
    container.clientWidth / container.clientHeight,
    0.1,
    1000,
  );
  camera.position.set(0, 0, 20);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0x404060, 1.5);
  scene.add(ambient);

  const directional = new THREE.DirectionalLight(0xffffff, 1.0);
  directional.position.set(10, 20, 10);
  scene.add(directional);

  addPlaceholderNodes(scene);

  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  return { scene, camera, renderer };
}

function addPlaceholderNodes(scene: THREE.Scene) {
  const palette = [0x4488ff, 0xff6644, 0x44dd88, 0xddaa22, 0xcc44cc];

  const positions: [number, number, number][] = [
    [0, 2, -10],
    [-6, -4, -14],
    [5, 7, -18],
    [-3, -8, -22],
    [8, 3, -12],
    [-10, -2, -20],
    [2, 10, -28],
    [12, -6, -24],
    [-8, 5, -30],
    [6, -10, -16],
  ];

  const geometry = new THREE.SphereGeometry(0.4, 32, 32);

  for (let i = 0; i < positions.length; i++) {
    const material = new THREE.MeshStandardMaterial({
      color: palette[i % palette.length],
      emissive: palette[i % palette.length],
      emissiveIntensity: 0.3,
      roughness: 0.4,
      metalness: 0.1,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...positions[i]);
    scene.add(mesh);
  }
}
