const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1300,height:750}})
p.on('console',m=>console.log(m.text().slice(0,500)));p.on('pageerror',e=>console.log(e.message))
await p.goto(require('url').pathToFileURL(require('path').resolve('dist/Portfolio.html')).href)
const wait=ms=>p.waitForTimeout(ms)
const snap=async name=>{await p.screenshot({path:'../'+name+'.jpg',quality:87});console.log(name,await p.evaluate(()=>[scrollY,document.body.scrollWidth]))}
await p.mouse.move(900,300)
await wait(4600);await snap('home')
await p.mouse.move(422,345);await wait(1250);await snap('hand')
for(let size of [1300,390]){
if(size<500)await p.setViewportSize({width:390,height:844})
for(let id of ['intro','water','reel','asya','wash','more','about','contact']){
await p.evaluate(id=>document.getElementById(id).scrollIntoView({behavior:'instant'}),id)
if(id==='water'){await wait(1150);await snap('mirror'+size);await wait(2450)}else await wait(id==='wash'?2250:1430)
await snap(id+size)
if(id==='reel'||id==='wash')console.log(await p.evaluate(()=>Array.from(document.querySelectorAll('video'),v=>[v.currentTime,v.error?.message,v.paused])))
}
}
}finally{await b.close()}
})()
