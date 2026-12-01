// Open the exported case detail page from Framer's collection cards.
document.addEventListener('click', event => {
 if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const card=event.target.closest?.('a.framer-jvQnz');
 if(!card||card.origin!==location.origin||card.target||card.hasAttribute('download'))return;
 const slug=/^\/(?:fr\/)?cases\/([^/]+?)(?:\.html)?\/?$/.exec(card.pathname)?.[1];
 if(!PUBLISHED_CASES.some(project=>project.slug===slug))return;
 event.preventDefault();
 event.stopImmediatePropagation();
 location.assign('/cases/'+slug+'.html');
},true);

// Update the existing Framer cards and detail containers. No sections or cards are added.
function updateCaseStackList(stack, project, headingSelector) {
 if(!stack)return;
 const french=document.documentElement.lang.startsWith('fr');
 const heading=stack.querySelector(headingSelector);
 const technologies=project.technologyStack || project.integrations;
 const label=project.technologyStack ? (french?'Technologies':'Technology stack') : (french?'Intégrations et fonctionnalités':'Integrations and capabilities');
 if(heading&&heading.textContent!==label)heading.textContent=label;
 let list=stack.querySelector('.hva-case-stack-list');
 if(list?.dataset.caseSlug===project.slug)return;
 if(!list){
  list=document.createElement('ul');
  list.className='hva-case-stack-list';
  stack.append(list);
 }
 list.dataset.caseSlug=project.slug;
 list.replaceChildren(...technologies.map(name=>{
  const item=document.createElement('li');
  item.textContent=name;
  return item;
 }));
}

function updateIndexCaseLogo(frame, project) {
 const image=frame.querySelector('.framer-1gv6zok-container [style*="background-image"]');
 const existing=frame.querySelector('.hva-index-case-logo');
 if(!project?.logo||!image){existing?.remove();return;}
 if(existing?.dataset.caseSlug===project.slug&&existing.parentElement===image)return;
 const mark=existing||document.createElement('img');
 mark.className='hva-index-case-logo';
 mark.dataset.caseSlug=project.slug;
 mark.dataset.surface=project.logoSurface||'light';
 mark.src=project.logo.path;
 mark.alt=project.client||project.title;
 mark.width=project.logo.width;
 mark.height=project.logo.height;
 mark.loading='lazy';
 if(mark.parentElement!==image)image.append(mark);
}

