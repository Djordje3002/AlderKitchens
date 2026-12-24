const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const ease = 'cubic-bezier(.22,.76,.2,1)';
const svg = id => '<svg><use href="#'+id+'"/></svg>';
const arrow = '<svg class="ne"><use href="#arrow"/></svg>';
const animateIn = el => {
  if (!reduced.matches) el.animate([{opacity:0,transform:'translateY(14px)'},{}],{duration:480,easing:ease});
};

// Measure the final three masks so the full-screen photo can land on the same pixels.
const intro = $('#intro');
let running = false,entrances=[];
function stopIntro() {
  if (!running) return;
  running = false;
  intro.classList.remove('active');
  intro.getAnimations({subtree:true}).forEach(a=>a.cancel());
  intro.querySelectorAll('.shutter').forEach(el=>el.remove());
  entrances.forEach(anim=>anim.cancel());entrances=[];
}
function playIntro() {
  if (reduced.matches || running) return;
  const w=innerWidth,h=innerHeight;
  running=true;
  intro.classList.add('active');
  const target=$('#panorama').getBoundingClientRect();
  const opts={duration:2450,fill:'both',easing:'linear'};
  const start=['12% 72% 12% 3%','11% 33% 11% 33%','12% 3% 12% 72%'];
  $$('#panorama button').forEach((panel,i)=>{
    const frame=document.createElement('div');
    frame.className='shutter';
    intro.append(frame);
    const mask=getComputedStyle(panel).getPropertyValue('--crop').trim().split(' ').map(parseFloat);
    const [t,r,b=t,l=r]=mask;
    const end=[target.top+t*target.height/100,w-target.right+r*target.width/100,h-target.bottom+b*target.height/100,target.left+l*target.width/100];
    const clipPath='inset('+end.join('px ')+'px round '+getComputedStyle(panel).getPropertyValue('--round').trim()+')';
    const split=['0 69.5% 0 0','0 30.4% 0 30.4%','0 0 0 69.5%'];
    const scale=Math.max(w/2.586,h);
    const bg={backgroundSize:scale*2.586+'px '+scale+'px',backgroundPosition:(w-scale*2.586)/2+'px '+(h-scale)/2+'px',filter:'brightness(.64)'};
    const img=panel.querySelector('img');
    const destWidth=getComputedStyle(img).objectFit==='cover'?Math.max(target.width,2.586*target.height):target.width;
    const focus=parseFloat(getComputedStyle(panel).getPropertyValue('--focus'))||50;
    const dest={backgroundSize:destWidth+'px '+target.height+'px',backgroundPosition:target.left+(target.width-destWidth)*focus/100+'px '+target.top+'px',filter:'brightness(1)'};
    frame.animate([
      {offset:0,...bg,clipPath:'inset(50% '+[85,50,15][i]+'% 50% '+[15,50,85][i]+'% round 8vw)'},
      {offset:.13+Math.abs(i-1)*.035,...bg,clipPath:'inset(50% '+[85,50,15][i]+'% 50% '+[15,50,85][i]+'% round 8vw)',easing:ease},
      {offset:.37,...bg,clipPath:'inset('+start[i]+' round 7vw)',easing:ease},
      {offset:.45,...bg,clipPath:'inset('+start[i]+' round 7vw)',easing:ease},
      {offset:.63,...bg,clipPath:'inset('+split[i]+' round 0px)',easing:ease},
      {offset:.71,...bg,filter:'brightness(1)',clipPath:'inset('+split[i]+' round 0px)',easing:ease},
      {offset:1,...dest,clipPath}
    ],opts);
  });
  intro.querySelector('.brand').animate([{opacity:0,transform:'translateY(18px)'},{offset:.17,opacity:1,transform:'none'},{offset:.5,opacity:1,transform:'none'},{offset:.69,opacity:0,transform:'scale(1.08)'},{opacity:0}],opts);
  intro.animate([{backgroundColor:'#28150f'},{offset:.60,backgroundColor:'#28150f'},{offset:.68,backgroundColor:'transparent'},{backgroundColor:'transparent'}],opts);
  intro.animate([{opacity:1},{offset:.97,opacity:1},{opacity:0}],opts).onfinish=()=>{entrances=[];stopIntro()};
  entrances=$$('.hero>*:not(#panorama), header, #panorama span').map((el,i)=>el.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:520,delay:1850+i*65,easing:ease,fill:'backwards'}));
}
intro.onclick=stopIntro;
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')stopIntro()});
addEventListener('scroll',()=>{if(scrollY>8)stopIntro();$('header').classList.toggle('scrolled',scrollY>20)},{passive:true});
$('#replay').onclick=()=>{window.scrollTo({top:0,behavior:'instant'});playIntro()};
if(!location.hash && scrollY<5)playIntro();
if(reduced.matches)$('#replay').style.display='none';

