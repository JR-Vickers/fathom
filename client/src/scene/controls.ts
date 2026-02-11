import * as THREE from 'three';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';

export interface ControlsContext {
  pointerLock: PointerLockControls;
  update: (delta: number) => void;
}

export function createControls(
  camera: THREE.PerspectiveCamera,
  domElement: HTMLElement,
): ControlsContext {
  const pointerLock = new PointerLockControls(camera, domElement);

  const velocity = new THREE.Vector3();
  const keys: Record<string, boolean> = {};
  const moveSpeed = 20.0;
  const damping = 5.0;

  const forward = new THREE.Vector3();
  const right = new THREE.Vector3();

  document.addEventListener('keydown', (e) => {
    keys[e.code] = true;
  });

  document.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  function update(delta: number) {
    if (!pointerLock.isLocked) return;

    camera.getWorldDirection(forward);
    right.crossVectors(forward, camera.up).normalize();

    const impulse = new THREE.Vector3();

    if (keys['KeyW'] || keys['ArrowUp']) impulse.add(forward);
    if (keys['KeyS'] || keys['ArrowDown']) impulse.addScaledVector(forward, -1);
    if (keys['KeyA'] || keys['ArrowLeft']) impulse.addScaledVector(right, -1);
    if (keys['KeyD'] || keys['ArrowRight']) impulse.add(right);
    if (keys['Space']) impulse.y += 1;
    if (keys['ShiftLeft'] || keys['ShiftRight']) impulse.y -= 1;

    if (impulse.lengthSq() > 0) impulse.normalize();

    velocity.addScaledVector(impulse, moveSpeed * delta);
    velocity.multiplyScalar(1 - damping * delta);

    camera.position.addScaledVector(velocity, delta);
  }

  return { pointerLock, update };
}
