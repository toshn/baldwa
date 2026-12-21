// Shared three.js helper. (The procedural placeholder scenes that were here, used for project stills before every project had
// a photo, were deleted on 2026-12-21: unused.)
import * as THREE from 'three';

export function disposeObject(o: THREE.Object3D) {
  o.traverse((c) => {
    const m = c as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    if (m.material) ([] as THREE.Material[]).concat(m.material).forEach((x) => x.dispose());
  });
}
