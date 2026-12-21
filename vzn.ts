import {ring,screenFilm} from './sound'
import {gate} from './passage'
import {gem,light,Memory} from './constellation'
import {companion} from './traces'
import './vzn.css'

type Point={x:number,y:number}
const mix=(a:number,b:number,f:number)=>a+(b-a)*f
const mobile=matchMedia('(max-aspect-ratio:1/1), (max-width:760px) and (orientation:portrait)')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')

// The bridge and the trailer share one recording. The creature, spark and
// constellation all live in the page's existing particle and trail layers.
export function mountVzn(saveData:boolean,memory:Memory){
 const section=document.querySelector<HTMLElement>('#vzn')!
 const main=section.parentElement!
 const city=section.querySelector<HTMLElement>('.city')!
 const video=city.querySelector('video')!
 const prompt=section.querySelector<HTMLButtonElement>('#lightBridge')!
 const label=prompt.querySelector('span')!
 const dialog=document.querySelector<HTMLDialogElement>('#vznFilm')!
 const sound=document.querySelector<HTMLElement>('#sound')!
 const line=section.querySelector<HTMLElement>('#bridgeLine')!
 const next=section.querySelector<HTMLElement>('.nextGame')!
 const watch=document.querySelector<HTMLButtonElement>('#watchVzn')!
 const dark=16.74,lights=19.06,cut=30.08
 let state:'poster'|'ready'|'casting'|'playing'|'complete'|'film'='poster'
 let visible=false,lit=false,timer=0,castStart=0,bell=0
 let drag:Point|null=null,release:Point|null=null
 const start={x:0,y:0}
 const faceHit={x:0,y:0,r:0}
 // A tap on the creature itself is a second way to accept the invitation.
 const onFace=(e:MouseEvent)=>e.target===section&&
  Math.hypot(e.clientX-faceHit.x,e.clientY-faceHit.y)<faceHit.r
 section.addEventListener('pointermove',e=>{
  section.style.cursor=onFace(e)?'pointer':''
 })
 section.addEventListener('click',e=>{
  if(onFace(e)&&!playing()&&state!=='complete'&&state!=='film'&&!prompt.hidden)cast()
 })
 const playing=()=>state==='playing'||state==='casting'
 const mode=(cls:string,text:string,aria:string)=>{
  section.style.cursor=''
  city.className='city '+cls
  label.textContent=text
  prompt.setAttribute('aria-label',aria)
 }
 function finish(){
  clearTimeout(timer)
  drag=release=null
  video.pause()
  state='complete'
  mode('complete','Replay bridge','Replay bridge recording')
 }
 function prepare(){
  if(state!=='poster'||video.error)return
  state='ready'
  video.preload='metadata'
  video.currentTime=dark
 }
 video.onloadedmetadata=()=>{
  if(state==='ready'&&Math.abs(video.currentTime-dark)>.04)video.currentTime=dark
 }
 video.onseeked=()=>{
  if(state==='ready'&&Math.abs(video.currentTime-dark)<.04)city.className='city bridge'
 }
 video.onplaying=()=>{
  if(state==='playing')city.className='city running bridge'
 }
 video.ontimeupdate=()=>{
  if(state!=='playing'||video.seeking)return
  if(video.currentTime>=cut){finish();return}
  const text=video.currentTime>26.3?'A separate playtest checked the crossing.':
   video.currentTime>22.4?'It placed 16 lights in the running game.':'I asked an AI agent to light the bridge.'
  if(text!==line.textContent)line.textContent=text
 }
 video.onerror=()=>{
  if(dialog.open)dialog.close()
  finish()
  prompt.hidden=true
  document.querySelector<HTMLButtonElement>('#indexFilm')!.disabled=true
  watch.disabled=true
  watch.textContent='Film unavailable'
 }
 function run(){
  if(state!=='casting')return
  state='playing'
  mode('running bridge','Skip','Skip bridge recording')
  line.textContent='I asked an AI agent to light the bridge.'
  video.currentTime=lights
  video.play().catch(()=>{if(state==='playing')finish()})
 }
 function cast(){
  if(playing()){finish();return}
  if(state==='film'||video.error)return
  state='casting'
  castStart=performance.now()
  bell=0
  mode('casting bridge','Skip','Skip bridge recording')
  video.currentTime=dark
  ring(0,0,.08)
  if(reduced.matches)run()
  else timer=window.setTimeout(run,1100)
 }
 prompt.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||playing()||reduced.matches)return
  start.x=e.clientX;start.y=e.clientY
  prompt.setPointerCapture(e.pointerId)
 }
 prompt.onpointermove=e=>{
  if(!prompt.hasPointerCapture(e.pointerId))return
  if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>5)drag={x:e.clientX,y:e.clientY}
 }
 prompt.onpointerup=e=>{
  if(!prompt.hasPointerCapture(e.pointerId))return
  release=drag;drag=null
 }
 prompt.onpointercancel=()=>{drag=release=null}
 prompt.onclick=cast
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  main.classList.toggle('crossing',visible)
  if(visible&&!saveData)prepare()
  if(!visible&&playing())finish()
 },{threshold:0}).observe(city)
 if(saveData)city.classList.add('loading')
 document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.repeat||!visible||prompt.hidden||e.target!==document.body||document.querySelector('dialog[open]'))return
  const rect=city.getBoundingClientRect()
  if(rect.top<innerHeight*.5&&rect.bottom>innerHeight*.33){
   e.preventDefault()
   prompt.click()
  }
 })
 watch.onclick=()=>{
  clearTimeout(timer)
  state='film'
  city.className='city complete'
  dialog.querySelector('div')!.append(video)
  video.controls=true
  video.muted=sound.dataset.muted==='true'
  video.currentTime=0
  dialog.showModal()
  screenFilm(true)
  video.play().catch(()=>{/* Native controls remain available. */})
 }
 dialog.querySelectorAll<HTMLButtonElement>('[data-cue]').forEach(button=>{
  button.onclick=()=>{
   video.currentTime=Number(button.dataset.cue)
   video.play().catch(()=>{})
  }
 })
 dialog.onclose=()=>{
  if(dialog.open)return
  finish()
  video.controls=false
  video.muted=true
  city.append(video)
  screenFilm(false)
 }
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)return
  if(playing())finish()
  else if(state==='film')video.pause()
 })

 // Screen-space path, projected into the same units as the creature in main.ts.
 function pose(clock:number,pointer:Point,active:boolean,still:boolean,glassCenter:Point){
  const w=innerWidth,h=innerHeight,aspect=w/h,m=mobile.matches
  const box=section.getBoundingClientRect(),street=city.getBoundingClientRect()
  const world=(p:Point)=>({x:(p.x-w*.5)/h,y:.5-p.y/h})
  if(playing()&&box.top<-.2*h)finish()
  const complete=state==='complete'
  const away=gate(.04,.53,-box.top/h),arrive=1-gate(.03,.5,box.top/h)
  const phase=state==='playing'?Math.max(0,video.currentTime-lights):0
  const cast=state==='casting'?gate(0,1.1,(performance.now()-castStart)/1000):state==='playing'?1:0
  const ready=!playing()&&!complete&&!prompt.hidden
  const f=still?0:gate(.1,3.15,phase)
  const home={x:w*.5,y:box.top+box.height*(m?.46:.54)}
  const at=drag||release||home
  const tip={x:mix(at.x,home.x,cast),y:mix(at.y,home.y,cast)}
  const p=world(tip)
  const attention=active?1-gate(.04,.31,Math.hypot(pointer.x-p.x,pointer.y-p.y)):0
  const bob=still?0:Math.sin(clock*1.63)*.012
  const focus=ready?attention:0
  let x=complete?(m?.73:.745):mix(m?.72:.655,.5,f)
  let y=complete?(m?.274:.78):mix(m?.325:.34,m?.44:.49,f)-Math.sin(f*Math.PI)*.079
  x+=focus*(m?-.035:-.026)
  y+=bob+focus*.032
  if(drag){
   x+=Math.max(-.16,Math.min(.16,(drag.x-home.x)*.38/w))
   y+=Math.max(-.1,Math.min(.1,(drag.y-home.y)*.38/h))
  }
  const r=Math.min(m?.062:.106,aspect*.13)*(complete?.61:1)
  const size=r*(1+.06*focus)*(1-.27*cast)*(1-gate(1.75,3.54,phase))
  const flight=Math.sin(away*Math.PI)
  const portal=world(glassCenter)
  const dive=still?0:gate(m?.24:.105,.49,-box.top/h)
  // Follow the moving aperture even when the windshield is only half-height.
  const cx=mix(aspect*(mix(mix(.88,x,arrive),m?.92:.75,away)-.5),portal.x,dive)
  const cy=mix(mix(mix(.12,.5-y,arrive),m?.03:-.13,away),portal.y,dive)
  const journeySize=size*(.35+.65*arrive)*(1-.56*away)*(1-.93*dive)
  const reach=ready||state==='casting'?arrive*(1-away)*(1-gate(.36,.97,cast)):0
  const game=complete&&!m?next.getBoundingClientRect():null
  const point=game?world({x:game.left-18,y:game.top+game.height*.5}):null
  const offer=point?gate(.1,.97,arrive)*(1-gate(0,.35,away)):0
  const arm=offer?point:reach>0?p:null
  const gaze=arm||{x:complete?aspect*.32:0,y:complete?-.4:-.08}
  if(phase>.38&&state==='playing'){
   lit=true
   const cues=[.38,1.06,1.81,2.62]
   if(bell<cues.length&&phase>=cues[bell]){
    ring(bell%2?.26:-.26,[0,1,3,2][bell],.057)
    bell++
   }
  }
  function paint(c:CanvasRenderingContext2D,face:Point,radius:number,fallback:boolean){
   faceHit.x=w/2+face.x*h;faceHit.y=(.5-face.y)*h
   faceHit.r=visible&&ready?radius*h*1.3:0
   if(!visible)return
   c.save()
   const fade=arrive*(1-away)
   if(fallback&&radius>0)companion(c,w/2+face.x*h,(.5-face.y)*h,radius*h,clock,0,0,lit)
   c.globalCompositeOperation='lighter'
   if(point&&game&&offer){
    c.globalAlpha=offer
    gem(c,{x:game.left-18,y:game.top+game.height*.5},6,false)
   }
   if(ready||state==='casting'){
    c.globalAlpha=fade*(1-gate(.76,1,cast))
    const span=Math.min(96,Math.min(w,h)*(m?.12:.09))
    if(!still)memory.bridgeTrace(c,clock,tip,span,cast)
    light(c,tip,span*(.69+focus*.22))
    gem(c,tip,(still?8:9+1.6*Math.sin(clock*3.6))+focus*3,false)
   }
   // Two streams leave the spark and meet the first two practical lights.
   if(!still&&playing()&&phase<1.1){
    const t=cast*.76+phase*.61
    for(const side of [-1,1]){
     for(let i=0;i<60;i++){
      const q=t-i*.008
      if(q<=0||q>=1.2)continue
      const u=gate(0,1,q),arc=Math.sin(Math.PI*u)
      const pos={x:mix(home.x,w*(.5+side*.38),u),y:mix(home.y,street.top+street.height*.76,u)-arc*street.height*.18}
      c.globalAlpha=fade*(1-i/60)*(1-gate(.95,1.2,q))*(1-gate(.55,1,phase))
      if(!i)gem(c,pos,9,false)
      else{
       c.fillStyle='#ffd393'
       c.fillRect(pos.x+arc*Math.sin(i*5)*3,pos.y+arc*Math.cos(i*8)*6,2,2)
      }
     }
    }
   }
   c.restore()
  }
  return {cx,cy,size:journeySize,arm,reach:Math.max(reach,offer),gaze,paint,
   wind:still?0:Math.max(flight*.78,Math.sin(f*Math.PI)*.46),warm:complete||playing()?1:focus*.5}
 }
 return {dialog,pose,get lit(){return lit},reset(){
  lit=false
  if(playing())finish()
  if(state==='complete'&&!video.error){
   state='poster'
   mode(saveData?'loading':'','Light the bridge','Light the bridge — play recorded demo')
  }
 }}
}