const menu=$('#menu');
function toggleMenu(open){menu.setAttribute('aria-expanded',open);$('#nav').classList.toggle('open',open)}
menu.onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
const reveal = new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){target.classList.remove('waiting');reveal.unobserve(target)}
}),{rootMargin:'0px 0px -5%'});
if(!reduced.matches)$$('[data-reveal]').forEach(el=>{el.classList.add('waiting');reveal.observe(el)});
const highlight = new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  const link=$('nav a[href="#'+target.id+'"]');if(link)link.classList.toggle('active',isIntersecting)
}),{rootMargin:'-20% 0px -51%'});
$$('section').forEach(el=>highlight.observe(el));

const services=[
 ['Kitchen renovations','perth','We plan the layout with you, build your kitchen in our workshop and fit it in your home.','A measured plan, material samples, made-to-fit joinery, benchtops and installation.'],
 ['Custom cabinetry','coffee','We make cabinetry for the way you use your space, down to the drawer dividers.','A storage plan, door and handle samples, fitted drawers, adjustable shelves and hardware.'],
 ['Walk-in pantries','pantry','We find a home for the appliances, jars and groceries that crowd your benchtop.','A shelf layout, appliance bays, task lighting plan, work surfaces and custom storage.']
];
const projects=[
 ['Claremont','The family island','perth','The island faces the garden so the cook can see the kids outside. A soft curve keeps the path to the back door clear.','The three stools are the busiest seats in the house. We sit here for breakfast, homework and everything in between.','Mia'],
 ['Cottesloe','The coffee cupboard','coffee','Oak shelves and a concealed power point turn a shallow stretch of cabinetry into a breakfast station. The doors fold away while the coffee is brewing.','We used to move the coffee machine every time we cooked. Now everything has a place and we have our bench back.','Liam'],
 ['Kalamunda','The garden pantry','pantry','Open shelves put everyday ingredients in reach. The work surface runs to the window, leaving a sunny spot for herbs and a clear bench for baking.','We can see what we have at a glance, and there’s finally room to roll out a batch of pastry.','Clare'],
 ['Claremont','The curved benchtop','stone','A rounded travertine edge follows the grain of the fluted oak. The overhang leaves room to sit without taking space from the drawers.','The soft edge makes it so easy to move between the kitchen and the table, even when everyone is home.','Mia']
];
const faqs=[
 ['How much does a kitchen renovation cost?','The footprint, cabinetry, appliances and any plumbing changes shape the quote. Choose a budget in the planner to include it in your project brief.'],
 ['How long will my kitchen take?','The schedule depends on design sign-off, material availability and site work. Ask for separate dates for cabinet production and installation before you plan around the disruption.'],
 ['Can I keep my existing layout?','Yes. We can work around existing water and power points and reconfigure the storage, doors and benchtops.'],
 ['Do you make custom cabinetry on its own?','Yes. Choose custom cabinetry in the planner to start with a pantry, coffee cupboard or fitted storage.'],
 ['What should I bring to a site visit?','A rough floor plan, photos and a list of appliances are useful. Bring your saved kitchen brief too.']
];
const details=([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>';
$('#questions').innerHTML=faqs.map(details).join('');
const switchTo=(id,index)=>$$(id+' button').forEach((el,i)=>el.setAttribute('aria-pressed',i===index));
let service=0;
function selectService(i){
  service=i;switchTo('#servicesList',i);
  $('#serviceText').textContent=services[i][2];animateIn($('#serviceText'));
  const photo=$('.desk figure+figure img');
  photo.src=services[i][1]+'.webp';photo.alt=services[i][0];animateIn(photo);
  $('.desk figure+figure figcaption').innerHTML=['The finished kitchen','The coffee cupboard','The walk-in pantry'][i]+' <span>↗</span>';
}
selectService(0);
$$('#servicesList button').forEach((btn,i)=>btn.onclick=()=>selectService(i));
$('#included').onclick=()=>info('Our services',services[service][0],services[service][1],services[service][2],['What’s included?',services[service][3]],service);
$$('[data-service]').forEach(btn=>btn.onclick=()=>{selectService(+btn.dataset.service);$('#services').scrollIntoView()});

let active=1, startX;
const gallery=$('#gallery');
projects.forEach(([place,title,file],i)=>{
  gallery.insertAdjacentHTML('beforeend','<button class="card"><img loading="lazy" src="'+file+'.webp" alt=""><span class="project-title"><small>'+place+' · WA</small>'+title+'</span><i class="round"></i></button>');
  $('#dots').insertAdjacentHTML('beforeend','<button aria-label="Show '+title+'"></button>');
});
function slide(to){
  active=(to+projects.length)%projects.length;
  $$('.card').forEach((el,i)=>{
    const pos=(i-active+5)%4-1;
    el.style.setProperty('--pos',pos);
    el.style.opacity=pos===2?0:1;
    el.style.visibility=pos===2?'hidden':'visible';
    el.className='card'+(pos?' side':'')+(pos===1?' next':'');
    el.querySelector('.round').textContent=pos<0?'←':pos?'→':'↗';
    el.setAttribute('aria-label',(pos?'Show ':'Open ')+projects[i][1]);
    el.onclick=()=>pos?slide(i):project(i);
  });
  switchTo('#dots',active);
  const [area,,,,review,name]=projects[active];
  $('#reviews').innerHTML='<small><b class="google">G</b><span class="stars">★★★★★</span>'+name+' · '+area+'</small><blockquote>“'+review+'”</blockquote>';
  animateIn($('#reviews'));
}
slide(1);
$$('#dots button').forEach((b,i)=>b.onclick=()=>slide(i));
gallery.onkeydown=e=>{if(e.key==='ArrowLeft')slide(active-1);if(e.key==='ArrowRight')slide(active+1)};
gallery.onpointerdown=e=>{startX=e.clientX};
gallery.onpointercancel=()=>startX=null;
gallery.onpointerup=e=>{
  if(startX!=null&&Math.abs(e.clientX-startX)>35){
    slide(active+(e.clientX<startX?1:-1));
    gallery.addEventListener('click',e=>e.stopPropagation(),{capture:true,once:true,signal:AbortSignal.timeout(240)});
  }
  startX=null;
};
function project(i,area=false){
  const [place,title,img,copy]=projects[i],s=i===3?0:i;
  info(area?'Perth service areas':place+' · Western Australia',area?services[s][0]+' in '+place:title,img,copy,faqs[s===1?3:s===2?4:0],s);
}
projects.slice(0,3).forEach(([place,,img],i)=>{
  $('#places').insertAdjacentHTML('beforeend','<button data-area="'+i+'"><img loading="lazy" alt="" src="'+img+'.webp"><span>'+place+'<small>'+services[i][0]+'</small></span></button>');
  $('#map').insertAdjacentHTML('beforeend','<button data-area="'+i+'">'+place+'</button>');
});
$$('[data-area]').forEach(btn=>{
  const i=+btn.dataset.area;
  btn.onclick=()=>project(i,true);
  btn.onmouseenter=()=>$$('#map button')[i].classList.add('active');
  btn.onmouseleave=()=>$$('#map button')[i].classList.remove('active');
});
const detail=$('#info'),brief=$('#brief'),model=$('#model');
function info(tag,title,img,copy,question,s){
  $('#info img').src=img+'.webp';
  $('#info article').innerHTML='<div class="kicker">'+tag+'</div><h2>'+title+'</h2><p>'+copy+'</p>'+details(question)+'<button class="pill primary">Request a site visit '+arrow+'</button>';
  $('#info article button').onclick=()=>{detail.close();openPlan(s)};
  detail.showModal();detail.scrollTop=0;
}
$$('dialog').forEach(el=>{
  el.querySelector('.close').onclick=()=>el.close();
  el.onclick=e=>{if(e.target===el){
    const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close();
  }};
});

// One scene moves between the page and the dialog, retaining its camera and layout.
let kitchen,mode=0,loadScene;
function loadModel(){
  if(loadScene)return loadScene;
  loadScene=new Promise(resolve=>{
    const script=document.createElement('script');
    script.src='three.min.js';script.onload=resolve;script.onerror=resolve;document.head.append(script);
  }).then(()=>{
    try{kitchen=buildKitchen($('.stage'),reduced);kitchen.change(mode,1)}
    catch(err){
      console.warn('3D preview unavailable',err);
      $('.stage').innerHTML='<img src="'+['perth','stone','coffee'][mode]+'.webp" alt="Kitchen layout inspiration">';
      $('.rotate').textContent='Photo preview · 3D requires WebGL 2';
    }
  });
  return loadScene;
}
const lazy=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){lazy.disconnect();loadModel()}},{rootMargin:'550px'});
lazy.observe($('#planner'));
function changeMode(i,size=1){
  mode=i;switchTo('#modes',i);kitchen?.change(i,size);
  if($('.stage img'))$('.stage img').src=['perth','stone','coffee'][mode]+'.webp';
}
$$('#modes button').forEach((b,i)=>b.onclick=()=>changeMode(i));
$$('[data-turn]').forEach(b=>b.onclick=()=>kitchen?.turn(+b.dataset.turn));
$('#reset').onclick=()=>kitchen?.turn(0);
const questions=[
 ['What are you planning?',services.map(s=>s[0]),['perth','coffee','pantry']],
 ['How big is your kitchen?',['Compact kitchen','Family kitchen','Large kitchen'],['coffee','perth','pantry']],
 ['What matters most to you?',['Island seating','More prep space','Extra storage'],['perth','stone','coffee']],
 ['Which finish do you prefer?',['Natural oak','Soft sage','Dark walnut'],['perth','coffee','stone']],
 ['What’s your budget?',['Under $25,000','$25,000 to $40,000','$40,000 to $60,000','$60,000 to $80,000','$80,000 or more']],
 ['When would you like to start?',['As soon as possible','In 1–3 months','In 3–6 months','Just exploring']],
 ['Who will make the final decision?',['Just me','My partner and I','I’m deciding with someone else','I’m asking for the owner']]
];
let answers=[],step=0,contact={};
function openPlan(preselect){
  answers=[];step=0;contact={};
  answers[2]=mode;
  if(preselect!==undefined){answers[0]=preselect;step=1}
  $('#brief .dock').append(model);brief.showModal();renderStep();
  loadModel().then(()=>{kitchen?.resize();kitchen?.finish(0);changeMode(mode);kitchen?.turn(0)});
}
brief.onclose=()=>{$('#planner .dock').append(model);kitchen?.resize()};
$$('[data-plan]').forEach(btn=>btn.onclick=()=>openPlan(btn.closest('#work')?(active===3?0:active):undefined));
$('#back').onclick=()=>{if(step>0){step--;renderStep()}};
function renderStep(){
  const panel=$('#brief article');
  $('#back').hidden=!step;
  if(step<questions.length){
    const [title,options,imgs]=questions[step];
    panel.innerHTML='<h2>'+title+'</h2>'+options.map((opt,i)=>'<button class="choice '+(answers[step]===i?'selected':'')+'">'+(imgs?'<img alt="" src="'+imgs[i]+'.webp">':'')+opt+'</button>').join('')+'<small>Step '+(step+1)+' of 8 · Your details stay on this device.</small>';
    $$('.choice').forEach((btn,i)=>btn.onclick=()=>{
      answers[step]=i;
      if(step===0){answers[2]=i===0?mode:2;changeMode(answers[2])}
      if(step===1||step===2)changeMode(answers[2],answers[1]);
      if(step===3)kitchen?.finish(i);
      step++;renderStep();
    });
  }else{
    panel.innerHTML='<h2>How can we reach you?</h2><form><label>Name<input required name="name" autocomplete="name"></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label><label>Email<input type="email" autocomplete="email" name="email" required></label><label>Anything else you’d like us to know? (optional)<textarea name="notes" rows="2"></textarea></label><button class="pill primary">Save my site visit brief ↓</button><small>Demo only. This downloads your brief without sending a booking.</small></form>';
    const form=panel.querySelector('form');
    for(let key in contact)form.elements.namedItem(key).value=contact[key];
    form.oninput=()=>contact=Object.fromEntries(new FormData(form));
    form.onsubmit=e=>{
      e.preventDefault();
      const lines=questions.map(([q,options],i)=>q+'\n'+options[answers[i]]);
      const content=['ALDER KITCHENS — SITE VISIT BRIEF',...lines,...Array.from(new FormData(form),([name,value])=>name.toUpperCase()+'\n'+value)].join('\n\n');
      const url=URL.createObjectURL(new Blob([content],{type:'text/plain'}));
      const a=document.createElement('a');a.href=url;a.download='Alder-Kitchen-Brief.txt';a.click();
      setTimeout(()=>URL.revokeObjectURL(url),3000);
      panel.innerHTML='<h2>Your kitchen brief is ready.</h2><p>Keep the file for your design consultation. No appointment has been booked.</p><button class="pill primary">Done</button>';
      panel.querySelector('button').onclick=()=>brief.close();
      step++;animateIn(panel);
    };
  }
  brief.scrollTop=0;animateIn(panel);
  panel.querySelector('button,input')?.focus({preventScroll:true});
}
