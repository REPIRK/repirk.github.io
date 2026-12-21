import {screenFilm} from './sound'
import './vzn.css'

// Reuse one recording for the bridge interaction and the full, uncut film.
export function mountVzn(saveData:boolean){
 const section=document.querySelector<HTMLElement>('#vzn')!
 const city=section.querySelector<HTMLElement>('.city')!
 const video=city.querySelector('video')!
 const prompt=city.querySelector<HTMLButtonElement>('button')!
 const dialog=document.querySelector<HTMLDialogElement>('#vznFilm')!
 const label=prompt.querySelector('span')!
 const sound=document.querySelector<HTMLElement>('#sound')!
 // The prompt in the film is baked in. Hold the shot just before the first
 // letter, then cut to the first lights after the visitor submits the prompt.
 const dark=16.74,lights=19.06,cut=30.08
 let state:'poster'|'ready'|'playing'|'complete'|'film'='poster'
 let visible=false

 function finish(){
  video.pause()
  city.classList.remove('bridge','running')
  city.classList.add('complete')
  state='complete'
  label.textContent='Replay bridge'
  prompt.setAttribute('aria-label','Replay bridge recording')
  prompt.querySelector('b')!.textContent='↻'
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
  if(state==='ready'&&Math.abs(video.currentTime-dark)<.04)city.classList.add('bridge')
 }
 video.onplaying=()=>{
  if(state==='playing')city.classList.add('bridge')
 }
 video.ontimeupdate=()=>{
  if(state==='playing'&&!video.seeking&&video.currentTime>=cut)finish()
 }
 video.onerror=()=>{
  if(dialog.open)dialog.close()
  finish()
  prompt.hidden=true
  document.querySelector<HTMLButtonElement>('#indexFilm')!.disabled=true
  document.querySelector<HTMLButtonElement>('#watchVzn')!.disabled=true
  document.querySelector<HTMLButtonElement>('#watchVzn')!.textContent='Film unavailable'
 }
 prompt.onclick=()=>{
  if(state==='playing'){finish();return}
  state='playing'
  city.classList.remove('complete')
  city.classList.add('running')
  prompt.setAttribute('aria-label','Skip bridge recording')
  label.textContent='Skip'
  prompt.querySelector('b')!.textContent='→'
  video.currentTime=lights
  video.play().catch(()=>{if(state==='playing')finish()})
 }
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(visible&&!saveData)prepare()
  if(!visible&&state==='playing')finish()
 },{threshold:0}).observe(city)
 document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.repeat||!visible||prompt.hidden||e.target!==document.body||document.querySelector('dialog[open]'))return
  const rect=city.getBoundingClientRect()
  if(rect.top<innerHeight*.5&&rect.bottom>innerHeight*.5){
   e.preventDefault()
   prompt.click()
  }
 })
 function openFilm(){
  state='film'
  city.classList.remove('running','bridge')
  dialog.querySelector('div')!.append(video)
  video.controls=true
  video.muted=sound.dataset.muted==='true'
  video.currentTime=0
  dialog.showModal()
  screenFilm(true)
  video.play().catch(()=>{/* Native controls remain available. */})
 }
 document.querySelector<HTMLButtonElement>('#watchVzn')!.onclick=openFilm

 dialog.querySelectorAll<HTMLButtonElement>('[data-cue]').forEach(button=>{
  button.onclick=()=>{
   video.currentTime=Number(button.dataset.cue)
   video.play().catch(()=>{})
  }
 })
 dialog.onclose=()=>{
  finish()
  video.controls=false
  video.muted=true
  city.insertBefore(video,prompt)
  screenFilm(false)
 }
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)return
  if(state==='playing')finish()
  else if(state==='film')video.pause()
 })
 return dialog
}