function applyPublishedCaseContent(r=document) {
 if((location.pathname==='/'||location.pathname==='/index.html')&&r!==document&&!r.closest?.('section.framer-oaxwmf')&&!r.querySelector?.('section.framer-oaxwmf'))return;
 const cases=PUBLISHED_CASES;
 const isIndex=/^\/(?:fr\/)?cases(?:\.html)?\/?$/.test(location.pathname);
 const detailIndex=cases.findIndex(project=>location.pathname.includes('/cases/'+project.slug));
 const set=(el,value)=>{if(el&&el.textContent!==value)el.textContent=value;};
 const root=document.querySelector('main')||document;
 root.querySelectorAll('a[href*="/cases/"]').forEach(a=>{
  if(detailIndex>=0&&a.closest('section.framer-1cqxolh'))return;
  const href=a.getAttribute('href')||'';
  const i=cases.findIndex(c=>href.includes('/cases/'+c.slug));
  if(i<0)return;
  const c=cases[i];const url='/cases/'+c.slug+'.html';if(href!==url)a.setAttribute('href',url);
  a.querySelectorAll('h1,h2,h3,h4,h5,h6,p').forEach(p=>{const text=p.textContent.trim();if(text===c.title||text===c.client)set(p,c.client||c.title);});
  // Existing wide collection cards retain their layout, typography, animation and controls.
  if(a.classList.contains('framer-jvQnz')) {
   if(isIndex&&a.closest('.framer-a6r03p'))updateCaseStackList(a.querySelector('.framer-dmhs9q'),c,'.framer-15u4nq7 p');
   set(a.querySelector('h3'),c.client||c.title);
   set(a.querySelector('.framer-vudz8x p'),c.summary);
   set(a.querySelector('.framer-1okfat0 p'),c.industry);
   const existing=a.querySelector('.framer-1xycpc-container p');set(existing,c.status);
  }
 });
 if(isIndex) {
  for(const frame of document.querySelectorAll('.framer-11fiuoo .framer-uisoM')){
   const slug=frame.closest('[data-hva-case-image-slug]')?.dataset.hvaCaseImageSlug;
   updateIndexCaseLogo(frame,cases.find(project=>project.slug===slug));
  }
  document.querySelectorAll('h1,h2,p').forEach(p=>{
   const text=p.textContent.trim();
   if(/^(?:case studies|études de cas)\s*\(\d+\)$/i.test(text)){const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode())n.nodeValue=n.nodeValue.replace(/\d+/g,String(cases.length));}
   if(text.toUpperCase()==='STRATEGIES & INSIGHTS.')set(p,'SELECTED CASE STUDIES');
   if(text==='Expert insights on web design, branding, and digital strategy to help your business stand out.'){set(p,'Explore the software, platforms and automation workflows we have delivered.');p.style.color='#bfc8d4';}
  });
 }
 // Main selected-case feature: use the real ImmoWorld record in the existing left/right cards.
 const c=cases[0], feature=document.querySelector('section.framer-oaxwmf');
 if(feature) {
  feature.querySelectorAll('.framer-100pa6r').forEach(chart=>{chart.hidden=true;});
  const preview=feature.querySelector('a.framer-ktw68i');
  const panel=preview?.closest('.framer-oaxwmf');
  if(panel)updateRelatedCases(root,cases,panel,'a.framer-lux5qc');
  feature.querySelectorAll('p').forEach(p=>{
   const text=p.textContent.replace(/\s+/g,' ').trim();
   if(text.startsWith('Replaced Immoworld'))set(p,c.summary);
   if(text==='Replacing existing software with a custom CRM')set(p,c.challenge);
   if(text.startsWith('Instead of adding more')&&!p.querySelector('p'))set(p,c.quote);
   if(text==='Moetacim Mossaoui')set(p,'ImmoWorld');
   if(text==='CEO of Immoworld Real Estate')set(p,c.attribution);
  });
  feature.querySelectorAll('.framer-pa5o4v').forEach(metricRoot=>{
   [...metricRoot.children].forEach((item,index)=>{
    const metric=c.metrics[index];
    if(!metric){item.hidden=true;return;}
    set(item.querySelector('span'),metric.value);
    const labels=[...item.querySelectorAll('p')];
    labels.forEach((label,position)=>set(label,position===labels.length-1?metric.title:''));
   });
  });
 }
 // Existing detail template, including screenshots, narrative, review, stack and counters.
 const i=detailIndex;
 if(i<0)return;
 const d=cases[i];
 updateCaseNavigation(root,cases[(i+cases.length-1)%cases.length],cases[(i+1)%cases.length]);
 updateCaseBooking(root);
 updateRelatedCases(root,cases.filter(project=>project.slug!==d.slug));

 root.querySelectorAll('.framer-1w3ey92 h1').forEach(title=>{
  const value=d.client||d.title;
  if(title.textContent.trim()===value)return;
  const logo=title.querySelector('.hva-detail-client-logo');
  title.replaceChildren(...(logo?[logo]:[]),document.createTextNode(value));
 });
 root.querySelectorAll('.framer-bz1hm8 .framer-n6bf18 p').forEach(p=>set(p,d.summary));
 root.querySelectorAll('.framer-bz1hm8 .framer-76q1s6 p').forEach(p=>set(p,d.challenge));
 document.querySelectorAll('a.framer-jRhiv').forEach(link=>{
  link.setAttribute('data-hva-support-brand','');
  link.querySelectorAll('img').forEach(img=>{img.alt='';});
 });
 root.querySelectorAll('.framer-1w3ey92 h1').forEach(title=>{
  if(!d.logo||title.querySelector('.hva-detail-client-logo'))return;
  const logo=document.createElement('img');
  logo.className='hva-detail-client-logo';
  logo.src=d.logo.path;
  logo.alt='';
  logo.width=d.logo.width;
  logo.height=d.logo.height;
  logo.dataset.surface=d.client==='ImmoWorld'?'dark':'light';
  title.prepend(logo);
 });
 const updateImage=(img,asset)=>{
  if(img.getAttribute('src')!==asset.path)img.src=asset.path;
  if(img.hasAttribute('srcset'))img.removeAttribute('srcset');
  if(img.hasAttribute('sizes'))img.removeAttribute('sizes');
  if(img.alt!==asset.alt)img.alt=asset.alt;
 };
 root.querySelectorAll('.framer-bz1hm8').forEach(frame=>{
  frame.querySelectorAll('.framer-ofljeu .framer-1cs54wo-container img').forEach(img=>updateImage(img,d.hero));
  frame.querySelectorAll('.framer-rGRSH').forEach(mark=>{
   if(!d.logo||mark.querySelector('.hva-case-hero-mark'))return;
   const image=document.createElement('img');
   image.className='hva-case-hero-mark';
   image.src=d.logo.path;
   image.alt=d.client;
   mark.append(image);
  });
  const visual=frame.querySelector('.framer-i9ru82');
  if(!visual||visual.hasAttribute('data-hva-project-hero'))return;
  visual.setAttribute('data-hva-project-hero','');
  const screenshot=document.createElement('img');
  screenshot.src=d.hero.path;
  screenshot.alt=d.hero.alt;
  screenshot.width=d.hero.width;
  screenshot.height=d.hero.height;
  screenshot.decoding='async';
  visual.replaceChildren(screenshot);
 });

 root.querySelectorAll('p').forEach(p=>{
  const text=p.textContent.trim();
  if(text.startsWith('We redesigned operational workflows and deployed AI systems'))set(p,d.summary);
  if(text==='AI Workflow')set(p,d.modules[0]||d.industry);
  if(text==='AI Workflow Analysis, AI Workflow Automation')set(p,d.modules[0]||d.industry);
  if(text==='System Walkthrough')set(p,'Project interface');
  if(text==='Infrastructure Technology')set(p,d.industry);
  if(text==='Custom CRM software')set(p,d.modules[0]||d.industry);
  if(text==='Fragmented tools and manual coordination slowed execution as operational complexity increased.')set(p,d.challenge);
  if(text.startsWith('Workflows depended on manual decisions'))set(p,d.challenge);
 });
 root.querySelectorAll('.framer-4yr5zm .framer-1h9f8cm p').forEach(p=>{
  if(/the problem/i.test(p.textContent))set(p,'(HVA — THE PROBLEM)');
 });
 const narrative=root.querySelector('.framer-2arhoz');
 if(narrative&&!narrative.hasAttribute('data-hva-case-copy')) {
  narrative.setAttribute('data-hva-case-copy','');
  const heading=narrative.querySelector('h5'),paragraph=narrative.querySelector('p');
  const h=heading?.cloneNode(false)||document.createElement('h5');h.textContent='Solution delivered';
  const p=paragraph?.cloneNode(false)||document.createElement('p');p.textContent=d.solution;
  narrative.replaceChildren(h,p);
  const list=document.createElement('ul');list.className='framer-text';d.modules.forEach(value=>{const li=document.createElement('li');li.className='framer-text';li.textContent=value;list.append(li);});narrative.append(list);
  d.images.filter(im=>im.path!==d.hero.path).forEach(im=>{const image=document.createElement('img');image.src=im.path;image.alt=im.alt;image.width=im.width;image.height=im.height;image.loading='lazy';image.style.cssText='width:100%;height:auto;object-fit:contain;border-radius:15px;margin-top:24px';narrative.append(image);});
 }
 // Replace the inherited walkthrough still with a screenshot from this project.
 const walkthrough=d.images.find(image=>image.path!==d.hero.path)||d.hero;
 root.querySelectorAll('.framer-9q3135 img').forEach(img=>{
  if(img.getAttribute('src')===walkthrough.path)return;
  img.removeAttribute('srcset');
  img.removeAttribute('sizes');
  img.src=walkthrough.path;
  img.alt=walkthrough.alt;
  img.style.objectFit='contain';
 });
 root.querySelectorAll('.framer-r5mkys').forEach(counters=>{
  const metrics=d.metrics;
  [...counters.children].forEach((card,index)=>{const m=metrics[index];if(!m){card.hidden=true;return;}const num=card.querySelector('span');set(num,m.value);const label=card.querySelector('p');set(label,m.title);const context=m.label+': '+m.description;if(label&&label.title!==context)label.title=context;});
 });
 root.querySelectorAll('.framer-10vdzt9 .framer-1h9f8cm p').forEach(p=>{
  if(/QTF|WDX/i.test(p.textContent))set(p,p.textContent.replace(/QTF®?|WDX®?/gi,'HVA'));
 });
 const review=root.querySelector('.framer-1t1jvzo-container p');
 if(review) {
  set(review,d.quote||d.status);
  if(d.testimonial&&!review.parentElement.querySelector('[data-hva-case-testimonial]')){
   const link=document.createElement('a');link.dataset.hvaCaseTestimonial='';link.href=d.testimonial;link.textContent='Client testimonial (PDF)';review.after(link);
  }
  set(root.querySelector('.framer-136ei32 p'),d.quote?(d.reviewer||d.client):'Project status');
  set(root.querySelector('.framer-1clal68 p'),d.quote?d.attribution:'');
 }
 root.querySelectorAll('.framer-gshigw img').forEach(img=>{
  const src=d.logo?.path||'/assets/images/HVAlogo-header.png';
  if(img.getAttribute('src')!==src)img.setAttribute('src',src);
  if(img.hasAttribute('srcset'))img.removeAttribute('srcset');
  if(img.hasAttribute('sizes'))img.removeAttribute('sizes');
  if(img.getAttribute('alt')!=='')img.alt='';
  if(img.style.objectFit!=='contain')img.style.objectFit='contain';
 });
 if(d.slug==='top-tier-crm-transformation-program-real-estate-operations') {
  applyImmoworldStack();
 } else if(d.slug==='tarik-rami-immobilier') {
  updateTarikTechnologyStack(root);
 } else {
  for(const stack of root.querySelectorAll('.framer-relgq9')){
   updateCaseStackList(stack,d,'.framer-16f49ua p');
  }
 }
}

