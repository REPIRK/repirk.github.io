import {VZN,WASH,WORKSHOP,ABOUT,CONTACT} from './chapter'
import {mountVzn} from './vzn'
import {Passage,signature,trail,gate} from './passage'
import {surfaceGrid} from './swell'
import {Memory} from './constellation'
import {companion,oceanDust} from './traces'
import {wake} from './wake'
import {thread,passageVertex} from './silk'
const story=new Passage()
import * as T from 'three'
const canvas=document.querySelector<HTMLCanvasElement>('#sky')!,gl=canvas.getContext('webgl2',{antialias:false,alpha:false})
if(!gl)document.body.classList.add('no-gl')
const renderer=gl&&new T.WebGLRenderer({canvas,context:gl}),scene=new T.Scene(),camera=new T.Camera()
const U:Record<string,T.IUniform>={};for(let k of 'arrival recognition dolly warmth heart nap midnight joy curiosity journey wind orbit time aspect size spill gravity pulse returnLight reach impact sea dive phase age hit water mind awake blink'.split(' '))U[k]={value:0}
for(let k of ['view','hand','pointer','center','look','res'])U[k]={value:new T.Vector2()}
U.track={value:trail}
const head=`uniform vec2 view; uniform float arrival,recognition,dolly,warmth,heart,nap,midnight,joy,curiosity,wind,journey,orbit,time,aspect,size,spill,gravity,pulse,returnLight,reach,impact,sea,dive,phase,age,hit,water,mind,awake,blink;
uniform vec2 hand,pointer,center,look,res;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
`
function plane(fragmentShader:string,order:number){
let mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,transparent:true,depthTest:false,depthWrite:false,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:head+fragmentShader}))
mesh.frustumCulled=false;mesh.renderOrder=order;scene.add(mesh)}
plane(`
float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);}
float neb(vec2 p){float f=0.,w=.52;for(int i=0;i<7;i++){f+=noise(p)*w;p=mat2(1.69,1.29,-1.29,1.69)*p+7.4;w*=.52;}return f;}
void main(){
vec2 p=(gl_FragCoord.xy-.5*res)/res.y;
vec2 q=p*(1.-.108*dolly)+vec2(.018,.064)*dolly+view*.021+look*.011+.007*vec2(sin(time*.11),cos(time*.137));
// Very small parallax while tracking the approach. Keep the sea's coordinate system fixed.
q+=arrival*(.061*center+.023*look);
float n=neb(q*4.+.32*neb(q*6.+1.));
float l=q.y-.37*q.x+.22*(n-.55)+.05*sin(q.x*5.);
float fog=(.68+.19*midnight)*exp(-abs(l)*7.-length(q-vec2(.26,.12))*1.9)*pow(n,3.)*3.;
vec3 c=vec3(.006,.014,.028)+vec3(.11,.235,.32)*fog+vec3(.062,.148,.22)*exp(-5.*length(p-center-vec2(.035,.05)))*smoothstep(.013,.085,size);
c+=midnight*vec3(.082,.041,.109)*pow(n,2.)*exp(-abs(q.y+.31*q.x-.13)*5.);
for(int i=0;i<3;i++){
vec2 v=(q+arrival*.035*float(i)*center+(look*.009+view*.023)*float(i))*(1.-.15*float(i)*sin(min(journey,1.)*3.14159))* (29.+float(i)*37.)+float(i)*53.;
vec2 a=floor(v);float h=hash(a);float d=length(fract(v)-.15-.7*vec2(hash(a+5.),hash(a-7.)));
float s=pow(h,22.)*(.75+.25*sin(2.*time+100.*h));
c+=vec3(.77,.9,1.)*s*(exp(-d*d*1250.)+.09*exp(-d*17.));}
if(arrival>.001){
 float wake=length((p-center)*vec2(.81,1.));
 float glow=exp(-wake*6.4)*smoothstep(.018,.16,size);
 c+=arrival*glow*mix(vec3(.024,.086,.14),vec3(.102,.077,.055),recognition)*(.22+1.9*n*n);
}
float lit=smoothstep(.25,.88,journey)*(1.-smoothstep(1.25,1.77,journey));
float dustLight=lit>0.?neb(q*vec2(2.,8.)+time*.02+8.):0.;
c+=lit*vec3(.07,.145,.21)*exp(-abs(p.y-.045-.06*(dustLight-.5))*8.)*(.18+dustLight*dustLight);
c+=lit*vec3(.22,.103,.042)*exp(-4.*length(p-vec2(-.28*sin(time*.49),.06)))*dustLight;
if(sea>.001){
float surge=sin(3.141593*dive);
float roll=.089*sin(p.x*4.5+1.6+time*.31)+.027*sin(10.*p.x-time*.4)+.02*noise(vec2(19.*p.x,time*.35));
float horizon=-.045+.73*dive+surge*roll;
float ridge=noise(vec2(p.x*25.+time*.31,time*.2));
float depth=horizon-p.y+(.004+.028*sin(dive*3.14159))*(ridge-.5)+dive*.009*sin(p.x*6.+time);
float air=exp(-abs(depth)*8.);
float path=exp(-abs(p.x)*4.);
vec3 sky=c+vec3(.22,.46,.68)*air*(.29+path*.83);
sky+=vec3(.83,.85,.88)*exp(-abs(depth)*43.)*path*.32;
sky+=vec3(.12,.18,.23)*exp(-abs(depth)*28.)*neb(p*vec2(6.,42.)+time*.018);
sky+=vec3(.78,.36,.12)*path*air*exp(-abs(phase)*2.4);
if(depth>0.&&dive<.9){
vec3 haze=sky;
float h=depth+.038;
vec2 st=vec2(p.x,.48)/h;
st.y+=.054*sin(st.x*3.7+time*.54+st.y*2.)+.025*sin(st.x*7.1-time*.37+st.y*4.);
float t=time*.38;
float broad=noise(st*2.+t);
float swell=noise(st*vec2(2.3,4.8)+broad-t);
vec2 uv=st*vec2(3.,6.)+swell*.84;
float waves=.49*swell+.29*noise(uv*2.1+t)+.15*noise(uv*4.3-t*2.)+.07*noise(uv*9.+t);
float rr=length((p-vec2(0.,-.116))*vec2(1.,3.1));
float ring=rr-.39*phase+.017*(broad-.5);
float wake=sin(110.*ring)*exp(-22.*abs(ring))*smoothstep(0.,.12,phase)*exp(-max(phase,0.)*1.28);
float dist=length((p-pointer)*vec2(1.,2.6));
waves+=.16*exp(-dist*16.-age*5.)*sin(53.*p.x+time*4.+broad*9.);
waves+=.22*wake;
waves=mix(.44,waves,.36+.64*smoothstep(.008,.13,depth));
float light=exp(-abs(p.x+(broad-.5)*.27)*3.8);
float shimmer=smoothstep(.51,.78,waves);
float glint=pow(max(0.,1.-abs(waves-.68)*5.),4.);
sky=vec3(.004,.018,.04)+vec3(.09,.31,.48)*waves*waves+
vec3(.33,.63,.87)*shimmer*(.22+light)+vec3(.79,.92,1.)*glint*light;
sky*=.38+.69*exp(-depth*3.);
sky+=vec3(.18,.39,.55)*exp(-depth*14.)*(.28+path);
sky=mix(haze*.84,sky,smoothstep(0.,.075,depth));
sky+=vec3(.12,.21,.27)*exp(-depth*40.)*path;
sky*=1.-.84*smoothstep(.075,.264,depth);
sky+=vec3(.19,.38,.54)*abs(wake);
float sparkle=pow(max(0.,1.-abs(waves-.588)*6.),6.);
float swellLight=smoothstep(.0,.13,depth)*(1.-smoothstep(.175,.53,depth));
float aurora=sin(st.x*6.+t+3.*broad+st.y*4.);
float crest=sparkle*(.63+.37*aurora);
sky+=vec3(.31,.59,.82)*crest*swellLight*(.18+.59*light);
sky+=vec3(.095,.23,.34)*(.41+.59*light)*waves*swellLight;
float heat=exp(-abs(length(vec2(p.x,(p.y+.111)*3.))-.84*max(0.,phase))*9.);
sky+=vec3(1.,.525,.155)*heat*exp(-abs(phase)*1.54)*(.2+crest*1.41)*smoothstep(-.28,.06,phase);
sky+=vec3(1.,.59,.23)*exp(-abs(p.x+.12*(swell-.5))*13.-depth*4.-abs(phase)*2.)*(.24+.82*shimmer);
}
if(dive>.28){
float rays=noise(vec2((p.x-.23)/(.86-p.y)*16.+time*.14,time*.15));
float beam=(p.x-.17)/max(.2,1.-p.y);
float strands=noise(vec2(beam*46.+time*.22,time*.12))*noise(vec2(beam*14.-time*.19,1.));
float surf=neb(vec2(beam*8.,11./(.69-p.y)+time*.26));
vec3 sub=vec3(.003,.016,.034)+vec3(.045,.45,.69)*exp((p.y-.5)*3.65)*(.21+.54*rays+.88*strands)+c*.27;
sub+=vec3(.21,.57,.64)*pow(surf,3.)*smoothstep(.18,.56,p.y);
sub+=vec3(.16,.51,.74)*exp(-length(p-vec2(.143,.542))*5.)*(.13+strands);

sky=mix(sky,sub,smoothstep(.28,.9,dive));
}
float lens=abs(depth);
float foam=neb(vec2(p.x*16.,depth*36.+time*.64));
float lip=smoothstep(.27,.72,foam)*exp(-lens*24.);
sky+=surge*vec3(.36,.82,1.)*(lip+.28*exp(-lens*6.)*foam);
sky*=1.-.31*surge*smoothstep(.0,.1,depth);
sky+=vec3(.32,.66,.83)*exp(-lens*123.)*sin(3.14159*dive)*ridge;
// A distant current takes the shape of the visitor beneath the moving water.
// Pass beneath the surface, find the eyes, then pull back through the suspended silt.
if(dive>.08&&dive<.994){
 float reveal=smoothstep(.11,.34,dive)*(1.-smoothstep(.77,.994,dive));
 float pull=smoothstep(.34,.82,dive);
 float scale=mix(1.9,.72,pull)*min(1.,.65+.32*aspect);
 vec2 pos=vec2((pull-.25)*.105,.064-.084*pull)+.018*vec2(sin(time*.67),cos(time*.53));
 vec2 uv=(p-pos)/scale;
 uv+=vec2(.013*sin(uv.y*14.+time*.63),.012*sin(uv.x*8.-time*.65));
 float rip=noise(uv*vec2(9.,19.)-vec2(time*.26,time*.43));
 vec2 deep=uv+vec2(.023,.031)*(rip-.5);
 deep.x+=.15*deep.y;
 float a=atan(deep.y,deep.x);
 float sheath=length(deep*vec2(.87,1.22))-.431-.055*sin(3.*a+time*.52)-.034*cos(5.*a-time*.44);
 float flow=neb(deep*vec2(6.,3.)+vec2(.18*time,-.21*time)+rip*.4);
 float body=sheath+.139*(flow-.48);
 float shadow=1.-smoothstep(-.19,.08,body);
 float strands=sin(103.*body+flow*13.+time*.46);
 float membrane=exp(-abs(body)*19.)*(.29+1.7*flow*flow)*(.44+.56*strands*strands);
 vec2 grain=deep*144.+vec2(1.8*sin(time+deep.y*9.),1.5*time);
 vec2 cell=floor(grain);
 float fleck=length(fract(grain)-.2-.6*vec2(hash(cell),hash(cell+61.)));
 float dust=exp(-25.*fleck*fleck)*pow(hash(cell-43.),3.)*(.32+smoothstep(.42,.68,flow));
 vec3 abyss=sky*mix(1.,.13,shadow)+vec3(.009,.044,.072)*shadow;
 abyss+=vec3(.14,.66,.94)*(membrane*.63+exp(-abs(body)*5.)*(.068+dust*1.72));
 abyss+=vec3(.27,.58,.81)*shadow*dust*flow;
 abyss+=vec3(1.,.49,.17)*warmth*dust*pow(rip,3.)*shadow;
 // The gaze turns ahead of the body. Keep the eyelids independent of the rippling edge.
 vec2 lookAt=uv-vec2(-.062*(1.-smoothstep(.26,.46,dive)),.019);
 float eyelid=1.-.94*exp(-pow(abs(sin(time*.82))*16.,2.));
 vec2 eye=vec2(abs(lookAt.x)-.069,lookAt.y);
 float pupil=length(eye*vec2(2.34,1./eyelid));
 float glimmer=.55+.45*smoothstep(.29,.48,dive);
 abyss+=vec3(1.,.79,.48)*glimmer*(1.29*exp(-pupil*pupil*1190.)+.35*exp(-length(eye)*25.)*eyelid);
 sky=mix(sky,abyss,reveal*smoothstep(.0,.12,depth));
}
c=mix(c,sky,sea);
}
float visitor=length(p-center);
float halo=exp(-visitor*1.35/max(.012,size));
c+=vec3(.063,.19,.32)*halo*wind;
c+=vec3(.33,.138,.044)*lit*halo;
float dd=length(p-hand);
c+=vec3(1.,.59,.21)*reach*(.91*exp(-dd*145.)+.15*exp(-dd*24.)+.37*exp(-dd*49.-pulse*3.));
c+=vec3(.22,.063,.17)*mind*exp(-length(p-center)*3.);
if(mind>.01){
 float filament=neb(q*vec2(3.6,6.)+n+.17*time*.09);
 c+=mind*(vec3(.27,.084,.38)*pow(filament,3.)+.13*vec3(.53,.23,.58)*exp(-length(p-center)*3.7));
}
c*=1.-.58*smoothstep(.23,1.,length(p));gl_FragColor=vec4(c+(hash(gl_FragCoord.xy)-.5)*.014,1.);}
`,0)
let seed=34
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const count=55000,geo=new T.BufferGeometry(),data=new Float32Array(count*3)
for(let i=0;i<data.length;i++)data[i]=rand()
geo.setAttribute('position',new T.BufferAttribute(data,3))
const points=new T.Points(geo,new T.ShaderMaterial({uniforms:U,transparent:true,depthTest:false,depthWrite:false,vertexShader:head+`
${thread}
varying vec3 tint; varying float opacity,feather;
vec3 node(float a){return vec3(1.78*sin(a*4.2),1.32*cos(a*1.7+time*.28),sin(a*1.93))*(.75+.28*cos(a*2.));}
void main(){
float t=time,x=position.x,y=position.y,z=position.z;
float a=x*6.283185,b=y*2.-1.,r=sqrt(1.-b*b),u=hash(position.xy*100.),v=hash(position.yz*133.);
vec3 n=vec3(cos(a)*r,b,sin(a)*r);
float rare=pow(v,15.);
float rad=.97-.52*pow(z,3.)+rare*.42+.025*u;
vec3 p=n*rad;
float trail=step(.65,z);
if(trail>.5){
float f=(z-.65)/.35,k=floor(y*7.),w=fract(y*7.)-.5;
float h=k*2.4+t*.36+f*(2.+k*.21);
float width=(.62+.4*cos(f*8.+k))*(1.-f*.8);
p=vec3(.79*cos(h*.64+k)+width*w,-.21-f*(1.15+1.24*hash(vec2(k,2.))),sin(h)*.72+width*(x-.5));
p.x+=.54*sin(4.*f+k+t*.42)*f-.5*f;
p+=n*(.018+rare*.32);
}
float flow=sin(2.7*p.y+t*.73+p.z)+cos(2.9*p.z-t*.51+p.x);
p.x+=.18*flow+.12*sin(4.*p.y+t);
p.y+=.18*sin(3.*p.x+2.*p.z-t*.65)+.11*cos(3.7*p.z+t*.59);
p.z+=.18*cos(4.*p.x+t*.78);
p.xy=mat2(.94,-.34,.34,.94)*p.xy;
if(arrival>.001){
 // A turn around the vertical axis runs from the leading edge to the end of each filament.
 float turn=arrival*(-.66+.71*recognition-.14*trail*sin(time*2.2+p.y));
 p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
 p.xy*=1.+arrival*.091*p.z;
 p.x+=.17*arrival*trail*sin(p.y*2.7+t*.97);
}
float id=floor(x*12.);
vec3 cluster=mix(node(id),node(mod(id+1.,12.)),step(.46,y)*z);
cluster+=n*(y<.46?.23:.015+rare*.12)*v;
p=mix(p,mix(cluster,p*.71,step(z,.43)),mind);
p.xy*=1.+(1.-gravity)*(.19+.62*rare);
// Loose droplets follow curved orbits and rejoin their original stream.
float stray=step(.938,u)*(1.-trail)*pow(.5+.5*sin(.97*t+floor(x*21.)*6.17),5.);
p.xy+=stray*(.33+.49*z)*vec2(cos(a+t*.38),sin(a+t*.38));
p.xy+=look*.12*p.z;
p.y*=1.-.23*nap;
p.x*=1.+.078*nap;
if(heart>.0){
 float ha=x*6.283185;
 vec2 valentine=vec2(1.08*pow(abs(sin(ha)),3.)*sign(sin(ha)),.072*(13.*cos(ha)-5.*cos(2.*ha)-2.*cos(3.*ha)-cos(4.*ha)));
 p.xy=mix(p.xy,valentine*(.43+.64*pow(y,.47))+.047*n.xy,heart*.98);
}
vec2 off=(pointer-center)/size-p.xy;
p.xy+=.36*off*exp(-dot(off,off)*2.5);
p.xy*=1.+joy*(.082+rare*.43);
p.xy=mat2(1.,-.075*curiosity,.075*curiosity,1.)*p.xy;
p.xy*=1.+hit*(.24+v*.39+rare*1.8);
p.xy+=hit*.09*vec2(cos(a),sin(a));
p.y*=1.-hit*.31;
vec2 screen=center+size*p.xy*(1.+.085*p.z);
float arm=step(.79,z)*reach;
float along=clamp((z-.79)*5.18,0.,1.);
vec2 root=center+normalize(hand-center+vec2(.0001))*size*.41;
vec2 diff=hand-root;
vec2 bend=vec2(-diff.y,diff.x)*(.24*sin(time*1.32)-.19);
vec2 limb=root+diff*along+bend*sin(along*3.14159);
float width=size*(.021+.36*pow(1.-along,3.)+.052*pow(along,6.)+.025*sin(7.*along+time)*sin(3.14*along));
float strand=floor(4.*y);
limb+=size*.079*sin(along*3.14159)*vec2(cos(strand*1.57+time+along*6.),sin(strand*1.57+time+along*6.));
limb+=vec2(cos(a*2.),sin(a*2.))*width*(.11+sqrt(y)*1.16+rare);
screen=mix(screen,limb,arm);
float fall=clamp((water-.38*u)*1.65,0.,1.);
// The departing spray resolves into a warm silhouette. No point source
// at the bottom of the video, which is already off screen on phones.
float theta=6.283185*x+1.6*fall+.13*sin(time+v*5.);
vec2 spray=vec2(cos(theta)*min(.44,aspect*.48),sin(theta)*.179)*sqrt(z);
vec2 mist=screen+spray*fall+vec2(-min(.14,aspect*.12),-.008)*fall;
screen=mix(screen-vec2(0.,fall*fall*.69),mist,spill);
screen.x+=fall*(x-.5)*.28*(1.-spill);
float fade=mix(smoothstep(-.23,-.16,screen.y),1.-smoothstep(.15,.98,fall),spill);
float light=smoothstep(-.35,1.25,p.x*.58+p.y*.78-p.z*.78);
float edge=pow(1.-abs(n.z),3.);
float glow=(.09+.82*light+.3*edge)*(.34+u*.8);
float current=pow(.5+.5*cos(7.*flow+3.8*p.z+t*.82),16.)*(1.-trail);
glow+=current*(.16+.32*edge);
if(trail>.5)glow=(.22+.58*u)*(.45+.55*cos(p.y*4.+t)*cos(p.y*4.+t));
glow+=arm*(.16+.39*along)+.64*fall+.34*mind;
tint=mix(vec3(.51,.76,1.),vec3(.97,.69,.41),mind)*glow;
float wave=exp(-3.*abs(along*arm+ .18*flow+pulse*2.1-1.))*exp(-pulse*2.9);
float filamentLight=pow(.5+.5*sin(9.*flow-1.37*t+4.*p.y),10.);
float inner=(1.-trail)*filamentLight*(.34+.66*abs(p.z));
tint+=vec3(.3,.62,.91)*current*.46+vec3(.46,.75,.88)*(.32*inner+.49*stray);
tint+=vec3(1.,.49,.116)*(warmth*(.63*inner+.78*step(.935,v)*(.41+edge))+heart*(.33+edge*.45));
tint+=vec3(1.,.54,.17)*joy*(.28+1.3*current+edge*.45);
tint+=vec3(1.,.68,.32)*wave*1.84+returnLight*.17*vec3(.9,.53,.23)*edge;
tint+=.13*vec3(.51,.78,1.)*pow(.5+.5*sin(flow*10.+time*2.),8.);
float facing=smoothstep(-.73,.69,p.z);
vec3 ice=vec3(.31,.76,1.);
float shell=(1.-trail)*(1.-mind)*(1.-arm)*(1.-water)*(1.-smoothstep(.0,.16,journey));
float filamentSun=pow(.5+.5*sin(5.*p.y+4.2*p.z+flow*2.-t*1.16),15.);
tint*=1.+shell*(facing-.46)*.44;
tint+=shell*ice*(.43*filamentSun*edge+.19*current*facing);
tint+=shell*vec3(.91,.45,.14)*recognition*exp(-abs(p.y+.04)*4.4)*(.16+.82*filamentSun);
opacity=(1.-smoothstep(.76,1.,water))*mix(1.,fade,smoothstep(0.,.26,water))*mix(.92,.39,trail)*(1.-.53*rare);
${passageVertex}}
`,fragmentShader:`
varying vec3 tint;varying float opacity,feather;
void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;
float shine=exp(-16.*dot(q-vec2(.39,-.52),q-vec2(.39,-.52)));
vec3 orb=vec3(.006,.014,.024)+tint*(.18+.64*r+1.85*shine);
gl_FragColor=vec4(mix(orb,tint*(1.08-.41*r),feather),opacity*(1.-smoothstep(mix(.68,.11,feather),1.,r)));}`}))
const oceanMesh=surfaceGrid(U);scene.add(oceanMesh)
const train=wake(U);scene.add(train)
points.renderOrder=1;points.frustumCulled=false;scene.add(points)
plane(`void main(){
vec2 p=((gl_FragCoord.xy-.5*res)/res.y-center)/size-look*.26;
p.y-=p.x*(.09*sin(time*.75)+.06+.13*curiosity);
p.x=abs(p.x)-.176-.046*hit;
float bloom=exp(-length(p)*13.);
p.y+=joy*(.052*smoothstep(.0,.05,abs(p.x)));
p.y/=max(.025,blink*awake*(1.-nap*.94));
float d=length(p/vec2(.028+.024*nap+.012*joy,.084))/(1.+.22*curiosity);
float alpha=awake*(.61*bloom+1.-smoothstep(.68,1.24,d));
gl_FragColor=vec4(mix(vec3(1.,.62,.32),vec3(1.,.975,.87),1.-smoothstep(.8,1.6,d)),alpha);}
`,2)
import {mountGallery} from './gallery'
import {touch,setupSound,landscape,drift,approach} from './sound'
const $=<E extends HTMLElement=HTMLElement>(s:string)=>document.querySelector<E>(s)!
const memory=new Memory()
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
function load(k:string){try{return localStorage.getItem('av-'+k)}catch{return null}}
function save(k:string,v:string){try{localStorage.setItem('av-'+k,v)}catch{}}
const returning=!!load('met')
let encounters=0,watchedWater=false,restAtSea=0,seaOffset=0
function recall(lit=false){
 const msg=lit?'You lit the bridge.':encounters>1?'You kept reaching back.':encounters?'I remember when you reached out.':watchedWater?'You stopped to watch the water.':returning?'You’ve been here before.':'This is where we met.'
 memory.begin(msg)
}
recall()
setupSound($<HTMLButtonElement>('#sound'))
const catalog=$<HTMLDialogElement>('#links')
function menu(open:boolean){
 if(open===catalog.open)return
 if(open){catalog.hidden=false;catalog.showModal();catalog.scrollTop=0}
 else {catalog.close();catalog.hidden=true}
 $('#menu').setAttribute('aria-expanded',String(open));$('#menu b').textContent=open?'−':'+'
}
$('#quickCV').onclick=()=>$('#about a[download]').click()
catalog.oncancel=e=>{e.preventDefault();menu(false)}
$('#menu').onclick=()=>menu(!catalog.open)
catalog.addEventListener('click',e=>{
 const hit=e.target as HTMLElement
 if(hit.closest('#quality'))return
 if(hit===catalog||hit.closest('a,button')){
  const study=hit.closest<HTMLElement>('[data-study]')?.dataset.study
  menu(false)
  if(hit.closest('#indexFilm')){
   $('#vzn').scrollIntoView({behavior:'instant'})
   $('#watchVzn').focus({preventScroll:true})
   $('#watchVzn').click()
  }
  if(study!==undefined)document.querySelectorAll<HTMLButtonElement>('.afg-btn')[Number(study)].click()
 }
})
const desk=$<HTMLDialogElement>('#desk'),zoomDesk=$('.magnify')
zoomDesk.onclick=e=>{
 const on=zoomDesk.getAttribute('aria-pressed')==='true'
 const r=zoomDesk.getBoundingClientRect()
 const x=e.detail?(e.clientX-r.left)/r.width:.5,y=e.detail?(e.clientY-r.top)/r.height:.5
 zoomDesk.setAttribute('aria-pressed',String(!on))
 const img=$('#desk img')
 desk.scrollTo(x*img.clientWidth-desk.clientWidth/2,y*img.clientHeight-desk.clientHeight/2)
}
desk.onclose=()=>zoomDesk.setAttribute('aria-pressed','false')
$('#lab').onclick=()=>{$('aside').hidden=!$('aside').hidden}
$('#closeLab').onclick=()=>{$('aside').hidden=true}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);$('aside').hidden=true}})
const mail='vutaarkadii@gmail.com'
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(mail);$('#copy').textContent='Copied'}
 catch{const r=new Range();r.selectNodeContents($('#contact h2 a'));getSelection()?.removeAllRanges();getSelection()?.addRange(r);$('#copy').textContent=document.execCommand('copy')?'Copied':'Press Ctrl+C'}
 setTimeout(()=>$('#copy').textContent='Copy email',2300)
}
const notes={
water:['Watershed','A hole near the bottom of a full barrel sends water much farther than the same hole near the surface. The important quantity is the height of water above the opening.','I use the changing water level to drive the jet. The escaping volume can enter another container or interact with fire. That links an effect you can see to a quantity the game can use.'],
asya:['One conversation','I originally planned separate steps for text, images and memory. Now a single model call produces both the reply and a decision about what to remember. A fallback handles outages.','Asya runs on Azure using Python, aiogram and SQLite. She supports Russian and English. The light in this scene replays a brief trail from first contact, if you left one. It stays on this device and sends nothing to the bot.'],
vzn:['Light the bridge','I connected AI agents to VZN through the Model Context Protocol (MCP). An agent can inspect the scene, place objects and see the result while the game runs.','In this recording, the agent placed 16 lights along the bridge. I added the prompt in the edit. A separate automated playtest checked that the player could cross.','I also use VZN to build Car Wash Crew, a co-op game for up to four players.'],
wash:['One shift','The ticket tells the crew what needs doing. One person can tackle the mud while another applies foam or handles the next order. Working alone means planning that same sequence yourself.','I’m developing the game solo in VZN. Earnings go into equipment and additional wash bays, giving the crew more ways to divide the work. The game supports online and LAN co-op.']}
document.querySelectorAll<HTMLElement>('[data-note]').forEach(el=>el.onclick=()=>{
 const [title,...parts]=notes[el.dataset.note as keyof typeof notes]
 $('#notes div').innerHTML='<h3>'+title+'</h3>'+parts.map(x=>'<p>'+x+'</p>').join('')
 if(el.dataset.note==='asya')conversation()
 $<HTMLDialogElement>('#notes').showModal()
})
function conversation(){
 const choices=[
  ['My first demo is on Friday.', 'What would you like me to remember about it?', 'It’s a water simulation.', 'How did the water demo go on Friday?'],
  ['I’m learning German.', 'Should we practise a little each day?', 'Let’s start with coffee.', 'Einen Kaffee, bitte. Remember our first lesson?']
 ]
 const echo=memory.trail.length
 const greeting=echo?'The trail of light you left is still here.':watchedWater?'I remember you stopping at the water.':encounters?'You reached out first.':'You met in the dark.'
 choices.push(['Who has been following me?',greeting,'Does it have a name?',echo?'Lumen. It kept your light all this way.':'Lumen. It usually travels alone.'])
 const target=$('#notes div')
 let turn=0,branch=0
 function next(){
  const story=choices[branch]
  target.innerHTML='<small>Scripted example · Local only</small><h3>Asya</h3><div class="chat"></div>'
  const chat=$('#notes .chat')
  function option(label:string,act:()=>void){
   const btn=document.createElement('button');btn.className='line';btn.textContent=label;btn.onclick=act;chat.append(btn)
  }
  if(!turn)choices.forEach((c,k)=>option(c[0],()=>{branch=k;turn=1;next()}))
  else{
   chat.innerHTML='<p>'+story[0]+'</p><p>'+story[1]+'</p>'
   if(turn===1)option(story[2],()=>{turn=2;next()})
   else {chat.innerHTML+='<p>'+story[2]+'</p><small>Another day</small><p>'+story[3]+'</p>';option('Start over ↻',()=>{turn=0;next()})}
  }
  target.insertAdjacentHTML('beforeend','<details><summary>How I built it</summary><p>'+notes.asya[1]+'</p><p>'+notes.asya[2]+'</p></details>')
 }
 next()
}
cinemaCues()
function cinemaCues(){
 document.querySelectorAll<HTMLButtonElement>('.shot').forEach(btn=>btn.onclick=()=>{movie.currentTime=Number(btn.dataset.time);movie.play().catch(()=>{})})
}
const conserveData=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData
const bridge=mountVzn(conserveData,memory)
const bridgeVideo=$<HTMLVideoElement>('#vzn video')
const vids=Array.from(document.querySelectorAll<HTMLVideoElement>('#reel video, #wash video'))
const movie=vids[0],cinema=$<HTMLDialogElement>('#cinema'),frameBox=$('#reel .frame')
const resumeFilm=$('#pauseReel')
function labelFilm(){resumeFilm.textContent=movie.paused?'Play ▷':'Pause Ⅱ'}
resumeFilm.onclick=()=>movie.paused?movie.play().catch(()=>{}):movie.pause()
movie.addEventListener('play',labelFilm);movie.addEventListener('pause',labelFilm)
labelFilm()
function openReel(at:number){
 cinema.showModal();$('#cinema div').append(movie);movie.controls=true
 movie.currentTime=at;movie.play().catch(()=>{})
}
$('#watch').onclick=()=>openReel(0)
$('#barrel').onclick=()=>openReel(Number($<HTMLButtonElement>('#barrelCue').dataset.time))
cinema.onclose=()=>{
 // An earlier close event may arrive after the visitor has reopened the reel.
 if(cinema.open)return
 frameBox.append(movie);movie.controls=false;syncReel()
}
$('#credits').onclick=()=>{
 $('#notes div').innerHTML=`<h3>Sound</h3><p><a href="https://freesound.org/people/Luftrum/sounds/48412/">oceanwavescrushing.wav ↗</a> by Luftrum, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Edited by Porrumentzio for Blanket, excerpted, looped and mixed here.</p><p>Birds by kvgarlic, wind by felix.blume and stream by gluckose via <a href="https://github.com/rafaelmardojai/blanket/blob/master/SOUNDS_LICENSING.md">Blanket ↗</a>. Kawai piano from the <a href="https://github.com/sgossner/VCSL">Versilian Community Sample Library ↗</a>. CC0.</p>`
 $<HTMLDialogElement>('#notes').showModal()
}
$('#drafts pre').textContent=passageVertex.trim().split('\n').slice(2,12).join('\n')
const paused=new WeakSet<HTMLVideoElement>()
let movieInView=false,washInView=false,reelReady=false
function playback(v:HTMLVideoElement,on:boolean){
 on=on&&!document.hidden
 const active=on?'yes':'no'
 if(v.dataset.active===active)return
 v.dataset.active=active
 if(!on)v.pause()
 else if(!reduced.matches&&!paused.has(v))v.play().catch(error=>{
  if(error.name!=='AbortError'&&v.dataset.active==='yes')v.controls=true
 })
}
function syncReel(){
 playback(movie,cinema.open||(movieInView&&reelReady))
}
vids.forEach(v=>{
 v.addEventListener('pause',()=>{if(v.dataset.active==='yes'&&!document.hidden)paused.add(v)})
 v.addEventListener('play',()=>paused.delete(v))
 new IntersectionObserver(([entry])=>{
  if(v===movie){
   movieInView=entry.intersectionRatio>=.22
   syncReel()
  }else{
   washInView=entry.intersectionRatio>=.62
   playback(v,washInView)
  }
 },{threshold:[0,.22,.62]}).observe(v)
})
// An automatic pause must not overwrite an explicit pause by the visitor.
function syncMedia(){
 syncReel()
 playback(vids[1],washInView)
}
document.addEventListener('visibilitychange',syncMedia)
let reducedLastFrame=reduced.matches
function updateMotion(){
 if(reducedLastFrame===reduced.matches)return
 reducedLastFrame=reduced.matches
 if(reduced.matches){
  explicit=false
  for(const v of vids)if(v!==movie||!cinema.open)playback(v,false)
 }else{
  for(const v of vids)if(v.paused)v.dataset.active='no'
  syncMedia()
 }
}
const washWindow=$('.window'),rim=$('.meniscus'),rinse=$('#rinse'),rewash=$('#rewash')
const washCopy=$('#wash .copy'),memories=$('.memory')
let windowHeight=0
const glassCenter={x:0,y:0}
// The edge light and the windshield use identical coordinates, in either direction.
function windshield(progress:number,exit:number,mobile:boolean,still:boolean){
 const entering=still?1:gate(mobile?-.78:-.94,-.076,progress)
 const leaving=still?0:gate(-.98,-.2,exit)
 const controls=still||document.activeElement===rinse||document.activeElement===rewash?1:gate(-.39,-.12,progress)*(1-gate(-.94,-.59,exit))
 for(const button of [rinse,rewash]){
  button.style.opacity=String(controls)
  button.style.pointerEvents=controls>.3?'':'none'
 }
 const lens=entering>0&&entering<1
 const x=mobile?50:72-21*entering
 const y=mobile?43:39+8*entering
 const radius=(.061*entering+entering**2*.91)*Math.hypot(innerWidth,windowHeight)
 const lift=mobile?0:progress*innerHeight*(1-gate(-.64,-.035,progress))*.95
 washWindow.style.translate=lens?'0 '+lift+'px':''
 washWindow.style.scale=String(1+.09*leaving)
 washWindow.style.opacity=String(gate(0,.12,entering)*(1-.98*leaving))
 washWindow.style.clipPath=lens?'circle('+radius+'px at '+x+'% '+y+'%)':''
 washWindow.style.pointerEvents=entering>.86?'':'none'
 rim.style.opacity=String(lens?gate(0,.21,entering)*(1-gate(.47,.73,entering)):0)
 if(lens){
  const bounds=washWindow.getBoundingClientRect()
  glassCenter.x=bounds.left+bounds.width*x/100
  glassCenter.y=bounds.top+bounds.height*y/100
  rim.style.setProperty('--mx',x+'%');rim.style.setProperty('--my',y+'%')
  rim.style.setProperty('--r',radius+'px')
 }
 const title=still||washCopy.contains(document.activeElement)?1:gate(-.58,-.16,progress)
 washCopy.style.opacity=String(title)
 washCopy.style.translate=title===1?'':'0 '+(1-title)*26+'px'
}
const foam=$<HTMLCanvasElement>('#foam'),brush=foam.getContext('2d')!
foam.width=1050;foam.height=780
for(let i=0;i<2350;i++){
 let x=rand()*1050,y=rand()*780,r=4+rand()*36
 const g=brush.createRadialGradient(x-r*.34,y-r*.46,0,x,y,r)
 g.addColorStop(0,'#fffdecb8');g.addColorStop(.47,'#c6e7ee40');g.addColorStop(.88,'#dae9ed16');g.addColorStop(1,'#fffcdf99')
 brush.fillStyle=g;brush.beginPath();brush.arc(x,y,r,0,7);brush.fill()
}
brush.globalCompositeOperation='destination-out'
let wipes=0,partnerX=850,partnerY=285,washClock=0
const recent:{x:number,y:number,t:number}[]=[]
const cleared=new Set<number>()
function wipe(x:number,y:number,r:number){
 const g=brush.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#000');g.addColorStop(.65,'#000');g.addColorStop(1,'#0000')
 brush.fillStyle=g;brush.fillRect(x-r,y-r,r*2,r*2)
}
const beads=Array.from({length:74},()=>({x:rand()*1050,y:rand()*780,r:2+rand()**3*17}))
const glass=document.createElement('canvas')
glass.width=1050;glass.height=780;glass.style.pointerEvents='none'
const rain=glass.getContext('2d')!
rim.after(glass)
const foamSeed=brush.getImageData(0,0,1050,780)
function resetWash(){
 brush.putImageData(foamSeed,0,0)
 partnerX=850;partnerY=285;wipes=0;washClock=0
 recent.length=0;cleared.clear();glass.style.opacity='';foam.style.opacity=''
 foam.style.pointerEvents='';$('#rewash').hidden=true;$('#rinse').textContent='Skip wash ↗'
}
$('#rewash').onclick=()=>{resetWash();vids[1].play().catch(()=>{})}
function drizzle(dt:number){
 rain.clearRect(0,0,1050,780)
 for(const b of beads){
 b.y=(b.y+dt*b.r*b.r*.31)%780
 const x=b.x+2*Math.sin(b.y*.033)
 const g=rain.createRadialGradient(x-.4*b.r,b.y-.44*b.r,0,x,b.y,b.r)
 g.addColorStop(0,'#fff9');g.addColorStop(.22,'#cceaff25');g.addColorStop(.67,'#213c4e10');g.addColorStop(.9,'#102a4c65');g.addColorStop(1,'#fffbdd80')
 rain.fillStyle=g;rain.beginPath();rain.arc(x,b.y,b.r,0,7);rain.fill()
 }
}
function help(dt:number,entry:number){
 washClock+=dt
 drizzle(dt)
 while(recent.length>1&&recent[1].t<washClock-.32)recent.shift()
 const follow=recent[0]&&washClock-recent[0].t<1.38
 const x=follow?1050-recent[0].x:(mobile()?586:765)+135*Math.cos(3.4*washClock)
 const y=follow?recent[0].y:(mobile()?266:177)+93*Math.sin(4.5*washClock)+Math.min(240,washClock*38)
 partnerX+=(x-partnerX)*(1-Math.exp(-dt*7));partnerY+=(y-partnerY)*(1-Math.exp(-dt*7))
 const peek=gate(1.76,2.35,washClock)*(1-gate(3.37,4.03,washClock))
 const shy=gate(3.93,4.38,washClock)*(1-gate(4.82,5.47,washClock))
 const u=partnerX+56*Math.cos(washClock*6)*(1-peek),v=partnerY+24
 if(washClock>.48&&entry>.5)wipe(u,v,116)
 if(washClock-dt<2.52&&washClock>=2.52&&wipes<999){
  brush.save();brush.globalCompositeOperation='source-over'
  for(let i=0;i<480;i++){
   const a=i*2.4,r=Math.sqrt((i*.731)%1)
   const x=u+82*r*Math.cos(a),y=v+62*r*Math.sin(a)
   if(Math.abs(Math.abs(x-u)-16)<7&&Math.abs(y-v)<17)continue
   brush.beginPath();brush.arc(x,y,1.2+3.6*r,0,Math.PI*2)
   brush.fillStyle=r>.72?'#dcf5ff87':'#d0e6fa2d';brush.fill()
  }
  brush.restore()
 }
 if(follow&&shy>.45&&wipes<999){
  brush.save();brush.globalCompositeOperation='source-over'
  for(let i=0;i<10;i++){
   const x=u-44+78*Math.sin(i*8.4),y=v+63+29*Math.cos(i*5.1)
   const r=8+9*Math.sin(i*1.7)**2
   const soap=brush.createRadialGradient(x-3,y-4,1,x,y,r)
   soap.addColorStop(0,'#fffadbbc');soap.addColorStop(.55,'#ade0ef3b');soap.addColorStop(.91,'#edfbff9d');soap.addColorStop(1,'#fff0')
   brush.fillStyle=soap;brush.fillRect(x-r,y-r,r*2,r*2)
  }
  brush.restore()
 }
 const scale=glass.clientWidth/Math.max(1,glass.clientHeight)
 rain.save();rain.globalAlpha=entry;rain.translate(u,v)
 const ratio=scale*780/1050
 rain.scale(1,ratio)
 if(shy>0){
  rain.fillStyle='rgba(210,235,250,'+(shy*.44)+')'
  for(let k=0;k<36;k++){
   rain.beginPath();rain.arc(k*3-69,59+Math.cos(k*.31)*15,9+5*Math.sin(k*2),0,7);rain.fill()
  }
 }
 companion(rain,0,0,Math.min(69,54/ratio)*(1+.46*peek),washClock,(partnerX-u)*2,-58,bridge.lit&&washClock<2.5,shy)
 rain.restore()
}
function clean(){$('#rewash').hidden=false;glass.style.opacity='0';
 foam.style.opacity='0';foam.style.pointerEvents='none'
 $('#rinse').textContent=vids[1].paused?'Play gameplay ▷':'Pause gameplay Ⅱ';wipes=999
}
foam.style.transition='opacity 1.25s'
function rub(e:PointerEvent){
 if(wipes===999||mode!==WASH)return
 const r=foam.getBoundingClientRect(),x=(e.clientX-r.left)*1050/r.width,y=(e.clientY-r.top)*780/r.height
 wipe(x,y,120)
 recent.push({x,y,t:washClock})
 if(recent.length>128)recent.shift()
 cleared.add(Math.floor(x/83)+Math.floor(y/82)*16)
 wipes=cleared.size
 if(wipes>=27)clean()
}
foam.onpointermove=rub;foam.onpointerdown=rub
$('#rinse').onclick=()=>{if(wipes<999)clean();else if(vids[1].paused)vids[1].play();else vids[1].pause()}
for(const ev of ['play','pause'])vids[1].addEventListener(ev,()=>{if(wipes===999)clean()})
mountGallery($('#more'),()=>memory.trail)
const caption=$('#intro p')
const aspectView=U.view.value as T.Vector2
geo.setAttribute('letter',signature(count))
document.fonts.load('480 540px Bodoni').then(()=>geo.setAttribute('letter',signature(count)))
if(gl)document.body.classList.add('cinema')
const pointer=U.pointer.value as T.Vector2,hand=U.hand.value as T.Vector2
pointer.set(4,4)
const sections=Array.from(document.querySelectorAll<HTMLElement>('main > section'))
let boxes:number[]=[],mode=-1,last=0,stamp=0,age=40,clock=0,reach=0,sea=0,water=0,mind=0,quality=0,contact=10,met=false,explicit=false
let passageToAsya=0,old=[0,0],quick=0,idle=0,held=false,detached=false
const controls=Array.from(document.querySelectorAll<HTMLInputElement>('aside input'))
const mobile=()=>innerWidth<=760
function measure(){boxes=sections.map(el=>el.offsetTop);windowHeight=washWindow.offsetHeight}
new ResizeObserver(measure).observe($('main'))
function resize(){
 measure()
 document.body.classList.toggle('economy',quality===1)
 const ratio=Math.min([1.5,1,2][quality],devicePixelRatio,[1750,1024,2500][quality]/Math.max(innerWidth,innerHeight))
 if(renderer&&(renderer.getPixelRatio()!==ratio||canvas.width!==Math.floor(innerWidth*ratio)||canvas.height!==Math.floor(innerHeight*ratio))){
  story.clearTrail()
  renderer.setDrawingBufferSize(innerWidth,innerHeight,ratio)
 }
 U.res.value.set(canvas.width,canvas.height);U.aspect.value=innerWidth/innerHeight
}
onresize=resize;resize();document.fonts.ready.then(resize)
$('#quality').onclick=()=>{slow=0;quality=(quality+1)%3;$('#quality').textContent='Quality · '+['Auto','Low','High'][quality];resize()}
let startle=0,absence=6
let rush=0,glance=0,attention=0,attentionTime=0
const focusPoint=new T.Vector2(),scan=new T.Vector2()
const recoil=new T.Vector2(),lost=new T.Vector2()
function move(e:PointerEvent){
 const x=(e.clientX-innerWidth/2)/innerHeight,y=.5-e.clientY/innerHeight
 if(pointer.x!==4)quick=Math.min(1,quick+Math.hypot(pointer.x-x,pointer.y-y)*1.45)
 if(mode===0&&pointer.x!==4&&!memory.giving){
  const body=U.center.value,dist=Math.hypot(x-body.x,y-body.y)
  const advance=pointer.distanceTo(body)-dist
  rush=Math.max(0,rush*Math.exp(-age*15)+advance)
  if(dist<.24&&rush>(age<.14?.082:.155)&&startle<.12&&!held){
   rush=0
   recoil.set(body.x-x,body.y-y).normalize()
   startle=returning||encounters>0?.48:1
  }
 }
 absence=6;pointer.set(x,y);idle=0
 age=0
}
addEventListener('pointermove',move)
addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;move(e);if(!(e.target as Element).closest('button,a,input,video,dialog,aside'))held=true})
addEventListener('pointercancel',()=>{held=false;pointer.set(4,4)})
addEventListener('pointerup',e=>{held=false;if(e.pointerType==='touch')pointer.set(4,4)})
document.body.onpointerleave=()=>{
 if(pointer.x!==4){lost.copy(pointer);absence=0}
 pointer.set(4,4);held=false
}
$('#again').onclick=()=>{scrollTo({top:0,behavior:'instant'});memory.reset();bridge.reset();encounters=0;watchedWater=false;restAtSea=0;story.replay();resetWash();explicit=true;met=false;reach=0;contact=10;grabbing=held=detached=false;grip=quick=startle=rush=0;release=4;pointer.set(4,4)}
function smooth(x:number){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
const lastTouch=new T.Vector2(),dest=new T.Vector2(),gaze=new T.Vector2()
const veil=$('#veil'),contactDetails=$('#contact>div')
// A second splat pass estimates a continuous density field from the same particles.
const field=new T.WebGLRenderTarget(1,1,{depthBuffer:false}),film=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
const liquid=new T.Scene(),composite=new T.Scene()
Object.assign(U,{field:{value:field.texture},film:{value:film.texture},mirror:{value:0},split:{value:0}})
const splats=new T.Points(geo,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
 vertexShader:points.material.vertexShader.replace(/gl_PointSize=[^;]+;/,'gl_PointSize=max(2.,res.y*size*.027);opacity*=1.-feather;'),
 fragmentShader:`varying float opacity;
 void main(){vec2 z=gl_PointCoord*2.-1.;float d=1.-dot(z,z);if(d<0.)discard;
 gl_FragColor=vec4(vec3(.017*d*d*opacity),1.);}`}))
