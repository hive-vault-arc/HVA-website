// Update the existing Framer cards and detail containers. No sections or cards are added.
function applyPublishedCaseContent(r=document) {
 if((location.pathname==='/'||location.pathname==='/index.html')&&r!==document&&!r.closest?.('section.framer-oaxwmf')&&!r.querySelector?.('section.framer-oaxwmf'))return;
 const cases=PUBLISHED_CASES;
 const old=['orbitra-systems','cinderbay-retail-group','vectorlane-mobility-network','lumenarc-energy','heliodesk-platforms'];
 const names=['Orbitra Systems','CinderBay Retail Group','VectorLane Mobility Network','LumenArc Energy','HelioDesk Platforms'];
 const short=['Custom CRM software','Digital learning platform','Property and client platform','Administrative workflow demo','WhatsApp lead automation'];
 const set=(el,value)=>{if(el&&el.textContent!==value)el.textContent=value;};
 const root=document.querySelector('main')||document;
 root.querySelectorAll('a[href]').forEach(a=>{
  const href=a.getAttribute('href')||'';
  if(/cases\/(ironpeak-industrial-manufacturing|northbridge-education)/.test(href)) {
   const parent=a.parentElement;const target=parent?.className?.includes('-container')&&parent.children.length===1?parent:a;
   if(target.style.display!=='none')target.style.display='none';return;
  }
  let i=old.findIndex(slug=>href.includes('/cases/'+slug));
  if(i<0)i=cases.findIndex(c=>href.includes('/cases/'+c.slug));
  if(i<0)return;
  const c=cases[i];const url='/cases/'+c.slug+'.html';if(href!==url)a.setAttribute('href',url);
  a.querySelectorAll('h1,h2,h3,h4,h5,h6,p').forEach(p=>{const text=p.textContent.trim();if(text===names[i]||text===c.title||text===c.client)set(p,c.client||c.title);});
  // Existing wide collection cards retain their layout, typography, animation and controls.
  if(a.classList.contains('framer-jvQnz')) {
   set(a.querySelector('h3'),c.client||c.title);
   set(a.querySelector('.framer-vudz8x p'),c.summary);
   set(a.querySelector('.framer-1okfat0 p'),c.industry);
   const existing=a.querySelector('.framer-1xycpc-container p');set(existing,c.status);
   a.querySelectorAll('p').forEach(p=>{if(/^(Cogni|Logix|MindX|Pulse|Synth|NovaA)$/.test(p.textContent.trim())) {const n=['Cogni','Logix','MindX','Pulse','Synth','NovaA'].indexOf(p.textContent.trim());set(p,c.integrations[n]||'');}});
  }
 });
 const imageNames=['image-694703c6.jpg','image-ed30adcb.png','image-6748fe3b.png','image-27341a9f.png','image-1e157d6d.png'];
 if(location.pathname==='/cases'||location.pathname==='/cases.html') {
  document.querySelectorAll('.framer-11fiuoo .framer-uisoM').forEach((frame,n)=>{
   const layer=frame.querySelector('.framer-1ogzk7i'),item=cases[n];
   if(layer&&item&&!layer.hasAttribute('data-hva-case-visual')){layer.setAttribute('data-hva-case-visual','');layer.style.background='#091321 url("'+item.hero.path+'") center / contain no-repeat';}
  });
  document.querySelectorAll('[style*="background-image"]').forEach(el=>{
   const n=imageNames.findIndex(name=>el.style.backgroundImage.includes(name));
   if(n>=0){el.style.backgroundImage='url("'+cases[n].hero.path+'")';el.style.backgroundSize='contain';el.style.backgroundRepeat='no-repeat';if(matchMedia('(prefers-reduced-motion: reduce)').matches)el.style.clipPath='none';}
  });
  document.querySelectorAll('h1,h2,p').forEach(p=>{
   const text=p.textContent.trim();
   if(text==='Case studies (15)'){const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode())n.nodeValue=n.nodeValue.replace(/15/g,'5');}
   if(text.toUpperCase()==='STRATEGIES & INSIGHTS.')set(p,'SELECTED CASE STUDIES');
   if(text==='Expert insights on web design, branding, and digital strategy to help your business stand out.'){set(p,'Explore the software, platforms and automation workflows we have delivered.');p.style.color='#bfc8d4';}
  });
 }
 // Main selected-case feature: use the real ImmoWorld record in the existing left/right cards.
 const c=cases[0], feature=document.querySelector('section.framer-oaxwmf');
 if(feature) {
  feature.querySelectorAll('p').forEach(p=>{
   const text=p.textContent.replace(/\s+/g,' ').trim();
   if(text.startsWith('Replaced Immoworld'))set(p,c.summary);
   if(text==='Replacing existing software with a custom CRM')set(p,c.challenge);
   if(text==='Leads saved and notified')set(p,'Faster lead response');
   if(text==='Tasks tracked across all teams')set(p,'Tour-to-lease conversion');
   if(text==='Efficiency')set(p,'Shared team visibility');
   if(text.startsWith('Instead of adding more')&&!p.querySelector('p'))set(p,c.quote);
   if(text==='Moetacim Mossaoui')set(p,'ImmoWorld');
   if(text==='CEO of Immoworld Real Estate')set(p,c.attribution);
  });
  const metricRoot=feature.querySelector('.framer-pa5o4v');
  if(metricRoot) [...metricRoot.children].forEach((item,i)=>{const number=item.querySelector('span');if(number)set(number,['40%','25%','100%'][i]||'');item.querySelectorAll('p').forEach(p=>{if(p.textContent.trim()==='X')set(p,'%');});});
 }
 // Existing detail template, including screenshots, narrative, review, stack and counters.
 const i=cases.findIndex(c=>location.pathname.includes('/cases/'+c.slug));
 if(i<0)return;
 const d=cases[i];
 root.querySelectorAll('h1,h2,h3,h4').forEach(h=>{if(h.textContent.trim()===d.title||h.textContent.trim()==='Orbitra Systems')set(h,d.client||d.title);});
 const visual=root.querySelector('.framer-i9ru82');
 if(visual&&!visual.hasAttribute('data-hva-case-visual')){visual.setAttribute('data-hva-case-visual','');visual.style.background='#091321 url("'+d.hero.path+'") center / contain no-repeat';}

 root.querySelectorAll('p').forEach(p=>{
  const text=p.textContent.trim();
  if(text.startsWith('We redesigned operational workflows and deployed AI systems'))set(p,d.summary);
  if(text==='AI Workflow')set(p,short[i]);
  if(text==='AI Workflow Analysis, AI Workflow Automation')set(p,short[i]);
  if(text==='Infrastructure Technology')set(p,d.industry);
  if(text==='Custom CRM software')set(p,short[i]);
  if(text==='Fragmented tools and manual coordination slowed execution as operational complexity increased.')set(p,d.challenge);
  if(text.startsWith('Workflows depended on manual decisions'))set(p,d.challenge);
 });
 const narrative=root.querySelector('.framer-2arhoz');
 if(narrative&&!narrative.hasAttribute('data-hva-case-copy')) {
  narrative.setAttribute('data-hva-case-copy','');
  const heading=narrative.querySelector('h5'),paragraph=narrative.querySelector('p');
  const h=heading?.cloneNode(false)||document.createElement('h5');h.textContent='Solution delivered';
  const p=paragraph?.cloneNode(false)||document.createElement('p');p.textContent=d.solution;
  narrative.replaceChildren(h,p);
  const list=document.createElement('ul');list.className='framer-text';d.modules.forEach(value=>{const li=document.createElement('li');li.className='framer-text';li.textContent=value;list.append(li);});narrative.append(list);
  d.images.forEach(im=>{const image=document.createElement('img');image.src=im.path;image.alt=im.alt;image.width=im.width;image.height=im.height;image.loading='lazy';image.style.cssText='width:100%;height:auto;object-fit:contain;border-radius:15px;margin-top:24px';narrative.append(image);});
 }
 const hero=root.querySelector('img[src*="image-694703c6"]');
 if(hero){hero.src=d.hero.path;hero.removeAttribute('srcset');hero.alt=d.hero.alt;hero.style.objectFit='contain';}
 const counters=root.querySelector('.framer-r5mkys');
 if(counters) {
  const metrics=d.metrics.filter(m=>m.label!=='Published benchmark').slice(0,3);
  [...counters.children].forEach((card,index)=>{const m=metrics[index];if(!m){card.style.display='none';return;}const num=card.querySelector('span');set(num,m.value);const label=card.querySelector('p');set(label,m.title);});
 }
 const review=root.querySelector('.framer-1t1jvzo-container p');
 if(review) {
  set(review,d.quote||d.status);
  set(root.querySelector('.framer-136ei32 p'),d.quote?d.client:'Project status');
  set(root.querySelector('.framer-1clal68 p'),d.quote?d.attribution:'');
 }
 root.querySelectorAll('img[alt="Lady\'s photo"]').forEach(img=>{img.src=d.logo?.path||'/assets/images/HVAlogo-header.png';img.alt=d.client;img.removeAttribute('srcset');img.style.objectFit='contain';});
 const stack=root.querySelector('[data-framer-name="Technology Stacks"]');
 if(stack)stack.querySelectorAll('p').forEach((p,n)=>set(p,d.integrations[n]||''));
}
