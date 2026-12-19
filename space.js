// var U = "CodeX" — cinematic Earth and stable front-side orbital satellite.
// The spacecraft follows a shallow orbital arc in front of the globe. It is
// intentionally never sent behind or through the Earth, preventing pop-in and
// ocean-intersection artefacts on desktop and mobile screens.

const intro = document.getElementById('spaceIntro');
const earthButton = document.getElementById('earthEnter');
const launchButton = document.getElementById('launchMission');
const skipButton = document.getElementById('skipIntro');
const replayButton = document.getElementById('replayIntro');
const canvas = document.getElementById('earthCanvas');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let introClosing = false;

function closeIntro() {
  if (!intro || intro.classList.contains('is-hidden') || introClosing) return;
  introClosing = true;
  intro.classList.add('launching');
  [earthButton, launchButton, skipButton].forEach(button => {
    if (button) button.disabled = true;
  });

  window.setTimeout(() => {
    intro.classList.add('is-hidden');
    document.body.classList.remove('intro-active');
    try { sessionStorage.setItem('codexEarthIntroSeen', 'yes'); } catch {}
  }, reduceMotion ? 0 : 900);
}

function openIntro() {
  if (!intro) return;
  try { sessionStorage.removeItem('codexEarthIntroSeen'); } catch {}
  introClosing = false;
  [earthButton, launchButton, skipButton].forEach(button => {
    if (button) button.disabled = false;
  });
  intro.classList.remove('is-hidden', 'launching');
  document.body.classList.add('intro-active');
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}

[earthButton, launchButton, skipButton].forEach(button => {
  button?.addEventListener('click', closeIntro);
});
replayButton?.addEventListener('click', openIntro);

try {
  if (sessionStorage.getItem('codexEarthIntroSeen') === 'yes') {
    intro?.classList.add('is-hidden');
    document.body.classList.remove('intro-active');
  }
} catch {}