splats.frustumCulled=false;liquid.add(splats)
const surface=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:U,depthTest:false,depthWrite:false,
 vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:head+`
 uniform sampler2D field,film;
 uniform float mirror,split;
 float density(vec2 p){return texture2D(field,p).r;}
 void main(){
 vec2 uv=gl_FragCoord.xy/res;
 // Keep the same render targets throughout the dive. A second shader
 // variant on the default framebuffer can stall the first underwater frame.
 if(water>=1.&&dive>=.48&&mirror==0.){
  gl_FragColor=texture2D(film,uv);
  return;
 }
 float depth=.455-uv.y;
 float wave=sin(uv.y*250.+time*2.+sin(uv.x*40.)+sin(92.*uv.y-time*1.5));
 float ripple=wave*.004+.003*sin(611.*uv.y+sin(uv.x*15.-time));
 vec2 orig=uv;
 if(depth>0.&&mirror>.001){
 uv.y+=2.*depth;
 uv.x+=ripple*(.084+3.9*sea)/max(.8,aspect);
 uv.y+=wave*.0008+sea*ripple;
 }
 vec3 col=texture2D(film,uv).rgb;
 float d=density(uv);
 vec2 dx=vec2(3.5/res.x,0.),dy=vec2(0.,3.5/res.y);
 if(d>.01){
 vec2 slope=vec2(density(uv-dx)-density(uv+dx),density(uv-dy)-density(uv+dy));
 vec3 N=normalize(vec3(slope*2.4,.42));
 float rim=pow(1.-N.z,1.5);
 float shine=pow(max(0.,dot(N,normalize(vec3(.42,.68,.59)))),16.);
 float skin=smoothstep(.032,.25,d)*(1.-.78*mind);
 vec2 bend=vec2(N.x/aspect,N.y)*(.015+.013*rim);
 vec3 under=texture2D(film,uv+bend).rgb;
 under.r=texture2D(film,uv+bend*1.13).r;
 under.b=texture2D(film,uv+bend*.86).b;
 float lace=pow(.5+.5*sin(32.*d+7.*N.y+time),12.);
 vec2 world=(uv-.5)*vec2(aspect,1.)+bend+look*.016;
 vec2 cell=world*61.;
 float stars=pow(hash(floor(cell)),13.)*exp(-90.*dot(fract(cell)-.5,fract(cell)-.5));
 under+=vec3(.71,.88,1.)*stars;
 vec3 hue=mix(vec3(.46,.75,.99),vec3(.95,.68,.46),mind);
 vec3 gloss=hue*(.22*rim+.076*max(0.,N.y)+.56*shine)+under*.18;
 // A grazing reflection and a second layer below the skin move at different speeds.
 if(journey<.15&&sea<.01){
  float core=(1.-smoothstep(.0,.15,journey))*(1.-mind);
  vec2 local=(uv-.5)*vec2(aspect,1.)-center;
  float filament=sin(local.y*41.+sin(28.*local.x+time*.73)+N.x*2.4-time*.87);
  float glassLight=pow(max(0.,dot(N,normalize(vec3(-.63,.68,.29)))),12.);
  vec3 refracted=texture2D(film,uv-bend*.65).rgb;
  gloss+=core*(vec3(.5,.83,1.)*(.49*glassLight+.105*pow(abs(filament),9.)*rim)
                 +.19*refracted*(1.-rim));
 }
 float protect=smoothstep(.42,.92,col.r);
 float fresnel=pow(1.-max(.0,N.z),2.);
 float chine=exp(-abs(d-.142)*22.)*(.55+.45*sin(4.9*N.y+5.*N.x+time*.69));
 gloss+=hue*(.128*lace+rim*.11+.31*fresnel+.22*chine);
 gloss+=vec3(.57,.85,1.)*pow(max(0.,dot(N,normalize(vec3(-.56,.3,.79)))),43.)*.34;
 col=mix(col,col*.38+gloss+under*.21,skin*(1.-protect));
 }
 if(mirror>.001&&depth>0.){
 vec3 base=texture2D(film,orig).rgb;
 col=mix(base,col*vec3(.65,.78,.91)*(1.-smoothstep(.02,.53,depth)*.69),mirror*smoothstep(0.,.003,depth));
 }
 float scatter=0.;
 for(int i=0;i<6;i++){
 float a=float(i)*2.39996;
 vec2 at=vec2(cos(a),sin(a))*(2.+float(i)*1.7)/res;
 scatter+=max(0.,texture2D(film,uv+at).r-.54);
 }
 col+=vec3(1.,.79,.62)*scatter*.041;
 gl_FragColor=vec4(col,1.);
 }`}))
