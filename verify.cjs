const {chromium}=require('playwright'),assert=require('assert/strict'),fs=require('fs')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1120,height:720},reducedMotion:'reduce'})
p.setDefaultTimeout(6000)
const errors=[]
p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,220))})
await p.addInitScript(()=>{const orig=AudioNode.prototype.connect;AudioNode.prototype.connect=function(to,...args){if(to instanceof AudioDestinationNode){window.level=this.context.createAnalyser();orig.call(this,window.level)}return orig.call(this,to,...args)}})
await p.goto(require('url').pathToFileURL(require('path').resolve('dist/Portfolio.html')).href)
const wait=ms=>p.waitForTimeout(ms),jump=id=>p.evaluate(id=>document.querySelector(id).scrollIntoView({behavior:'instant'}),id)
if(await p.getAttribute('#sound','aria-pressed')!=='true')await p.mouse.click(490,350)
await wait(750)
assert.equal(await p.getAttribute('#sound','aria-pressed'),'true')
const audio=()=>p.evaluate(()=>{const x=new Float32Array(level.fftSize);level.getFloatTimeDomainData(x);return Math.max(...x)})
const peak=await audio();assert(peak>.0001&&peak<1)
await p.click('#sound');await wait(1500);const mute=await audio();assert(mute<.0001)
console.log({peak,mute})
await jump('#water');await wait(3350);await jump('#asya');await wait(250)
assert.match(await p.innerText('#recall'),/water/);assert.equal(await p.locator('#stars').count(),0)
await p.click('#lab');assert(await p.isVisible('aside'));await p.click('#closeLab')
await p.click('#menu');await p.click('#links a[href="#asya"]');await wait(220);assert(await p.evaluate(()=>location.hash==='#asya'))
for(const n of ['water','asya','vzn','wash']){
await p.click('[data-note="'+n+'"]');assert(await p.isVisible('#notes'));await p.keyboard.press('Escape')}
await jump('#more');await p.locator('#more .afg-btn').first().click();assert(await p.locator('#more .afg-details[data-open=true]').count())
await jump('#about')
const [d]=await Promise.all([p.waitForEvent('download'),p.click('a[download]')])
assert.equal(Buffer.compare(fs.readFileSync(await d.path()),fs.readFileSync('assets/Arkadiy-Vuta.pdf')),0)
await jump('#contact');await p.click('#copy');console.log('copy',await p.innerText('#copy'))
assert.deepEqual(errors,[])
console.log("All interaction checks passed")
}finally{await b.close()}
})()