async function buildEarth() {
  if (!canvas || !window.WebGLRenderingContext) return;

  try {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    // A modest pixel-ratio cap keeps the scene smooth on mid-range phones.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    // Wider framing leaves room for the complete satellite and orbit on every side.
    camera.position.set(0, 0, 5.7);

    scene.add(new THREE.AmbientLight(0x9eafbd, 0.42));
    const sunlight = new THREE.DirectionalLight(0xfff0d8, 1.9);
    sunlight.position.set(-4, 2.5, 5);
    scene.add(sunlight);
    const rimLight = new THREE.DirectionalLight(0x5e9fbe, 0.42);
    rimLight.position.set(3, -1, -4);
    scene.add(rimLight);

    // Keep the spin axis stable in space and separate it from the globe's spin.
    // The 23.44° obliquity is tilted mostly into depth (about the camera's
    // horizontal axis), so the visible continents travel predominantly
    // west-to-east across the screen instead of appearing to roll pole-over-pole.
    const axialFrame = new THREE.Group();
    axialFrame.rotation.x = THREE.MathUtils.degToRad(23.44);
    axialFrame.scale.setScalar(1.08);
    scene.add(axialFrame);

    const earthSpin = new THREE.Group();
    axialFrame.add(earthSpin);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    const loadTexture = url => new Promise((resolve, reject) => {
      loader.load(url, resolve, undefined, reject);
    });
    const imageRoot = 'https://unpkg.com/three-globe/example/img/';
    const [day, bump, night, clouds] = await Promise.all([
      loadTexture(imageRoot + 'earth-blue-marble.jpg'),
      loadTexture(imageRoot + 'earth-topology.png').catch(() => null),
      loadTexture(imageRoot + 'earth-night.jpg').catch(() => null),
      loadTexture(imageRoot + 'earth-clouds.png').catch(() => null)
    ]);

    day.colorSpace = THREE.SRGBColorSpace;
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: day,
      bumpMap: bump || null,
      bumpScale: 0.012,
      specular: new THREE.Color(0x263c4c),
      shininess: 11
    });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 128), earthMaterial);
    earthSpin.add(earth);

    if (night) {
      night.colorSpace = THREE.SRGBColorSpace;
      const nightSide = new THREE.Mesh(
        new THREE.SphereGeometry(1.002, 96, 96),
        new THREE.MeshBasicMaterial({ map: night, transparent: true, opacity: 0.16 })
      );
      earthSpin.add(nightSide);
    }

    if (clouds) {
      const cloudLayer = new THREE.Mesh(
        new THREE.SphereGeometry(1.009, 96, 96),
        new THREE.MeshPhongMaterial({ map: clouds, transparent: true, opacity: 0.2, depthWrite: false })
      );
      earthSpin.add(cloudLayer);
    }

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.045, 96, 96),
      new THREE.ShaderMaterial({
        vertexShader: `varying vec3 vNormal; void main(){vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
        fragmentShader: `varying vec3 vNormal; void main(){float rim=pow(0.78-max(dot(vNormal,vec3(0.0,0.0,1.0)),0.0),3.0);gl_FragColor=vec4(0.22,0.48,0.66,rim*0.48);}`,
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    earthSpin.add(atmosphere);

    // The orbit is deliberately kept inside the render frame and in front of
    // the Earth. No negative/behind-Earth z values are used for the satellite.
    const orbitX = 1.18;
    const orbitY = 0.5;
    const orbitZ = 1.24;
    const orbitCurve = new THREE.EllipseCurve(0, 0, orbitX, orbitY, 0, Math.PI * 2, false, 0);
    const orbitPoints = orbitCurve.getPoints(240).map(point => new THREE.Vector3(point.x, point.y, orbitZ));
    const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitLine = new THREE.LineLoop(
      orbitGeometry,
      new THREE.LineBasicMaterial({ color: 0x8dbbd4, transparent: true, opacity: 0.28 })
    );
    scene.add(orbitLine);

    // Compact, readable satellite: metallic bus, sensor, antenna and two solar wings.
    const satellite = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({ color: 0xb7a16c, metalness: 0.78, roughness: 0.32 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x182c3c, metalness: 0.62, roughness: 0.38 });
    const solar = new THREE.MeshStandardMaterial({ color: 0x17436b, metalness: 0.56, roughness: 0.32, emissive: 0x071a32 });
    const metal = new THREE.MeshStandardMaterial({ color: 0xc1c9ce, metalness: 0.82, roughness: 0.28 });

    satellite.add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.14), gold));
    const sensor = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.11, 16), dark);
    sensor.rotation.z = Math.PI / 2;
    sensor.position.z = 0.085;
    satellite.add(sensor);

    const dish = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xd2d9de, metalness: 0.78, roughness: 0.24, side: THREE.DoubleSide })
    );
    dish.position.set(0, 0.105, 0.02);
    dish.rotation.x = Math.PI;
    satellite.add(dish);

    for (const side of [-1, 1]) {
      const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.28, 8), metal);
      boom.rotation.z = Math.PI / 2;
      boom.position.x = side * 0.22;
      satellite.add(boom);

      const wing = new THREE.Group();
      wing.position.x = side * 0.38;
      wing.add(new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.012, 0.19), solar));
      for (let i = -2; i <= 2; i++) {
        const cellLine = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.014, 0.19), metal);
        cellLine.position.x = i * 0.052;
        wing.add(cellLine);
      }
      const crossbar = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.014, 0.004), metal);
      crossbar.position.z = 0.07;
      wing.add(crossbar);
      satellite.add(wing);
    }

    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.16, 8), metal);
    antenna.position.y = 0.14;
    satellite.add(antenna);
    satellite.scale.setScalar(1.15);
    scene.add(satellite);

    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1000;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const radius = 8 + Math.random() * 16;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    scene.add(new THREE.Points(starGeometry, new THREE.PointsMaterial({
      color: 0xdcebf4,
      size: 0.011,
      transparent: true,
      opacity: 0.68,
      sizeAttenuation: true
    })));

    function resizeScene() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    const resizeObserver = new ResizeObserver(resizeScene);
    resizeObserver.observe(canvas);
    window.addEventListener('orientationchange', resizeScene, { passive: true });
    resizeScene();

    const clock = new THREE.Clock();
    function animate() {
      if (!document.hidden) {
        const elapsed = clock.getElapsedTime();
        if (!reduceMotion) {
          // West-to-east spin around the fixed tilted north–south axis.
          // A restrained cinematic rate keeps the geography readable.
          earthSpin.rotation.y = -elapsed * 0.045;

          // A continuous, visible orbit entirely in front of the globe.
          const angle = 0.42 + elapsed * 0.1;
          satellite.position.set(
            Math.cos(angle) * orbitX,
            Math.sin(angle) * orbitY,
            orbitZ + 0.035
          );
          satellite.rotation.set(0.16, 0.12, -0.12 + Math.sin(angle) * 0.08);
        }
        renderer.render(scene, camera);
      }
      requestAnimationFrame(animate);
    }

    canvas.style.opacity = '1';
    earthButton?.classList.add('webgl-ready');
    animate();
  } catch (error) {
    // Keep the photographic Earth fallback visible if WebGL or remote textures fail.
    console.info('Earth WebGL unavailable; using the photographic Earth fallback.', error);
  }
}

buildEarth();
