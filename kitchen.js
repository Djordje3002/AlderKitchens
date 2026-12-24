/* A dollhouse kitchen, in metres. X runs along the range, Z points towards the stools. */
function buildKitchen(stage,reduced) {
  const T=THREE;
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-4,4,3,-3,.1,60);
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  stage.append(renderer.domElement);
  const sun=new T.DirectionalLight(0xffecd2,2.36);
  sun.position.set(4,8,5);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.2,far:24});
  sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.014;sun.shadow.bias=-.0003;
  const fill=new T.DirectionalLight(0xffe6be,1.1);fill.position.set(-5,3,-3);
  scene.add(sun,fill,new T.HemisphereLight(0xfff5e9,0xf3cdb0,1.69));
  const group=(parent=scene)=>{const g=new T.Group();parent.add(g);return g};
  const base=group(),wall=group(),side=group(),island=group(),seats=group(island),prep=group(island),store=group(island),pantry=group();
  const oak=0xaf6a3e, dark=0x58331e, pale=0xfbedce, stone=0xfff4df, brass=0xd29a47, ink=0x241e1b;
  const materials=new Map(),cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,14,10);
  function material(c){
    if(c.isMaterial)return c;
    if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.8}));
    return materials.get(c);
  }
  const timber=new T.MeshStandardMaterial({color:oak});
  function mesh(g,geo,c,x,y,z,w,h,d){
    const m=new T.Mesh(geo,material(c));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);
    m.receiveShadow=true;m.castShadow=true;return m;
  }
  const box=(g,c,x,y,z,w,h,d)=>mesh(g,cube,c,x,y,z,w,h,d);
  const ball=(g,c,x,y,z,w,h=w,d=w)=>mesh(g,orb,c,x,y,z,w,h,d);
  const tubes=new Map();
  function pot(g,c,x,y,z,r,h,taper=1){
    if(!tubes.has(taper))tubes.set(taper,new T.CylinderGeometry(1,taper,1,20));
    return mesh(g,tubes.get(taper),c,x,y,z,r,h,r);
  }
  function leaf(g,x,y,z,n,s){
    pot(g,0xb46337,x,y+.22*s,z,.28*s,.46*s,.73);
    pot(g,dark,x,y+.45*s,z,.25*s,.03*s);
    for(let j=0;j<n;j++){
      const a=2.4*j,b=(.3+.6*(j%4)/3),l=(.75+(j%5)*.16)*s;
      const stem=group(g);stem.position.set(x,y+.44*s,z);stem.rotation.order='YXZ';stem.rotation.y=a;stem.rotation.x=b;
      pot(stem,0x47602a,0,l*.36,0,.011*s,l*.72);
      ball(stem,[0x667d38,0x42592d,0x88954b][j%3],0,l*.82,0,s*.095,l*.27,s*.042).rotation.x=.26;
    }
  }
  function jars(g,x,y,z,s=1){
    for(let j=0;j<3;j++){
      const h=(.28-.05*j)*s;
      pot(g,[0xf7dfb9,0x924e2f,0xddae78][j],x+j*.22*s,y+h/2,z,.091*s,h,.87);
      pot(g,dark,x+j*.22*s,y+h,z,.089*s,.025*s);
    }
  }
  function drawers(g,x,z,w,n=3){
    for(let j=0;j<n;j++){
      const y=.09+.79*(j+.5)/n;
      box(g,timber,x,y,z,w-.018,.79/n-.014,.04);
      box(g,brass,x,y+.19/n,z+.04,.24,.021,.044);
    }
  }
  // Plank floor, cutaway walls and a tall framed window.
  box(base,0xb58959,0,-.11,0,5.96,.2,4.68);
  for(let i=0;i<22;i++)box(base,[0xdbab76,0xd9a570,0xd5a068,0xe2b581][i%4],0,-.014,-2.2+i*.21,5.9,.04,.206);
  box(wall,pale,0,1.36,-2.26,5.9,2.72,.11);
  box(side,pale,-2.89,.54,0,.12,1.08,4.6);
  box(side,pale,-2.89,2.52,0,.12,.4,4.6);
  for(const z of [-1.94,1.94])box(side,pale,-2.89,1.7,z,.12,1.28,.72);
  box(side,0xc2dce0,-2.89,1.7,0,.035,1.24,3.17);
  for(const z of [-1.58,-.53,.53,1.58])box(side,ink,-2.85,1.7,z,.13,1.3,.065);
  for(const y of [1.08,1.88,2.32])box(side,ink,-2.85,y,0,.13,.06,3.21);
  // Rear and return benches.
  box(base,dark,-.59,.45,-1.86,4.47,.88,.66);
  box(base,stone,-.59,.92,-1.86,4.55,.075,.74);
  for(let j=0;j<6;j++)drawers(base,-2.45+j*.74,-1.518,.74,j%2?3:2);
  box(base,timber,-2.5,.45,-.25,.64,.88,2.6);
  box(base,stone,-2.5,.92,-.25,.72,.075,2.66);
  for(let i=0;i<4;i++){
    box(base,timber,-2.17,.48,-1.19+.64*i,.03,.79,.62);
    box(base,brass,-2.14,.77,-1.19+.64*i,.045,.025,.21);
  }
  box(base,0x796a58,-2.48,.967,-.12,.49,.025,.85);
  box(base,0x4e443a,-2.48,.98,-.12,.4,.015,.75);
  pot(base,brass,-2.7,1.16,-.12,.026,.38);box(base,brass,-2.59,1.35,-.12,.27,.052,.052);
  box(base,ink,-.46,.97,-1.87,1.09,.035,.54);
  for(const x of [-.8,-.45,-.1])for(const z of [-2,-1.74])pot(base,0x4a4039,x,1,z,.097,.034);
  box(wall,stone,-.46,2.21,-1.94,1.14,.94,.52);
  box(wall,oak,-.46,1.76,-1.94,1.17,.08,.55);
  for(const x of [-1.94,.87])for(const y of [1.54,2.02]){
    box(wall,oak,x,y,-2.03,1.26,.055,.33);
    jars(wall,x-.5,y+.025,-2.02,.93);
    if(y>2)leaf(wall,x+.35,y+.03,-2,8,.32);
    else for(let j=0;j<4;j++)pot(wall,stone,x+.29,y+.055+j*.045,-2.01,.17,.06,.74);
  }
  jars(base,.42,.964,-1.96,1.15);leaf(base,-2, .963,-1.9,11,.43);
  box(base,timber,2.22,1.33,-1.84,1.31,2.66,.74);
  for(let j=0;j<2;j++){
    const x=1.914+.62*j;
    box(base,timber,x,1.34,-1.45,.6,2.59,.045);
    box(base,brass,x+(j?-.23:.23),1.32,-1.4,.03,.44,.05);
  }
  for(const y of [1.09,1.74]){
    box(base,ink,1.92,y,-1.396,.69,.615,.08);
    box(base,0x44342c,1.92,y-.045,-1.35,.58,.38,.02);
    box(base,0xc5ae90,1.92,y+.16,-1.325,.56,.034,.04);
    for(const x of [1.69,2.14])ball(base,brass,x,y+.241,-1.344,.032);
  }
  leaf(base,-2.36,0,1.68,20,1.1);
  // Island, upholstered stools, prep extension and open shelf option.
  island.position.set(.16,0,.65);
  box(island,timber,0,.46,-.1,2.78,.91,.79);
  box(island,stone,0,.95,0,2.95,.095,1.08);
  for(let j=0;j<54;j++)box(island,timber,-1.35+j*.051,.47,.303,.032,.85,.024);
  leaf(island,-1.09,1,-.18,10,.37);
  pot(island,0xc08048,.93,1.065,.06,.24,.13,.58);
  for(let j=0;j<6;j++)ball(island,j%2?0xe79c19:0xffcb2c,.93+Math.sin(j*2.3)*.12,1.15+(j%3)*.035,.06+Math.cos(j*2.3)*.1,.084);
  for(const x of [-.92,0,.92]){
    for(const dx of [-.153,.153])for(const dz of [-.14,.14]){
      const leg=pot(seats,dark,x+dx,.33,.67+dz,.03,.66,1.22);
      leg.rotation.z=dx*.35;leg.rotation.x=-dz*.38;
    }
    pot(seats,dark,x,.665,.67,.242,.065);
    pot(seats,0xeac693,x,.716,.67,.235,.06);
    for(const dx of [-.15,.15])pot(seats,dark,x+dx,.81,.85,.025,.24);
    box(seats,0xaa653c,x,.935,.85,.45,.14,.06);
    box(seats,dark,x,.24,.51,.39,.033,.034);
  }
  box(prep,timber,0,.47,.51,2.77,.9,.48);
  box(prep,stone,0,.95,.72,2.95,.095,.39);
  for(const x of [-.92,0,.92])drawers(prep,x,.76,.91);
  box(prep,oak,.25,1.015,.38,.87,.043,.58);
  for(let i=0;i<3;i++)ball(prep,0x9b2916,.15+i*.15,1.1,.38,.077);
  box(store,timber,0,.07,.51,2.78,.1,.47);
  box(store,timber,0,.49,.51,2.78,.06,.47);
  for(const x of [-1.35,-.44,.44,1.35])box(store,timber,x,.49,.51,.058,.84,.47);
  for(const y of [.125,.52])for(const x of [-.9,0,.9])jars(store,x-.25,y,.58,1.18);
  box(pantry,timber,2.55,1.29,-.3,.64,2.58,2.14);
  for(let j=0;j<5;j++){
    const y=.1+j*.495;
    box(pantry,oak,2.09,y,-.3,.37,.065,2.14);
    for(let k=0;k<7;k++)pot(pantry,k%2?stone:0xbf8952,2.12,y+.18,-1.16+k*.28,.115,.29,.84);
  }
  for(const z of [-1.35,.75])box(pantry,timber,2.08,1.3,z,.38,2.6,.07);

  let target=.41,angle=1.63,layout=0,width=1,inView=false,raf=0,last=0;
  let opening=0,drag=null,dirty=true;
  const pieces=[seats,prep,store,pantry];
  const clamp=n=>Math.min(1,Math.max(0,n));
  function draw(now){
    raf=0;
    if(!inView)return;
    const dt=Math.min((now-last)/1000,.05);last=now;
    const speed=reduced.matches?1:1-Math.exp(-dt*6);
    const step=(a,b)=>Math.abs(a-b)<.001?b:a+(b-a)*speed;
    angle=step(angle,target);
    opening=step(opening,1);
    camera.position.set(Math.sin(angle)*11,6.6,Math.cos(angle)*11);
    camera.lookAt(0,1.03,0);
    const rear=clamp((Math.cos(angle)+.14)*4)*opening;
    const left=clamp((Math.sin(angle)+.34)*4)*opening;
    if(wall.scale.y!==rear||side.scale.y!==left)dirty=true;
    wall.scale.y=rear;side.scale.y=left;wall.visible=rear>.02;side.visible=left>.02;
    island.scale.x=step(island.scale.x,width);
    let moving=angle!==target||opening!==1||island.scale.x!==width;
    pieces.forEach((part,i)=>{
      const dest=Math.min(i,2)===layout?1:0;
      const next=step(part.scale.y,dest);
      if(next!==part.scale.y)dirty=true;
      part.scale.y=next;part.visible=next>.015;
      moving ||= next!==dest;
    });
    if(dirty||island.scale.x!==width)renderer.shadowMap.needsUpdate=true;
    dirty=false;
    renderer.render(scene,camera);
    if(moving)wake();
  }
  function wake(){if(!raf&&inView)raf=requestAnimationFrame(draw)}
  function resize(){
    const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
    renderer.setSize(w,h,false);
    const half=Math.max(2.96,4.01*h/w);
    Object.assign(camera,{left:-half*w/h,right:half*w/h,top:half,bottom:-half});
    camera.updateProjectionMatrix();wake();
  }
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView){resize();wake()}}).observe(stage);
  function turn(dir){target=dir?target+dir*Math.PI/3:.41;wake()}
  stage.onpointerdown=e=>{drag={x:e.clientX,angle};stage.setPointerCapture(e.pointerId)};
  stage.onpointermove=e=>{if(drag){target=drag.angle-(e.clientX-drag.x)*.014;wake()}};
  stage.onlostpointercapture=()=>drag=null;
  stage.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}};
  return {resize,turn,change(i,size){
    layout=i;width=[.77,1,1.18][size];
    target=[.41,-.22,-.04][layout];dirty=true;wake();
  },finish(i){timber.color.setHex([oak,0x798367,0x67422d][i]);wake()}};
}
