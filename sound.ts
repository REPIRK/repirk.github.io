import {CONTACT,VZN} from './chapter'
let ctx:AudioContext, master:GainNode, filter:BiquadFilterNode, pan:StereoPannerNode
let movingAir:AudioBufferSourceNode,airFilter:BiquadFilterNode,echo:GainNode
let bed:GainNode,stream:GainNode, stereo:StereoPannerNode
let enabled=false,chapter=0,ready:Promise<void>,drop:AudioBuffer
const tracks:GainNode[]=[]
const sources=[
 new URL('./assets/night.mp3',import.meta.url),
 new URL('./assets/waves.mp3',import.meta.url),
 new URL('./assets/embers.mp3',import.meta.url),
 new URL('./assets/reach.mp3',import.meta.url),
 new URL('./assets/birds.mp3',import.meta.url),
 new URL('./assets/stream.mp3',import.meta.url),
 new URL('./assets/wind.mp3',import.meta.url),
 new URL('./assets/memory.mp3',import.meta.url),
 new URL('./assets/chime.mp3',import.meta.url)
]
const levels=[
 [.32,0,0,0,0,0,.055,0],
 [.29,0,.068,0,0,0,.053,.12],
 [.11,.36,0,0,0,0,.087,0],
 [.26,.28,.06,0,0,.29,0,0],
 [.075,0,.18,0,0,0,0,.46],
 [.19,0,.075,0,0,0,.13,0],
 [0,0,.037,0,.24,.12,.049,0],
 [.24,0,.118,0,0,0,.032,.08],
 [.21,0,.06,0,0,0,.05,.17],
 [.18,0,.13,0,0,0,.046,.3]
]
let keys:AudioBufferSourceNode,chime:AudioBuffer
let phrase:AudioBufferSourceNode|undefined,voicePan:StereoPannerNode|undefined
let heard=false
export function approach(x:number,arrival:boolean,dive:number){
 if(!arrival)heard=false
 if(!enabled)return
 const now=ctx.currentTime
 const depth=chapter===3||chapter===2?dive:0
 filter.frequency.setTargetAtTime(12600*Math.exp(-3.28*depth),now,.16)
 if(voicePan)voicePan.pan.setTargetAtTime(Math.min(.87,Math.max(-.87,x)),now,.12)
 if(!heard&&arrival&&chime&&chapter===0){
  heard=true
  const src=ctx.createBufferSource()
  const gain=ctx.createGain()
  voicePan=ctx.createStereoPanner()
  voicePan.pan.value=Math.min(.86,Math.max(-.86,x))
  src.buffer=chime;gain.gain.value=.206
  src.connect(voicePan).connect(gain).connect(filter)
  src.onended=()=>{if(phrase===src){voicePan=undefined;phrase=undefined}}
  src.start();phrase=src
 }
}

