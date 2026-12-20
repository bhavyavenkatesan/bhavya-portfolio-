const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('[data-split]').forEach(e=>{const t=e.textContent;e.innerHTML=[...t].map((c,i)=>`<span style="--i:${i}" aria-hidden="true">${c}</span>`).join('')+'<div class="wipe"></div>'});
/* reveals */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    }), { threshold: .16, rootMargin: '0px 0px -24px 0px' })
  : null;
$$('.rv,.tools,#cc').forEach(el => io ? io.observe(el) : el.classList.add('in'));
/* nav */
const links=$$('a.l'),ind=$('#ind'),nav=$('#nav');
const move=a=>{if(innerWidth>860){ind.style.left=a.offsetLeft+'px';ind.style.width=a.offsetWidth+'px'}};
const act=id=>links.forEach(a=>{const o=a.getAttribute('href')==='#'+id;a.classList.toggle('on',o);if(o){a.setAttribute('aria-current','location');move(a)}else a.removeAttribute('aria-current')});
const navMap = { services: 'skills', education: 'projects', beyond: 'contact' };
const sectionIds = ['home','about','skills','services','experience','projects','education','beyond','contact'];
if ('IntersectionObserver' in window) {
  const sio = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) act(navMap[entry.target.id] || entry.target.id);
  }), { rootMargin: '-42% 0px -52% 0px' });
  sectionIds.forEach(id => { const section = $('#'+id); if (section) sio.observe(section); });
} else {
  addEventListener('scroll', () => {
    const current = sectionIds.map(id => $('#'+id)).filter(Boolean)
      .find(section => section.getBoundingClientRect().top <= innerHeight * .45 && section.getBoundingClientRect().bottom > innerHeight * .25);
    if (current) act(navMap[current.id] || current.id);
  }, { passive: true });
}
const menuButton = $('#bg');
const setMenuOpen = open => { nav.classList.toggle('open', open); menuButton.setAttribute('aria-expanded', String(open)); };
menuButton.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));
links.forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenuOpen(false); });
addEventListener('resize', () => { if (innerWidth > 860) setMenuOpen(false); });
act('home');addEventListener('resize',()=>act($('a.on')?.getAttribute('href').slice(1)||'home'));
/* magnetic buttons */
if (!reduceMotion && matchMedia('(hover:hover) and (pointer:fine)').matches) $$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left-r.width/2)*.18+'px');b.style.setProperty('--my',(e.clientY-r.top-r.height/2)*.25+'px')});b.addEventListener('mouseleave',()=>{b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')})});
/* tools */
const I={
capcut:'<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="#111"/><path d="M13 15l22 18M13 33l22-18" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M24 10v6M24 32v6" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".0"/></svg>',
ae:'<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="#00005B"/><text x="24" y="31" text-anchor="middle" font-family="Arial" font-weight="700" font-size="20" fill="#9999FF">Ae</text></svg>',
canva:'<svg viewBox="0 0 48 48"><defs><linearGradient id="cg" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#00C4CC"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs><circle cx="24" cy="24" r="23" fill="url(#cg)"/><text x="24" y="32" text-anchor="middle" font-family="Georgia" font-style="italic" font-weight="700" font-size="24" fill="#fff">Ca</text></svg>',
figma:'<svg viewBox="0 0 48 48"><g transform="translate(0 4)"><path d="M24 2h-5a8 8 0 000 16h5z" fill="#F24E1E"/><path d="M24 2h5a8 8 0 010 16h-5z" fill="#FF7262"/><path d="M24 18h-5a8 8 0 000 16h5z" fill="#A259FF"/><circle cx="29" cy="26" r="8" fill="#1ABCFE"/><path d="M24 34h-5a8 8 0 108 8v-8z" fill="#0ACF83" transform="translate(0 0) scale(.9) translate(2 0)"/></g></svg>',
ga:'<svg viewBox="0 0 48 48"><rect x="30" y="5" width="12" height="38" rx="6" fill="#F9AB00"/><rect x="18" y="18" width="12" height="25" rx="6" fill="#E37400"/><circle cx="12" cy="37" r="6" fill="#E37400"/></svg>',
gads:'<svg viewBox="0 0 48 48"><rect x="6" y="20" width="13" height="32" rx="6.5" fill="#FBBC04" transform="rotate(-30 12 36) translate(8 -14)"/><rect x="24" y="4" width="13" height="32" rx="6.5" fill="#4285F4" transform="rotate(30 30 20) translate(-4 4)"/><circle cx="12" cy="37" r="7" fill="#34A853"/></svg>',
meta:'<svg viewBox="0 0 48 48"><path d="M24 24c-4-7-9-10-13-10-4 0-7 5-7 10s3 10 7 10c4 0 9-3 13-10 4 7 9 10 13 10 4 0 7-5 7-10s-3-10-7-10c-4 0-9 3-13 10z" fill="none" stroke="#0866FF" stroke-width="4.5" stroke-linejoin="round"/></svg>',
ig:'<svg viewBox="0 0 48 48"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#FEDA75"/><stop offset=".35" stop-color="#FA7E1E"/><stop offset=".6" stop-color="#D62976"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="url(#ig)"/><rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="#fff" stroke-width="3"/><circle cx="24" cy="24" r="6.5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="32" cy="16" r="2" fill="#fff"/></svg>',
yt:'<svg viewBox="0 0 48 48"><rect x="2" y="9" width="44" height="30" rx="9" fill="#FF0000"/><path d="M20 17v14l12-7z" fill="#fff"/></svg>'};
const T=[['CapCut','capcut',-260,-230,-8,'My go-to editor for short-form marketing videos, including the reels I cut during my TVK Technologies internship.'],
['After Effects','ae',-130,-330,6,'Used for motion graphics and visual storytelling in promotional video work.'],
['Canva','canva',0,-360,-5,'Where I design social media creatives, campaign visuals and brand communication pieces.'],
['Figma','figma',130,-330,9,'I use Figma to lay out designs and plan visual concepts before they become content.'],
['Google Analytics','ga',260,-230,-6,'Studied through Google Skillshop to understand audience behaviour and how content performs.'],
['Google Ads','gads',-330,-110,7,'Learned through my digital marketing coursework and certifications as part of campaign planning.'],
['Meta Ads','meta',330,-110,-8,'Learned through my digital marketing coursework to understand targeted promotion on social platforms.'],
['Instagram','ig',-190,-110,5,'My main platform for Reels, UGC-style content and short-form storytelling.'],
['YouTube','yt',190,-110,-5,'Where I explore creator content and longer video storytelling.']];
const tools=$('#tools'),info=$('#info');
T.forEach((t,n)=>{const b=document.createElement('button');b.className='tool';b.dataset.name=t[0];b.setAttribute('aria-label',t[0]);b.style.cssText=`--n:${n};--x:${t[2]}px;--y:${t[3]}px;--r:${t[4]}deg`;b.innerHTML=I[t[1]];
b.onclick=()=>{$$('.tool').forEach(x=>x.classList.remove('act'));b.classList.add('act');info.classList.remove('show');setTimeout(()=>{info.innerHTML=`<div class="ti2">${I[t[1]]}<b>${t[0]}</b></div><p>${t[5]}</p>`;info.classList.add('show')},180)};tools.insertBefore(b,tools.querySelector('.basket'))});
/* services */
const S=[['Social Media Strategy','Content planning, platform positioning and digital brand communication.','Planning what to post, where to post it and how a brand should sound across platforms.'],
['Content Creation','Instagram Reels, short-form videos and UGC-style content.','Turning ideas into scroll-stopping short videos and creator-style posts.'],
['Scriptwriting & Copywriting','Creative scripts, captions, hooks and storytelling.','Writing the opening hook, the story and the caption that goes with it.'],
['Video Editing','Promotional videos, visual storytelling and motion graphics.','Cutting footage into promotional videos with pacing, music and motion.'],
['Graphic Design','Social media creatives, campaign visuals and brand communication.','Designing posts and campaign visuals that stay consistent with a brand.'],
['Audience Research','Customer segmentation, audience insights and targeted content concepts.','Understanding who the audience is so content ideas can be aimed at them.']];
const SI=['target','video','pen','cut','palette','users'];
$('#cards').innerHTML=S.map((s,i)=>`<article class="card rv" style="--d:${i*.08}s" role="button" tabindex="0" aria-expanded="false" aria-label="${s[0]} service details"><span class="n">0${i+1}</span><span class="pl" aria-hidden="true">+</span><h3 data-ic="${SI[i]}">${s[0]}</h3><p>${s[1]}</p><div class="more"><div><p>${s[2]}</p></div></div></article>`).join('');
$$('.card').forEach(c=>{if(io) io.observe(c); else c.classList.add('in'); const toggleCard=()=>{const open=c.classList.toggle('open');c.setAttribute('aria-expanded',String(open));}; c.addEventListener('click',toggleCard); c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleCard();}});
c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg');c.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*14+'deg')});c.addEventListener('mouseleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
/* certs */
const cert='<svg viewBox="0 0 44 44"><rect x="3" y="7" width="38" height="28" rx="4" fill="#F7DCE8" stroke="#E84B91" stroke-width="2"/><path d="M10 15h24M10 21h16" stroke="#E84B91" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="29" r="5" fill="#E84B91"/></svg>';
$('#certs').innerHTML=['Google Fundamentals of Digital Marketing','Digital Marketing Strategy, Simplilearn','Google Analytics, Google Skillshop'].map(t=>`<div class="cert">${cert}<b style="font-weight:500">${t}</b></div>`).join('');
/* waveform */
$('.wave').innerHTML=Array.from({length:44},(_,i)=>`<i style="--i:${i}"></i>`).join('');
/* parallax */
const P=$$('[data-p]');let tk=0;
if(!reduceMotion && matchMedia('(hover:hover) and (pointer:fine)').matches && P.length){
  const updateParallax=()=>{tk=0;P.forEach(e=>{const r=e.parentElement.getBoundingClientRect();e.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*e.dataset.p}px)`;});};
  addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(updateParallax);},{passive:true});
}
/* tl line */
/* copy */
const cp=$('#copy');
if(cp) cp.onclick=async()=>{
  const email='bhavyastar007@gmail.com';
  let copied=false;
  try { if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(email);copied=true;} } catch (_) {}
  if(!copied){
    const field=document.createElement('textarea');
    field.value=email;field.setAttribute('readonly','');
    field.style.cssText='position:fixed;opacity:0;pointer-events:none;';
    document.body.append(field);field.select();
    try { copied=document.execCommand('copy'); } catch (_) { copied=false; }
    field.remove();
  }
  const toast=$('#toast');
  toast.textContent=copied?'Email copied to clipboard':'Copy failed — please select the email address';
  cp.classList.toggle('done',copied);toast.classList.add('show');
  clearTimeout(cp._toastTimer);
  cp._toastTimer=setTimeout(()=>{cp.classList.remove('done');toast.classList.remove('show');},2600);
};
const IC={target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',video:'<path d="m22 8-6 4 6 4V8z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',cut:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16c3 0 6-2.5 6-6 0-4.9-4.5-9-10-9z"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',mega:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',pie:'<path d="M21.2 15.9A10 10 0 1 1 8 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',phone:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',cam:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',cap:'<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/>',radio:'<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"/>'};
$$('[data-ic]').forEach(e=>e.insertAdjacentHTML('afterbegin',`<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[e.dataset.ic]}</svg></span>`));
const TG={Vocalist:'mic','Independent Music Artist, HaVel':'music','Voice-over Artist':'mic','Podcast Content Creator':'radio',Storyteller:'book',Scriptwriter:'pen',Videography:'video'};
$$('.tags span').forEach(e=>e.insertAdjacentHTML('afterbegin',`<svg class="ti" viewBox="0 0 24 24" aria-hidden="true">${IC[TG[e.textContent]]}</svg>`));
/* v2 */
const tt=$('.ttl');tt.innerHTML=tt.textContent.split('|').flatMap((s,i)=>[...(i?[`<span style="--d:${3.2+i*.18}s"> | </span>`]:[]),`<span style="--d:${3.2+i*.18}s">${s.trim()}</span>`]).join('');
$$('.job h3').forEach(h=>{h.innerHTML=[...h.textContent].map((c,i)=>`<span style="--i:${i}">${c===' '?'&nbsp;':c}</span>`).join('')});
$$('.job').forEach((j,n)=>{if(io) io.observe(j); else j.classList.add('in');$$('li',j).forEach((l,k)=>l.style.setProperty('--k',k));j.insertAdjacentHTML('beforeend',`<svg class="ill" viewBox="0 0 24 24" aria-hidden="true">${IC[n?'pie':'mega']}</svg><span class="deco" style="right:190px;top:24px" aria-hidden="true">✦</span><span class="deco" style="right:60px;bottom:150px;animation-delay:-2s" aria-hidden="true">✧</span>`);
j.addEventListener('mousemove',e=>{const r=j.getBoundingClientRect();j.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*5+'deg');j.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*5+'deg')});j.addEventListener('mouseleave',()=>{j.style.setProperty('--rx','0deg');j.style.setProperty('--ry','0deg')})});
const tl=$('#tl'),pr=()=>{const r=tl.getBoundingClientRect();tl.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height)))};addEventListener('scroll',pr,{passive:true});pr();
$$('.pj').forEach((e,i)=>{e.dataset.n='0'+(i+1);e.dataset.c=['Music','Social','Campus','Creator'][i]});
const tp=$('#top');if(tp){addEventListener('scroll',()=>tp.classList.toggle('show',scrollY>700),{passive:true});tp.onclick=()=>scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});}
document.addEventListener('click',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);s.className='rip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.append(s);setTimeout(()=>s.remove(),600)});
let ls=0;function spk(e){if(reduceMotion)return;const n=Date.now();if(n-ls<180)return;ls=n;const s=document.createElement('span');s.className='sp2';s.textContent='✦';s.style.left=e.clientX+(Math.random()*16-8)+'px';s.style.top=e.clientY+(Math.random()*16-8)+'px';document.body.append(s);setTimeout(()=>s.remove(),800)}
const tg=$('.tag');tg.setAttribute('aria-label',tg.textContent);tg.innerHTML=tg.textContent.split(' ').map((w,k)=>`<span class="w" aria-hidden="true"><i style="--k:${k}">${w}</i></span>`).join(' ');
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const po=$('.por');$('#home').addEventListener('mousemove',e=>{po.style.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));po.style.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3))})}
/* cursor */
if(!reduceMotion && matchMedia('(hover:hover) and (pointer:fine)').matches){const c=document.createElement('div');c.className='cur';document.body.append(c);addEventListener('mousemove',e=>{c.style.left=e.clientX-17+'px';c.style.top=e.clientY-17+'px';c.classList.toggle('big',!!e.target.closest('a,button'));spk(e)})}
