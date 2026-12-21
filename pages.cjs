const {chromium}=require('playwright'),assert=require('node:assert/strict'),{preview}=require('vite')
;(async()=>{
 const server=await preview({build:{outDir:'docs'},preview:{host:'127.0.0.1',port:4298}})
 try{
 for(const allow of [true,false]){
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--autoplay-policy='+(allow?'no-user-gesture-required':'document-user-activation-required')]})
  try{
   const p=await browser.newPage({viewport:{width:1280,height:720}})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
   await p.addInitScript(()=>{
    const orig=AudioNode.prototype.connect
    AudioNode.prototype.connect=function(to,...args){
     if(to instanceof AudioDestinationNode){window.soundMeter=this.context.createAnalyser();orig.call(this,soundMeter)}
     return orig.call(this,to,...args)
    }
   })
   await p.goto(server.resolvedUrls.local[0])

   await p.waitForTimeout(900)
   const state=()=>p.evaluate(()=>soundMeter.context.state)
   const level=()=>p.evaluate(()=>{const v=new Float32Array(soundMeter.fftSize);soundMeter.getFloatTimeDomainData(v);return Math.max(...v)})
   const initial=await state()
   console.log({allow,initial,label:await p.innerText('#sound')})
   assert.equal(initial,allow?'running':'suspended')
   if(!allow)await p.mouse.click(543,379)
   await p.waitForFunction(()=>document.querySelector('#sound').getAttribute('aria-pressed')==='true')
   await p.waitForTimeout(800)
   assert(await level()>.0001)
   await p.click('#sound');await p.mouse.click(650,390)
   await p.keyboard.press('ArrowRight')
   await p.waitForTimeout(1350)
   assert.equal(await p.getAttribute('#sound','aria-pressed'),'false')
   assert(await level()<.0001)
   await p.click('#sound');await p.waitForTimeout(700);assert(await level()>.0001)
   // Opening the film from the index must honor mute and return to VZN.
   await p.click('#sound')
   await p.click('#menu');await p.click('#indexFilm')
   const film=p.locator('#vznFilm video')
   await p.waitForFunction(()=>document.querySelector('#vznFilm video')?.currentTime>.2)
   assert(await film.evaluate(v=>v.muted&&v.controls&&v.duration===50))
   await p.keyboard.press('Escape')
   await p.waitForSelector('#vzn .city.complete')
   assert(await p.locator('#vzn video').evaluate(v=>v.paused&&v.muted))
   await p.click('#sound')
   await p.click('#lightBridge')
   await p.waitForFunction(()=>document.querySelector('#vzn video').currentTime>19.5)
   assert(await p.locator('#vzn video').evaluate(v=>v.muted&&!v.paused&&v.currentTime<30.5))
   await p.click('#watchVzn')
   await p.waitForTimeout(1000)
   assert(await film.evaluate(v=>!v.muted&&!v.paused&&v.currentTime>0&&v.currentTime<5))
   assert(await level()<.0001,'The score must fade out during the film')
   await p.click('#vznFilm [data-cue="36.67"]')
   await p.waitForFunction(()=>document.querySelector('#vznFilm video').currentTime>37)
   await p.keyboard.press('Escape');await p.waitForTimeout(900)
   assert(await level()>.0001,'The score must return after the film')
   // Asya should remember a bridge that the visitor has actually lit.
   await p.evaluate(()=>document.querySelector('#asya').scrollIntoView({behavior:'instant'}))
   await p.waitForFunction(()=>document.querySelector('#recall').textContent==='You lit the bridge.')
   assert.deepEqual(errors,[])
   assert.equal(await p.evaluate(()=>document.querySelectorAll('video').length>=2),true)
  }finally{await browser.close()}
 }
 }finally{server.httpServer.close()}
})()