function updateTarikTechnologyStack(root) {
 const artworkByName={
  'Next.js':techArtwork.nextdotjs, Render:'<img src="/assets/images/render-mark.svg" width="32" height="32" alt="">',
  PostgreSQL:techArtwork.postgresql, React:techArtwork.react, Docker:techArtwork.docker,
  Cloudflare:'<img src="/assets/images/cloudflare-mark.svg" width="32" height="32" alt="">'
 };
 const technologies=PUBLISHED_CASES.find(project=>project.slug==='tarik-rami-immobilier').technologyStack.map(name=>[name,artworkByName[name]]);
 root.querySelectorAll('.framer-relgq9 .framer-1vn35ud').forEach(row=>{
  const tiles=row.querySelectorAll('.framer-W7sX2');
  tiles.forEach((tile,index)=>{
   const technology=technologies[index];
   if(!technology)return;
   const [name,artwork]=technology;
   const label=tile.querySelector('.framer-1p9w6qm p');
   if(label&&label.textContent!==name)label.textContent=name;
   tile.querySelectorAll('.framer-jn6w58,.framer-15iev4s,.framer-ydhg8v').forEach(icon=>{
    if(icon.dataset.hvaTechnology===name&&icon.firstElementChild)return;
    icon.dataset.hvaTechnology=name;
    icon.setAttribute('aria-hidden','true');
    icon.style.setProperty('mask','none','important');
    icon.style.setProperty('-webkit-mask','none','important');
    icon.style.setProperty('background','transparent','important');
    icon.style.display='grid';
    icon.style.placeItems='center';
    icon.innerHTML=artwork;
    const mark=icon.firstElementChild;
    mark.style.width='min(24px, 100%)';
    mark.style.height='auto';
    mark.style.aspectRatio='1';
   });
  });
 });
}