function beginPiano(buffer:AudioBuffer){
 keys=ctx.createBufferSource();keys.buffer=buffer;keys.loop=true
 keys.connect(tracks[7]);keys.start()
}
// Only the passing wind changes pitch. Water and piano keep their original timing.
export function drift(x:number,wind:number,journey:number,hush=0,swoop=0,room=0){
 if(!enabled||!stream)return
 const swell=Math.exp(-((journey-1.72)**2)*81)
 const now=ctx.currentTime
 movingAir.playbackRate.setTargetAtTime(.74+.085*swoop,now,.11)
 airFilter.frequency.setTargetAtTime(1230+1110*Math.abs(swoop)-420*room,now,.13)
 echo.gain.setTargetAtTime(.18*room,now,.22)
 bed.gain.setTargetAtTime(1-.95*hush,now,.096)
 stereo.pan.setTargetAtTime(Math.min(.93,Math.max(-.93,x)),now,.068)
 stream.gain.setTargetAtTime(.39*wind+.31*swell,now,.121)
}
export function landscape(i:number){
 if(enabled&&i!==chapter&&(i===4||i===CONTACT)&&keys){
  const tail=tracks[7],now=ctx.currentTime
  tail.gain.setTargetAtTime(0,now,.21)
  keys.stop(now+1.45)
  const track=tracks[7]=ctx.createGain()
  track.gain.value=0;track.connect(filter)
  beginPiano(keys.buffer)
 }
 chapter=i
 if(!enabled)return
 tracks.forEach((g,k)=>g.gain.setTargetAtTime(levels[i][k],ctx.currentTime,.86))
 filter.frequency.setTargetAtTime(i===3?510:12500,ctx.currentTime,.51)
}
let touched=-10
// A quiet D/A/E figure, routed through the existing mute and room mix.
export function ring(x:number,index:number,level:number){
 if(!enabled||screening||(chapter!==0&&chapter!==VZN))return
 const voice=ctx.createOscillator(),gain=ctx.createGain(),position=ctx.createStereoPanner()
 const t=ctx.currentTime
 voice.frequency.value=[293.665,440,587.33,659.255][index]
 position.pan.value=Math.max(-.8,Math.min(.8,2*x-1))
 gain.gain.setValueAtTime(0,t)
 gain.gain.linearRampToValueAtTime(level,t+.032)
 gain.gain.exponentialRampToValueAtTime(.0001,t+1.5)
 voice.connect(gain).connect(position).connect(filter)
 voice.start(t);voice.stop(t+1.52)
}
export function touch(x:number){
 if(!enabled||!drop||ctx.currentTime-touched<2.5)return
 touched=ctx.currentTime
 const src=ctx.createBufferSource(),g=ctx.createGain()
 src.buffer=drop;src.playbackRate.value=.81+Math.random()*.18
 pan.pan.setTargetAtTime(Math.min(.86,Math.max(-.86,x)),touched,.04)
 g.gain.value=.19;src.connect(g).connect(pan);src.start()
}
async function init(){
 master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination)
 filter=ctx.createBiquadFilter();filter.frequency.value=12000;bed=ctx.createGain();filter.connect(bed);bed.connect(master)
 pan=ctx.createStereoPanner();pan.connect(master)
 const decoded=await Promise.allSettled(sources.map(async (url,i)=>{
  const data=await ctx.decodeAudioData(await (await fetch(url)).arrayBuffer())
  if(i===8){chime=data;return}
  if(i===3){drop=data;return}
  if(i===7){
   const g=tracks[i]=ctx.createGain();g.gain.value=levels[chapter][i];g.connect(filter);beginPiano(data);return
  }
  if(i===6){
   const voice=movingAir=ctx.createBufferSource(),tone=airFilter=ctx.createBiquadFilter()
   tone.type='lowpass';tone.frequency.value=1230
   stream=ctx.createGain();stream.gain.value=0
   stereo=ctx.createStereoPanner()
   voice.buffer=data;voice.loop=true;voice.playbackRate.value=.74
   voice.connect(tone).connect(stream).connect(stereo).connect(master)
   // Short, dark early reflections leave the distant pass in the opposite ear.
   echo=ctx.createGain();echo.gain.value=0
   stream.connect(echo)
   for(const [delay,side] of [[.066,-.68],[.112,.52]]){
    const tap=ctx.createDelay(.2),panner=ctx.createStereoPanner()
    tap.delayTime.value=delay;panner.pan.value=side
    echo.connect(tap).connect(panner).connect(master)
   }
   voice.start(0,2)
  }
  const g=tracks[i]=ctx.createGain(),src=ctx.createBufferSource()
  src.buffer=data;src.loop=true;g.gain.value=levels[chapter][i]
  src.connect(g).connect(filter);src.start()
 }))
 // A missing accent should not mute every other layer.
 if(decoded.every(result=>result.status==='rejected'))throw Error('No playable audio')
}
let screening=false
export function screenFilm(open:boolean){
 screening=open
 if(master)master.gain.setTargetAtTime(enabled&&!open?.71:0,ctx.currentTime,open?.07:.38)
}
export function setupSound(button:HTMLButtonElement){
 let wanted=true,loaded=false
 const label=button.querySelector('span')!
 function reflect(){
  const running=!!ctx&&ctx.state==='running'
  enabled=loaded&&wanted&&running&&!document.hidden
  label.textContent=!wanted?'Sound off':running?'Sound on':'Enable sound'
  button.setAttribute('aria-pressed',String(wanted&&running))
  button.title=wanted&&running?'Mute':'Play sound'
  if(!loaded)return
  master.gain.cancelScheduledValues(ctx.currentTime)
  master.gain.setTargetAtTime(enabled&&!screening?.71:0,ctx.currentTime,enabled?.38:.1)
  if(enabled)landscape(chapter)
 }
 function start(){
  if(!wanted||document.hidden)return
  try{
   if(!ctx){
    ctx=new AudioContext()
    ctx.onstatechange=reflect
    ready=init()
    ready.then(()=>{loaded=true;reflect()}).catch(()=>{button.disabled=true;label.textContent='No audio'})
   }
   if(ctx.state!=='running')void ctx.resume().then(reflect).catch(reflect)
   reflect()
  }catch{button.disabled=true;label.textContent='No audio'}
 }
 function unlock(e:Event){
  if(!wanted||ctx?.state==='running'||button.contains(e.target as Node))return
  start()
 }
 for(const type of ['pointerdown','pointerup','keydown','click'])document.addEventListener(type,unlock,true)
 button.dataset.muted='false'
 button.onclick=()=>{
  wanted=!(wanted&&ctx?.state==='running')
  button.dataset.muted=String(!wanted)
  if(wanted)start()
  else reflect()
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){reflect();if(ctx)void ctx.suspend()}
  else if(wanted)start()
 })
 start()
}
