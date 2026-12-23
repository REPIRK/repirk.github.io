import {screenFilm} from './sound'

// The silent, looping passage is independent of the film. Scrubbing or closing a
// chapter must never replace the visitor's place or pause choice in the bay.
export function mountWater(bay:HTMLVideoElement,cinema:HTMLDialogElement,syncMedia:()=>void){
 const [film,test]=cinema.querySelectorAll('video')
 const play=document.querySelector<HTMLButtonElement>('#pauseReel')!
 const lights=document.querySelectorAll<HTMLButtonElement>('[data-light]')
 const navigation=cinema.querySelector('nav')!
 const experiment=cinema.querySelector<HTMLElement>('.experiment')!
 const cues=cinema.querySelectorAll<HTMLButtonElement>('.shot')
 const sound=document.getElementById('sound')!
 const resume=()=>bay.play().catch(()=>{bay.controls=true})
 function preview(){
  play.textContent=bay.paused?'▶':'Ⅱ'
  play.setAttribute('aria-label',bay.paused?'Play preview':'Pause preview')
  const night=bay.currentTime>=7
  lights.forEach((button,i)=>{
   const current=night===(i===1)
   button.setAttribute('aria-pressed',String(current))
   if(current)button.style.setProperty('--progress',Math.min(100,(bay.currentTime-7*i)/7*100)+'%')
  })
 }
 play.onclick=()=>bay.paused?resume():bay.pause()
 lights.forEach(button=>button.onclick=()=>{
  const start=Number(button.dataset.light)
  // A paused or motion-sensitive visitor can still choose either view.
  bay.currentTime=start+(bay.paused?3.6:0)
  if(bay.paused&&bay.readyState===0)bay.preload='auto'
  preview()
 })
 for(const type of ['play','pause','timeupdate','seeked'])bay.addEventListener(type,preview)
 preview()

 let active=film,wasPlaying=false
 function chapter(){
  const time=film.currentTime
  let current=0
  if(active===test)return
  cues.forEach((cue,i)=>{if(time>=Number(cue.dataset.time))current=i})
  cues.forEach((cue,i)=>cue.setAttribute('aria-pressed',String(i===current)))
 }
 function screen(at:number,isTest=false){
  const next=isTest?test:film
  if(!cinema.open){
   cinema.showModal()
   film.muted=sound.dataset.muted==='true'
   screenFilm(true)
   syncMedia()
  }
  if(next!==active)active.pause()
  active=next
  film.hidden=navigation.hidden=isTest
  test.hidden=experiment.hidden=!isTest
  active.currentTime=at
  active.play().catch(()=>{/* Native controls remain available. */})
  chapter()
 }
 film.addEventListener('timeupdate',chapter)
 cues.forEach(button=>button.onclick=()=>screen(Number(button.dataset.time)))
 experiment.querySelector('button')!.onclick=()=>{screen(0);film.focus()}
 document.getElementById('watch')!.onclick=()=>screen(0)
 cinema.addEventListener('close',()=>{
  if(cinema.open)return
  active.pause()
  screenFilm(false)
  syncMedia()
 })
 document.addEventListener('visibilitychange',()=>{
  if(!cinema.open)return
  if(document.hidden){wasPlaying=!active.paused;active.pause()}
  else if(wasPlaying)active.play().catch(()=>{})
 })
 const details=document.querySelector<HTMLDialogElement>('#notes')!
 const template=document.querySelector<HTMLTemplateElement>('#waterNotes')!
 document.querySelector<HTMLButtonElement>('[data-note="water"]')!.onclick=()=>{
  details.querySelector('div')!.replaceChildren(template.content.cloneNode(true))
  details.showModal()
  details.scrollTop=0
 }
 details.addEventListener('click',event=>{
  const button=(event.target as Element).closest<HTMLButtonElement>('[data-jump]')
  if(!button)return
  details.close()
  screen(Number(button.dataset.jump),button.id==='barrel')
 })
}