const caseNavigationObservers=new WeakMap();
function updateCaseNavigation(root, previous, next) {
 ['Previous','Next'].forEach((direction,index)=>{
  const project=[previous,next][index];
  const selector=index===0?'.framer-1rwb3zg-container':'.framer-1uuejab-container';
  root.querySelectorAll('.framer-1ja2m2o '+selector).forEach(slot=>{
   const section=slot.closest('.framer-1ja2m2o');
   const card=slot.querySelector('a.framer-1x173hh');
   if(!card)return;
   const url='/cases/'+project.slug+'.html';
   const title=project.client||project.title;
   const directionLabel=direction+' case';
   const refresh=()=>{
    const current=slot.querySelector('a.framer-1x173hh');
    if(!current)return;
    if(!current.querySelector('.framer-q53743')){
     // Some exported variants omit the inner previous card. Reuse the same Framer markup.
     const template=section.querySelector('a.framer-1x173hh:has(.framer-q53743)');
     if(template)current.replaceChildren(...[...template.children].map(node=>node.cloneNode(true)));
    }
    if(current.getAttribute('href')!==url)current.setAttribute('href',url);
    const accessibleLabel=directionLabel+': '+title;
    if(current.getAttribute('aria-label')!==accessibleLabel)current.setAttribute('aria-label',accessibleLabel);
    const label=current.querySelector('.framer-1kh04rz p');
    if(label&&label.textContent!==directionLabel)label.textContent=directionLabel;
    const name=current.querySelector('.framer-18n9l68 p');
    if(name&&name.textContent!==title)name.textContent=title;
    const image=current.querySelector('img');
    if(!image)return;
    if(image.hasAttribute('srcset'))image.removeAttribute('srcset');
    if(image.hasAttribute('sizes'))image.removeAttribute('sizes');
    if(image.getAttribute('src')!==project.hero.path)image.setAttribute('src',project.hero.path);
    if(image.alt!==project.hero.alt)image.alt=project.hero.alt;
   };
   const existing=caseNavigationObservers.get(slot);
   if(existing?.url===url){existing.refresh();return;}
   existing?.observer.disconnect();
   refresh();
   const observer=new MutationObserver(refresh);
   observer.observe(slot,{
    subtree:true,childList:true,characterData:true,attributes:true,
    attributeFilter:['href','src','srcset','sizes','alt','aria-label']
   });
   caseNavigationObservers.set(slot,{url,observer,refresh});
  });
 });
}

