import * as T from 'three'

export const ease=(x:number)=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x)}
export const gate=(lo:number,hi:number,t:number)=>ease((t-lo)/(hi-lo))
const blend=T.MathUtils.lerp

// Sample the embedded typeface once. Both layouts retain the same particle IDs.
export function signature(count:number) {
 const plate=document.createElement('canvas'),pen=plate.getContext('2d')!
 plate.width=3640;plate.height=760
 pen.font='480 540px Bodoni, Georgia, serif'
 pen.letterSpacing='-25px'
 pen.fillStyle='white'
 const text='Arkadiy Vuta', advance=pen.measureText(text).width,split=pen.measureText('Arkadiy ').width
 pen.fillText(text,36,530)
 const pixels=pen.getImageData(0,0,plate.width,plate.height).data,fill:number[]=[],edge:number[]=[]
 for(let i=3;i<pixels.length;i+=4){
  if(pixels[i]<126)continue
  fill.push(i>>2)
  if(pixels[i-16]<128||pixels[i+16]<128||pixels[i-16*plate.width]<128||pixels[i+16*plate.width]<128)edge.push(i>>2)
 }
 let seed=41
 const pick=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
 const result=new Float32Array(count*4)
 for(let i=0;i<count;i++){
  const pts=i%5===0?edge:fill
  const k=pts[Math.floor(pts.length*pick())], x=k%plate.width-36,y=348-Math.floor(k/plate.width)
  const second=x>=split
  result.set([x/advance-.5,y/advance,
    (x-(second?split:0)-(second?advance-split:split-110)/2)/(split-110),
    (y+(second?-274:274))/(split-110)],i*4)
 }
 return new T.BufferAttribute(result,4)
}

