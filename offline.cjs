const {chromium}=require('playwright'),assert=require('assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const p=await b.newPage({offline:true,viewport:{width:1366,height:768}})
 p.setDefaultTimeout(6500)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
 await p.goto(require('url').pathToFileURL(require('path').resolve('dist/Portfolio.html')).href)
 const wait=ms=>p.waitForTimeout(ms),jump=id=>p.evaluate(id=>document.querySelector(id).scrollIntoView({behavior:'instant'}),id)
 const snap=async file=>p.screenshot({path:'../'+file+'.jpg',quality:94})
 await p.waitForTimeout(500)
 assert(await p.evaluate(()=>document.fonts.check('20px Bodoni')&&document.fonts.check('20px Manrope')))
 await p.mouse.move(430,380)
 await wait(3850);await snap('arrival')
 if(await p.getAttribute('#sound','aria-pressed')!=='true')await p.click('#sound')
 await wait(850)
 assert.equal(await p.getAttribute('#sound','aria-pressed'),'true')
 await p.mouse.move(872,375);await p.mouse.down();await wait(700);await snap('meeting');await p.mouse.up()
 await jump('#intro');await wait(980)
 await jump('#water');await wait(1100);await snap('surface')
 await wait(2210);await snap('oceanEnd')
 for(const v of ['#reel','#wash']){
 await jump(v);await wait(1300);assert(await p.locator(v+' video').evaluate(v=>!v.error&&v.currentTime>0))
 }
 for(const v of ['#contact','#intro','#water','#asya','#home']){await jump(v);await wait(140)}
 await wait(1600);await snap('back')
 await p.reload();await wait(1600);await snap('again')
 assert.deepEqual(errors,[])
 console.log('Offline run, sound, fonts, video, reverse scroll, reload passed.')
}finally{await b.close()}
})()
