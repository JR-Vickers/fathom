import * as THREE from 'three';
import { createScene } from './scene/setup.ts';
import { createControls } from './scene/controls.ts';
import './style.css';

const container = document.querySelector<HTMLElement>('#app')!;
const { scene, camera, renderer } = createScene(container);
const { pointerLock, update } = createControls(camera, renderer.domElement);

const overlay = document.createElement('div');
overlay.id = 'overlay';
overlay.innerHTML = '<span>Click to explore</span>';
container.appendChild(overlay);

overlay.addEventListener('click', () => {
  pointerLock.lock();
});

pointerLock.addEventListener('lock', () => {
  overlay.style.display = 'none';
});

pointerLock.addEventListener('unlock', () => {
  overlay.style.display = '';
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  update(clock.getDelta());
  renderer.render(scene, camera);
}

animate();
