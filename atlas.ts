// The map is only painted when opened or resized. Project names and navigation
// remain ordinary HTML links, independent of the canvas and pointer tracking.
const shapes: Record<string,string[]> = {
 quire: ['7,18 24,13 40,22 56,13 73,18 73,54 56,50 40,59 24,50 7,54 7,18','40,22 40,59','24,13 24,50'],
 parallax: ['14,14 63,14 63,62 14,62 14,14','14,14 30,27 52,27 63,14','14,62 30,47 52,47 63,62','30,27 30,47','52,27 52,47'],
 echo: ['6,42 22,19 46,21 61,38 45,55 22,55 13,47 6,42','32,31 42,41 32,50','46,21 56,14 73,30 61,38'],
 board: ['41,7 74,29 41,55 6,31 41,7','6,31 6,40 41,65 74,39 74,29','24,18 58,42','24,43 56,17','41,55 41,65'],
 kelvin: ['40,37 30,17 43,6 59,15 40,37','40,37 61,27 73,42 61,56 40,37','40,37 49,58 36,68 21,58 40,37','40,37 19,47 7,33 19,18 40,37'],
 toolkit: ['40,6 68,21 68,53 40,68 12,53 12,21 40,6','12,21 40,37 68,21','40,37 40,68','26,13 54,29 54,46 40,54 26,46 26,29 54,13']
}
function constellations(dialog:HTMLDialogElement){
 for(const point of dialog.querySelectorAll<HTMLElement>('.sign')){
  const lines=shapes[point.dataset.sign!]
  const points=new Set(lines.join(' ').split(' '))
  point.innerHTML='<svg viewBox="0 0 80 74" fill="none">'+
   lines.map(path=>'<polyline stroke="currentColor" stroke-opacity=".68" points="'+path+'"/>').join('')+
   Array.from(points,(p,i)=>{
    const [x,y]=p.split(',')
    return '<circle cx="'+x+'" cy="'+y+'" r="'+(i%4===0?2.8:1.75)+'" fill="currentColor"/>'
   }).join('')+'</svg>'
 }
}

function paint(canvas:HTMLCanvasElement,centres:{x:number,y:number}[]){
 const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio,1.8,2800/w)
 if(!w||!h)return
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
 const c=canvas.getContext('2d')
 if(!c)return
 c.scale(dpr,dpr)
 let seed=34369
 const random=()=>((seed=Math.imul(seed,16807)>>>0)/4294967296)
 const bell=()=>random()+random()+random()+random()-2
 const dot=(x:number,y:number,r:number,color:string)=>{
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
 }
 function glow(x:number,y:number,r:number,tone:string){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,tone);g.addColorStop(1,'transparent')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 const compact=centres[2].x<centres[1].x
 // Catmull-Rom interpolation keeps the dust on a continuous path through
 // the actual graphic centres, including after a change in aspect ratio.
 const anchors=compact?[{x:-w*.18,y:h*.43},centres[0],centres[1],
   {x:w*.505,y:centres[1].y+h*.052},{x:w*.495,y:centres[2].y-h*.065},centres[2],centres[3],{x:1.18*w,y:h*.34}]
   :[{x:-w*.16,y:h*.66},...centres,{x:1.15*w,y:h*.19}]
 const point=(t:number)=>{
  const i=Math.floor(t),f=t-i
  const a=anchors[Math.max(0,i-1)],b=anchors[i],d=anchors[i+1],e=anchors[Math.min(i+2,anchors.length-1)]
  const axis=(k:'x'|'y')=>b[k]+.5*f*(d[k]-a[k]+f*(2*a[k]-5*b[k]+4*d[k]-e[k]+f*(-a[k]+3*b[k]-3*d[k]+e[k])))
  return {x:axis('x'),y:axis('y')}
 }
 const span=anchors.length-1
 c.globalCompositeOperation='lighter'
 for(let i=0;i<Math.min(w*h/400,4800);i++){
  const x=random()*w,y=random()*h,v=random()**7
  c.globalAlpha=.16+.64*random()
  dot(x,y,.18+v*.83,'#b2d8ff')
  if(v>.86)glow(x,y,3+4*v,'#4c89c077')
 }
 // Diffuse starlight, dark gaps and a narrow dust trail.
 const scale=Math.min(h,w)*(compact?.087:.14)
 for(let i=0;i<340;i++){
  const t=random()*span,p=point(t)
  c.globalAlpha=.025
  glow(p.x+bell()*scale,p.y+bell()*scale,scale*(.15+random()),t>2.3&&t<3.4?'#c77c50':'#3973a5')
 }
 for(let j=0;j<4;j++){
  c.beginPath()
  for(let i=0;i<700;i++){
   const t=i/700*span,p=point(t)
   c.lineTo(p.x,p.y+scale*(.11*j*Math.sin(t*2.7+j)+.14*Math.sin(t*3)))
  }
  c.globalAlpha=j===0?.28:.13;c.lineWidth=j===0?.9:.6;c.strokeStyle='#b3ddff';c.stroke()
 }
 for(let i=0;i<Math.min(16000,w*10);i++){
  const t=random()*span,p=point(t),r=random()**5
  const y=p.y+scale*(.14*Math.sin(t*3)+bell()*(.032+random()**2*.62))
  c.globalAlpha=.1+random()*.51
  dot(p.x,y,.16+r*.72,random()<.22?'#ffce92':'#95ccff')
  if(r>.976){glow(p.x,y,6,'#83baff9e');dot(p.x,y,1.07,'#ebf7ff')}
 }
 for(const t of [.61,1.47,2.61,3.49,4.44]){
  const p=point(t),x=p.x,y=p.y+scale*.14*Math.sin(t*3)
  c.globalAlpha=.95;glow(x,y,22,'#68afff55');glow(x,y,6,'#acd6ffc9');dot(x,y,1.45,'white')
  c.fillStyle='#c1ebff';c.fillRect(x-5,y-.25,10,.5);c.fillRect(x-.24,y-8,.48,16)
 }
}

export function mountAtlas(dialog:HTMLDialogElement){
 const canvas=dialog.querySelector('canvas')!
 const worlds=Array.from(dialog.querySelectorAll<HTMLElement>('.major .world'))
 constellations(dialog)
 let previous=''
 const render=()=>{
  if(!dialog.open)return
  const rect=canvas.getBoundingClientRect()
  const centres=worlds.map(el=>{
   const box=el.getBoundingClientRect()
   return {x:box.left-rect.left+box.width/2,y:box.top-rect.top+box.height/2}
  })
  const size=[rect.width,rect.height,devicePixelRatio,...centres.flatMap(c=>[c.x,c.y])].join('/')
  if(size===previous)return
  previous=size
  paint(canvas,centres)
 }
 const observer=new ResizeObserver(render)
 observer.observe(canvas)
 for(const el of worlds)observer.observe(el)
 dialog.addEventListener('toggle',render)
 return render
}
