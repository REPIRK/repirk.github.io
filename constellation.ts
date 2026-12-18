import {gate} from './passage'
import {touch} from './sound'
type Point={x:number,y:number}
type Sample=Point&{t:number,lift:boolean}
type Ink=CanvasRenderingContext2D
const node=(id:string)=>document.getElementById(id)!
const mix=(x:number,y:number,f:number)=>x+(y-x)*f
const V=(x:number,y:number)=>({x,y})
const blend=(a:Point,b:Point,f:number)=>V(mix(a.x,b.x,f),mix(a.y,b.y,f))
const size=()=>Math.min(innerHeight,innerWidth)

const world=(p:Point)=>V((p.x-innerWidth*.5)/innerHeight,.5-p.y/innerHeight)
const mobile=()=>innerWidth<=760
const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y)

const key='av-constellation-v1'
const star:Sample[]=[]
const corners=[[.018,-.51],[.135,-.139],[.51,-.105],[.201,.103],[.339,.427],[-.016,.236],[-.315,.398],[-.208,.084],[-.498,-.121],[-.112,-.144],[.018,-.51]]
for(let i=0;i<101;i++){
 const j=Math.min(9,Math.floor(i/10)),f=i/10-j,a=corners[j],b=corners[j+1]
 star.push({x:mix(a[0],b[0],f)+Math.sin(f*Math.PI)*.012*Math.cos(i*.28),y:mix(a[1],b[1],f)+.013*Math.sin(Math.PI*f),t:i/100,lift:i===0})
}
function locate(route:Sample[],fraction:number){
 const n=route.length-1,t=route[n].t*fraction
 let i=0
 while(i<n&&route[i+1].t<=t)i++
 const a=route[i],b=route[Math.min(i+1,n)]
 const at=b.lift?a:blend(a,b,Math.max(0,(t-a.t)/Math.max(.00001,b.t-a.t)))
 return {i,at}
}
function normalize(raw:Sample[]){
 const xs=raw.map(p=>p.x),ys=raw.map(p=>p.y),l=Math.min(...xs),top=Math.min(...ys),w=Math.max(...xs)-l,h=Math.max(...ys)-top
 const s=Math.max(w,h,.001)
 return raw.map(p=>({x:(p.x-l-.5*w)/s,y:(p.y-top-.5*h)/s,t:p.t,lift:p.lift}))
}
function place(p:Point,o:Point,s:number){return V(o.x+p.x*s,o.y+p.y*s)}
function light(c:Ink,p:Point,r:number,blue=false){
 const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,r)
 g.addColorStop(0,'#fffde8');g.addColorStop(.08,blue?'#bcfaff':'#ffdda6')
 g.addColorStop(.24,blue?'#73ccff80':'#ffb74891')
 g.addColorStop(.51,blue?'#2979db31':'#fd721627');g.addColorStop(1,'#fb940000')
 c.fillStyle=g;c.fillRect(p.x-r,p.y-r,2*r,2*r)
}
function gem(c:Ink,p:Point,r:number,cool:boolean){
 light(c,p,r*3,cool)
 c.fillStyle=cool?'#d9f9ff':'#fff2cb'
 c.beginPath()
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4,s=i%2?r*.14:r
  c.lineTo(p.x+s*.83*Math.cos(a),p.y+s*1.26*Math.sin(a))
 }
 c.fill()
}
// One stroke renderer handles the encounter, memory replay and the two star maps.
function paint(c:Ink,path:Sample[],f:number,origin:Point,s:number,t:number,blue=false,sky=0,absorb=0,to=origin){
 if(!path.length||f<=0)return origin
 const {i,at}=locate(path,f)
 const end=place(at,origin,s)
 const opacity=c.globalAlpha
 const line=new Path2D()
 const pins:Point[]=[]
 let last:Point|undefined
 const points:Point[]=[]
 for(let k=0;k<=i;k++){
  const a=path[k],p=place(a,origin,s)
  if(a.lift||!last)line.moveTo(p.x,p.y);else line.lineTo(p.x,p.y)
  if(!last||a.lift||distance(last,p)>Math.max(7,s*.093)||k===i){pins.push(p);last=p}
  const count=k&&!a.lift?Math.min(17,Math.ceil(distance(p,place(path[k-1],origin,s))/4)):1
  for(let h=0;h<count;h++)points.push(blend(p,place(path[Math.max(0,k-1)],origin,s),h/count))
 }
 line.lineTo(end.x,end.y)
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round'
 c.globalAlpha=opacity*(1-gate(.01,.46,absorb))*(1-.84*sky)
 c.shadowBlur=12;c.shadowColor=blue?'#68ccff':'#ff974a'
 c.strokeStyle=blue?'#5cbaff55':'#ffc87c55';c.lineWidth=4.5;c.stroke(line)
 c.strokeStyle=blue?'#bdeaff':'#ffe1a1';c.lineWidth=1.27;c.stroke(line);c.shadowBlur=0
 c.fillStyle=blue?'#afeaff':'#ffdd99'
 for(let k=0;k<points.length;k++){
  const p=points[k],v=(k*.61803)%1,flying=gate(v*.39,.6+v*.4,absorb)
  const q=blend(p,to,flying),angle=k*13.19+t*.87
  const radius=(2+7*v*v+Math.sin(t+angle)*1.8+Math.sin(Math.PI*flying)*s*.29)
  c.globalAlpha=opacity*(.37+.38*Math.sin(k*4+t*1.17)**2)*(1-.82*sky)*(1-flying)
  c.fillRect(q.x+Math.sin(angle)*radius,q.y+Math.cos(angle)*radius,1+v,1+v)
 }
 if(sky>0)for(let j=0;j<pins.length;j++){
  c.globalAlpha=opacity*sky*(.85+.15*Math.sin(j+t))
  gem(c,pins[j],Math.min(1,.43+s/218)*(2.7+3.6*Math.cos(18*j)**6),blue)
 }
 c.globalAlpha=opacity*(1-sky)*(1-absorb)
 if(f<1)gem(c,end,8,blue)
 c.restore()
 return end
}
function stored(){
 try{
  const a=JSON.parse(localStorage.getItem(key)||'[]')
  if(Array.isArray(a)&&a.length>1&&a.length<=512&&a.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&Math.abs(p.x)<=.51&&Math.abs(p.y)<=.51&&Number.isFinite(p.t)&&typeof p.lift==='boolean'))return a as Sample[]
 }catch{}
 return []
}

