import {gate} from './passage'

type XY={x:number,y:number}
type Ink=CanvasRenderingContext2D
const pi=Math.PI, tau=2*pi

function glow(c:Ink,x:number,y:number,r:number,hue:string,power=1){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,hue);g.addColorStop(.24,hue+'5a');g.addColorStop(1,hue+'00')
 c.save();c.globalAlpha*=power;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
}
const orbs=Array.from({length:630},(_,i)=>{
 const a=i*2.399963,v=(i+.5)/630,b=Math.sqrt(v)
 return {x:Math.cos(a)*b,y:Math.sin(a)*b,k:(i*.1321)%1,r:b}
})
export function companion(c:Ink,x:number,y:number,r:number,t:number,dx=0,dy=0,gold=false,shy=0){
 c.save();c.translate(x,y);c.rotate(.32*shy);c.scale(1-.15*shy,1-.21*shy)
 glow(c,0,0,r*1.85,gold?'#cf8034':'#367aaa',.49)
 c.fillStyle='#0315317a'
 c.beginPath()
 for(let n=0;n<=48;n++){
  const a=tau*n/48,f=r*(.86+.11*Math.cos(3*a+t)+.09*Math.cos(5*a+t*.83))
  c.lineTo(f*Math.cos(a),f*Math.sin(a))
 }
 c.fill()
 c.globalCompositeOperation='lighter'
 for(const p of orbs){
  const f=.16*Math.sin(t*1.46+4*p.y+2*p.x)+1,tail=p.k>.74?(p.k-.74)*3.84:0
  const px=r*f*(p.x+.18*Math.sin(p.y*4+t))+tail*dx
  const py=r*f*(p.y+.13*Math.cos(p.x*5+t*.8))+tail*dy
  const s=.87+p.r*p.r*r*.036
  c.fillStyle=p.r>.82?(gold?'#ffe4bb9a':'#c3ecffcd'):(gold?'#fab7804d':'#7ccfff57')
  c.fillRect(px,py,s,s)
 }
 for(const k of [-1,1]){
  glow(c,k*r*.19,0,r*.44,'#ffb05e',.68)
  c.fillStyle='#fff6d6';c.beginPath();c.ellipse(k*r*.19-shy*r*.12,shy*r*.18,r*.044,r*.119,0,0,tau);c.fill()
 }
 c.restore()
}

export function oceanDust(c:Ink,t:number,dive:number,progress:number,p:XY,age:number,fade:number){
 const W=innerWidth,H=innerHeight
 c.save();c.globalCompositeOperation='lighter'
 c.globalAlpha=fade
 if(dive<.96){
  const x=W/2+p.x*H,y=H*(.5-p.y)
  if(y>.54*H&&age<2){
   for(let i=0;i<117;i++){
    const q=orbs[i*5],f=age*.42+.41
    c.fillStyle='rgba(79,237,255,'+Math.max(0,(1-age*.67)*.65)+')'
    c.fillRect(x+q.x*f*147,y+q.y*f*56+Math.sin(i+t*3)*4,1.5,1.1)
   }
   glow(c,x,y,64,'#2ddff4',.57*Math.exp(-age*2.4))
  }
 }
 if(dive<=.19){c.restore();return}
 c.globalAlpha=fade*gate(.19,.91,dive)
 for(let i=0;i<156;i++){
  const q=orbs[i*3],v=.3+q.k
  const x=(q.x*.59+.5)*W+Math.sin(t*.5+i)*v*12
  const y=(1-((q.y+1+t*v*.032+progress*.31)%1))*H
  const r=.6+v*v*(i%8===0?5:1.44)
  c.lineWidth=.8;c.strokeStyle='#8bdfff43'
  c.beginPath();c.arc(x,y,r,0,tau);c.stroke()
  c.strokeStyle='#ccffff83';c.beginPath();c.arc(x,y,r*.75,3.7,5.2);c.stroke()
 }
 c.restore()
}