// Reuse the Framer rows and preview panel, including their hover motion.
function updateRelatedCases(root, projects, section=root.querySelector('section.framer-1cqxolh'), rowSelector='a.framer-1by4a2s') {
 if(!section)return;
 const rows=[...section.querySelectorAll(rowSelector)];
 const projectUrl=project=>'/cases/'+project.slug+'.html';
 const setText=(node,value)=>{if(node&&node.textContent!==value)node.textContent=value;};
 rows.forEach((row,index)=>{
  const project=projects[index];
  if(!project){row.hidden=true;return;}
  const url=projectUrl(project);
  if(row.getAttribute('href')!==url)row.setAttribute('href',url);
  row.removeAttribute('data-framer-page-link-current');
  row.querySelectorAll('.framer-12qoxwc p').forEach(title=>setText(title,project.title.replace(/&amp;/g,'&')));
  row.querySelectorAll('.framer-10rca0z p').forEach(year=>setText(year,String(project.year||'2026')));
 });
 const showPreview=()=>{
  const index=Number(section.dataset.hvaRelatedIndex||0);
  const project=projects[index]||projects[0];
  section.querySelectorAll('a.framer-ktw68i').forEach(preview=>{
   const url=projectUrl(project);
   if(preview.getAttribute('href')!==url)preview.setAttribute('href',url);
   preview.removeAttribute('data-framer-page-link-current');
   const image=preview.querySelector('img');
   if(image&&image.getAttribute('src')!==project.hero.path){
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
    image.src=project.hero.path;
    image.alt=project.hero.alt;
    image.width=project.hero.width;
    image.height=project.hero.height;
   }
   const logo=preview.querySelector('.framer-ky8gmo');
   if(logo&&logo.dataset.hvaRelatedLogo!==project.slug){
    logo.dataset.hvaRelatedLogo=project.slug;
    const mark=project.logo;
    logo.dataset.hvaLogoSurface=mark?(project.client==='ImmoWorld'?'dark':'light'):'none';
    logo.dataset.hvaLogoShape=mark&&mark.width/mark.height<1.5?'square':'wide';
    logo.style.setProperty('--hva-preview-logo',mark?'url("'+mark.path+'")':'none');
   }
   setText(preview.querySelector('.framer-1wucx9u p'),project.summary);
  });
 };
 if(!section.hasAttribute('data-hva-related-ready')){
  section.setAttribute('data-hva-related-ready','');
  const select=event=>{
   const row=event.target.closest?.(rowSelector);
   if(!row)return;
   const selected=[...section.querySelectorAll(rowSelector)].indexOf(row);
   if(selected<0||selected>=projects.length)return;
   section.dataset.hvaRelatedIndex=String(selected);
   showPreview();
  };
  section.addEventListener('click',event=>{
   const row=event.target.closest?.('a.framer-lux5qc, a.framer-1by4a2s, .framer-AQmVP');
   if(!row||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const candidates=[...section.querySelectorAll('.framer-AQmVP')];
   const liveRows=[...section.querySelectorAll(rowSelector)];
   const index=liveRows.indexOf(row.closest(rowSelector));
   const project=projects[index>=0?index:candidates.indexOf(row)];
   if(!project)return;
   event.preventDefault();
   event.stopImmediatePropagation();
   location.assign(projectUrl(project));
  },true);
  section.addEventListener('pointerover',select);
  section.addEventListener('focusin',select);
 }
 showPreview();
}

function updateCaseBooking(root) {
 const booking=root.querySelector('section.framer-1vbaxy8');
 if(!booking)return;
 booking.querySelectorAll('.framer-ngodqz').forEach(badge=>badge.remove());
 const photo=booking.querySelector('.framer-1co5uji-container img');
 if(photo&&photo.getAttribute('src')!=='/assets/images/hva-case-booking.webp'){
  photo.removeAttribute('srcset');
  photo.src='/assets/images/hva-case-booking.webp';
  photo.alt='';
 }
 const copy=[
  [/^40\+ clients$/i,'Project discovery'],
  [/^4\.9\s*\/\s*5$/,''],
  [/^1\.5k reviews on Clutch$/i,'Software, integrations and automation'],
  [/^OUR PRINCIPLES$/i,'PLAN YOUR PROJECT'],
  [/^We.ll review your workflows/i,'Tell us about the workflow you want to improve. We’ll help you decide what to build and where to start.'],
  [/^No preparation needed/i,'Bring a challenge or an idea. We’ll talk through what your team needs, what’s feasible, and the next step.'],
  [/^We design AI systems that improve real work/i,'We build software around the way your team works.']
 ];
 booking.querySelectorAll('p,h2,h3').forEach(node=>{
  const text=node.textContent.replace(/\s+/g,' ').trim();
  const replacement=copy.find(([pattern])=>pattern.test(text));
  if(replacement&&node.textContent!==replacement[1])node.textContent=replacement[1];
  if(node.textContent==='We build software around the way your team works.')node.classList.add('hva-booking-photo-caption');
 });
}