surface.frustumCulled=false;composite.add(surface)
let fieldEmpty=false
function drawScene(){
 if(!renderer)return
 const w=canvas.width,h=canvas.height
 if(film.width!==w||film.height!==h){fieldEmpty=false;film.setSize(w,h);field.setSize(Math.ceil(w/3),Math.ceil(h/3))}
 renderer.setRenderTarget(film);renderer.render(scene,camera)
 if(points.visible||!fieldEmpty){
  renderer.setRenderTarget(field)
  if(points.visible)renderer.render(liquid,camera);else renderer.clear()
  fieldEmpty=!points.visible
 }
 renderer.setRenderTarget(null);renderer.render(composite,camera)
}
const dustLayer=$<HTMLCanvasElement>('#motes'),ink=dustLayer.getContext('2d')!
const motes=Array.from({length:340},()=>({x:rand(),y:rand(),z:rand(),vx:0,vy:0}))
let oldDown=false
function floatDust(dt:number,visible:number,active:boolean){
 if(dustLayer.width!==innerWidth||dustLayer.height!==innerHeight){dustLayer.width=innerWidth;dustLayer.height=innerHeight}
 ink.clearRect(0,0,innerWidth,innerHeight)
 ink.globalAlpha=1
 if(!visible)return
 const asp=innerWidth/innerHeight,px=pointer.x/asp+.5,py=.5-pointer.y
 for(const p of motes){
 const x=(px-p.x)*asp,y=py-p.y,r=Math.hypot(x,y)+.002
 let gain=active?Math.exp(-r*(held?4:12)):0
 const pull=held?.53:idle>.44?.094:-.15
 const spin=held?.45:.092
 if(oldDown&&!held&&r<.14){p.vx-=x/r*.42;p.vy-=y/r*.42}
 p.vx+=(gain*(pull*x-spin*y)/r-p.vx*1.7)*dt
 p.vy+=(gain*(pull*y+spin*x)/r-p.vy*1.7)*dt
 p.x=(1+p.x+dt*(p.vx+.004*Math.sin(clock*.42+p.z*12)*p.z)/asp)%1
 p.y=(1+p.y+dt*(p.vy+.006*p.z))%1
 const blur=p.z>.975
 if(blur){
  const u=p.x*innerWidth+Math.sin(clock*.32+p.y*15)*48,v=p.y*innerHeight
  const size=8+12*Math.sin(p.z*233)**2
  const disc=ink.createRadialGradient(u,v,0,u,v,size)
  disc.addColorStop(0,'#b9e4ff');disc.addColorStop(.28,'#8abbde78');disc.addColorStop(1,'#609dce00')
  ink.globalAlpha=.118*visible;ink.fillStyle=disc;ink.fillRect(u-size,v-size,size*2,size*2)
  continue
 }
 ink.globalAlpha=visible*(.23)*(.27+p.z)+gain*.3*visible
 ink.fillStyle=gain>.18?'#ffe2bb':'#92c3da'
 ink.beginPath();ink.arc(p.x*innerWidth,p.y*innerHeight,.34+.89*p.z+gain*.7,0,Math.PI*2);ink.fill()
 }
 ink.globalAlpha=1;oldDown=held
}

