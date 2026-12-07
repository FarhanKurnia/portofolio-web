import {
  BufferAttribute,
  BufferGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
} from 'three';

export const createScene = (host) => {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return () => {};

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.z = 5.2;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(canvas);
  renderer.domElement.className = 'scene-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const system = new Group();
  scene.add(system);

  const core = new Mesh(
    new IcosahedronGeometry(1.05, 2),
    new MeshBasicMaterial({
      color: 0xd95735,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    }),
  );
  system.add(core);

  const innerCore = new Mesh(
    new IcosahedronGeometry(0.65, 1),
    new MeshBasicMaterial({
      color: 0x858b65,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    }),
  );
  innerCore.rotation.set(0.35, 0.4, 0.2);
  system.add(innerCore);

  const orbit = new Mesh(
    new TorusGeometry(1.58, 0.006, 6, 120),
    new MeshBasicMaterial({ color: 0x858b65 }),
  );
  orbit.rotation.set(0.88, 0.4, -0.24);
  system.add(orbit);

  const nodeGeometry = new SphereGeometry(0.055, 12, 12);
  const nodeMaterial = new MeshBasicMaterial({ color: 0xd95735 });
  [
    [1.32, 0.62, 0.3],
    [-1.25, 0.28, -0.4],
    [0.18, -1.35, 0.2],
    [0.78, 0.2, -1.1],
  ].forEach((position) => {
    const node = new Mesh(nodeGeometry, nodeMaterial);
    node.position.set(...position);
    system.add(node);
  });

  const particlePositions = new Float32Array(180 * 3);
  for (let index = 0; index < particlePositions.length; index += 3) {
    particlePositions[index] = (Math.random() - 0.5) * 4.1;
    particlePositions[index + 1] = (Math.random() - 0.5) * 4.1;
    particlePositions[index + 2] = (Math.random() - 0.5) * 2.2;
  }
  const particleGeometry = new BufferGeometry();
  particleGeometry.setAttribute('position', new BufferAttribute(particlePositions, 3));
  system.add(new Points(
    particleGeometry,
    new PointsMaterial({ color: 0x858b65, size: 0.018, transparent: true, opacity: 0.65 }),
  ));

  const resizeObserver = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (width === 0 || height === 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  });
  resizeObserver.observe(host);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const renderFrame = () => {
    system.rotation.y += 0.0025;
    system.rotation.x = Math.sin(performance.now() * 0.00025) * 0.08;
    innerCore.rotation.y -= 0.003;
    renderer.render(scene, camera);
  };

  if (reducedMotion.matches) {
    renderer.render(scene, camera);
  } else {
    renderer.setAnimationLoop(renderFrame);
  }

  const handleMotionChange = (event) => {
    if (event.matches) {
      renderer.setAnimationLoop(null);
      renderer.render(scene, camera);
    } else {
      renderer.setAnimationLoop(renderFrame);
    }
  };
  reducedMotion.addEventListener('change', handleMotionChange);

  return () => {
    reducedMotion.removeEventListener('change', handleMotionChange);
    resizeObserver.disconnect();
    renderer.setAnimationLoop(null);
    scene.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      }
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
};