// Coordinates are fractions of the frustum at the given distance from the lens.
const stops=[
 [0,-.61,-.11,11.8],[.86,-.265,.131,8.2],[1.57,.014,-.037,5.76],
 [2.33,.235,.167,3.34],[2.81,.266,.183,2.61],[3.5,.26,.184,2.38],
 [4.04,.133,.07,1.59],[4.55,-.174,-.12,.63],[4.88,-.254,-.054,.51],
 [5.42,-.142,.074,.76],[6.12,.026,.078,1.12],[6.92,0,.041,.99]
]
const camera=new T.PerspectiveCamera(53,1,.04,25)
const v=new T.Vector3()
function fly(t:number,aspect:number) {
 let i=0
 while(i<stops.length-2&&t>stops[i+1][0])i++
 const b=stops[i],c=stops[i+1],a=stops[i-1]||b,d=stops[i+2]||c
 const h=c[0]-b[0],u=Math.max(0,Math.min((t-b[0])/h,1)),s=ease(u)
 const axis=(j:number)=>blend(b[j],c[j],s)+u*(1-u)*h*((1-u)*(c[j]-a[j])/(c[0]-a[0])-u*(d[j]-b[j])/(d[0]-b[0]))
 const z=axis(3)
 camera.aspect=aspect;camera.updateProjectionMatrix()
 camera.position.set(.042*Math.sin(t*1.41),.023*Math.cos(t*1.21),.055*Math.sin(t*1.4))
 camera.updateMatrixWorld()
 v.set(axis(1)*Math.min(2.15,aspect)*z,axis(2)*z,-z).project(camera)
 return [v.x*aspect*.5,v.y*.5,.132/(z+camera.position.z)]
}
export const trail=Array.from({length:48},()=>new T.Vector3())
export class Passage {
 value=0
 first=true
 private beat=0
 get atHome(){return this.beat===0}
 clearTrail(){this.resetTrail=true}
 private cursor=new T.Vector2()
 private speed=new T.Vector2()
 private time=0
 private seen=-1
 private resetTrail=true
 private phase=0
 replay(){this.time=0;this.seen=-1;this.resetTrail=true;this.value=0;this.phase=0;this.beat=0;this.speed.set(0,0);this.cursor.set(0,0)}
 tick(dt:number,target:number,still:boolean,moving:boolean,instant:boolean){
  // Give the signature a readable resting point. The next gesture releases
  // the lower strokes as rain, even before the full dive is committed.
  if(target<.14)this.beat=0
  else if(target>=1.13)this.beat=2
  else if(target>=.25&&target<=1.02)this.beat=1
  else if(this.first)this.beat=target>=.25?1:0
  const lift=gate(.42,1,target),rain=gate(1,1.14,target)
  const name=.905+.095*lift+.23*rain
  const to=still||instant?target:this.beat===0?0:this.beat===1?name:1.99
  if(this.first||still||instant)this.value=to
  else {
   const diff=to-this.value
   // Give the mirrored silhouette time to settle before the dive.
   const pause=gate(1.26,1.46,this.value)*(1-gate(1.62,1.78,this.value))
   // Crossing the signature covers more screen distance than leaving the reflection.
   const cross=1-gate(.94,1.22,this.value)
   const speed=diff<0?1.43-.78*cross:this.value>1.1?.61-.23*pause:.635
   this.value+=Math.sign(diff)*Math.min(Math.abs(diff)*(1-Math.exp(-dt*13)),dt*(speed+Math.max(0,Math.abs(diff)-.74)*(.94-.72*cross)))
  }
  if(this.first&&target>.1)this.time=8
  this.first=false
  this.time+=dt
  if(still||this.value>.27)this.time=8
  if(this.seen<0&&this.time>1.64&&moving)this.seen=this.time
  if(this.seen>0&&this.time<2.84)this.time=Math.min(2.84,this.time+dt*.48)
  if(this.value<.7)this.phase=0
  else this.phase+=dt*(1-gate(1.15,1.55,this.value))
  return this.time
 }
 pose(aspect:number,clock:number,pointer:T.Vector2,follow:boolean,dt:number,still:boolean){
  const t=this.time,h=this.value,wide=Math.min(aspect,2.15),portrait=aspect<.93
  const free=1-gate(5.12,6.88,t),exit=gate(.005,.315,h),sweep=gate(.246,.75,h),rest=gate(.675,.965,h)
  const swim=gate(1.16,1.54,h),sink=gate(1.53,1.78,h)
  const [x,y,r]=fly(t,aspect)
  const float=Math.sin(clock*1.14)
  const goal=follow?pointer:zero
  this.speed.addScaledVector(v2.copy(goal).sub(this.cursor),Math.min(dt,.05)*32)
  this.speed.multiplyScalar(Math.exp(-dt*6.3))
  this.cursor.addScaledVector(this.speed,Math.min(dt,.05))
  const dx=this.cursor.x*.21,dy=this.cursor.y*.18
  let cx=blend(.021*Math.sin(clock*.67)+dx,x,free)
  let cy=blend(.05+.024*float+dy,y,free)
  let radius=blend(.142+.004*float,r,free)*Math.min(1,aspect*1.72)
  const orbit=this.phase*.37+.84
  const cross=Math.sin(orbit)
  const ox=wide*.357*Math.cos(orbit),oy=.049+(portrait?.233:.194)*Math.tanh(cross*2.6)

  cx=blend(cx,(-.39+.78*sweep)*wide,exit)
  cy=blend(cy,.152-.154*Math.sin(sweep*4.9+.13)+.038*Math.cos(h*15.),exit)
  radius=blend(radius,.047+.017*Math.sin(sweep*Math.PI),exit)
  cx=blend(cx,ox,rest);cy=blend(cy,oy,rest)
  radius=blend(radius,(.033+.024*Math.abs(cross))*Math.min(1,aspect*1.52),rest)
  cx=blend(cx,wide*.086*(1-sink),swim)
  cy=blend(cy,.177-.239*sink,swim)
  radius=blend(radius,.084*(1-.48*sink),swim)
  if(still){cx=0;cy=.05}
  const flight=Math.max((1-gate(2.23,2.98,t))*.99,gate(3.34,4.4,t)*(1-gate(4.86,6.75,t)),exit*(1-rest*.49)*(1-swim))
  return {cx,cy,radius,flight,orbit}
 }
 record(center:T.Vector2,r:number,dt:number,still:boolean){
  // Do not connect unrelated poses after a hard cut or a resize.
  if(Math.hypot(center.x-trail[0].x,center.y-trail[0].y)>.38)this.clearTrail()
  // Advect the train with a constant time lag even at low frame rates.
  // The large resting silhouette should not travel as a second body behind the head.
  const taper=still?0:gate(.035,.2,this.value)*(1-gate(.62,.85,this.value))
  for(let i=trail.length-1;i>=0;i--){
   if(!i||this.resetTrail||still)trail[i].set(center.x,center.y,r)
   else {
    const step=dt*43,j=Math.max(0,i-step),whole=Math.floor(j)
    trail[i].lerpVectors(trail[whole],trail[whole+1],j-whole)
    if(taper>0||trail[i].z>r*1.6){
     const limit=r*(1.15-.95*gate(0,22,i))
     trail[i].z=Math.min(trail[i].z,r*1.6,blend(.2,limit,taper))
    }
   }
  }
  this.resetTrail=false
 }
}
const zero=new T.Vector2(),v2=new T.Vector2()