// Compare the two lobes, notch and taper in drawing coordinates.
function heartShape(samples:Sample[]){
 if(samples.length<18)return false
 const top=(a:number,b:number)=>Math.min(...samples.filter(p=>p.x>=a&&p.x<=b).map(p=>p.y))
 const l=top(-.44,-.115),r=top(.115,.44),v=top(-.055,.055)
 const bottom=samples.reduce((a,b)=>a.y>b.y?a:b)
 return Math.abs(bottom.x)<.205&&bottom.y>.26&&Math.max(l,r)<-.18&&v>Math.max(l,r)+.065&&v<.08&&
 samples.some(p=>p.x<-.27&&p.y>-.12)&&samples.some(p=>p.x>.27&&p.y>-.12)
}
export class Memory{
 private saved=stored()
 private record:Sample[]=[]
 private raw:Sample[]=[]
 private path:Sample[]=[]
 private replay=node('remember')
 private quote=node('recall')
 private save=node('keep')
 private t=0
 private stage=0
 private now=0
 private share=-1
 private offering=false
 private near=0
 private approached=false
 private anchor=V(0,0)
 private take(p:Point){
  this.origin=V(p.x/innerHeight,p.y/innerHeight)
  this.share=this.now;this.available=true;this.offering=false
  this.home.classList.add('ready-to-draw')
  touch(2*p.x/innerWidth-1)
 }
 private end=-1
 private show=0
 private mode=-1
 private still=false
 private userProgress=0
 private extent=0
 private starPos=V(0,0)
 private nib=V(0,0)
 private receiver=V(0,0)
 private message=''
 private origin=V(0,0)
 private travel=0
 private idle=0
 private spark=0
 private pool=0
 private available=false
 private home=node('home')
 private sparkTarget=node('sparkTarget')
 private stroke:number|null=null
 private raised=-1
 private visible=false
 private lookBack=0
 private tail=0
 play=false
 weight=0
 arm:Point|null=null
 aim:Point|null=null
 joy=0
 get trail(){return this.record.length?this.record:this.saved}
 get warmth(){return this.record.length?gate(.6,1.59,this.now-this.end):this.familiar?.73:0}
 private heart=false
 get heartBeat(){
  const age=this.now-this.end
  return this.heart&&!this.still&&this.mode===0?gate(1.27,2.15,age)*(1-gate(3.21,4.38,age)):0
 }
 get doze(){return gate(8,11,this.idle)}
 get familiar(){return this.saved.length>0}
 get giving(){return this.available}
 constructor(){
  this.replay.onclick=()=>this.begin(this.message)
  this.save.onclick=()=>{
   try{
    if(this.saved.length){
     localStorage.removeItem(key);this.saved=[]
    }else if(this.record.length){
     localStorage.setItem(key,JSON.stringify(this.record));this.saved=this.record.slice()
    }
    this.updateSave()
   }catch{this.save.textContent='Storage unavailable'}
  }
  this.updateSave()
  // Proximity offers the light. Only a press on the scene can put ink down.
  const withinReach=(e:PointerEvent)=>distance(V(e.clientX,e.clientY),this.anchor)<Math.max(54,size()*.109)
  const onScene=(e:PointerEvent)=>e.target===this.home||e.target===this.sparkTarget
  this.home.addEventListener('pointerdown',e=>{
   if(!onScene(e)||!e.isPrimary||e.button!==0||this.stroke!==null||scrollY>4||document.hidden)return
   if(this.offering&&withinReach(e))this.take(V(e.clientX,e.clientY))
   if(!this.available)return
   e.preventDefault()
   this.stroke=e.pointerId
   this.home.setPointerCapture(e.pointerId)
   document.documentElement.classList.add('drawing-light')
   this.sample(e,true)
  })
  addEventListener('pointermove',e=>{
   if(this.offering&&e.isPrimary){
    this.approached=onScene(e)&&withinReach(e)&&e.buttons===0
    if(!this.approached)this.near=0
   }
   if(e.pointerId!==this.stroke)return
   if(!(e.buttons&1)||document.hidden||scrollY>4||e.clientX<0||e.clientX>=innerWidth||e.clientY<0||e.clientY>=innerHeight){
    this.collect();return
   }
   this.sample(e,false)
  })
  addEventListener('pointerup',e=>{
   if(e.pointerId!==this.stroke)return
   if(e.clientX>=0&&e.clientX<innerWidth&&e.clientY>=0&&e.clientY<innerHeight)this.sample(e,false)
   this.lift()
  })
  const stop=()=>{
   this.near=0;this.approached=false
   if(this.available)this.collect()
  }
  const interrupted=(e:PointerEvent)=>{if(e.pointerId===this.stroke)stop()}
  this.home.addEventListener('lostpointercapture',interrupted)
  addEventListener('pointercancel',interrupted)
  document.documentElement.addEventListener('pointerleave',interrupted)
  addEventListener('blur',stop)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
  addEventListener('keydown',e=>{if(e.key==='Escape')stop()})
 }
 private sample(e:PointerEvent,lift:boolean){
  const p=V(e.clientX/innerHeight,e.clientY/innerHeight)
  const prev=this.raw.at(-1)
  const d=prev?distance(p,prev):0
  if(!lift&&d<.003)return
  if(this.raw.length>=512){
   // Keep stroke boundaries and the latest point as long paths are simplified.
   this.raw=this.raw.filter((q,i,list)=>q.lift||list[i+1]?.lift||i%2===0||i===list.length-1)
   if(this.raw.length>=512){this.collect();return}
  }
  if(!lift)this.travel+=d
  this.raw.push({...p,t:Math.max(this.now-this.share,(prev?.t??0)+.001),lift})
 }
 private lift(){
  const id=this.stroke
  if(id===null)return
  this.stroke=null
  this.raised=this.now
  document.documentElement.classList.remove('drawing-light')
  if(this.home.hasPointerCapture(id))this.home.releasePointerCapture(id)
 }
 private disarm(){
  this.lift()
  this.available=false
  this.home.classList.remove('ready-to-draw')
 }
 private updateSave(){
  this.save.hidden=!this.saved.length&&!this.record.length
  this.save.textContent=this.saved.length?'Forget saved constellation':'Keep my constellation on this device'
 }
 private collect(){
  this.disarm();this.end=this.now
  if(this.raw.length>=6&&this.travel>.137*size()/innerHeight){
   const start=this.raw[0].t
   this.record=normalize(this.raw).map(p=>({...p,t:p.t-start}))
   this.heart=heartShape(this.record)
   this.updateSave()
  }
 }
 reset(){
  this.disarm()
  this.heart=false;this.record=[];this.path=[];this.raw=[];this.stage=0;this.share=this.end=-1
  this.available=this.offering=this.approached=false;this.near=0;this.travel=0;this.raised=-1;this.idle=0;this.lookBack=0
  this.updateSave()
 }
 begin(msg:string){
  this.message=msg;this.t=0
  this.path=this.record.length?this.record:this.saved
  this.replay.hidden=!this.path.length
  this.quote.textContent=this.path.length?'Do you remember this?':msg
 }
 private get duration(){return Math.min(4.8,Math.max(1.62,(this.path.at(-1)?.t||0)*1.06))}
 step(dt:number,j:number,still:boolean,s:number,h:number,pointer:Point,busy:boolean,resting:boolean){
  this.now+=dt
  if(j!==this.mode&&j===8)this.show=0
  if(j!==0||!resting||busy)this.idle=0
  this.mode=j;this.still=still;this.arm=this.aim=null;this.weight=0;this.joy=0;this.play=true;this.spark=0
  if(j===8)this.show+=dt
  const W=innerWidth,H=innerHeight,m=mobile()
  const home=j===0&&h<.25
  this.visible=home
  const open=home&&!still&&scrollY<5&&!busy&&!document.hidden
  if(!open){this.offering=this.approached=false;this.near=0}
  if(!open&&this.available)this.collect()
  if(!home&&this.end<0)this.end=this.now
  if(open&&s>6.94&&this.end<0)this.stage+=dt
  if(this.available){
   const expired=this.now-this.share>12
   const lifted=this.stroke===null&&this.raised>=0
   if(expired||(lifted&&this.now-this.raised>.96)||(!this.raw.length&&this.now-this.share>3.6))this.collect()
  }
  const a=this.stage,age=this.end<0?0:this.now-this.end
  this.pool=gate(.14,1.76,age)
  this.tail=1-gate(1.27,2.24,age)
  this.lookBack=this.saved.length?gate(1.18,2.65,s)*(1-gate(3.03,3.77,s)):0
  this.sparkTarget.hidden=!(open&&a>=3.95&&this.end<0)
  if(home&&!still){
   const fade=1-gate(.01,.24,h)
   const active=pointer.x!==4&&open&&Math.abs(pointer.y)<.405
   this.weight=fade*gate(0,.85,a)*this.tail
   if(this.lookBack>0){
    this.aim=world(this.keepsake())
    if(this.lookBack>.79)this.arm=this.aim
   }
   if(this.weight>0){
    this.play=false
    const offer=gate(2.63,3.97,a)
    this.starPos=blend(V(W*(m?.49:.567),H*(m?.522:.455)),V(W*(m?.77:.716),H*(m?.35:.275)),offer)
    this.extent=Math.min(size()*.205,H*.192)*(1-.67*offer)
    const point=place(locate(star,gate(.4,2.57,a)).at,this.starPos,this.extent)
    const tip=this.raw.at(-1)
    const target=this.available&&tip?V(tip.x*H,tip.y*H):active?V(W*.5+pointer.x*H,(.5-pointer.y)*H):tip?V(tip.x*H,tip.y*H):V(W*.53,H*(m?.538:.49))
    this.anchor=V(W*(m?.5:.55),H*(m?.49:.445)+size()*.011*Math.sin(2.08*a))
    this.offering=a>=3.95&&this.share<0&&this.end<0&&open
    const radius=Math.max(54,size()*.109)
    const close=active?1-gate(radius*.24,radius*1.86,distance(target,this.anchor)):0
    if(this.offering){
     this.near=this.approached&&active&&distance(target,this.anchor)<radius?this.near+dt:0
     if(this.near>=.35)this.take(target)
     else if(a>10.4){
      this.origin=V(this.anchor.x/H,this.anchor.y/H)
      this.offering=false;this.collect()
     }
    }
    const pull=this.share>=0?1:close*(.24+.76*gate(0,.36,this.near))
    this.nib=blend(point,blend(this.anchor,target,pull),offer)
    const release=this.share<0?0:gate(.08,.84,this.now-this.share)
    if(this.end>=0){
     const last=this.raw.at(-1)||this.origin
     this.nib=blend(V(last.x*H,last.y*H),this.receiver,this.pool)
    }
    this.aim=world(this.nib)
    if(release<.77&&this.end<0)this.arm=this.aim
    else if(this.end>=0&&age<1.4)this.arm=this.aim
    this.spark=gate(.12,.57,a)*(1-this.pool)*fade*(this.offering?.79+.21*Math.sin(a*4.3):1)
    if(this.available&&this.stroke===null&&tip)this.spark*=.35
    this.joy=gate(.62,1.54,age)*(1-gate(1.54,2.65,age))
   }else if(this.end>=0&&open&&(!active||resting)){
    this.idle+=dt
    if(this.idle>2.3&&this.idle<8.4&&this.heartBeat===0){
     const t=this.idle-2.3
     this.nib=V(W*.5+size()*.238*Math.sin(t*1.32),H*.46+size()*.186*Math.cos(t*2.64))
     this.spark=.64*gate(0,.49,t)*fade*(1-gate(5.2,6.1,t))
     this.aim=world(this.nib)
     if(Math.cos(t*1.32)>.14)this.arm=this.aim
    }
   }else this.idle=0
  }
  if(j!==4)return
  this.t+=dt
  this.userProgress=still?1:gate(0,.3,this.t)*Math.max(0,Math.min(1,(this.t-2.14)/this.duration))
  if(this.path.length&&this.userProgress===1)this.quote.textContent='I do.'
  const {tip}=this.recollection()
  if(!still&&this.t>.79&&this.t<(this.path.length?2.35+this.duration:2.08)){
   this.arm=world(tip);this.aim=this.arm
  }
 }
 private keepsake(){return V(innerWidth*(mobile()?.689:.742),innerHeight*.244)}
 pose(x:number,y:number,r:number){
  const m=mobile(),a=this.weight
  const cx=mix(x,innerWidth/innerHeight*(m?-.061:-.151),a)
  const cy=mix(y,m?.218:.058,a)
  this.receiver=V(innerWidth*.5+cx*innerHeight,(.5-cy)*innerHeight)
  return {cx,cy,r:mix(r,m?.067:.119,a)*(1+.108*this.joy)}
 }
 private recollection(){
  const W=innerWidth,H=innerHeight,m=mobile(),span=Math.min(m?.69*W:.337*W,m?.192*H:.302*H)
  const f=this.still?1:gate(.82,2.02,this.t)
  const drift=gate(1.93,2.43,this.t)
  const pos=V(W*(m?.5:.727),H*(m?.293:.48))
  const org=blend(pos,V(W*(m?.18:.576),H*(m?.202:.328)),drift)
  const r=span*mix(.68,.353,drift)
  const tip=this.path.length&&this.t>=2.14?place(locate(this.path,this.userProgress).at,pos,span):place(locate(star,f).at,org,r)
  return {span,f,org,r,tip,pos}
 }
 offset(){
  const a=this.still?1:gate(.15,1.16,this.t)
  return {x:mobile()?0:.055*a,y:(mobile()?.075:.145)*a}
 }
 reflect(c:Ink,t:number,age:number,dive:number){
  const strength=gate(.18,1.18,age)*(1-gate(4.9,7.8,age))*(1-gate(.03,.48,dive))
  const path=this.trail
  if(!strength||!path.length||this.still)return
  const W=innerWidth,H=innerHeight,scale=Math.min(W*.59,H*.38)
  c.save();c.globalCompositeOperation='lighter'
  const mid=H*.715
  const ripple=new Path2D()
  for(const p of path){
   const y=mid+p.y*scale*.538
   const x=.5*W+p.x*scale+scale*.025*Math.sin(y*.34+t*1.77)
   const wave=y+4*Math.cos(x*.052+t*2.62)
   if(p.lift)ripple.moveTo(x,wave)
   else ripple.lineTo(x,wave)
  }
  c.globalAlpha=strength*.73;c.strokeStyle='#ffc789';c.lineWidth=1.45
  c.shadowColor='#ff9529';c.shadowBlur=8;c.stroke(ripple);c.shadowBlur=0
  for(let i=0;i<172;i++){
   const p=locate(path,i/171).at,v=i*7.61
   const row=mid+p.y*scale*.538
   const x=.5*W+p.x*scale+scale*(.023*Math.sin(row*.34+t*1.77)+.026*Math.cos(v+t))
   const y=row+4*Math.cos(x*.052+t*2.62)+3*Math.sin(v)
   c.globalAlpha=strength*(.5+.39*Math.sin(v+2*t))
   c.fillStyle='#ffbf6d';c.fillRect(x,y,3+Math.cos(v)*2,1.3)
   if(i%5===0)light(c,V(x,y),9+4*Math.sin(v+t))
  }
  c.restore()
 }
 gift(c:Ink,hand:Point,time:number){
  if(time<.6)return
  const origin=V(innerWidth*.5+hand.x*innerHeight,(.5-hand.y)*innerHeight)
  const r=node('lastStar').getBoundingClientRect(),end=V(r.x+r.width*.5,r.y+r.height*.5)
  const f=gate(1.94,2.22,time),burst=gate(2.13,3.55,time)
  c.save()
  c.globalCompositeOperation='lighter'
  c.globalAlpha=gate(.64,1.21,time)*(1-burst)
  const tip=blend(origin,end,f)
  gem(c,tip,5+4*Math.sin(f*Math.PI),false)
  light(c,tip,28+49*f*(1-burst))
  if(f>.52)for(let k=0;k<54;k++){
   const a=k*2.4+burst*.69,radius=burst**.69*(16+49*((.831*k)%1))
   const p=V(tip.x+radius*Math.sin(a),tip.y+radius*Math.cos(a)-burst*39)
   light(c,p,2+4*((.237*k)%1),k%4===1)
  }
  c.restore()
 }
 draw(c:Ink,t:number,opacity=1){
  const W=innerWidth,H=innerHeight
  c.save()
  c.globalAlpha=1
  if(this.visible){
   if(this.saved.length){
    c.globalAlpha=.48+.46*this.lookBack
    paint(c,this.saved,1,this.keepsake(),size()*.132,t,false,1)
   }
   if(this.weight>0){
    c.globalAlpha=this.weight
    paint(c,star,gate(.4,2.57,this.stage),this.starPos,this.extent,t,true,gate(2.57,3.54,this.stage)*.83,this.pool,this.receiver)
    if(this.pool<1)paint(c,this.raw,1,V(0,0),H,t,false,0,this.pool,this.receiver)
   }
   if(this.spark>0){
    c.globalAlpha=this.spark
    gem(c,this.nib,8+2*Math.sin(t*4),false)
    light(c,this.nib,45,false)
    for(let i=0;i<12;i++){
     const a=t*1.33+i*2.4,r=6+21*(.5+.5*Math.sin(i*3.6+t*2))
     light(c,V(this.nib.x+r*Math.cos(a),this.nib.y+r*Math.sin(a)),3+i%5)
    }
   }
  }
  if(this.mode===4){
   c.globalAlpha=opacity
   const {span,f,org,r,tip,pos}=this.recollection()
   paint(c,star,f,org,r,t,true,gate(2.04,2.51,this.t))
   if(this.path.length){
    c.globalAlpha=opacity*(1-.35*gate(this.duration+2.56,this.duration+4,this.t))
    paint(c,this.path,this.userProgress,pos,span,t)
   }
   if(this.arm)light(c,tip,22)
  }
  if(this.mode===8){
   const a=this.still?12:this.show,u=this.record.length?this.record:this.saved
   const f=gate(3.42,6.45,a),sky=gate(6.3,8.14,a),m=mobile()
   const span=Math.min(H*.256,W*.341)
   paint(c,star,gate(4.68,6.37,a),V(W*(u.length?.61:.455),H*.292),span*.59,t,true,sky)
   if(u.length)paint(c,u,f,V(W*(m?.274:.35),H*.308),span,t,false,sky)
  }
  c.restore()
 }
}