let frozen=false,timeScale=1
const reel=$('#reel'),waterTitle=$('.waterName'),bottom=$('.bottom'),reelCopy=$('#reel .copy')
let bypassDive=false,shortcut=false,directContact=location.hash==='#contact'
$('#contact').addEventListener('focusin',()=>{directContact=true})
catalog.addEventListener('click',e=>{
 directContact=!!(e.target as Element).closest('a[href="#contact"]')
 shortcut=!!(e.target as Element).closest('a[href="#reel"]')
})
reel.addEventListener('focusin',()=>{bypassDive=true})
const freeze=$('#freeze')
freeze.onpointerdown=e=>{if(e.isTrusted)freeze.setPointerCapture(e.pointerId);frozen=true}
freeze.onpointerup=freeze.onpointercancel=freeze.onlostpointercapture=freeze.onblur=()=>{frozen=false}
freeze.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();frozen=true}}
freeze.onkeyup=()=>{frozen=false}
addEventListener('blur',()=>{frozen=false;held=false})
const hour=new Date().getHours()
U.midnight.value=hour>=21||hour<6?1:0
let slow=0,swellTime=0,release=4,grip=0,grabbing=false,departure=0,called=false
const drawings=$('#drafts'),header=$('header')
const lastStar=$('#lastStar')
let farewell=0,returnFlight=0,travel=0
let hiddenAt=0
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  hiddenAt=performance.now();held=frozen=false
 }else if(hiddenAt){
  const now=performance.now()
  stamp+=now-hiddenAt;last=now;hiddenAt=0
  story.clearTrail()
 }
})
function leaveLight(){
 $('#lastStar').classList.add('spark')
 setTimeout(()=>$('#lastStar').classList.remove('spark'),2400)
}
$('#contact h2 a').addEventListener('click',leaveLight)
$('#copy').addEventListener('click',leaveLight)
function frame(now:number){
 requestAnimationFrame(frame)

 let elapsed=(now-last)/1000
 if(elapsed<.006)return
 const dt=Math.min(.1,elapsed);last=now
 // The film covers the entire viewport. Leave the WebGL scene on its last frame.
 if(bridge.dialog.open)return
 // A series of slow frames matters more than isolated hitches over a long visit.
 if(quality===0&&elapsed<.24&&!document.hidden)slow=Math.max(0,slow+(elapsed>.042?1:-.56))
 if(quality===0&&slow>=95){quality=1;$('#quality').textContent='Quality · Low';resize()}
 if(document.hidden)return
 updateMotion()
 const still=reducedLastFrame&&!explicit
 const moving=pointer.x!==4&&age<.32
 const aspect=innerWidth/innerHeight,mob=mobile()
 const offset=scrollY
 const y=offset+innerHeight*.49
 let j=0
 while(j<boxes.length-1&&y>=boxes[j+1])j++
 const initial=mode<0
 const entering=mode!==j
 const skipped=mode>=0&&Math.abs(j-mode)>1
 if(skipped){
  story.clearTrail()
  reach=grip=0;contact=10;release=4;grabbing=detached=false
  travel=offset/innerHeight
 }
 if(entering&&j===3){
  bypassDive=shortcut||reel.contains(document.activeElement)
  shortcut=false
 }
 if(j!==3)bypassDive=false
 if(entering){
  if(mode===CONTACT)directContact=false
  old=[sea,water];stamp=now;mode=j;landscape(j)
  // Prepare the first frame while the previous chapter is still visible.
  if(!still&&!conserveData){
   if(j===2)movie.preload='auto'
   if(j===VZN)vids[1].preload='auto'
  }
  if(j===CONTACT){departure=0;farewell=0;returnFlight=0;called=false}
  if(j>0){met=true}
 }
 const progress=offset/innerHeight
 travel+=((still?0:progress)-travel)*(1-Math.exp(-dt*4.1))
 const pageEdge=Math.min(Math.abs(offset-boxes[j]),Math.abs(offset-(boxes[j+1]??boxes[j])))
 header.style.setProperty('--shade',j<3?'0':gate(.05,.24,pageEdge/innerHeight).toFixed(2))
 const sectionProgress=(i:number)=>(offset-boxes[i])/Math.max(1,boxes[i+1]-boxes[i])
 const depth=sectionProgress(2)
 const raw=offset<boxes[1]?sectionProgress(0):1+sectionProgress(1)
 const s=story.tick(Math.min(elapsed,.13),Math.min(2.1,Math.max(0,raw)),still,moving,raw>2.38||mode>2)
 const h=still?(j<2?0:2.1):story.value
 if(h<1.95)swellTime=0;else swellTime+=dt
 const a=still?14:(now-stamp)/1000, ocean=j===2||j===3
 const mix=(i:number,v:number,len:number)=>old[i]+(v-old[i])*smooth(a/len)
 // A single reversible path connects the film, the night sky and Asya.
 // The scroll owns the camera. The drawing runs on its own clock once visible.
 const along=T.MathUtils.clamp(sectionProgress(3),0,1)
 if(still||skipped||j<3||j>4||initial)passageToAsya=along
 else passageToAsya+=(along-passageToAsya)*(1-Math.exp(-dt*11))
 const crossingFilm=!still&&(j===3||j===4)
 const arrivalAtAsya=Math.min(along,passageToAsya)
 const gather=gate(mob?.29:.36,.92,arrivalAtAsya)
 const readMemory=still?1:gate(.64,.94,arrivalAtAsya)
 if(j===4&&entering)recall(bridge.lit)
 memory.step(dt,j,still,s,h,pointer,!$('aside').hidden||catalog.open||desk.open,idle>3.4,story.atHome,readMemory)
 const firstAct=j<=2
 const reflection=gate(1.18,1.42,h)*(1-gate(1.66,1.81,h))
 U.mirror.value=reflection
 sea=firstAct?gate(1.245,1.85,h):crossingFilm?1-gate(.08,.86,passageToAsya):mix(0,+ocean,1.13)
 water=firstAct?gate(1.657,1.85,h):crossingFilm?1-gather:mix(1,+ocean,1.36)
 mind=still?+(j===4):gate(.28,.99,passageToAsya)*(1-gate(.04,.78,sectionProgress(4)))
 waterTitle.style.opacity=String(!gl||still?1:gate(1.76,1.97,h)*(1-gate(.105,.29,depth)))
 caption.style.opacity=String(gl&&!still?gate(.71,.9,h)*(1-gate(1.12,1.3,h)):1)
 bottom.style.opacity=String(1-gate(.01,.18,raw))
 bottom.style.pointerEvents=raw>.18?'none':''
 const quiet=j===0&&s<5.61&&offset<10&&!still&&!!gl
 document.body.classList.toggle('quiet',quiet)
 if(quiet)bottom.style.opacity=''
 document.body.classList.toggle('listening',quiet&&(moving||age<1.6||$('#sound').getAttribute('aria-pressed')==='true'))
 // Credit an actual pause at the surface, never time spent scrolling through it.
 if(j!==2||water<.96||depth>.12||Math.abs(offset-seaOffset)>3){
  seaOffset=offset;restAtSea=0
 }else if(!catalog.open&&!desk.open&&!cinema.open&&$('aside').hidden){
  restAtSea+=dt
  if(restAtSea>=1.8)watchedWater=true
 }
 veil.style.opacity=String(mind)
 // Let the camera linger on the eyes, then complete the pullback.
 // Direct navigation and scrolling past the reel take precedence.
 const plunge=gate(.095,.885,depth)
 const positionInDive=U.dive.value
 const delta=plunge-positionInDive
 const linger=gate(.21,.39,positionInDive)*(1-gate(.66,.84,positionInDive))
 // Keep the eyes in focus, then let the film take over as the silhouette recedes.
 const hold=1.35,fade=2.6,reveal=.71
 const forward=(1.55-.96*linger)/(1+(hold-1)*linger+(fade-1)*gate(.67,.8,positionInDive))
 const reverse=1.48-.57*linger-.69*gate(.68,.82,positionInDive)
 const rate=delta<0?reverse:forward+gate(1,1.22,depth)*3
 const cut=still||!ocean||!gl||(bypassDive&&j===3)
 U.dive.value=cut||Math.abs(delta)<.0005?plunge:
  positionInDive+Math.sign(delta)*Math.min(Math.abs(delta)*(1-Math.exp(-dt*13)),dt*rate)
 const uncover=cut?1:gate(reveal,.98,U.dive.value)
 if(bypassDive&&depth>=.985)bypassDive=false
 reel.style.opacity=String(uncover)
 reel.style.pointerEvents=uncover<.16?'none':''
 reelCopy.style.translate=uncover>0&&uncover<1?'0 '+(1-uncover)*18+'px':''
 const ready=uncover>=.24
 if(ready!==reelReady){reelReady=ready;syncReel()}
 const pct=offset<boxes[ABOUT]?sectionProgress(WORKSHOP)-1:sectionProgress(ABOUT)
 if(Math.abs(pct)<1.2)drawings.style.setProperty('--offset',String(still?0:pct))
 U.spill.value=+crossingFilm
 const leavingAsya=sectionProgress(4)-1
 const washProgress=sectionProgress(VZN)-1
 const workshop=sectionProgress(WASH)-1
 if((washProgress>-1.16&&workshop<.22)||entering)windshield(washProgress,workshop,mob,still)
 const releaseMemory=still?0:gate(-.996,mob?-.842:-.68,leavingAsya)
 // Keep the 3D hand attached to the translated canvas during the handoff.
 if(j===4&&(releaseMemory>0||readMemory<1)){
  if(releaseMemory>=1||readMemory<.8)memory.arm=memory.aim=null
  else{
   const shift=releaseMemory*(mob?.49:.37)-(1-readMemory)*.13
   if(memory.arm)memory.arm.y+=shift
   if(memory.aim&&memory.aim!==memory.arm)memory.aim.y+=shift
  }
 }
 const memoryAlpha=readMemory*(1-releaseMemory)
 memories.style.opacity=String(memoryAlpha)
 if(j===WASH&&wipes<999){
  if(still||washProgress>.31||washClock>12)clean()
  else help(dt,gate(-.48,-.25,washProgress)*(1-gate(-.96,-.71,workshop)))
 }
 const notice=gate(2.27,2.98,s)
 const arrival=j===0&&!still?(1-gate(5.43,6.43,s))*(1-gate(.003,.164,h)):0
 const recognition=arrival*gate(2.23,2.89,s)*(1-gate(3.77,4.8,s))
 U.arrival.value=arrival;U.recognition.value=recognition
 const pause=notice*(1-gate(3.44,3.98,s))
 const slowSea=j===2&&!still&&depth<.12&&water>.96&&(frozen||held)
 timeScale+=((slowSea?.035:1)-timeScale)*(1-Math.exp(-dt*6.4))
 freeze.hidden=still||j!==2||h<1.88||depth>.12
 const freezeLabel=slowSea?'Release to resume':'Hold to slow time'
 if(freeze.textContent!==freezeLabel)freeze.textContent=freezeLabel
 if(!still)clock+=dt*(1-.83*pause)*Number(controls[1].value)*timeScale
 idle+=dt;age+=dt;absence+=dt;startle*=Math.exp(-dt*3.5);contact+=dt;quick*=Math.exp(-dt*3)
 const active=pointer.x!==4&&!still
 // Look first, follow a moment later. Offer and drawing gestures always take priority.
 const free=j===0&&h<.01&&s>6.2&&!memory.arm&&!memory.weight&&!held&&!still&&absence>1.44
 attentionTime=free?attentionTime+dt:0
 if(free&&attentionTime>glance){
  const side=pointer.x>0?-1:1
  focusPoint.set(side*(.19+rand()*.23)*Math.min(aspect,1.4),.13+rand()*.21)
  glance=attentionTime+4.7+rand()*2.5
  attention=1.9
 }
 if(!free){glance=1.15;attention=0}
 attention=Math.max(0,attention-dt*(moving?6:1))
 const interest=gate(.06,.92,attention)*(1-gate(1.54,1.9,attention))*(1-memory.doze)
 scan.lerp(focusPoint,1-Math.exp(-dt*4.8))
 const focus=(j===0&&h<.1)||j===CONTACT
 const auto=focus&&!met&&!still&&s>6.12&&memory.weight<.08
 // A pointer left over a film control must not draw an arm across the email.
 const nearFarewell=j!==CONTACT||(age<farewell&&pointer.y>-.06)
 const cursor=focus&&nearFarewell&&active&&(held||idle<5)&&s>5.75&&!still&&(!memory.weight||memory.play)
 if(grabbing&&!held)release=0
 grabbing=j===0&&held&&cursor&&!memory.giving
 grip+=((grabbing?1:0)-grip)*(1-Math.exp(-dt*4))
 release+=dt
 const loop=focus&&j===0&&!still?Math.sin(Math.min(1,release/1.95)*Math.PI):0
 if(j===CONTACT&&!still){
  const before=farewell
  farewell+=dt
  if(before<2.19&&farewell>=2.19)touch(0)
  if(departure>8.42&&moving){called=true;departure=0;returnFlight=1.44;touch(.46)}
  returnFlight=Math.max(0,returnFlight-dt)
  if(!called||idle>2.15)departure+=dt
  if(idle>2.15)called=false
 }
 const lab=!$('aside').hidden
 let cx=0,cy=.048,sz=Math.min(.132,aspect*.2)
 if([4,ABOUT].includes(j)){cx=mob?0:aspect*.227;cy=mob?(j===4?.276:.228):.07;sz*=mob?.78:.9}
 const pose=story.pose(aspect,clock,pointer,cursor&&j===0,dt,still)
 U.wind.value=firstAct&&!still?pose.flight:0;U.journey.value=h;U.orbit.value=pose.orbit
 const hush=gate(.28,.435,U.dive.value)*(1-gate(.67,.91,U.dive.value))
 const crossing=firstAct&&!still?pose.flight*gate(.012,.19,pose.radius):0
 const sweep=still?0:j===0?gate(3.4,4.54,s)-2*gate(4.54,4.97,s)+gate(4.97,6.21,s):0
 const throughGlass=still?0:gate(-.89,-.56,washProgress)*(1-gate(-.56,-.17,washProgress))
 const leaving=still?0:gate(-.95,-.62,workshop)*(1-gate(-.62,-.13,workshop))
 const lastFlight=j===CONTACT&&!still?gate(6.31,7.15,departure)*(1-gate(7.63,8.96,departure)):0
 const position=firstAct?(mob?pose.cx*4:pose.cx*1.33):U.center.value.x*2/aspect
 const air=crossing+(ocean&&!still?hush*.17:0)+throughGlass*.235+leaving*.21+lastFlight*.18
 drift(ocean?U.dive.value*1.6-.8:position,air,firstAct&&!still?h:0,
  still?0:j===0?gate(5.08,5.74,s)*(1-gate(6.13,6.79,s)):ocean?hush*.9:0,
  sweep,Math.max(Math.abs(sweep),leaving,throughGlass,lastFlight))
 aspectView.lerp(active&&!still?dest.copy(pointer).clampLength(0,.8):dest.set(0,0),1-Math.exp(-3.3*dt))
 if(firstAct&&!still){cx=pose.cx;cy=pose.cy;sz=pose.radius}
 if(firstAct&&still&&j===1)sz=.001
 if(j===0&&!still){
  // Arrest the drift, lean away, then commit to the close pass.
  const lean=recognition*(1-gate(3.33,3.99,s))
  cx+=lean*aspect*.024;cy+=lean*.017
  sz*=1.-.107*lean+.041*arrival*gate(3.87,4.36,s)
  if(memory.familiar&&h<.12){
   const meet=gate(1.47,2.43,s)*(1-gate(3.03,3.77,s))
   cx+=(aspect*(mob?.121:.175)-cx)*meet
   cy+=(.172-cy)*meet;sz+=.013*meet
  }
  const shy=startle*gate(5.3,5.8,s)*(1-gate(.02,.21,h))
  cx+=recoil.x*.117*shy;cy+=recoil.y*.117*shy;sz*=1-.18*shy
  cx+=scan.x*.27*interest;cy+=scan.y*.24*interest
  sz*=1-.104*interest
  const attract=grip*.89
  if(active){cx+=(pointer.x-cx)*attract;cy+=(pointer.y-cy)*attract}
  sz*=1-.47*grip
  cx+=loop*Math.min(.39,aspect*.33)*Math.sin(release*3.56)
  cy+=loop*.225*Math.cos(release*3.56)
  U.wind.value=Math.max(U.wind.value,loop*.92)
 }
 if(memory.weight>0){
  const scenePose=memory.pose(cx,cy,sz)
  cx=scenePose.cx;cy=scenePose.cy;sz=scenePose.r
 }
 if(j===0){
  cy-=memory.doze*(.049+.008*Math.sin(clock*1.33))
  sz*=1+.043*memory.doze*Math.sin(clock*1.33)
 }
 if(crossingFilm&&j===3&&along>0){
  cx=mob?0:aspect*.227
  cy=mob?.276:.07
  sz*=mob?.78*.74:.9*.82
 }
 if(j===4){
  const path=memory.offset()
  cx+=path.x*readMemory;cy+=path.y*readMemory
  sz*=mob?.74:.82
  const handoff=still?0:gate(-.98,-.5,leavingAsya)
  // Leave the recalled path and descend along the right edge into the city.
  cx+=(aspect*.38-cx)*handoff
  cy+=(.12-cy)*handoff
  sz+=(Math.min(.106,aspect*.13)*.35-sz)*handoff
  U.wind.value=.58*Math.sin(Math.PI*handoff)
 }
 const crossingBridge=j===VZN?bridge.pose(clock,pointer,active,still,glassCenter):null

 const back=gate(0,1.44,returnFlight)
 const away=back+.51*gate(2.53,4.59,departure)+.49*gate(6.43,9.04,departure)
 const turn=gate(4.32,4.92,departure)*(1-gate(5.84,6.56,departure))
 if(j>=ABOUT)contactDetails.style.opacity=String(still||directContact?1:gate(.18,.84,pct))
 if(j===CONTACT){
  lastStar.style.opacity=String(still?1:gate(1.92,2.27,farewell))
  const arc=Math.sin(away*Math.PI)
  cy=.106+away*.218+.014*Math.sin(clock)+.105*arc-.039*turn
  cx=aspect*(.325*away-.049*turn-.156*arc*back)
  sz*=.82-.777*away+.076*turn
  U.wind.value=still?0:Math.max(gate(6.31,7.15,departure)*(1-gate(7.63,8.96,departure)),Math.sin(back*Math.PI))*.79
  if(cursor&&departure<1.96){cx+=pointer.x*.17*(1-back);cy+=pointer.y*.12*(1-back)}
 }
 if(crossingBridge){
  cx=crossingBridge.cx;cy=crossingBridge.cy;sz=crossingBridge.size
  U.wind.value=crossingBridge.wind
 }
 if(j===WASH){
  const release=still?0:gate(-.9,-.49,workshop)
  cx=aspect*(mob?.437:.24-.25*Math.sin(Math.PI*release))
  cy=mob?.185-.472*release:.046+.248*Math.sin(release*2.5)
  sz*=.009+(mob?.166:.27)*release
  U.wind.value=(mob?.24:.69)*Math.sin(release*Math.PI)
 }
 const studyOpen=j===WORKSHOP&&!!document.querySelector('.afg-details[data-open=true]')
 if(j===WORKSHOP){
  const hovered=document.querySelector('#more .afg-btn:is(:hover,:focus-visible)')
  const station=hovered?Array.prototype.indexOf.call(hovered.parentElement!.children,hovered)-1:Math.sin(clock*.43)
  cx=mob?aspect*(.27-.036*station):station*aspect*.301
  cy=(mob?.368:.324)+.032*Math.cos(clock*.82)
  if(mob&&!still){
   const lift=gate(-.51,-.03,workshop)
   cy+=(1-lift)*(-.283-cy)
   cx+=(1-lift)*(.434*aspect-cx)
  }
  sz*=hovered?.296:.236
  U.wind.value=still?0:Math.min(.63,Math.abs(U.center.value.x-cx)*1.97)
  if(studyOpen){
   cx=mob?aspect*.02:-aspect*.35;cy=mob?.38:.255
   sz*=document.querySelector('#more .rooms:not([hidden])')?0:mob?.55:.86
  }
 }
 if(j===ABOUT){cx=mob?0:aspect*.22;cy=mob?.244:.035;sz*=mob?.79:.91}
 if(!still&&j===ABOUT){
  const leaf=gate(-.54,-.04,pct),depart=gate(.04,.64,pct)
  const portrait=mob?.248:.061
  cx+=aspect*((1-leaf)*.12-depart*.133)
  cy=portrait+.14*(1-leaf)+.106*depart+.019*Math.sin(clock*.96)
  U.wind.value=.52*Math.sin(Math.PI*(leaf+depart-Math.floor(leaf+depart)))
 }
 // Let the camera catch up after a scroll, even when the pointer stays still.
 const lag=still?0:T.MathUtils.clamp(progress-travel,-.77,.77)
 aspectView.y+=lag*dt*.34
 const center=U.center.value as T.Vector2
 const lerp=still||firstAct||skipped?1:1-Math.exp(-dt*(crossingBridge||mob&&j===4&&leavingAsya>-.99?9:mob&&j===WORKSHOP?7:3.2))
 dest.set(cx,cy)
 // Bound the travel from a moving orbit, especially on wide screens.
 const crossingName=firstAct&&!still&&!skipped&&h>.001&&h<1.17
 const damp=gate(0,.09,h)*(1-gate(.97,1.17,h))
 const step=crossingName?Math.min(1-damp*Math.exp(-dt*12),dt*2.35/Math.max(.001,center.distanceTo(dest))):lerp
 center.lerp(dest,step)
 // Keep the emerging silhouette below the last line of the outgoing copy.
 // The reel can be taller than one viewport on a short phone.
 if(crossingFilm&&along>0&&along<1){
  const distance=(boxes[4]-offset)/innerHeight
  const lift=mob?Math.max(distance,.6*(1-passageToAsya)):Math.min(.33,distance*.53)
  center.y=cy-lift
 }
 approach(2*center.x/aspect,j===0&&!still&&s>6.53&&s<10.5,U.dive.value)
 const target=sz*(1-(still?0:.09*quick))
 U.size.value+=(target-U.size.value)*lerp
 story.record(center,U.size.value,dt,still)
 // A held scroll position is not a flight. Let the body round out as it settles.
 if(U.wind.value>0&&(!firstAct||h>.05)){
  const motion=Math.hypot(center.x-trail[8].x,center.y-trail[8].y)
  U.wind.value*=gate(.002,.032,motion)
 }
 const returnStar=j===CONTACT&&farewell>.4&&farewell<2.35&&!still
 const extend=!!crossingBridge?.arm||!!memory.arm||(auto||cursor&&(j!==CONTACT||departure<2.5&&back<.36)||returnStar)&&grip<.27&&loop<.15
 if(crossingBridge?.arm)dest.set(crossingBridge.arm.x,crossingBridge.arm.y)
 else if(memory.arm)dest.copy(memory.arm)
 else if(returnStar){
  const target=lastStar.getBoundingClientRect(),f=gate(.38,1.87,farewell)
  dest.set(center.x*(1-f)-Math.sin(f*Math.PI)*Math.min(aspect*.19,.126),
   center.y*(1-f)+(.5-(target.top+2)/innerHeight)*f)
 }else if(extend&&cursor)dest.copy(pointer)
 else dest.set(.165*Math.min(1,aspect),-.084)
 const diff=dest.distanceTo(center)
 if(diff>.71&&!held&&!returnStar&&!memory.arm)dest.sub(center).setLength(.71).add(center)
 if(!extend)dest.copy(center)
 if(!reach)hand.copy(center)
 if(memory.arm||crossingBridge?.arm)hand.copy(dest)
 else hand.lerp(dest,1-Math.exp(-dt*(held?15:7)))
 reach+=((extend?1:0)-reach)*(1-Math.exp(-dt*(extend?3.5:4)))
 if(crossingBridge)reach=crossingBridge.reach
 if(!extend&&reach<.01)reach=0
 if(auto&&reach>.94&&(hand.distanceTo(dest)<.02||s>8.1)){
  lastTouch.copy(hand);contact=0;met=true;save('met','1');if(cursor&&hand.distanceTo(pointer)<.035)encounters++;touch(hand.x*2/aspect)
 }
 if(!extend&&contact<1.25&&focus&&grip<.25&&loop<.15){reach=1;hand.copy(lastTouch)}
 if(cursor&&hand.distanceTo(pointer)>.09)detached=true
 if(cursor&&detached&&hand.distanceTo(pointer)<.023&&contact>1.2&&reach>.87){lastTouch.copy(hand);contact=0;detached=false;encounters++;touch(hand.x*2/aspect)}
 gaze.set((notice-1)*1.64,.51*(1-notice))
 if(notice===1&&active)gaze.copy(pointer).sub(center).multiplyScalar(2.2).clampLength(0,.88)
 if(recognition>.001){
  const eyeLine=active&&age<2.4?dest.copy(pointer):dest.set(0,-.04)
  gaze.lerp(eyeLine.sub(center).multiplyScalar(2.42).clampLength(0,1.03),recognition)
 }
 if(auto&&!cursor)gaze.set(.34,-.21)
 if(j===CONTACT){
  if(returnStar)gaze.copy(hand).sub(center).multiplyScalar(4.5).clampLength(0,1.12)
  else if(back>.1)gaze.set(-.77,-.54)
  else if(departure>2.35)gaze.set(1.32-1.74*turn,.62-1.04*turn)
 }
 if(j===0&&s>8&&idle>4)gaze.set(.55*Math.sin(clock*.63),.29*Math.cos(clock*.89))
 if(j===WORKSHOP&&!studyOpen)gaze.set(mob?-.63:0,-.91)
 if(j===2&&a<1.27)gaze.set(.13,-.94*gate(.2,.7,a))
 if(j===0&&interest>0)gaze.lerp(dest.copy(focusPoint).multiplyScalar(3.4),Math.sqrt(interest))
 if(j===0&&startle>.05&&s>5.8&&!still)gaze.lerp(dest.copy(recoil).negate(),startle)
 if(memory.aim)gaze.copy(memory.aim).sub(center).multiplyScalar(2.7).clampLength(0,1.08)
 if(j===0&&absence<1.44)gaze.copy(lost).sub(center).multiplyScalar(2.5).clampLength(0,1.07)
 if(crossingBridge){
  const target=crossingBridge.gaze
  gaze.set(target.x-center.x,target.y-center.y).multiplyScalar(3.4).clampLength(0,1)
  if(active&&age<1.7)gaze.lerp(dest.copy(pointer).sub(center).multiplyScalar(3).clampLength(0,1),.64)
 }
 if(still)gaze.set(0,0)
 U.look.value.lerp(gaze,1-Math.exp(-dt*10))
 const close=still?0:Math.max(.88*recognition*smooth(1-Math.abs(s-3.33)*7.2),smooth(1-Math.abs(clock%6.6-5.96)*6),j===CONTACT?smooth(1-Math.abs(departure-5.38)*3.1):0)
 const values={dolly:lag,warmth:Math.max(memory.warmth,crossingBridge?.warm??0),nap:memory.doze,heart:memory.heartBeat,joy:memory.joy,curiosity:memory.weight*.74+(j===0&&active&&idle<1?.25:0),time:clock,sea,water,mind,reach,hit:0,impact:10,phase:firstAct?(h-1.739)*6+Math.min(6,swellTime):10,age:still?10:age,pulse:contact,gravity:lab?+controls[0].value:1,returnLight:j>=4||returning?1:0,awake:(j===WASH?1-gate(-.46,-.3,washProgress):1)*notice*(1-smooth((water-.43)/.25))*gate(.006,.028,U.size.value),blink:1-.99*Math.max(close,j===0&&!still?gate(.32,.89,startle):0)}
 for(const k in values)U[k].value=values[k]
 oceanMesh.visible=sea>.005&&U.dive.value<.48
 train.visible=U.wind.value>.1&&water<.2
 points.visible=water<1&&U.size.value>.003&&(j!==WASH||workshop>-.9)
 geo.setDrawRange(0,h>.05&&h<1.9?count:lab?+controls[2].value:quality===1?33000:count)
 // Hold the background during the bridge shot once the companion has faded.
 if(j!==VZN||bridgeVideo.paused||points.visible||!fieldEmpty||entering||film.width!==canvas.width||film.height!==canvas.height)drawScene()
 floatDust(dt,still?0:focus?1:j===1?.5:j===4?.45:0,active&&focus)
 if(ocean&&!still&&sea>0&&uncover<1)oceanDust(ink,clock,U.dive.value,U.dive.value,pointer,age,sea*(1-uncover))
 if(j===4){
  ink.save()
  ink.translate(0,innerHeight*((1-readMemory)*.13-releaseMemory*(mob?.49:.37)))
  if(memoryAlpha>0)memory.draw(ink,clock,memoryAlpha)
  ink.restore()
 }else memory.draw(ink,clock)
 crossingBridge?.paint(ink,center,U.size.value,!gl)
 if(j===CONTACT&&!still&&farewell<3.57)memory.gift(ink,hand,farewell)
 if(explicit&&s>8)explicit=false
}
requestAnimationFrame(frame)
