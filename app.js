const gallery=document.querySelector('#gallery'),filters=document.querySelector('#filters'),dialog=document.querySelector('#player'),video=document.querySelector('#video'),error=document.querySelector('#error');
let active='All work',lastFocus;
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n}
function render(){gallery.replaceChildren();for(const p of projects.filter(p=>active==='All work'||p.category===active)){const card=el('article','work'),btn=el('button');btn.type='button';btn.setAttribute('aria-label','Play '+p.brand+' — '+p.title);const img=el('img');img.src=p.poster;img.alt=p.brand+' campaign thumbnail';img.loading='lazy';btn.append(img,el('span','play','▶  Watch video'));btn.addEventListener('click',()=>openProject(p,btn));card.append(btn,el('h3',null,p.brand),el('p','meta',p.title+' · '+p.kind),el('p','desc',p.description));gallery.append(card)}}
for(const c of ['All work',...new Set(projects.map(p=>p.category))]){const btn=el('button',null,c);btn.type='button';btn.setAttribute('aria-pressed',c===active);btn.addEventListener('click',()=>{active=c;for(const b of filters.children)b.setAttribute('aria-pressed',b===btn);render()});filters.append(btn)}
function openProject(p,btn){lastFocus=btn;error.hidden=true;document.querySelector('#video-title').textContent=p.brand+' — '+p.title;document.querySelector('#video-kind').textContent=p.kind;document.querySelector('#video-description').textContent=p.description;video.poster=p.poster;video.src=p.video;dialog.showModal();video.play().catch(()=>{});}
video.addEventListener('error',()=>{if(video.getAttribute('src'))error.hidden=false});
document.querySelector('#close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();lastFocus?.focus()});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const contact=settings.whatsappUrl|| (settings.contactEmail?'mailto:'+settings.contactEmail:'');
if(contact){document.querySelector('#contact').hidden=false;document.querySelector('#contact-nav').hidden=false;document.querySelector('#contact-link').href=contact}
render();
