const {chromium}=require('playwright'), assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const width=+(process.argv[2]||1100)
 const page=await browser.newPage({offline:true,viewport:{width,height:width<600?844:Math.round(width*.566)}})
 let errors=[]
 page.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,1600));errors.push(m.text())}})
 page.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 await page.addInitScript(()=>{
  let callbacks=[]
  window.requestAnimationFrame=fn=>callbacks.push(fn)
  let time=10
  window.step=()=>{time+=67;const c=callbacks;callbacks=[];c.forEach(fn=>fn(time))}
 })
 await page.goto(require('url').pathToFileURL(require('path').resolve('dist/Portfolio.html')).href)
 await page.evaluate(()=>document.fonts.ready)
 async function snap(n,frame,h){
  await page.evaluate(([frame,h])=>{
   if(h!=null)scrollTo({top:h*document.querySelector('#intro').offsetTop,behavior:'instant'})
   for(let i=0;i<frame;i++)step()
  },[frame,h])
  if(errors.length)throw Error('Rendering error')
  await page.screenshot({path:'../seq'+width+'-'+n+'.jpg',quality:94})
  console.log(n)
 }
 if(process.argv[3]!=='skip'){
 await snap('fly',22);await snap('turn',23);await snap('swoop',25);await snap('face',30)
 }else await page.evaluate(()=>scrollTo({top:innerHeight,behavior:'instant'}))
 await snap('arc',14,.53);await snap('burst',9,.69)
 await snap('title',17,1)
 await snap('rain',10,1.55)
 await snap('mirror',11,1.59);await snap('dive',9,1.77)
 await snap('sea',17,2)
 const opacity=selector=>page.locator(selector).evaluate(el=>Number(getComputedStyle(el).opacity))
 assert.equal(await opacity('.waterName'),1)
 await snap('reverse',25,1)
 assert.equal(await opacity('#intro p'),1)
 assert.equal(await opacity('.waterName'),0)
 await snap('reset',22,0)
 assert.equal(await opacity('#intro p'),0)
 // A short wheel movement must not strand the creature or half-form the name.
 await snap('nudge',24,.185)
 assert.equal(await opacity('#intro p'),0)
 await snap('writing',5,.53)
 assert.equal(await opacity('#intro p'),0,'The signature needs a lead-in')
 await snap('written',32,.53)
 assert.equal(await opacity('#intro p'),1,'The gesture must finish without more scrolling')
 await snap('homeAgain',25,0)
 assert.equal(await opacity('#intro p'),0)
 await snap('fast',56,2)
 assert.equal(await opacity('.waterName'),1)
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
