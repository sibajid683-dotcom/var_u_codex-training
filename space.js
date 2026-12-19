// CodeX entrance controller. The Earth/WebGL scene has been replaced by a lightweight
// geospatial intelligence visual so the intro works smoothly on low-powered devices.
const intro = document.getElementById('spaceIntro');
const enterButton = document.getElementById('earthEnter');
const launchButton = document.getElementById('launchMission');
const skipButton = document.getElementById('skipIntro');
const replayButton = document.getElementById('replayIntro');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let introClosing = false;

function closeIntro() {
  if (!intro || intro.classList.contains('is-hidden') || introClosing) return;
  introClosing = true;
  intro.classList.add('launching');
  [enterButton, launchButton, skipButton].forEach(button => { if (button) button.disabled = true; });
  window.setTimeout(() => {
    intro.classList.add('is-hidden');
    document.body.classList.remove('intro-active');
    try { sessionStorage.setItem('codexEarthIntroSeen', 'yes'); } catch {}
  }, reduceMotion ? 0 : 850);
}
function openIntro() {
  if (!intro) return;
  try { sessionStorage.removeItem('codexEarthIntroSeen'); } catch {}
  introClosing = false;
  [enterButton, launchButton, skipButton].forEach(button => { if (button) button.disabled = false; });
  intro.classList.remove('is-hidden', 'launching');
  document.body.classList.add('intro-active');
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}
[enterButton, launchButton, skipButton].forEach(button => button?.addEventListener('click', closeIntro));
replayButton?.addEventListener('click', openIntro);
try {
  if (sessionStorage.getItem('codexEarthIntroSeen') === 'yes') {
    intro?.classList.add('is-hidden');
    document.body.classList.remove('intro-active');
  }
} catch {}
