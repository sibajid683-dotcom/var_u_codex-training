// Interactive Earth entrance for var U = "CodeX". Three.js is loaded from a public CDN;
// a CSS globe remains available if WebGL or the CDN is unavailable.
const intro = document.getElementById('spaceIntro');
const earthButton = document.getElementById('earthEnter');
const launchButton = document.getElementById('launchMission');
const skipButton = document.getElementById('skipIntro');
const replayButton = document.getElementById('replayIntro');
const canvas = document.getElementById('earthCanvas');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function closeIntro() {
  if (!intro || intro.classList.contains('is-hidden')) return;
  intro.classList.add('launching');
  window.setTimeout(() => {
    intro.classList.add('is-hidden');
    document.body.classList.remove('intro-active');
    sessionStorage.setItem('codexEarthIntroSeen', 'yes');
  }, reduceMotion ? 0 : 650);
}
function openIntro() {
  if (!intro) return;
  sessionStorage.removeItem('codexEarthIntroSeen');
  intro.classList.remove('is-hidden', 'launching');
  document.body.classList.add('intro-active');
  window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});
}
[earthButton, launchButton, skipButton].forEach(el => el?.addEventListener('click', closeIntro));
replayButton?.addEventListener('click', openIntro);
if (sessionStorage.getItem('codexEarthIntroSeen') === 'yes') {
  intro?.classList.add('is-hidden'); document.body.classList.remove('intro-active');
}

// Add gentle 3D tilt to interactive learning cards on pointer devices only.
if (window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduceMotion) {
  document.querySelectorAll('.course-card,.admission-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width-.5;
      const y = (e.clientY-r.top)/r.height-.5;
      card.style.transform = `perspective(900px) rotateY(${x*3}deg) rotateX(${-y*2}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
}

async function buildEarth() {
  if (!canvas || !window.WebGLRenderingContext) return;
  try {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
    const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, canvas.clientWidth/canvas.clientHeight, .1, 100);
    camera.position.z = 3.25;
    scene.add(new THREE.AmbientLight(0x9cc9e5, 1.45));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-3,2,4); scene.add(sun);
    const earthGroup = new THREE.Group(); scene.add(earthGroup);
    const loader = new THREE.TextureLoader();
    const texture = await new Promise((resolve,reject)=>loader.load('https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/planets/earth_atmos_2048.jpg',resolve,undefined,reject));
    texture.colorSpace = THREE.SRGBColorSpace;
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1,64,64),new THREE.MeshPhongMaterial({map:texture,specular:new THREE.Color(0x24445b),shininess:12}));
    earthGroup.add(earth);
    const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.035,64,64),new THREE.MeshBasicMaterial({color:0x5dbce8,transparent:true,opacity:.12,side:THREE.BackSide}));
    earthGroup.add(atmosphere);
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.28,.003,6,160),new THREE.MeshBasicMaterial({color:0x9bd7ee,transparent:true,opacity:.55}));
    orbit.rotation.set(.8,.2,.48); earthGroup.add(orbit);
    // A small satellite model on an inclined orbit.
    const satellite = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(.09,.065,.065),new THREE.MeshStandardMaterial({color:0xd7c28b,metalness:.65,roughness:.3})); satellite.add(body);
    const panelMat = new THREE.MeshStandardMaterial({color:0x27638b,metalness:.55,roughness:.35,emissive:0x09243d});
    for (const side of [-1,1]) { const panel=new THREE.Mesh(new THREE.BoxGeometry(.19,.012,.09),panelMat); panel.position.x=side*.15; satellite.add(panel); }
    scene.add(satellite);
    // Small distant stars.
    const starGeo=new THREE.BufferGeometry(); const starCount=650; const positions=new Float32Array(starCount*3);
    for(let i=0;i<starCount;i++){const radius=5+Math.random()*12;const theta=Math.random()*Math.PI*2;const phi=Math.acos(2*Math.random()-1);positions[i*3]=radius*Math.sin(phi)*Math.cos(theta);positions[i*3+1]=radius*Math.sin(phi)*Math.sin(theta);positions[i*3+2]=radius*Math.cos(phi);}
    starGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
    const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xd8eaf5,size:.018,transparent:true,opacity:.75}));scene.add(stars);
    const clock=new THREE.Clock();
    function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
    const observer=new ResizeObserver(resize);observer.observe(canvas);
    function animate(){if(!document.hidden){const t=clock.getElapsedTime();if(!reduceMotion){earth.rotation.y=t*.11;earthGroup.rotation.y=Math.sin(t*.13)*.08;stars.rotation.y=t*.003;satellite.position.set(Math.cos(t*.38)*1.38,Math.sin(t*.38)*.46,Math.sin(t*.38)*.45);satellite.lookAt(0,0,0);}renderer.render(scene,camera);}requestAnimationFrame(animate);}
    earthButton?.classList.add('webgl-ready'); animate();
  } catch (error) { console.info('3D Earth fallback active:', error); }
}
buildEarth();
