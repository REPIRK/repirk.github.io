const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({offline:true,viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{
   let queue=[],t=0
   window.requestAnimationFrame=f=>queue.push(f)
   window.step=n=>{while(n--){const run=queue;queue=[];t+=50;run.forEach(f=>f(t))}}
  })
  await p.goto(require('url').pathToFileURL(require('path').resolve('dist/Portfolio.html')).href)
  const client=await p.context().newCDPSession(p)
  const step=n=>p.evaluate(n=>step(n),n)
  const draw=async (x,y,dx,dy)=>{
   for(let i=0;i<=11;i++){
    await client.send('Input.dispatchTouchEvent',{
     type:i===0?'touchStart':i===11?'touchEnd':'touchMove',
     touchPoints:i===11?[]:[{x:x+i*dx,y:y+i*dy}]
    })
    await step(1)
   }
  }
  await step(224)
  assert.equal(await p.locator('#paper,#draw,#invite').count(),0)
  await p.touchscreen.tap(62,222)
  await step(10)
  assert.equal(await p.isVisible('#keep'),false)
  await draw(158,399,11,2)
  await step(32)
  await draw(160,403,11,2)
  assert.equal(await p.evaluate(()=>scrollY),0)
  await step(48)
  assert(await p.isVisible('#keep'))
  assert.equal(await p.evaluate(()=>localStorage.getItem('av-constellation-v1')),null)
  await draw(42,743,0,-12)
  await p.waitForTimeout(240)
  assert(await p.evaluate(()=>scrollY>20))
  await p.evaluate(()=>{document.querySelector('#contact').scrollIntoView({behavior:'instant'});step(20)})
  await p.evaluate(()=>document.querySelector('#keep').click())
  const ink=await p.evaluate(()=>JSON.parse(localStorage.getItem('av-constellation-v1')))
  assert.equal(ink.filter(s=>s.lift).length,2)
  assert(ink.at(-1).t>ink[0].t)
  assert.deepEqual(errors,[])
  console.log('Touch tap, two strokes, timing, consent and native scroll passed.')
 }finally{await b.close()}
})()
