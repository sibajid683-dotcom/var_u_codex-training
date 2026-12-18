// Cinematic in-site destination pages. The home page stays intact behind the page layer.
(() => {
  const layer = document.getElementById('routeLayer');
  if (!layer) return;
  const labels = {about:'About the initiative',instructor:'Meet the instructor',courses:'Explore courses',syllabus:'Course syllabus',admission:'Admission & payment',verify:'Certificate record',contact:'Contact'};
  let active = false;
  function closePage(){
    if(!active)return;
    layer.classList.remove('is-open','is-closing');
    layer.setAttribute('aria-hidden','true');document.body.classList.remove('route-open');
    window.setTimeout(()=>{layer.innerHTML='';active=false;},520);
    history.replaceState({...history.state,route:null},'',location.pathname+location.search+'#home');
  }
  function openPage(id){
    const source=document.getElementById(id);if(!source)return;
    const copy=source.cloneNode(true);copy.removeAttribute('id');copy.classList.add('route-content');
    copy.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
    const heading=labels[id]||'Explore var U = CodeX';
    layer.innerHTML=`<div class="route-backdrop"></div><div class="route-topbar"><a class="route-brand" href="#home">var U = <b>"CodeX"</b></a><span class="route-location">FIELD MODULE / ${id.toUpperCase()}</span><button class="route-home" type="button" aria-label="Return to homepage"><span>←</span> HOME</button></div><div class="route-scroll"><div class="route-heading"><span>VAR U = "CODEX" · LEARNING PORTAL</span><h1>${heading}</h1><p>Explore the next part of your geospatial learning journey.</p></div><div class="route-body"></div></div><div class="route-footer"><span>LEARN THE TOOLS. UNDERSTAND THE EARTH.</span><span>MODULE ${id.toUpperCase()}</span></div>`;
    layer.querySelector('.route-body').append(copy);
    layer.querySelector('.route-home').addEventListener('click',closePage);
    layer.querySelector('.route-brand').addEventListener('click',e=>{e.preventDefault();closePage();});
    layer.querySelector('.route-backdrop').addEventListener('click',closePage);
    layer.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const dest=a.getAttribute('href').slice(1);if(dest==='home'){e.preventDefault();closePage();}}));
    const copyBtn=layer.querySelector('.copy-btn');copyBtn?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('sibajidasdas19@okicici');copyBtn.textContent='Copied!';}catch{copyBtn.textContent='UPI: sibajidasdas19@okicici';}});
    const verifyForm=layer.querySelector('.verify-form');verifyForm?.addEventListener('submit',e=>{e.preventDefault();const idInput=verifyForm.querySelector('input');const result=layer.querySelector('.verification-note');const config=window.CODEX_CONFIG||{};if(!config.certificateVerificationApiUrl){result.textContent='The public verification register is not connected yet. Please contact varucodex@gmail.com to check this certificate record.';return;}result.textContent='Please use the official certificate register or contact varucodex@gmail.com for a record check.';});
    active=true;document.body.classList.add('route-open');layer.setAttribute('aria-hidden','false');
    requestAnimationFrame(()=>layer.classList.add('is-open'));
    layer.querySelector('.route-home').focus();
    history.replaceState({...history.state,route:id},'',`#${id}`);
    layer.querySelector('.route-scroll').scrollTop=0;
  }
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');if(!link)return;
    const id=link.getAttribute('href').slice(1);if(!labels[id])return;
    e.preventDefault();document.getElementById('siteNav')?.classList.remove('open');document.getElementById('menuToggle')?.setAttribute('aria-expanded','false');
    openPage(id);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active)closePage();});
  window.addEventListener('popstate',()=>{if(active)closePage();});
})();
