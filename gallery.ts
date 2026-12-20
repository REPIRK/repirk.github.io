import * as T from 'three'


const items=[
 ['The Quire','Document workspace','I proposed a shared viewer and worked on its interface, PDF support and releases. The team brought documents, drawing and video calls into one workspace.','Move to fan the pages. Tap to turn a layer.','https://thequire.app/','The Quire'],
 ['Fake Interior Pro v2','Window parallax','An Unreal Engine shader that gives a flat window the illusion of depth. This room is a browser study of the same effect.','Move across the glass. Tap to switch the lamp.','https://www.fab.com/sellers/ArkForge','ArkForge on Fab'],
 ['EchoPath','Replay mechanic','In Unreal Engine, players can record their actions and solve a puzzle alongside a past version of themselves. Try it here with a trail of light.','Visit blue first, then meet your echo at gold.','https://www.fab.com/sellers/ArkForge','ArkForge on Fab']
]
const tau=2*Math.PI
const smooth=(v:number,target:number,dt:number)=>v+(target-v)*(1-Math.exp(-dt*6))
function line(parent:T.Object3D,pts:T.Vector3[],color:number,opacity=1){
 const obj=new T.LineSegments(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color,transparent:true,opacity}))
 parent.add(obj);return obj
}
function box(parent:T.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,color:number,basic=false){
 const m=basic?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.68})
 const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m)
 mesh.position.set(x,y,z);parent.add(mesh);return mesh
}
function sprite(){
 const cv=document.createElement('canvas');cv.width=cv.height=96
 const c=cv.getContext('2d')!,g=c.createRadialGradient(48,48,0,48,48,48)
 g.addColorStop(0,'white');g.addColorStop(.16,'#fff9');g.addColorStop(.43,'#fff3');g.addColorStop(1,'#fff0')
 c.fillStyle=g;c.fillRect(0,0,96,96)
 return new T.CanvasTexture(cv)
}
function sheets(group:T.Group){
 return Array.from({length:5},(_,i)=>{
  const cv=document.createElement('canvas');cv.width=480;cv.height=600
  const c=cv.getContext('2d')!,g=c.createLinearGradient(0,0,480,600)
  g.addColorStop(0,'#709ed7ed');g.addColorStop(.36,'#234777bc');g.addColorStop(1,'#08162b9c')
  c.fillStyle=g;c.fillRect(0,0,480,600)
  c.strokeStyle='#b8edff';c.lineWidth=5;c.strokeRect(2,2,476,596)
  c.fillStyle='#f4faff';c.font='21px monospace';c.fillText('0'+(i+1)+'    /    THE QUIRE',42,64)
  c.font='italic 66px Georgia';c.fillText(['Notes','Images','Markup','Studies','Layers'][i],40,148)
  c.lineWidth=1.7
  for(let j=0;j<27;j++){
   c.beginPath()
   for(let x=0;x<400;x++){
    const k=x/400
    c.lineTo(40+x,283+j*3.6+Math.sin(k*8+j*.048+i)*Math.sin(k*Math.PI)*106)
   }
   c.stroke()
  }
  c.fillStyle='#ddf3ffbf'
  for(let j=0;j<6;j++)c.fillRect(42,463+j*17,j===5?175:391,3)
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
  const plane=new T.Mesh(new T.PlaneGeometry(1.27,1.59),new T.MeshBasicMaterial({map,side:T.DoubleSide,transparent:true,depthWrite:false}))
  plane.renderOrder=i;group.add(plane)
  return plane
 })
}
function room(group:T.Group,soft:T.Texture,visitor:T.Group,kind:number){
 const inside=new T.Group();group.add(inside)
 inside.add(visitor)
 const frame=[0x526b88,0x5b817f,0x88777b][kind]
 for(const x of [-.84,.84])box(inside,x,0,-.76,.08,2.06,1.68,0x29394d)
 for(const y of [-1,1])box(inside,0,y,-.76,1.68,.08,1.66,0x392c2b)
 box(inside,0,0,-1.58,1.65,2,.04,[0x2b4350,0x214439,0x453148][kind])
 for(let j=0;j<12;j++)box(inside,-.75+.137*j,-.959,-.77,.131,.009,1.55,j%3===0?0x543426:0x402b2b)
 if(kind===1){
  // A small greenhouse. Tendrils lean toward the hanging light.
  for(let j=0;j<4;j++){
   const x=-.68+j*.213,h=.44+.36*Math.sin(j*32)**2
   box(inside,x,-.135,-1.19,.16,.14,.17,0x925132)
   box(inside,x,-.07+h*.5,-1.2,.012,h,.012,0x67a578)
   for(let n=0;n<6;n++){
    const leaf=box(inside,x+.048*(n%2?1:-1),-.05+h*(.24+n*.13),-1.19,.123,.056,.086,n%2?0x76ac65:0x337853)
    leaf.rotation.z=n%2?.45:-.48
   }
  }
  box(inside,-.37,-.224,-1.16,.91,.058,.5,0x967554)
 }else if(kind===2){
  box(inside,-.29,.35,-1.48,.87,.76,.075,0x8c5743)
  box(inside,-.29,.35,-1.43,.8,.69,.033,0x102341,true)
  for(let i=0;i<36;i++)box(inside,-.29+.34*Math.cos(i*75),.35+.3*Math.sin(i*48),-1.4,.011,.012,.01,0xf2d794,true)
  const orb=new T.Mesh(new T.SphereGeometry(.142,32,24),new T.MeshBasicMaterial({color:0xd4e7ff}))
  orb.position.set(-.33,.374,-1.397);inside.add(orb)
  const shadow=orb.clone();shadow.material=new T.MeshBasicMaterial({color:0x102341})
  shadow.position.set(-.273,.41,-1.35);inside.add(shadow)
 }else for(let j=0;j<3;j++){
  box(inside,-.43,.076+j*.29,-1.44,.67,.024,.22,0x64472e)
  for(let i=0;i<8;i++){
   const h=.1+.12*(Math.sin(i*612+j*365)+1)/2
   box(inside,-.719+i*.064,.09+j*.29+h*.5,-1.4,.055,h,.12,[0x8a4932,0x2f4445,0x835643,0x937858][(i+j)%4])
  }
 }
 box(inside,.18,-.25,-1.08,1.2,.058,.59,0x8b4d21)
 for(const x of [-.32,.68])box(inside,x,-.6,-.93,.047,.73,.047,0x331e18)
 box(inside,.05,-.197,-.98,.31,.042,.24,0x958879)
 box(inside,-.04,-.53,-.55,.47,.058,.4,0x7a4224)
 for(const x of [-.22,.14])for(const z of [-.7,-.4])box(inside,x,-.73,z,.03,.47,.03,0x51351d)
 box(inside,-.04,-.335,-.359,.454,.34,.033,0x482618)
 box(inside,.425,.535,-.9,.009,.91,.009,0x120f0c)
 const cone=new T.Mesh(new T.CylinderGeometry(.074,.18,.152,32),new T.MeshStandardMaterial({color:0x9c5925}))
 cone.position.set(.425,.12,-.9);inside.add(cone)
 const lamp=new T.PointLight([0xffae59,0xb2ffae,0xe687b2][kind],2.2,3);lamp.position.set(.425,.018,-.91);inside.add(lamp)
 const shine=new T.Sprite(new T.SpriteMaterial({map:soft,color:[0xffb259,0xc3ffc1,0xffaccf][kind],transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 shine.position.set(.425,.02,-.72);shine.scale.setScalar(.85);inside.add(shine)
 for(const x of [-.823,.823,0])box(inside,x,0,.065,x===0?.021:.052,2.04,.065,frame)
 for(const y of [-1,1,.46])box(inside,0,y,.074,1.7,y===.46?.018:.056,.08,frame)
 const glow=box(inside,0,.99,.117,1.65,.013,.006,0xb7dfff,true)
 return (x:number,y:number,on:boolean,t:number)=>{
  inside.rotation.y=.43*x+.18*Math.sin(t*.46)
  inside.rotation.x=.31*y+.055
  lamp.intensity=on?1.15+.037*Math.sin(t*2):.002
  shine.visible=on;glow.visible=on
  visitor.position.set((kind===1?.23:-.459)+.097*x,(kind===2?-.45:-.041)+.05*Math.sin(1.76*t)+(on?-.052:.026),kind===2?-.28:-.818)
  visitor.scale.setScalar(on?.8:1.08)
  visitor.rotation.y=.48*x+.09*Math.sin(t)
  visitor.rotation.x=.19*y
  visitor.children[0].rotation.y=t*.74
 }
}

// A single current runs through the three exhibits, behind the interactive geometry.
// Its coordinates are projected separately so the camera can dolly without moving a hit target.
function current(){
 const points=new Float32Array(10500*3)
 for(let i=0;i<points.length;i+=3){
  points[i]=(i*.618033989)%1
  points[i+1]=((i+77)*.69155843)%1
  points[i+2]=(i*1.1278299)%1
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(points,3))
 const uniforms={time:{value:0},portrait:{value:0},ratio:{value:1},fade:{value:1},shift:{value:0},focus:{value:-2}}
 const stream=new T.Points(geo,new T.ShaderMaterial({
  uniforms,transparent:true,blending:T.AdditiveBlending,depthTest:false,depthWrite:false,
  vertexShader:`
   uniform float time,portrait,ratio,fade,shift,focus;
   varying vec3 light;
   void main(){
    float v=position.y,w=position.z;
    float u=fract(position.x+time*(.019+.023*floor(3.*v)/3.));
    float x=(u-.5)*1.23;
    float k=x*10.37;
    float b=sin(k+.28*sin(time*.39));
    float z=sin(k*2.+time*.43+v*6.283);
    float width=.018+.086*pow(abs(cos(k)),4.);
    float filament=sin(k*1.4+floor(v*7.)*4.72+time*.42);
    float drift=width*(filament*.58+(w-.5)*.55+.16*z)+shift*.16*z;
    float curve=b*(.105+.008*sin(time*.64))+drift;
    vec2 screen=mix(vec2(x,.067+curve),vec2(-.258-curve*.76,-x*.819-.023),portrait);
    float lamp=exp(-abs(x-focus)*11.);
    float lightwave=pow(.5+.5*cos(k-time*1.12),4.);
    vec3 hue=mix(vec3(.265,.622,1.),vec3(1.,.59,.235),.8*exp(-abs(x)*8.)+.21*lightwave);
    light=hue*fade*(.15+.53*lightwave+.43*lamp)*(.29+.88*w*w)*smoothstep(.0,.13,min(u,1.-u));
    gl_PointSize=ratio*mix(1.35,5.5,pow(w,9.));
    gl_Position=vec4(2.*screen,.78,1.);
   }`,
  fragmentShader:`varying vec3 light;
   void main(){vec2 d=gl_PointCoord*2.-1.;gl_FragColor=vec4(light,exp(-3.3*dot(d,d)));}`
 }))
 stream.frustumCulled=false
 stream.renderOrder=-5
 return {stream,uniforms}
}

export function mountGallery(host:HTMLElement,recall:()=>{x:number,y:number,lift:boolean,t:number}[]){
 host.innerHTML=`<canvas aria-hidden="true"></canvas>
 <small class="studio">04 &nbsp; / &nbsp; Workshop</small>
 <div class="exhibits">${items.map(([title,kind],i)=>`<button class="afg-btn" aria-expanded="false"><span>${title}</span><small>${kind} &nbsp; ↗</small></button>`).join('')}</div>
 <div class="afg-details" data-open="false" hidden>
 <div class="painting" tabindex="0" role="application" aria-label="Interactive study. Use the arrows and Space."></div>
 <div class="legend"><small></small><h3></h3><p></p><a class="line" target="_blank" rel="noopener"></a></div>
 <button class="collapse">× &nbsp; Close</button><div class="keys"><button aria-label="Previous study">←</button><span></span><button aria-label="Next study">→</button></div>
 </div>`
 const $=<T extends HTMLElement=HTMLElement>(s:string)=>host.querySelector<T>(s)!
 const canvas=$<HTMLCanvasElement>('canvas'),panel=$('.afg-details'),pick=$('.exhibits'),pad=$('.painting')
 const options=Array.from(host.querySelectorAll<HTMLButtonElement>('.afg-btn'))
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let idx=-1,zoom=0,hot=-1,x=0,y=0,px=0,py=0,flip=0,lamp=true,visible=false,drag=false
 let draw:T.Vector3[]=[],phase=0,changed=false,playback=false
 let keyboardAim=false
 let puzzle:'draw'|'follow'|'solved'='draw'
 const blue=new T.Vector3(-.71,.28,0),gold=new T.Vector3(.71,-.28,0)
 const guide=$('.keys span')
 function prompt(text:string){if(guide.textContent!==text)guide.textContent=text}
 function restart(){
  keyboardAim=false;puzzle='draw';drag=false;draw=[];changed=true;path=initialPath;phase=0;playback=false
  prompt('Carry the light through blue, then release.')
 }
 const again=document.createElement('button')
 again.className='retry';again.textContent='Reset ↻'
 const preview=document.createElement('button')
 preview.className='line preview';preview.textContent='View workspace +'
 preview.onclick=()=>document.querySelector<HTMLDialogElement>('#desk')!.showModal()
 $('.legend').append(preview)
 panel.append(again);again.onclick=()=>{restart();pad.focus({preventScroll:true})}
 const example=Array.from({length:181},(_,i)=>{const t=tau*i/180;return new T.Vector3(1.09*Math.cos(t),.58*Math.sin(2*t),.24*Math.sin(t))})
 let initialPath=example,path=initialPath
 let replayTimes:number[]=[]
 const breaks=new Set<number>()
 function storyPath(){
  const trail=recall()
  breaks.clear()
  replayTimes=[]
  initialPath=example
  if(trail.length<2)return
  const span=trail.at(-1)!.t||1
  initialPath=trail.map((p,i)=>{
   if(i&&p.lift)breaks.add(i)
   replayTimes.push(p.t/span)
   return new T.Vector3(1.83*p.x,-1.83*p.y,0)
  })
 }
 let flat=0
 const rooms=document.createElement('button')
 rooms.className='line rooms'
 $('.legend').append(rooms)
 const address=()=>{rooms.textContent=['01  Study','02  Greenhouse','03  Night sky'][flat]+'  →'}
 address()
 rooms.onclick=()=>{flat=(flat+1)%3;address();lamp=true}

 function select(n:number){
  const prev=idx;hot=-1;draw=[];changed=true
  rooms.hidden=n!==1;preview.hidden=n!==0;again.hidden=n!==2||!gl;idx=n;panel.hidden=n<0;panel.dataset.open=String(n>=0);pick.hidden=n>=0
  options.forEach((b,i)=>b.setAttribute('aria-expanded',String(n===i)))
  x=y=0;drag=false
  if(n<0){if(prev>=0)options[prev].focus({preventScroll:true});return}
  const a=items[n]
  $('.legend small').textContent=a[1];$('.legend h3').textContent=a[0];$('.legend p').textContent=a[2]
  const link=$<HTMLAnchorElement>('.legend a');link.href=a[4];link.textContent=a[5]+' ↗'
  $('.keys span').textContent=gl?a[3]:'WebGL 2 required'
  if(n===2&&gl){storyPath();restart()
   if(initialPath!==example)prompt('Your first light. Drag through blue to leave a new echo.')
  }
  pad.focus({preventScroll:true})
  if(prev>=0)zoom=.34
 }
 options.forEach((b,i)=>{
  b.onclick=()=>select(i)
  b.onpointerenter=()=>hot=i
  b.onpointerleave=()=>hot=-1
  b.onfocus=()=>{if(b.matches(':focus-visible'))hot=i}
  b.onblur=()=>hot=-1
 })
 $('.collapse').onclick=e=>{select(-1);if(e.detail>0)options.forEach(b=>b.blur())}
 $('.keys button:first-child').onclick=()=>select((idx+2)%3)
 $('.keys button:last-child').onclick=()=>select((idx+1)%3)
 host.addEventListener('keydown',e=>{if(e.key==='Escape'&&idx>=0)select(-1)})
 function tap(){if(idx===0){flip++;pages.forEach((page,i)=>page.renderOrder=(i+flip)%5)}if(idx===1)lamp=!lamp}
 function append(){
  const p=live.clone()
  if(!draw.length||draw.at(-1)!.distanceTo(p)>.02)draw.push(p)
  if(draw.length>400)draw.shift()
 }
 function finish(){
  if(draw.length>2){
   path=draw.slice();phase=0;playback=true
   if(path.some(p=>p.distanceTo(blue)<.28)){
    puzzle='follow'
    prompt('Stay on gold while your echo returns to blue.')
   }else prompt('Pass through blue before letting go.')
  }
  changed=true
  drag=false;draw=[]
 }
 const live=new T.Vector3(),ray=new T.Raycaster()
 function aim(){
  if(idx!==2)return
  const r=pad.getBoundingClientRect(),bounds=canvas.getBoundingClientRect()
  const u=((r.x+(x+1)*r.width/2-bounds.x)/bounds.width)*2-1
  const v=1-((r.y+(y+1)*r.height/2-bounds.y)/bounds.height)*2
  ray.setFromCamera(new T.Vector2(u,v),camera)
  ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),0),live)
  groups[2].worldToLocal(live)
  live.clamp(new T.Vector3(-1.34,-1.04,0),new T.Vector3(1.34,1.04,0))
 }
 host.onpointermove=e=>{
  const rect=(idx>=0?pad:host).getBoundingClientRect()
  x=T.MathUtils.clamp((e.clientX-rect.left)*2/rect.width-1,-1,1)
  y=T.MathUtils.clamp((e.clientY-rect.top)*2/rect.height-1,-1,1)
  if(idx===2&&gl){keyboardAim=false;aim()}
  if(drag)append()
 }
 pad.onpointerdown=e=>{
  if(!gl)return
  if(!e.isPrimary||e.button!==0)return
  e.preventDefault();pad.setPointerCapture(e.pointerId);tap()
  if(idx===2){drag=puzzle==='draw';draw=[];host.onpointermove!(e);if(drag)append()}
 }
 pad.onpointerup=finish;pad.onpointercancel=finish
 pad.onlostpointercapture=()=>{if(drag)finish()}
 addEventListener('blur',()=>{if(drag)finish()})
 pad.onkeydown=e=>{
  if(!gl)return
  if(e.key===' '||e.key==='Enter'){e.preventDefault();tap();if(idx===2)finish()}
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault()
  x=T.MathUtils.clamp(x+(e.key==='ArrowRight'?.18:e.key==='ArrowLeft'?-.18:0),-1,1)
  y=T.MathUtils.clamp(y+(e.key==='ArrowDown'?.18:e.key==='ArrowUp'?-.18:0),-1,1)
  if(idx===2){keyboardAim=true;aim();if(puzzle==='draw'){drag=true;append()}}
 }
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl){host.classList.add('static-lab');return}
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,64)
 camera.position.z=8
 const groups=items.map(()=>{const g=new T.Group();scene.add(g);return g})
 const pageTarget=new T.Vector3()
 const soft=sprite(),pages=sheets(groups[0])
 scene.add(new T.HemisphereLight(0xc1d8ff,0x705553,1.42))
 const sun=new T.DirectionalLight(0x9fceff,1.12);sun.position.set(-3,4,1);scene.add(sun)
 const beacons=[blue,gold].map((pos,i)=>{
  const g=new T.Group();groups[2].add(g);g.position.copy(pos)
  const color=i?0xffb44c:0x69d6ff
  const star=new T.Sprite(new T.SpriteMaterial({map:soft,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  star.scale.setScalar(.68);g.add(star)
  for(let k=0;k<4;k++){
   const beam=box(g,0,0,0,.012,k%2?.23:.392,.012,color,true)
   beam.rotation.z=k*Math.PI/4
  }
  return g
 })
 const thread=line(groups[2],path,0x91beee,.76)
 const ghosts=Array.from({length:3},(_,k)=>{
  const g=new T.Group();groups[2].add(g)
  const dots=new Float32Array(1600*3)
  for(let i=0;i<1600;i++){
   const a=i*2.399,b=i/800-1,r=Math.sqrt(1-b*b)*(.145+.031*Math.cos(i*.324))
   dots.set([r*Math.cos(a),b*.151,r*Math.sin(a)],i*3)
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(dots,3))
  const body=new T.Points(geo,new T.PointsMaterial({size:.021,color:k===0?0x9dcfff:0xe5a366,transparent:true,opacity:.85-k*.19,map:soft,blending:T.AdditiveBlending,depthWrite:false}))
  g.add(body)
  for(const side of [-1,1]){
   const eye=new T.Mesh(new T.SphereGeometry(.013),new T.MeshBasicMaterial({color:0xfff4c5}))
   eye.position.set(side*.041,.01,.177);eye.scale.y=2.45;g.add(eye)
  }
  return g
 })
 // The pointer is already visible. Only arrow-key input needs an aiming dot.
 const keyDot=new T.Sprite(new T.SpriteMaterial({map:soft,color:0xfff4c5,transparent:true,depthTest:false}))
 keyDot.scale.setScalar(.11)
 groups[2].add(keyDot)
 const visitor=ghosts[0].clone()
 const body=visitor.children[0] as T.Points<T.BufferGeometry,T.PointsMaterial>
 body.material=body.material.clone();body.material.opacity=.38;body.material.color.set(0x6694bf)
 for(const eye of visitor.children.slice(1))eye.scale.multiplyScalar(1.27)
 const apartments=[0,1,2].map(k=>{
  const g=new T.Group();groups[1].add(g)
  return {g,frame:room(g,soft,k===0?visitor:visitor.clone(),k)}
 })
 const haloGeo=new T.BufferGeometry(),dust:number[]=[]
 for(let i=0;i<1600;i++){
  const a=i*2.399,b=(i*.19832)%1,r=.95+.67*b
  dust.push(r*Math.cos(a),r*Math.sin(a)*.85,Math.sin(i*634)*.62)
 }
 haloGeo.setAttribute('position',new T.Float32BufferAttribute(dust,3))
 const halos=groups.map((g,i)=>{
  const p=new T.Points(haloGeo,new T.PointsMaterial({size:.029,map:soft,transparent:true,depthWrite:false,color:i===1?0xffdb93:0x88ccff,opacity:.35}))
  g.add(p);return p
 })
 const {stream,uniforms}=current()
 scene.add(stream)
 const lamps=groups.map((g,i)=>{
  const tint=[0x3e8bd5,0xeb9b50,0x7998fa][i]
  const glass=new T.Sprite(new T.SpriteMaterial({map:soft,color:tint,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  glass.scale.setScalar(5.8);glass.position.z=-.91;glass.renderOrder=-4;g.add(glass)
  return glass
 })
 let last=0,t=0,w=0,h=0,assembly=0,limit=0,animation=0
 function animate(now:number){
  if(!visible)return
  animation=requestAnimationFrame(animate)
  if(now-last<6)return
  const dt=Math.min(.085,(now-last)*.001);last=now
  const still=reduced.matches,mobile=innerWidth<=760
  if(!still)t+=dt
  const cap=document.body.classList.contains('economy')?1:1.6
  if(w!==host.clientWidth||h!==host.clientHeight||limit!==cap){
   limit=cap
   w=host.clientWidth;h=host.clientHeight;renderer.setPixelRatio(Math.min(limit,devicePixelRatio))
   renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
  }
  const f=still?1:1-Math.exp(-dt*7)
  zoom+=(Number(idx>=0)-zoom)*f;px+=(x-px)*f;py+=(y-py)*f
  const sy=16*Math.tan(17*Math.PI/180),sx=sy*w/h
  const small=Math.min(sx*(mobile?.129:.099),sy*(mobile?.083:.145))
  const big=Math.min(sx*(mobile?.32:.196),sy*(mobile?.173:.248))
  const approach=still?0:T.MathUtils.clamp(host.getBoundingClientRect().top/h,-1,1)*(1-zoom)
  const parallax=still||idx===2?0:1-zoom
  uniforms.time.value=t;uniforms.portrait.value=+mobile;uniforms.ratio.value=renderer.getPixelRatio()
  uniforms.fade.value=1-zoom;uniforms.shift.value=approach
  uniforms.focus.value=(hot<0?-5:hot-1)*.303
  stream.visible=zoom<.995
  groups.forEach((g,i)=>{
   const active=idx===i
   const a=active?zoom:0
   const tx=mobile?-.258*sx:(i-1)*.303*sx,ty=mobile?(.225-.248*i)*sy:.067*sy
   const r=active?small+(big-small)*a:small*(1-zoom)*(hot===i?1.04:1)
   g.scale.setScalar(smooth(g.scale.x,Math.max(.0001,r),still?4:dt))
   g.position.x=tx+(sx*(mobile?0:.207)-tx)*a
   g.position.y=ty+((mobile?.202:.027)*sy-ty)*a+Math.sin(t*.94+i)*.032
   const selected=idx<0&&hot===i
   const push=approach*(1.12+.7*Math.cos(i*2.2))
   g.position.z=smooth(g.position.z,parallax*(selected?.41:0)-push,still?4:dt)
   if(idx===2)g.position.z=0
   g.rotation.y=parallax*(px*.119+.04*Math.sin(.76*t+i*1.4))+push*.61
   g.rotation.x=parallax*py*.095-push*.16
   g.rotation.z=push*.108
   lamps[i].material.opacity=smooth(lamps[i].material.opacity,selected?.52:idx<0?.28:.15,still?4:dt)
   g.visible=g.scale.x>.009
   halos[i].rotation.set(.36,Math.sin(.24*t+i)*.32,.08*t)
  })
  assembly=idx!==0?0:still?2:Math.min(2,assembly+dt)
  pages.forEach((p,i)=>{
   const n=(i+flip)%5-2
   const scatter=idx===0?1-T.MathUtils.smoothstep(assembly,.15+i*.098,1.01+i*.107):0
   p.rotation.x=-.91-py*.29+.48*scatter;p.rotation.z=.37+px*.47+.04*n+scatter*(i-2)*.59
   const fan=idx<0&&hot===0&&!still?.128:0
   p.position.lerp(pageTarget.set(n*(.067+px*.07+fan)+scatter*1.42*Math.cos(i*2.4),n*(.263+.068*py)+scatter*1.16*Math.sin(i*2.4),n*.064-.31*scatter),f)
   p.rotation.y=smooth(p.rotation.y,flip*Math.PI*2+(i-2)*.033,still?4:dt)
  })
  apartments.forEach(({g,frame},i)=>{
   g.visible=flat===i
   if(g.visible)frame(px,py,lamp,t)
  })
  phase+=dt*(still&&!playback?0:.237)
  if(still&&phase>=1){phase=0;playback=puzzle==='follow'}
  const route=draw.length>1?draw:path
  if(draw.length>1||changed||!thread.geometry.index){
   const segments=[]
   for(let i=1;i<route.length;i++)if(route!==initialPath||!breaks.has(i))segments.push(i-1,i)
   thread.geometry.dispose();thread.geometry=new T.BufferGeometry().setFromPoints(route)
   thread.geometry.setIndex(segments);changed=false
  }
  // Keep the new stroke clear. Start the echo only once the route is committed.
  thread.visible=!drag||draw.length>1
  keyDot.visible=idx===2&&keyboardAim&&puzzle!=='solved'
  if(keyDot.visible)keyDot.position.copy(live)
  ghosts.forEach((g,k)=>{
   g.visible=!drag
   if(drag)return
   const at=(phase+1-k*.19)%1
   if(route===initialPath&&replayTimes.length){
    let i=0
    while(i+1<replayTimes.length&&replayTimes[i+1]<=at)i++
    const dt=(replayTimes[i+1]??1)-replayTimes[i]
    const blend=breaks.has(i+1)||dt<.0001?0:(at-replayTimes[i])/dt
    g.position.lerpVectors(route[i],route[i+1]||route[i],blend)
    g.children[0].rotation.y=t*1.17+k
    return
   }
   const v=Math.max(0,at)*(route.length-1),a=Math.floor(v)
   g.position.lerpVectors(route[a],route[a+1]||route[a],v-a);g.children[0].rotation.y=t*1.17+k
  })
  for(const b of beacons)b.visible=idx===2
  if(idx===2){
   const onBlue=puzzle==='follow'&&ghosts[0].position.distanceTo(blue)<.28
   const onGold=puzzle==='follow'&&live.distanceTo(gold)<.28
   if(onBlue&&onGold){
    puzzle='solved'
    prompt('Together. Both stars are alight.')
   }
   beacons.forEach((b,i)=>{
    const on=puzzle==='solved'||(i?onGold:onBlue)
    b.scale.setScalar(on?1.48:.91+.079*Math.sin(t*3.1+i))
   })
  }
  renderer.render(scene,camera)
 }
 new IntersectionObserver(([e])=>{
  if(visible===e.isIntersecting)return
  visible=e.isIntersecting
  if(visible)animation=requestAnimationFrame(animate)
  else cancelAnimationFrame(animation)
 },{rootMargin:'120px 0px'}).observe(host)
}
