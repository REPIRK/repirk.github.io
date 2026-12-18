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
   assert.deepEqual(errors,[])
   assert.equal(await p.evaluate(()=>document.querySelectorAll('video').length>=2),true)
  }finally{await browser.close()}
 }
 }finally{server.httpServer.close()}
})()
