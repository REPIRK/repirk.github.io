const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await browser.newPage({offline:true,viewport:{width:1280,height:720}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{
   let t=0,callbacks=[]
   window.requestAnimationFrame=fn=>callbacks.push(fn)
   window.step=n=>{while(n--){t+=67;const batch=callbacks;callbacks=[];batch.forEach(fn=>fn(t))}}
  })
  await p.goto(require('url').pathToFileURL(require('path').resolve('dist/Portfolio.html')).href)
  await p.evaluate(()=>document.fonts.ready)
  const step=n=>p.evaluate(n=>step(n),n)
  const reset=async()=>{await p.evaluate(()=>document.querySelector('#again').click());await step(172)}
  const move=(x,y,n=1)=>p.mouse.move(x,y,{steps:n})
  const selection=()=>p.evaluate(()=>getSelection().toString())
  const save=async()=>{
   await step(48)
   return p.evaluate(()=>{
    const button=document.querySelector('#keep')
    if(button.hidden)return []
    button.click()
    const path=JSON.parse(localStorage.getItem('av-constellation-v1'))
    button.click()
    return path
   })
  }
  await reset()
  await move(704,320);await p.mouse.down();await move(950,320,22)
  await step(6);await p.mouse.up();await move(950,590,23);await step(4)
  const path=await save()
  console.log('release',{samples:path.length,verticalRange:Math.max(...path.map(q=>q.y))-Math.min(...path.map(q=>q.y))})
  await reset()
  await move(704,320);await p.mouse.down()
  await move(650,684,25);await step(2);await p.mouse.up()
  console.log('selected during drag',JSON.stringify((await selection()).slice(0,50)))
  assert(path.length>=6&&path.every(q=>Math.abs(q.y)<.001),'The cursor after mouseup must not become ink')
  assert.equal(await selection(),'')
  await reset()
  await move(704,320);await step(9);await move(1130,566,27)
  assert.deepEqual(await save(),[],'Hover alone cannot leave a drawing')
  for(const exit of ['blur','Escape','lostpointercapture','pointercancel','boundary']){
   await reset();await move(704,320);await p.mouse.down();await move(934,320,20);await step(3)
   if(exit==='Escape')await p.keyboard.press('Escape')
   else if(exit==='blur')await p.evaluate(()=>window.dispatchEvent(new Event('blur')))
   else if(exit==='boundary')await move(1290,320)
   else await p.evaluate(kind=>{
    const home=document.querySelector('#home')
    if(kind==='lostpointercapture')home.releasePointerCapture(1)
    else home.dispatchEvent(new PointerEvent(kind,{pointerId:1,bubbles:true}))
   },exit)
   await move(904,570,20);await p.mouse.up()
   const ink=await save()
   assert(ink.length>=6&&ink.every(q=>Math.abs(q.y)<.001),exit)
  }
  await reset()
  await move(704,320);await p.mouse.down();await move(928,320,20);await p.mouse.up()
  await move(928,484,10);await step(26);await p.mouse.down()
  await move(704,484,20);await p.mouse.up()
  const multi=await save()
  assert.equal(multi.filter(s=>s.lift).length,2)
  assert(multi.every(s=>Math.abs(s.y)>.25))
  assert.deepEqual(errors,[])
  await p.evaluate(()=>{document.querySelector('#again').click();step(127);scrollTo({top:120,behavior:'instant'});step(65)})
  const spark=await p.locator('#sparkTarget').boundingBox()
  assert(spark&&Math.abs(spark.y+spark.height/2-320)<2,'Small scroll keeps the offer alive and aligned')
  await move(704,320);await p.mouse.down();await move(890,320,18);await p.mouse.up()
  assert((await save()).length>=6,'Light can still be taken after a small scroll')
  console.log('Release, selection, hover, cancellation, pointer capture and distinct strokes passed.')
 }finally{await browser.close()}
})()
