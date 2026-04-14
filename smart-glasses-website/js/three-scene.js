// ===== Three.js Scene - Smart Glasses 3D Model =====
(function () {
  const canvas = document.getElementById('three-canvas');
  if (!canvas || typeof THREE === 'undefined') {
    document.getElementById('heroFallback').style.display = 'flex';
    if (canvas) canvas.style.display = 'none';
    return;
  }

  // Scene setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 0, 5);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // ===== Lighting =====
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0x818cf8, 1.2);
  dirLight.position.set(5, 5, 5);
  scene.add(dirLight);

  const pointLight1 = new THREE.PointLight(0x4f46e5, 2, 20);
  pointLight1.position.set(-3, 2, 3);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x06b6d4, 1.5, 20);
  pointLight2.position.set(3, -2, 2);
  scene.add(pointLight2);

  // ===== Build Glasses Model =====
  const glassesMat = new THREE.MeshPhongMaterial({
    color: 0x1e1e3f,
    specular: 0x818cf8,
    shininess: 120,
    transparent: true,
    opacity: 0.95
  });
  const lensMat = new THREE.MeshPhongMaterial({
    color: 0x4f46e5,
    specular: 0xffffff,
    shininess: 200,
    transparent: true,
    opacity: 0.6,
    side: THREE.DoubleSide
  });
  const bridgeMat = new THREE.MeshPhongMaterial({ color: 0x2d2d5e, specular: 0x818cf8, shininess: 80 });

  const glassesGroup = new THREE.Group();

  // Left lens frame
  const leftFrame = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.08, 16, 60), glassesMat);
  leftFrame.position.set(-0.9, 0, 0);
  glassesGroup.add(leftFrame);

  // Right lens frame
  const rightFrame = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.08, 16, 60), glassesMat);
  rightFrame.position.set(0.9, 0, 0);
  glassesGroup.add(rightFrame);

  // Left lens glass
  const leftLens = new THREE.Mesh(new THREE.CircleGeometry(0.62, 60), lensMat);
  leftLens.position.set(-0.9, 0, 0.01);
  glassesGroup.add(leftLens);

  // Right lens glass
  const rightLens = new THREE.Mesh(new THREE.CircleGeometry(0.62, 60), lensMat);
  rightLens.position.set(0.9, 0, 0.01);
  glassesGroup.add(rightLens);

  // Bridge
  const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 12), bridgeMat);
  bridge.rotation.z = Math.PI / 2;
  bridge.position.set(0, 0, 0);
  glassesGroup.add(bridge);

  // Left arm
  const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 2.2, 12), glassesMat);
  leftArm.rotation.z = Math.PI / 2;
  leftArm.position.set(-2.2, 0, -0.3);
  glassesGroup.add(leftArm);

  // Right arm
  const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 2.2, 12), glassesMat);
  rightArm.rotation.z = Math.PI / 2;
  rightArm.position.set(2.2, 0, -0.3);
  glassesGroup.add(rightArm);

  // Smart sensor on right arm
  const sensor = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.12, 0.1), new THREE.MeshPhongMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 0.5 }));
  sensor.position.set(1.6, 0.1, -0.25);
  glassesGroup.add(sensor);

  // Camera dot on right frame
  const camDot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshPhongMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 0.8 }));
  camDot.position.set(1.55, 0.55, 0.1);
  glassesGroup.add(camDot);

  scene.add(glassesGroup);

  // ===== Particles =====
  const particleCount = 200;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({ color: 0x818cf8, size: 0.05, transparent: true, opacity: 0.6 });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // ===== Mouse interaction =====
  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  // ===== Animation Loop =====
  const rotationSpeed = 0.005;
  function animate() {
    requestAnimationFrame(animate);
    glassesGroup.rotation.y += rotationSpeed;
    glassesGroup.rotation.x += (mouseY * 0.3 - glassesGroup.rotation.x) * 0.05;
    glassesGroup.rotation.y += (mouseX * 0.1) * 0.02;
    particles.rotation.y += 0.0005;
    pointLight1.position.x = Math.sin(Date.now() * 0.001) * 4;
    pointLight2.position.x = Math.cos(Date.now() * 0.001) * 4;
    renderer.render(scene, camera);
  }
  animate();

  // ===== Resize =====
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Expose for testing
  window._threeScene = { glassesGroup, rotationSpeed };
})();
