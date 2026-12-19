// Cinematic, physically-inspired Earth and a detailed orbital imaging satellite.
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
    intro.classList.add('is-hidden'); document.body.classList.remove('intro-active');
    try { sessionStorage.setItem('codexEarthIntroSeen', 'yes'); } catch {}
  }, reduceMotion ? 0 : 1050);
}
function openIntro() {
  if (!intro) return;
  try { sessionStorage.removeItem('codexEarthIntroSeen'); } catch {}
  intro.classList.remove('is-hidden', 'launching'); document.body.classList.add('intro-active');
  window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});
}
[earthButton, launchButton, skipButton].forEach(el => el?.addEventListener('click', closeIntro));
replayButton?.addEventListener('click', openIntro);
try { if (sessionStorage.getItem('codexEarthIntroSeen') === 'yes') { intro?.classList.add('is-hidden'); document.body.classList.remove('intro-active'); } } catch {}

async function buildEarth() {
  if (!canvas || !window.WebGLRenderingContext) return;
  try {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
    const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 100); camera.position.set(0,.02,3.85);
    scene.add(new THREE.AmbientLight(0x9bb0bf, .30));
    const sun = new THREE.DirectionalLight(0xfff1dc, 2.35); sun.position.set(-4,2.5,5); scene.add(sun);
    const rim = new THREE.DirectionalLight(0x6ca7c7, .72); rim.position.set(3,-1,-4); scene.add(rim);
    const earthGroup = new THREE.Group(); scene.add(earthGroup);
    const loader = new THREE.TextureLoader(); loader.setCrossOrigin('anonymous');
    const loadTexture = url => new Promise((resolve,reject)=>loader.load(url,resolve,undefined,reject));
    const base='https://unpkg.com/three-globe/example/img/';
    const [day, bump, night, clouds] = await Promise.all([
      loadTexture(base+'earth-blue-marble.jpg'),
      loadTexture(base+'earth-topology.png').catch(()=>null),
      loadTexture(base+'earth-night.jpg').catch(()=>null),
      loadTexture(base+'earth-clouds.png').catch(()=>null)
    ]);
    day.colorSpace=THREE.SRGBColorSpace;
    const earthMat = new THREE.MeshPhongMaterial({map:day,bumpMap:bump||null,bumpScale:.018,specular:new THREE.Color(0x314c62),shininess:17});
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1,112,112),earthMat); earthGroup.add(earth);
    if(night){night.colorSpace=THREE.SRGBColorSpace;const nightMesh=new THREE.Mesh(new THREE.SphereGeometry(1.001,96,96),new THREE.MeshBasicMaterial({map:night,transparent:true,opacity:.26,blending:THREE.AdditiveBlending}));earthGroup.add(nightMesh);}
    if(clouds){const cloudMesh=new THREE.Mesh(new THREE.SphereGeometry(1.008,96,96),new THREE.MeshPhongMaterial({map:clouds,transparent:true,opacity:.34,depthWrite:false}));earthGroup.add(cloudMesh);}
    const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.045,96,96),new THREE.ShaderMaterial({vertexShader:`varying vec3 vNormal; void main(){vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec3 vNormal; void main(){float i=pow(0.72-max(dot(vNormal,vec3(0.0,0.0,1.0)),0.0),3.0);gl_FragColor=vec4(0.16,0.53,0.82,i*0.72);}`,transparent:true,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false}));earthGroup.add(atmosphere);

    // Fine orbital track, with a gold telemetry marker.
    const orbitCurve = new THREE.EllipseCurve(0,0,1.43,.54,0,Math.PI*2,false,0);
    const orbitPoints=orbitCurve.getPoints(220).map(p=>new THREE.Vector3(p.x,p.y,0));
    const orbitLine=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(orbitPoints),new THREE.LineBasicMaterial({color:0x8dbbd4,transparent:true,opacity:.3}));
    orbitLine.rotation.set(.72,.12,-.28);scene.add(orbitLine);

    // Detailed low-poly satellite: gold bus, antenna, instrument and twin blue solar arrays.
    const sat = new THREE.Group();
    const gold = new THREE.MeshStandardMaterial({color:0xb7a16c,metalness:.82,roughness:.28});
    const dark = new THREE.MeshStandardMaterial({color:0x182c3c,metalness:.65,roughness:.35});
    const panel = new THREE.MeshStandardMaterial({color:0x153e68,metalness:.65,roughness:.27,emissive:0x071a32});
    const frame = new THREE.MeshStandardMaterial({color:0xc1c9ce,metalness:.85,roughness:.25});
    const bus = new THREE.Mesh(new THREE.BoxGeometry(.16,.13,.14),gold);sat.add(bus);
    const instrument = new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.11,16),dark);instrument.rotation.z=Math.PI/2;instrument.position.z=.085;sat.add(instrument);
    const dish = new THREE.Mesh(new THREE.SphereGeometry(.065,24,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xc9d0d5,metalness:.8,roughness:.2,side:THREE.DoubleSide}));dish.position.set(0,.105,.02);dish.rotation.x=Math.PI;sat.add(dish);
    for(const side of [-1,1]){
      const boom=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.28,8),frame);boom.rotation.z=Math.PI/2;boom.position.x=side*.22;sat.add(boom);
      const wing=new THREE.Group();wing.position.x=side*.38;
      const basePanel=new THREE.Mesh(new THREE.BoxGeometry(.31,.012,.19),panel);wing.add(basePanel);
      for(let i=-2;i<=2;i++){const stripe=new THREE.Mesh(new THREE.BoxGeometry(.003,.014,.19),frame);stripe.position.x=i*.052;wing.add(stripe);}
      const cross=new THREE.Mesh(new THREE.BoxGeometry(.31,.014,.004),frame);cross.position.z=.07;wing.add(cross);sat.add(wing);
    }
    const antenna=new THREE.Mesh(new THREE.CylinderGeometry(.003,.003,.16,8),frame);antenna.position.y=.14;sat.add(antenna);
    sat.scale.setScalar(1.85);scene.add(sat);
    const starsGeo=new THREE.BufferGeometry(),count=1400,positions=new Float32Array(count*3);
    for(let i=0;i<count;i++){const r=7+Math.random()*17,t=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1);positions[i*3]=r*Math.sin(p)*Math.cos(t);positions[i*3+1]=r*Math.sin(p)*Math.sin(t);positions[i*3+2]=r*Math.cos(p);}
    starsGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));scene.add(new THREE.Points(starsGeo,new THREE.PointsMaterial({color:0xdcebf4,size:.012,transparent:true,opacity:.72,sizeAttenuation:true})));

    let pointerX=0,pointerY=0,targetX=0,targetY=0;
    earthButton?.addEventListener('pointermove',e=>{const r=earthButton.getBoundingClientRect();targetX=((e.clientX-r.left)/r.width-.5)*.28;targetY=((e.clientY-r.top)/r.height-.5)*.16;});
    earthButton?.addEventListener('pointerleave',()=>{targetX=0;targetY=0;});
    function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
    const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
    const clock=new THREE.Clock();
    function animate(){if(!document.hidden){const t=clock.getElapsedTime();if(!reduceMotion){pointerX+=(targetX-pointerX)*.025;pointerY+=(targetY-pointerY)*.025;earth.rotation.y=t*.035+pointerX;earth.rotation.x=pointerY;earthGroup.rotation.y=Math.sin(t*.08)*.035;orbitLine.rotation.z=-.28+Math.sin(t*.12)*.025;const a=t*.20;sat.position.set(Math.cos(a)*1.43,Math.sin(a)*.62,Math.sin(a)*.42);sat.rotation.set(.22,0,-a*.55);sat.lookAt(0,0,0);starsGeo.attributes.position.needsUpdate=false;}renderer.render(scene,camera);}requestAnimationFrame(animate);}
    earthButton?.classList.add('webgl-ready');animate();
  } catch (error) { console.info('Earth WebGL unavailable; using photographic Earth fallback.',error); }
}
buildEarth();
