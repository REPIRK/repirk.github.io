var _f=Object.defineProperty;var vf=(i,t,e)=>t in i?_f(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Lt=(i,t,e)=>vf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const gs=5,Br=6,is=7,dr=8,Ye=9;let kt,Nn,Yn,Ya,ou,lu,_s,Da,kr,ul,Bn=!1,Jn=0,Gc,fl;const Gr=[],xf=[new URL(""+new URL("night-B-zBROK5.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("waves-D7qT3qyA.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("embers-8TFW_eN3.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("reach-D7MwCSHC.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("birds-IPBhoztm.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("stream-B7JV-Fml.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("wind-wq_E1EQa.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("memory-CgUxOcgN.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("chime-DleXG_kj.mp3",import.meta.url).href,import.meta.url)],dl=[[.32,0,0,0,0,0,.055,0],[.29,0,.068,0,0,0,.053,.12],[.11,.36,0,0,0,0,.087,0],[.26,.28,.06,0,0,.29,0,0],[.075,0,.18,0,0,0,0,.46],[.19,0,.075,0,0,0,.13,0],[0,0,.037,0,.24,.12,.049,0],[.24,0,.118,0,0,0,.032,.08],[.21,0,.06,0,0,0,.05,.17],[.18,0,.13,0,0,0,.046,.3]];let Ni,pl,po,pr,mo=!1;function yf(i,t,e){if(t||(mo=!1),!Bn)return;const n=kt.currentTime,r=Jn===3||Jn===2?e:0;if(Yn.frequency.setTargetAtTime(12600*Math.exp(-3.28*r),n,.16),pr&&pr.pan.setTargetAtTime(Math.min(.87,Math.max(-.87,i)),n,.12),!mo&&t&&pl&&Jn===0){mo=!0;const s=kt.createBufferSource(),a=kt.createGain();pr=kt.createStereoPanner(),pr.pan.value=Math.min(.86,Math.max(-.86,i)),s.buffer=pl,a.gain.value=.206,s.connect(pr).connect(a).connect(Yn),s.onended=()=>{po===s&&(pr=void 0,po=void 0)},s.start(),po=s}}function cu(i){Ni=kt.createBufferSource(),Ni.buffer=i,Ni.loop=!0,Ni.connect(Gr[7]),Ni.start()}function Mf(i,t,e,n=0,r=0,s=0){if(!Bn||!kr)return;const a=Math.exp(-((e-1.72)**2)*81),o=kt.currentTime;ou.playbackRate.setTargetAtTime(.74+.085*r,o,.11),lu.frequency.setTargetAtTime(1230+1110*Math.abs(r)-420*s,o,.13),_s.gain.setTargetAtTime(.18*s,o,.22),Da.gain.setTargetAtTime(1-.95*n,o,.096),ul.pan.setTargetAtTime(Math.min(.93,Math.max(-.93,i)),o,.068),kr.gain.setTargetAtTime(.39*t+.31*a,o,.121)}function hu(i){if(Bn&&i!==Jn&&(i===4||i===Ye)&&Ni){const t=Gr[7],e=kt.currentTime;t.gain.setTargetAtTime(0,e,.21),Ni.stop(e+1.45);const n=Gr[7]=kt.createGain();n.gain.value=0,n.connect(Yn),cu(Ni.buffer)}Jn=i,Bn&&(Gr.forEach((t,e)=>t.gain.setTargetAtTime(dl[i][e],kt.currentTime,.86)),Yn.frequency.setTargetAtTime(i===3?510:12500,kt.currentTime,.51))}let go=-10;function As(i,t,e){if(!Bn||bc||Jn!==0&&Jn!==gs)return;const n=kt.createOscillator(),r=kt.createGain(),s=kt.createStereoPanner(),a=kt.currentTime;n.frequency.value=[293.665,440,587.33,659.255][t],s.pan.value=Math.max(-.8,Math.min(.8,2*i-1)),r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e,a+.032),r.gain.exponentialRampToValueAtTime(1e-4,a+1.5),n.connect(r).connect(s).connect(Yn),n.start(a),n.stop(a+1.52)}function vs(i){if(!Bn||!fl||kt.currentTime-go<2.5)return;go=kt.currentTime;const t=kt.createBufferSource(),e=kt.createGain();t.buffer=fl,t.playbackRate.value=.81+Math.random()*.18,Ya.pan.setTargetAtTime(Math.min(.86,Math.max(-.86,i)),go,.04),e.gain.value=.19,t.connect(e).connect(Ya),t.start()}async function Sf(){if(Nn=kt.createGain(),Nn.gain.value=0,Nn.connect(kt.destination),Yn=kt.createBiquadFilter(),Yn.frequency.value=12e3,Da=kt.createGain(),Yn.connect(Da),Da.connect(Nn),Ya=kt.createStereoPanner(),Ya.connect(Nn),(await Promise.allSettled(xf.map(async(t,e)=>{const n=await kt.decodeAudioData(await(await fetch(t)).arrayBuffer());if(e===8){pl=n;return}if(e===3){fl=n;return}if(e===7){const a=Gr[e]=kt.createGain();a.gain.value=dl[Jn][e],a.connect(Yn),cu(n);return}if(e===6){const a=ou=kt.createBufferSource(),o=lu=kt.createBiquadFilter();o.type="lowpass",o.frequency.value=1230,kr=kt.createGain(),kr.gain.value=0,ul=kt.createStereoPanner(),a.buffer=n,a.loop=!0,a.playbackRate.value=.74,a.connect(o).connect(kr).connect(ul).connect(Nn),_s=kt.createGain(),_s.gain.value=0,kr.connect(_s);for(const[c,l]of[[.066,-.68],[.112,.52]]){const h=kt.createDelay(.2),u=kt.createStereoPanner();h.delayTime.value=c,u.pan.value=l,_s.connect(h).connect(u).connect(Nn)}a.start(0,2)}const r=Gr[e]=kt.createGain(),s=kt.createBufferSource();s.buffer=n,s.loop=!0,r.gain.value=dl[Jn][e],s.connect(r).connect(Yn),s.start()}))).every(t=>t.status==="rejected"))throw Error("No playable audio")}let bc=!1;function ja(i){bc=i,Nn&&Nn.gain.setTargetAtTime(Bn&&!i?.71:0,kt.currentTime,i?.07:.38)}function Ef(i){let t=!0,e=!1;const n=i.querySelector("span");function r(){const o=!!kt&&kt.state==="running";Bn=e&&t&&o&&!document.hidden,n.textContent=t?o?"Sound on":"Enable sound":"Sound off",i.setAttribute("aria-pressed",String(t&&o)),i.title=t&&o?"Mute":"Play sound",e&&(Nn.gain.cancelScheduledValues(kt.currentTime),Nn.gain.setTargetAtTime(Bn&&!bc?.71:0,kt.currentTime,Bn?.38:.1),Bn&&hu(Jn))}function s(){if(!(!t||document.hidden))try{kt||(kt=new AudioContext,kt.onstatechange=r,Gc=Sf(),Gc.then(()=>{e=!0,r()}).catch(()=>{i.disabled=!0,n.textContent="No audio"})),kt.state!=="running"&&kt.resume().then(r).catch(r),r()}catch{i.disabled=!0,n.textContent="No audio"}}function a(o){!t||(kt==null?void 0:kt.state)==="running"||i.contains(o.target)||s()}for(const o of["pointerdown","pointerup","keydown","click"])document.addEventListener(o,a,!0);i.dataset.muted="false",i.onclick=()=>{t=!(t&&(kt==null?void 0:kt.state)==="running"),i.dataset.muted=String(!t),t?s():r()},document.addEventListener("visibilitychange",()=>{document.hidden?(r(),kt&&kt.suspend()):t&&s()}),s()}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tc="180",bf=0,Wc=1,Tf=2,uu=1,wf=2,oi=3,ki=0,ln=1,Tn=2,Bi=0,Wr=1,gi=2,Xc=3,qc=4,Af=5,tr=100,Rf=101,Cf=102,Pf=103,Lf=104,Df=200,If=201,Uf=202,Nf=203,ml=204,gl=205,Ff=206,Of=207,Bf=208,zf=209,kf=210,Hf=211,Vf=212,Gf=213,Wf=214,_l=0,vl=1,xl=2,Yr=3,yl=4,Ml=5,Sl=6,El=7,fu=0,Xf=1,qf=2,zi=0,Yf=1,jf=2,Kf=3,$f=4,Zf=5,Jf=6,Qf=7,du=300,jr=301,Kr=302,bl=303,Tl=304,no=306,wl=1e3,nr=1001,Al=1002,Vn=1003,td=1004,Qs=1005,jn=1006,_o=1007,ir=1008,ti=1009,pu=1010,mu=1011,Fs=1012,wc=1013,sr=1014,pi=1015,qs=1016,Ac=1017,Rc=1018,Os=1020,gu=35902,_u=35899,vu=1021,xu=1022,zn=1023,Bs=1026,zs=1027,yu=1028,Cc=1029,Mu=1030,Pc=1031,Lc=1033,Ia=33776,Ua=33777,Na=33778,Fa=33779,Rl=35840,Cl=35841,Pl=35842,Ll=35843,Dl=36196,Il=37492,Ul=37496,Nl=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Hl=37814,Vl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,jl=37821,Kl=36492,$l=36494,Zl=36495,Jl=36283,Ql=36284,tc=36285,ec=36286,ed=3200,nd=3201,Su=0,id=1,Fi="",mn="srgb",$r="srgb-linear",Ka="linear",me="srgb",mr=7680,Yc=519,rd=512,sd=513,ad=514,Eu=515,od=516,ld=517,cd=518,hd=519,nc=35044,jc="300 es",Kn=2e3,$a=2001;class Jr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kc=1234567;const Rs=Math.PI/180,ks=180/Math.PI;function _i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Dc(i,t){return(i%t+t)%t}function ud(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function fd(i,t,e){return i!==t?(e-i)/(t-i):0}function Cs(i,t,e){return(1-e)*i+e*t}function dd(i,t,e,n){return Cs(i,t,1-Math.exp(-e*n))}function pd(i,t=1){return t-Math.abs(Dc(i,t*2)-t)}function md(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _d(i,t){return i+Math.floor(Math.random()*(t-i+1))}function vd(i,t){return i+Math.random()*(t-i)}function xd(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(Kc=i);let t=Kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Md(i){return i*Rs}function Sd(i){return i*ks}function Ed(i){return(i&i-1)===0&&i!==0}function bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wd(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),m=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*m,o*l);break;case"YXY":i.set(c*m,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function On(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Wn={DEG2RAD:Rs,RAD2DEG:ks,generateUUID:_i,clamp:ie,euclideanModulo:Dc,mapLinear:ud,inverseLerp:fd,lerp:Cs,damp:dd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:_d,randFloat:vd,randFloatSpread:xd,seededRandom:yd,degToRad:Md,radToDeg:Sd,isPowerOfTwo:Ed,ceilPowerOfTwo:bd,floorPowerOfTwo:Td,setQuaternionFromProperEuler:wd,normalize:de,denormalize:On};class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ys{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3];const f=s[a+0],m=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==m||h!==g){let p=1-o;const d=c*f+l*m+h*g+u*_,b=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const w=Math.sqrt(y),A=Math.atan2(w,d*b);p=Math.sin(p*A)/w,o=Math.sin(o*A)/w}const x=o*b;if(c=c*p+f*x,l=l*p+m*x,h=h*p+g*x,u=u*p+_*x,p===1-o){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[a],f=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+h*u+c*m-l*f,t[e+1]=c*g+h*f+l*u-o*m,t[e+2]=l*g+h*m+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),u=o(s/2),f=c(n/2),m=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-l)*m,this._z=(a-r)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+l)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(s-l)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-r)/m,this._x=(s+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vo.copy(this).projectOnVector(t),this.sub(vo)}reflect(t){return this.sub(vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vo=new U,$c=new Ys;class Jt{constructor(t,e,n,r,s,a,o,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l)}set(t,e,n,r,s,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],_=r[0],p=r[3],d=r[6],b=r[1],y=r[4],x=r[7],w=r[2],A=r[5],P=r[8];return s[0]=a*_+o*b+c*w,s[3]=a*p+o*y+c*A,s[6]=a*d+o*x+c*P,s[1]=l*_+h*b+u*w,s[4]=l*p+h*y+u*A,s[7]=l*d+h*x+u*P,s[2]=f*_+m*b+g*w,s[5]=f*p+m*y+g*A,s[8]=f*d+m*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*s,m=l*s-a*c,g=e*u+n*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(r*l-h*n)*_,t[2]=(o*n-r*a)*_,t[3]=f*_,t[4]=(h*e-r*c)*_,t[5]=(r*s-o*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xo.makeScale(t,e)),this}rotate(t){return this.premultiply(xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xo=new Jt;function bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){const i=Za("canvas");return i.style.display="block",i}const Zc={};function Hs(i){i in Zc||(Zc[i]=!0,console.warn(i))}function Rd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Jc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){const i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===me&&(r.r=vi(r.r),r.g=vi(r.g),r.b=vi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(r.r=Xr(r.r),r.g=Xr(r.g),r.b=Xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?Ka:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:Ka,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const ue=Cd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gr;class Pd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=Za("canvas")),gr.width=t.width,gr.height=t.height;const r=gr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Za("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=vi(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ld=0;class Ic{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(yo(r[a].image)):s.push(yo(r[a]))}else s=yo(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dd=0;const Mo=new U;class tn extends Jr{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=nr,r=nr,s=jn,a=ir,o=zn,c=ti,l=tn.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=_i(),this.name="",this.source=new Ic(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wl:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wl:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=du;tn.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,r=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],_=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(m+1)/2,w=(d+1)/2,A=(h+f)/4,P=(u+_)/4,L=(g+p)/4;return y>x&&y>w?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=A/n,s=P/n):x>w?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=A/r,s=L/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=P/s,r=L/s),this.set(n,r,s,e),this}let b=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Id extends Jr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new tn(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ic(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends Id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Tu extends tn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ud extends tn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class js{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(s,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rs),ea.subVectors(this.max,rs),_r.subVectors(t.a,rs),vr.subVectors(t.b,rs),xr.subVectors(t.c,rs),Ei.subVectors(vr,_r),bi.subVectors(xr,vr),Wi.subVectors(_r,xr);let e=[0,-Ei.z,Ei.y,0,-bi.z,bi.y,0,-Wi.z,Wi.y,Ei.z,0,-Ei.x,bi.z,0,-bi.x,Wi.z,0,-Wi.x,-Ei.y,Ei.x,0,-bi.y,bi.x,0,-Wi.y,Wi.x,0];return!So(e,_r,vr,xr,ea)||(e=[1,0,0,0,1,0,0,0,1],!So(e,_r,vr,xr,ea))?!1:(na.crossVectors(Ei,bi),e=[na.x,na.y,na.z],So(e,_r,vr,xr,ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new U,new U,new U,new U,new U,new U,new U,new U],Cn=new U,ta=new js,_r=new U,vr=new U,xr=new U,Ei=new U,bi=new U,Wi=new U,rs=new U,ea=new U,na=new U,Xi=new U;function So(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Xi.fromArray(i,s);const o=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),c=t.dot(Xi),l=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Nd=new js,ss=new U,Eo=new U;class Ks{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ss.subVectors(t,this.center);const e=ss.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ss,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ss.copy(t.center).add(Eo)),this.expandByPoint(ss.copy(t.center).sub(Eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ii=new U,bo=new U,ia=new U,Ti=new U,To=new U,ra=new U,wo=new U;class io{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){bo.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(bo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=Ti.dot(this.direction),c=-Ti.dot(ia),l=Ti.lengthSq(),h=Math.abs(1-a*a);let u,f,m,g;if(h>0)if(u=a*c-o,f=a*o-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,m=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),m=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bo).addScaledVector(ia,f),m}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),r=ii.dot(ii)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,r,s){To.subVectors(e,t),ra.subVectors(n,t),wo.crossVectors(To,ra);let a=this.direction.dot(wo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,t);const c=o*this.direction.dot(ra.crossVectors(Ti,ra));if(c<0)return null;const l=o*this.direction.dot(To.cross(Ti));if(l<0||c+l>a)return null;const h=-o*Ti.dot(wo);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,r,s,a,o,c,l,h,u,f,m,g,_,p){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l,h,u,f,m,g,_,p)}set(t,e,n,r,s,a,o,c,l,h,u,f,m,g,_,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/yr.setFromMatrixColumn(t,0).length(),s=1/yr.setFromMatrixColumn(t,1).length(),a=1/yr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,m=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,m=c*u,g=l*h,_=l*u;e[0]=f+_*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,m=c*u,g=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,m=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fd,t,Od)}lookAt(t,e,n){const r=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),wi.crossVectors(n,fn),wi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),wi.crossVectors(n,fn)),wi.normalize(),sa.crossVectors(fn,wi),r[0]=wi.x,r[4]=sa.x,r[8]=fn.x,r[1]=wi.y,r[5]=sa.y,r[9]=fn.y,r[2]=wi.z,r[6]=sa.z,r[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],d=n[14],b=n[3],y=n[7],x=n[11],w=n[15],A=r[0],P=r[4],L=r[8],S=r[12],E=r[1],C=r[5],N=r[9],V=r[13],Y=r[2],Z=r[6],G=r[10],rt=r[14],F=r[3],at=r[7],ut=r[11],bt=r[15];return s[0]=a*A+o*E+c*Y+l*F,s[4]=a*P+o*C+c*Z+l*at,s[8]=a*L+o*N+c*G+l*ut,s[12]=a*S+o*V+c*rt+l*bt,s[1]=h*A+u*E+f*Y+m*F,s[5]=h*P+u*C+f*Z+m*at,s[9]=h*L+u*N+f*G+m*ut,s[13]=h*S+u*V+f*rt+m*bt,s[2]=g*A+_*E+p*Y+d*F,s[6]=g*P+_*C+p*Z+d*at,s[10]=g*L+_*N+p*G+d*ut,s[14]=g*S+_*V+p*rt+d*bt,s[3]=b*A+y*E+x*Y+w*F,s[7]=b*P+y*C+x*Z+w*at,s[11]=b*L+y*N+x*G+w*ut,s[15]=b*S+y*V+x*rt+w*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],d=t[15];return g*(+s*c*u-r*l*u-s*o*f+n*l*f+r*o*m-n*c*m)+_*(+e*c*m-e*l*f+s*a*f-r*a*m+r*l*h-s*c*h)+p*(+e*l*u-e*o*m-s*a*u+n*a*m+s*o*h-n*l*h)+d*(-r*o*h-e*c*u+e*o*f+r*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],d=t[15],b=u*p*l-_*f*l+_*c*m-o*p*m-u*c*d+o*f*d,y=g*f*l-h*p*l-g*c*m+a*p*m+h*c*d-a*f*d,x=h*_*l-g*u*l+g*o*m-a*_*m-h*o*d+a*u*d,w=g*u*c-h*_*c-g*o*f+a*_*f+h*o*p-a*u*p,A=e*b+n*y+r*x+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=b*P,t[1]=(_*f*s-u*p*s-_*r*m+n*p*m+u*r*d-n*f*d)*P,t[2]=(o*p*s-_*c*s+_*r*l-n*p*l-o*r*d+n*c*d)*P,t[3]=(u*c*s-o*f*s-u*r*l+n*f*l+o*r*m-n*c*m)*P,t[4]=y*P,t[5]=(h*p*s-g*f*s+g*r*m-e*p*m-h*r*d+e*f*d)*P,t[6]=(g*c*s-a*p*s-g*r*l+e*p*l+a*r*d-e*c*d)*P,t[7]=(a*f*s-h*c*s+h*r*l-e*f*l-a*r*m+e*c*m)*P,t[8]=x*P,t[9]=(g*u*s-h*_*s-g*n*m+e*_*m+h*n*d-e*u*d)*P,t[10]=(a*_*s-g*o*s+g*n*l-e*_*l-a*n*d+e*o*d)*P,t[11]=(h*o*s-a*u*s-h*n*l+e*u*l+a*n*m-e*o*m)*P,t[12]=w*P,t[13]=(h*_*r-g*u*r+g*n*f-e*_*f-h*n*p+e*u*p)*P,t[14]=(g*o*r-a*_*r-g*n*c+e*_*c+a*n*p-e*o*p)*P,t[15]=(a*u*r-h*o*r+h*n*c-e*u*c-a*n*f+e*o*f)*P,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,f=s*l,m=s*h,g=s*u,_=a*h,p=a*u,d=o*u,b=c*l,y=c*h,x=c*u,w=n.x,A=n.y,P=n.z;return r[0]=(1-(_+d))*w,r[1]=(m+x)*w,r[2]=(g-y)*w,r[3]=0,r[4]=(m-x)*A,r[5]=(1-(f+d))*A,r[6]=(p+b)*A,r[7]=0,r[8]=(g+y)*P,r[9]=(p-b)*P,r[10]=(1-(f+_))*P,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=yr.set(r[0],r[1],r[2]).length();const a=yr.set(r[4],r[5],r[6]).length(),o=yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Pn.copy(this);const l=1/s,h=1/a,u=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Kn,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),m=(n+r)/(n-r);let g,_;if(c)g=s/(a-s),_=a*s/(a-s);else if(o===Kn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===$a)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Kn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),m=-(n+r)/(n-r);let g,_;if(c)g=1/(a-s),_=a/(a-s);else if(o===Kn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===$a)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const yr=new U,Pn=new xe,Fd=new U(0,0,0),Od=new U(1,1,1),wi=new U,sa=new U,fn=new U,th=new xe,eh=new Ys;class ei{constructor(t=0,e=0,n=0,r=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class Uc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bd=0;const nh=new U,Mr=new Ys,ri=new xe,aa=new U,as=new U,zd=new U,kd=new Ys,ih=new U(1,0,0),rh=new U(0,1,0),sh=new U(0,0,1),ah={type:"added"},Hd={type:"removed"},Sr={type:"childadded",child:null},Ao={type:"childremoved",child:null};class Le extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new U,e=new ei,n=new Ys,r=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xe},normalMatrix:{value:new Jt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?aa.copy(t):aa.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(as,aa,this.up):ri.lookAt(aa,as,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),Mr.setFromRotationMatrix(ri),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Le.DEFAULT_UP=new U(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new U,si=new U,Ro=new U,ai=new U,Er=new U,br=new U,oh=new U,Co=new U,Po=new U,Lo=new U,Do=new ge,Io=new ge,Uo=new ge;class wn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ln.subVectors(t,e),r.cross(Ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ln.subVectors(r,e),si.subVectors(n,e),Ro.subVectors(t,e);const a=Ln.dot(Ln),o=Ln.dot(si),c=Ln.dot(Ro),l=si.dot(si),h=si.dot(Ro),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,m=(l*c-o*h)*f,g=(a*h-o*c)*f;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,r,s,a,o,c){return this.getBarycoord(t,e,n,r,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ai.x),c.addScaledVector(a,ai.y),c.addScaledVector(o,ai.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return Do.setScalar(0),Io.setScalar(0),Uo.setScalar(0),Do.fromBufferAttribute(t,e),Io.fromBufferAttribute(t,n),Uo.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Do,s.x),a.addScaledVector(Io,s.y),a.addScaledVector(Uo,s.z),a}static isFrontFacing(t,e,n,r){return Ln.subVectors(n,e),si.subVectors(t,e),Ln.cross(si).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Ln.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Er.subVectors(r,n),br.subVectors(s,n),Co.subVectors(t,n);const c=Er.dot(Co),l=br.dot(Co);if(c<=0&&l<=0)return e.copy(n);Po.subVectors(t,r);const h=Er.dot(Po),u=br.dot(Po);if(h>=0&&u<=h)return e.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Er,a);Lo.subVectors(t,s);const m=Er.dot(Lo),g=br.dot(Lo);if(g>=0&&m<=g)return e.copy(s);const _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(br,o);const p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return oh.subVectors(s,r),o=(u-h)/(u-h+(m-g)),e.copy(r).addScaledVector(oh,o);const d=1/(p+_+f);return a=_*d,o=f*d,e.copy(n).addScaledVector(Er,a).addScaledVector(br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},oa={h:0,s:0,l:0};function No(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ue.workingColorSpace){if(t=Dc(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=No(a,s,t+1/3),this.g=No(a,s,t),this.b=No(a,s,t-1/3)}return ue.colorSpaceToWorking(this,r),this}setStyle(t,e=mn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ue.workingToColorSpace(Xe.copy(this),t),Math.round(ie(Xe.r*255,0,255))*65536+Math.round(ie(Xe.g*255,0,255))*256+Math.round(ie(Xe.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,r=Xe.g,s=Xe.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=mn){ue.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,r=Xe.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(oa);const n=Cs(Ai.h,oa.h,e),r=Cs(Ai.s,oa.s,e),s=Cs(Ai.l,oa.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new se;se.NAMES=wu;let Vd=0;class Hi extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Wr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==tr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ar extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new U,la=new zt;let Gd=0;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}}class Au extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ru extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ve extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wd=0;const yn=new xe,Fo=new Le,Tr=new U,dn=new js,os=new js,Be=new U;class Ue extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?Ru:Au)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];os.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(dn.min,os.min),dn.expandByPoint(Be),Be.addVectors(dn.max,os.max),dn.expandByPoint(Be)):(dn.expandByPoint(os.min),dn.expandByPoint(os.max))}dn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Be.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Be));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Be.fromBufferAttribute(o,l),c&&(Tr.fromBufferAttribute(t,l),Be.add(Tr)),r=Math.max(r,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new U,c[L]=new U;const l=new U,h=new U,u=new U,f=new zt,m=new zt,g=new zt,_=new U,p=new U;function d(L,S,E){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,E),f.fromBufferAttribute(s,L),m.fromBufferAttribute(s,S),g.fromBufferAttribute(s,E),h.sub(l),u.sub(l),m.sub(f),g.sub(f);const C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(C),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(C),o[L].add(_),o[S].add(_),o[E].add(_),c[L].add(p),c[S].add(p),c[E].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,S=b.length;L<S;++L){const E=b[L],C=E.start,N=E.count;for(let V=C,Y=C+N;V<Y;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const y=new U,x=new U,w=new U,A=new U;function P(L){w.fromBufferAttribute(r,L),A.copy(w);const S=o[L];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),x.crossVectors(A,S);const C=x.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,S=b.length;L<S;++L){const E=b[L],C=E.start,N=E.count;for(let V=C,Y=C+N;V<Y;V+=3)P(t.getX(V+0)),P(t.getX(V+1)),P(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new U,s=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let m=0,g=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[m++]}return new en(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lh=new xe,qi=new io,ca=new Ks,ch=new U,ha=new U,ua=new U,fa=new U,Oo=new U,da=new U,hh=new U,pa=new U;class He extends Le{constructor(t=new Ue,e=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){da.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(Oo.fromBufferAttribute(u,t),a?da.addScaledVector(Oo,h):da.addScaledVector(Oo.sub(e),h))}e.add(da)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),qi.copy(t.ray).recast(t.near),!(ca.containsPoint(qi.origin)===!1&&(qi.intersectSphere(ca,ch)===null||qi.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(lh.copy(s).invert(),qi.copy(t.ray).applyMatrix4(lh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=a[p.materialIndex],b=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=b,w=y;x<w;x+=3){const A=o.getX(x),P=o.getX(x+1),L=o.getX(x+2);r=ma(this,d,t,n,l,h,u,A,P,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const b=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);r=ma(this,a,t,n,l,h,u,b,y,x),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=a[p.materialIndex],b=Math.max(p.start,m.start),y=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=b,w=y;x<w;x+=3){const A=x,P=x+1,L=x+2;r=ma(this,d,t,n,l,h,u,A,P,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const b=p,y=p+1,x=p+2;r=ma(this,a,t,n,l,h,u,b,y,x),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function Xd(i,t,e,n,r,s,a,o){let c;if(t.side===ln?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,t.side===ki,o),c===null)return null;pa.copy(o),pa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(pa);return l<e.near||l>e.far?null:{distance:l,point:pa.clone(),object:i}}function ma(i,t,e,n,r,s,a,o,c,l){i.getVertexPosition(o,ha),i.getVertexPosition(c,ua),i.getVertexPosition(l,fa);const h=Xd(i,t,e,n,ha,ua,fa,hh);if(h){const u=new U;wn.getBarycoord(hh,ha,ua,fa,u),r&&(h.uv=wn.getInterpolatedAttribute(r,o,c,l,u,new zt)),s&&(h.uv1=wn.getInterpolatedAttribute(s,o,c,l,u,new zt)),a&&(h.normal=wn.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new U,materialIndex:0};wn.getNormal(ha,ua,fa,f.normal),h.face=f,h.barycoord=u}return h}class Qr extends Ue{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function g(_,p,d,b,y,x,w,A,P,L,S){const E=x/P,C=w/L,N=x/2,V=w/2,Y=A/2,Z=P+1,G=L+1;let rt=0,F=0;const at=new U;for(let ut=0;ut<G;ut++){const bt=ut*C-V;for(let qt=0;qt<Z;qt++){const Kt=qt*E-N;at[_]=Kt*b,at[p]=bt*y,at[d]=Y,l.push(at.x,at.y,at.z),at[_]=0,at[p]=0,at[d]=A>0?1:-1,h.push(at.x,at.y,at.z),u.push(qt/P),u.push(1-ut/L),rt+=1}}for(let ut=0;ut<L;ut++)for(let bt=0;bt<P;bt++){const qt=f+bt+Z*ut,Kt=f+bt+Z*(ut+1),Gt=f+(bt+1)+Z*(ut+1),Qt=f+(bt+1)+Z*ut;c.push(qt,Kt,Qt),c.push(Kt,Gt,Qt),F+=6}o.addGroup(m,F,S),m+=F,f+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Qe(i){const t={};for(let e=0;e<i.length;e++){const n=Zr(i[e]);for(const r in n)t[r]=n[r]}return t}function qd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Yd={clone:Zr,merge:Qe};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nc extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new U,uh=new zt,fh=new zt;class on extends Nc{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,uh,fh),e.subVectors(fh,uh)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const wr=-90,Ar=1;class $d extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new on(wr,Ar,t,e);r.layers=this.layers,this.add(r);const s=new on(wr,Ar,t,e);s.layers=this.layers,this.add(s);const a=new on(wr,Ar,t,e);a.layers=this.layers,this.add(a);const o=new on(wr,Ar,t,e);o.layers=this.layers,this.add(o);const c=new on(wr,Ar,t,e);c.layers=this.layers,this.add(c);const l=new on(wr,Ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pu extends tn{constructor(t=[],e=jr,n,r,s,a,o,c,l,h){super(t,e,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zd extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Pu(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Qr(5,5,5),s=new nn({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Bi});s.uniforms.tEquirect.value=e;const a=new He(r,s),o=e.minFilter;return e.minFilter===ir&&(e.minFilter=jn),new $d(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class mi extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jd={type:"move"};class Bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),d=this._getHandJoint(l,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ro extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nc,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new U;class Ja{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ja(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ps extends Hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rr;const ls=new U,Cr=new U,Pr=new U,Lr=new zt,cs=new zt,Lu=new xe,ga=new U,hs=new U,_a=new U,dh=new zt,zo=new zt,ph=new zt;class Oa extends Le{constructor(t=new Ps){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qd(e,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new Ja(n,3,0,!1)),Rr.setAttribute("uv",new Ja(n,2,3,!1))}this.geometry=Rr,this.material=t,this.center=new zt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),Lu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Pr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;va(ga.set(-.5,-.5,0),Pr,a,Cr,r,s),va(hs.set(.5,-.5,0),Pr,a,Cr,r,s),va(_a.set(.5,.5,0),Pr,a,Cr,r,s),dh.set(0,0),zo.set(1,0),ph.set(1,1);let o=t.ray.intersectTriangle(ga,hs,_a,!1,ls);if(o===null&&(va(hs.set(-.5,.5,0),Pr,a,Cr,r,s),zo.set(0,1),o=t.ray.intersectTriangle(ga,_a,hs,!1,ls),o===null))return;const c=t.ray.origin.distanceTo(ls);c<t.near||c>t.far||e.push({distance:c,point:ls.clone(),uv:wn.getInterpolation(ls,ga,hs,_a,dh,zo,ph,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function va(i,t,e,n,r,s){Lr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(cs.x=s*Lr.x-r*Lr.y,cs.y=r*Lr.x+s*Lr.y):cs.copy(Lr),i.copy(t),i.x+=cs.x,i.y+=cs.y,i.applyMatrix4(Lu)}const ko=new U,tp=new U,ep=new Jt;class Ui{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=ko.subVectors(n,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ko),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ep.getNormalMatrix(t),r=this.coplanarPoint(ko).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new Ks,np=new zt(.5,.5),xa=new U;class Fc{constructor(t=new Ui,e=new Ui,n=new Ui,r=new Ui,s=new Ui,a=new Ui){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],m=s[7],g=s[8],_=s[9],p=s[10],d=s[11],b=s[12],y=s[13],x=s[14],w=s[15];if(r[0].setComponents(l-a,m-h,d-g,w-b).normalize(),r[1].setComponents(l+a,m+h,d+g,w+b).normalize(),r[2].setComponents(l+o,m+u,d+_,w+y).normalize(),r[3].setComponents(l-o,m-u,d-_,w-y).normalize(),n)r[4].setComponents(c,f,p,x).normalize(),r[5].setComponents(l-c,m-f,d-p,w-x).normalize();else if(r[4].setComponents(l-c,m-f,d-p,w-x).normalize(),e===Kn)r[5].setComponents(l+c,m+f,d+p,w+x).normalize();else if(e===$a)r[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);const e=np.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(xa.x=r.normal.x>0?t.max.x:t.min.x,xa.y=r.normal.y>0?t.max.y:t.min.y,xa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Du extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qa=new U,to=new U,mh=new xe,us=new io,ya=new Ks,Ho=new U,gh=new U;class ip extends Le{constructor(t=new Ue,e=new Du){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Qa.fromBufferAttribute(e,r-1),to.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Qa.distanceTo(to);t.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ya.radius+=s,t.ray.intersectsSphere(ya)===!1)return;mh.copy(r).invert(),us.copy(t.ray).applyMatrix4(mh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=l){const d=h.getX(_),b=h.getX(_+1),y=Ma(this,t,us,c,d,b,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(m),d=Ma(this,t,us,c,_,p,g-1);d&&e.push(d)}}else{const m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=l){const d=Ma(this,t,us,c,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){const _=Ma(this,t,us,c,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ma(i,t,e,n,r,s,a){const o=i.geometry.attributes.position;if(Qa.fromBufferAttribute(o,r),to.fromBufferAttribute(o,s),e.distanceSqToSegment(Qa,to,Ho,gh)>n)return;Ho.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ho);if(!(l<t.near||l>t.far))return{distance:l,point:gh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const _h=new U,vh=new U;class rp extends ip{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)_h.fromBufferAttribute(e,r),vh.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_h.distanceTo(vh);t.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ic extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xh=new xe,rc=new io,Sa=new Ks,Ea=new U;class Vs extends Le{constructor(t=new Ue,e=new ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Sa.radius+=s,t.ray.intersectsSphere(Sa)===!1)return;xh.copy(r).invert(),rc.copy(t.ray).applyMatrix4(xh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=f,_=m;g<_;g++){const p=l.getX(g);Ea.fromBufferAttribute(u,p),yh(Ea,p,c,r,t,e,this)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,_=m;g<_;g++)Ea.fromBufferAttribute(u,g),yh(Ea,g,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function yh(i,t,e,n,r,s,a){const o=rc.distanceSqToPoint(i);if(o<e){const c=new U;rc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Iu extends tn{constructor(t,e,n,r,s,a,o,c,l){super(t,e,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uu extends tn{constructor(t,e,n=sr,r,s,a,o=Vn,c=Vn,l,h=Bs,u=1){if(h!==Bs&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ic(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Nu extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oc extends Ue{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],m=[];let g=0;const _=[],p=n/2;let d=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(m,2));function b(){const x=new U,w=new U;let A=0;const P=(e-t)/n;for(let L=0;L<=s;L++){const S=[],E=L/s,C=E*(e-t)+t;for(let N=0;N<=r;N++){const V=N/r,Y=V*c+o,Z=Math.sin(Y),G=Math.cos(Y);w.x=C*Z,w.y=-E*n+p,w.z=C*G,u.push(w.x,w.y,w.z),x.set(Z,P,G).normalize(),f.push(x.x,x.y,x.z),m.push(V,1-E),S.push(g++)}_.push(S)}for(let L=0;L<r;L++)for(let S=0;S<s;S++){const E=_[S][L],C=_[S+1][L],N=_[S+1][L+1],V=_[S][L+1];(t>0||S!==0)&&(h.push(E,C,V),A+=3),(e>0||S!==s-1)&&(h.push(C,N,V),A+=3)}l.addGroup(d,A,0),d+=A}function y(x){const w=g,A=new zt,P=new U;let L=0;const S=x===!0?t:e,E=x===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,p*E,0),f.push(0,E,0),m.push(.5,.5),g++;const C=g;for(let N=0;N<=r;N++){const Y=N/r*c+o,Z=Math.cos(Y),G=Math.sin(Y);P.x=S*G,P.y=p*E,P.z=S*Z,u.push(P.x,P.y,P.z),f.push(0,E,0),A.x=Z*.5+.5,A.y=G*.5*E+.5,m.push(A.x,A.y),g++}for(let N=0;N<r;N++){const V=w+N,Y=C+N;x===!0?h.push(Y,Y+1,V):h.push(Y+1,Y,V),L+=3}l.addGroup(d,L,x===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vi extends Ue{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,u=t/o,f=e/c,m=[],g=[],_=[],p=[];for(let d=0;d<h;d++){const b=d*f-a;for(let y=0;y<l;y++){const x=y*u-s;g.push(x,-b,0),_.push(0,0,1),p.push(y/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<o;b++){const y=b+l*d,x=b+l*(d+1),w=b+1+l*(d+1),A=b+1+l*d;m.push(y,x,A),m.push(x,w,A)}this.setIndex(m),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.width,t.height,t.widthSegments,t.heightSegments)}}class so extends Ue{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new U,f=new U,m=[],g=[],_=[],p=[];for(let d=0;d<=n;d++){const b=[],y=d/n;let x=0;d===0&&a===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const A=w/e;u.x=-t*Math.cos(r+A*s)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(r+A*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(A+x,1-y),b.push(l++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){const y=h[d][b+1],x=h[d][b],w=h[d+1][b],A=h[d+1][b+1];(d!==0||a>0)&&m.push(y,x,A),(d!==n-1||c<Math.PI)&&m.push(x,w,A)}this.setIndex(m),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fu extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sp extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ap extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Bc extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class op extends Bc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vo=new xe,Mh=new U,Sh=new U;class Ou{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fc,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Eh=new xe,fs=new U,Go=new U;class lp extends Ou{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(fs),Go.copy(n.position),Go.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Go),n.updateMatrixWorld(),r.makeTranslation(-fs.x,-fs.y,-fs.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,n.coordinateSystem,n.reversedDepth)}}class cp extends Bc{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new lp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Bu extends Nc{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class hp extends Ou{constructor(){super(new Bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class up extends Bc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new hp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fp extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const bh=new xe;class dp{constructor(t,e,n=0,r=1/0){this.ray=new io(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Uc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(t,e=!0,n=[]){return sc(t,this,n,e),n.sort(Th),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)sc(t[r],this,n,e);return n.sort(Th),n}}function Th(i,t){return i.distance-t.distance}function sc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)sc(s[a],t,e,!0)}}function wh(i,t,e,n){const r=pp(n);switch(e){case vu:return i*t;case yu:return i*t/r.components*r.byteLength;case Cc:return i*t/r.components*r.byteLength;case Mu:return i*t*2/r.components*r.byteLength;case Pc:return i*t*2/r.components*r.byteLength;case xu:return i*t*3/r.components*r.byteLength;case zn:return i*t*4/r.components*r.byteLength;case Lc:return i*t*4/r.components*r.byteLength;case Ia:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Ll:return Math.max(i,16)*Math.max(t,8)/4;case Rl:case Pl:return Math.max(i,8)*Math.max(t,8)/2;case Dl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kl:case $l:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pp(i){switch(i){case ti:case pu:return{byteLength:1,components:1};case Fs:case mu:case qs:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case sr:case wc:case pi:return{byteLength:4,components:1};case gu:case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zu(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function mp(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){const g=u[f],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){const _=u[m];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,t0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,S0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,E0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,b0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,P0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,U0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,F0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,k0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Y0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,j0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:gp,alphahash_pars_fragment:_p,alphamap_fragment:vp,alphamap_pars_fragment:xp,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:Ep,batching_pars_vertex:bp,batching_vertex:Tp,begin_vertex:wp,beginnormal_vertex:Ap,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:zp,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:$p,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:lm,envmap_vertex:Jp,fog_vertex:Qp,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:rm,lights_lambert_fragment:sm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:_m,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:Sm,map_pars_fragment:Em,map_particle_fragment:bm,map_particle_pars_fragment:Tm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Im,normal_fragment_maps:Um,normal_pars_fragment:Nm,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Vm,opaque_fragment:Gm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:t0,skinbase_vertex:e0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:r0,specularmap_fragment:s0,specularmap_pars_fragment:a0,tonemapping_fragment:o0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:f0,uv_vertex:d0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:_0,backgroundCube_frag:v0,cube_vert:x0,cube_frag:y0,depth_vert:M0,depth_frag:S0,distanceRGBA_vert:E0,distanceRGBA_frag:b0,equirect_vert:T0,equirect_frag:w0,linedashed_vert:A0,linedashed_frag:R0,meshbasic_vert:C0,meshbasic_frag:P0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:I0,meshmatcap_frag:U0,meshnormal_vert:N0,meshnormal_frag:F0,meshphong_vert:O0,meshphong_frag:B0,meshphysical_vert:z0,meshphysical_frag:k0,meshtoon_vert:H0,meshtoon_frag:V0,points_vert:G0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:j0},xt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Xn={basic:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new se(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Qe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Qe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new se(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Qe([xt.points,xt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Qe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Qe([xt.common,xt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Qe([xt.sprite,xt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Qe([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Qe([xt.lights,xt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Xn.physical={uniforms:Qe([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const ba={r:0,b:0,g:0},ji=new ei,K0=new xe;function $0(i,t,e,n,r,s,a){const o=new se(0);let c=s===!0?0:1,l,h,u=null,f=0,m=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const w=g(y);w===null?d(o,c):w&&w.isColor&&(d(w,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,x){const w=g(x);w&&(w.isCubeTexture||w.mapping===no)?(h===void 0&&(h=new He(new Qr(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Zr(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ji.copy(x.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(ji)),h.material.toneMapped=ue.getTransfer(w.colorSpace)!==me,(u!==w||f!==w.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new He(new Vi(2,2),new nn({name:"BackgroundMaterial",uniforms:Zr(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ue.getTransfer(w.colorSpace)!==me,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,x){y.getRGB(ba,Cu(i)),n.buffers.color.setClear(ba.r,ba.g,ba.b,x,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(o,c)},render:_,addToRenderList:p,dispose:b}}function Z0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(E,C,N,V,Y){let Z=!1;const G=u(V,N,C);s!==G&&(s=G,l(s.object)),Z=m(E,V,N,Y),Z&&g(E,V,N,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(E,C,N,V),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,C,N){const V=N.wireframe===!0;let Y=n[E.id];Y===void 0&&(Y={},n[E.id]=Y);let Z=Y[C.id];Z===void 0&&(Z={},Y[C.id]=Z);let G=Z[V];return G===void 0&&(G=f(c()),Z[V]=G),G}function f(E){const C=[],N=[],V=[];for(let Y=0;Y<e;Y++)C[Y]=0,N[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:V,object:E,attributes:{},index:null}}function m(E,C,N,V){const Y=s.attributes,Z=C.attributes;let G=0;const rt=N.getAttributes();for(const F in rt)if(rt[F].location>=0){const ut=Y[F];let bt=Z[F];if(bt===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(bt=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(bt=E.instanceColor)),ut===void 0||ut.attribute!==bt||bt&&ut.data!==bt.data)return!0;G++}return s.attributesNum!==G||s.index!==V}function g(E,C,N,V){const Y={},Z=C.attributes;let G=0;const rt=N.getAttributes();for(const F in rt)if(rt[F].location>=0){let ut=Z[F];ut===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor));const bt={};bt.attribute=ut,ut&&ut.data&&(bt.data=ut.data),Y[F]=bt,G++}s.attributes=Y,s.attributesNum=G,s.index=V}function _(){const E=s.newAttributes;for(let C=0,N=E.length;C<N;C++)E[C]=0}function p(E){d(E,0)}function d(E,C){const N=s.newAttributes,V=s.enabledAttributes,Y=s.attributeDivisors;N[E]=1,V[E]===0&&(i.enableVertexAttribArray(E),V[E]=1),Y[E]!==C&&(i.vertexAttribDivisor(E,C),Y[E]=C)}function b(){const E=s.newAttributes,C=s.enabledAttributes;for(let N=0,V=C.length;N<V;N++)C[N]!==E[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function y(E,C,N,V,Y,Z,G){G===!0?i.vertexAttribIPointer(E,C,N,Y,Z):i.vertexAttribPointer(E,C,N,V,Y,Z)}function x(E,C,N,V){_();const Y=V.attributes,Z=N.getAttributes(),G=C.defaultAttributeValues;for(const rt in Z){const F=Z[rt];if(F.location>=0){let at=Y[rt];if(at===void 0&&(rt==="instanceMatrix"&&E.instanceMatrix&&(at=E.instanceMatrix),rt==="instanceColor"&&E.instanceColor&&(at=E.instanceColor)),at!==void 0){const ut=at.normalized,bt=at.itemSize,qt=t.get(at);if(qt===void 0)continue;const Kt=qt.buffer,Gt=qt.type,Qt=qt.bytesPerElement,W=Gt===i.INT||Gt===i.UNSIGNED_INT||at.gpuType===wc;if(at.isInterleavedBufferAttribute){const et=at.data,_t=et.stride,Pt=at.offset;if(et.isInstancedInterleavedBuffer){for(let dt=0;dt<F.locationSize;dt++)d(F.location+dt,et.meshPerAttribute);E.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let dt=0;dt<F.locationSize;dt++)p(F.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let dt=0;dt<F.locationSize;dt++)y(F.location+dt,bt/F.locationSize,Gt,ut,_t*Qt,(Pt+bt/F.locationSize*dt)*Qt,W)}else{if(at.isInstancedBufferAttribute){for(let et=0;et<F.locationSize;et++)d(F.location+et,at.meshPerAttribute);E.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let et=0;et<F.locationSize;et++)p(F.location+et);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let et=0;et<F.locationSize;et++)y(F.location+et,bt/F.locationSize,Gt,ut,bt*Qt,bt/F.locationSize*et*Qt,W)}}else if(G!==void 0){const ut=G[rt];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(F.location,ut);break;case 3:i.vertexAttrib3fv(F.location,ut);break;case 4:i.vertexAttrib4fv(F.location,ut);break;default:i.vertexAttrib1fv(F.location,ut)}}}}b()}function w(){L();for(const E in n){const C=n[E];for(const N in C){const V=C[N];for(const Y in V)h(V[Y].object),delete V[Y];delete C[N]}delete n[E]}}function A(E){if(n[E.id]===void 0)return;const C=n[E.id];for(const N in C){const V=C[N];for(const Y in V)h(V[Y].object),delete V[Y];delete C[N]}delete n[E.id]}function P(E){for(const C in n){const N=n[C];if(N[E.id]===void 0)continue;const V=N[E.id];for(const Y in V)h(V[Y].object),delete V[Y];delete N[E.id]}}function L(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function J0(i,t,e){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function c(l,h,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Q0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==zn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const L=P===qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ti&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==pi&&!L)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function tg(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new Ui,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||r;return r=f,n=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!r||g===null||g.length===0||s&&!p)s?h(null):l();else{const b=s?0:n,y=b*4;let x=d.clippingState||null;c.value=x,x=h(g,f,y,m);for(let w=0;w!==y;++w)x[w]=e[w];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const d=m+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,x=m;y!==_;++y,x+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function eg(i){let t=new WeakMap;function e(a,o){return o===bl?a.mapping=jr:o===Tl&&(a.mapping=Kr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===bl||o===Tl)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Zd(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Hr=4,Ah=[.125,.215,.35,.446,.526,.582],er=20,Wo=new Bu,Rh=new se;let Xo=null,qo=0,Yo=0,jo=!1;const Zi=(1+Math.sqrt(5))/2,Dr=1/Zi,Ch=[new U(-Zi,Dr,0),new U(Zi,Dr,0),new U(-Dr,0,Zi),new U(Dr,0,Zi),new U(0,Zi,-Dr),new U(0,Zi,Dr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ng=new U;class Ph{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=ng}=s;Xo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xo,qo,Yo),this._renderer.xr.enabled=jo,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jr||t.mapping===Kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:qs,format:zn,colorSpace:$r,depthBuffer:!1},r=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ig(s)),this._blurMaterial=rg(s,t,e)}return r}_compileMaterial(t){const e=new He(this._lodPlanes[0],t);this._renderer.compile(e,Wo)}_sceneToCubeUV(t,e,n,r,s){const c=new on(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(Rh),u.toneMapping=zi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new ar({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),p=new He(new Qr,_);let d=!1;const b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,d=!0):(_.color.copy(Rh),d=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));const w=this._cubeSize;Ta(r,x*w,y>2?w:0,w,w),u.setRenderTarget(r),d&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===jr||t.mapping===Kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Ta(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Wo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ch[(r-s-1)%Ch.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new He(this._lodPlanes[r],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*er-1),_=s/g,p=isFinite(s)?1+Math.floor(h*_):er;p>er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${er}`);const d=[];let b=0;for(let P=0;P<er;++P){const L=P/_,S=Math.exp(-L*L/2);d.push(S),P===0?b+=S:P<p&&(b+=2*S)}for(let P=0;P<d.length;P++)d[P]=d[P]/b;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const x=this._sizeLods[r],w=3*x*(r>y-Hr?r-y+Hr:0),A=4*(this._cubeSize-x);Ta(e,w,A,3*x,2*x),c.setRenderTarget(e),c.render(u,Wo)}}function ig(i){const t=[],e=[],n=[];let r=i;const s=i-Hr+1+Ah.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>i-Hr?c=Ah[a-i+Hr-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,p=2,d=1,b=new Float32Array(_*g*m),y=new Float32Array(p*g*m),x=new Float32Array(d*g*m);for(let A=0;A<m;A++){const P=A%3*2/3-1,L=A>2?0:-1,S=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];b.set(S,_*g*A),y.set(f,p*g*A);const E=[A,A,A,A,A,A];x.set(E,d*g*A)}const w=new Ue;w.setAttribute("position",new en(b,_)),w.setAttribute("uv",new en(y,p)),w.setAttribute("faceIndex",new en(x,d)),t.push(w),r>Hr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(i,t,e){const n=new Mi(i,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function rg(i,t,e){const n=new Float32Array(er),r=new U(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Dh(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ih(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===bl||c===Tl,h=c===jr||c===Kr;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ph(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return l&&m&&m.height>0||h&&m&&r(m)?(e===null&&(e=new Ph(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ag(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function og(i,t,e,n){const r={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function l(u){const f=[],m=u.index,g=u.attributes.position;let _=0;if(m!==null){const b=m.array;_=m.version;for(let y=0,x=b.length;y<x;y+=3){const w=b[y+0],A=b[y+1],P=b[y+2];f.push(w,A,A,P,P,w)}}else if(g!==void 0){const b=g.array;_=g.version;for(let y=0,x=b.length/3-1;y<x;y+=3){const w=y+0,A=y+1,P=y+2;f.push(w,A,A,P,P,w)}}else return;const p=new(bu(f)?Ru:Au)(f,1);p.version=_;const d=s.get(u);d&&t.remove(d),s.set(u,p)}function h(u){const f=s.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function lg(i,t,e){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,s,f*a),e.update(m,n,1)}function l(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,f*a,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,n,1)}function u(f,m,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/a,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,_,0,g);let d=0;for(let b=0;b<g;b++)d+=m[b]*_[b];e.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function hg(i,t,e){const n=new WeakMap,r=new ge;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*w*4*u),P=new Tu(A,x,w,u);P.type=pi,P.needsUpdate=!0;const L=y*4;for(let E=0;E<u;E++){const C=p[E],N=d[E],V=b[E],Y=x*w*4*E;for(let Z=0;Z<C.count;Z++){const G=Z*L;m===!0&&(r.fromBufferAttribute(C,Z),A[Y+G+0]=r.x,A[Y+G+1]=r.y,A[Y+G+2]=r.z,A[Y+G+3]=0),g===!0&&(r.fromBufferAttribute(N,Z),A[Y+G+4]=r.x,A[Y+G+5]=r.y,A[Y+G+6]=r.z,A[Y+G+7]=0),_===!0&&(r.fromBufferAttribute(V,Z),A[Y+G+8]=r.x,A[Y+G+9]=r.y,A[Y+G+10]=r.z,A[Y+G+11]=V.itemSize===4?r.w:1)}}f={count:u,texture:P,size:new zt(x,w)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];const g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function ug(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}const ku=new tn,Uh=new Uu(1,1),Hu=new Tu,Vu=new Ud,Gu=new Pu,Nh=[],Fh=[],Oh=new Float32Array(16),Bh=new Float32Array(9),zh=new Float32Array(4);function ts(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Nh[r];if(s===void 0&&(s=new Float32Array(r),Nh[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ao(i,t){let e=Fh[t];e===void 0&&(e=new Int32Array(t),Fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Fe(e,n)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),Fe(e,n)}}function vg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),Fe(e,n)}}function xg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Ag(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=Eu,s=Uh):s=ku,e.setTexture2D(t||s,r)}function Rg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Vu,r)}function Cg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Gu,r)}function Pg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Hu,r)}function Lg(i){switch(i){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return bg;case 36295:return Tg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Dg(i,t){i.uniform1fv(this.addr,t)}function Ig(i,t){const e=ts(t,this.size,2);i.uniform2fv(this.addr,e)}function Ug(i,t){const e=ts(t,this.size,3);i.uniform3fv(this.addr,e)}function Ng(i,t){const e=ts(t,this.size,4);i.uniform4fv(this.addr,e)}function Fg(i,t){const e=ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Og(i,t){const e=ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){const e=ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zg(i,t){i.uniform1iv(this.addr,t)}function kg(i,t){i.uniform2iv(this.addr,t)}function Hg(i,t){i.uniform3iv(this.addr,t)}function Vg(i,t){i.uniform4iv(this.addr,t)}function Gg(i,t){i.uniform1uiv(this.addr,t)}function Wg(i,t){i.uniform2uiv(this.addr,t)}function Xg(i,t){i.uniform3uiv(this.addr,t)}function qg(i,t){i.uniform4uiv(this.addr,t)}function Yg(i,t,e){const n=this.cache,r=t.length,s=ao(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||ku,s[a])}function jg(i,t,e){const n=this.cache,r=t.length,s=ao(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Vu,s[a])}function Kg(i,t,e){const n=this.cache,r=t.length,s=ao(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Gu,s[a])}function $g(i,t,e){const n=this.cache,r=t.length,s=ao(e,r);Ne(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Hu,s[a])}function Zg(i){switch(i){case 5126:return Dg;case 35664:return Ig;case 35665:return Ug;case 35666:return Ng;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return kg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return $g}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}}class Qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zg(e.type)}}class t_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function kh(i,t){i.seq.push(t),i.map[t.id]=t}function e_(i,t,e){const n=i.name,r=n.length;for(Ko.lastIndex=0;;){const s=Ko.exec(n),a=Ko.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){kh(e,l===void 0?new Jg(o,i,t):new Qg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new t_(o),kh(e,u)),e=u}}}class Ba{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);e_(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Hh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const n_=37297;let i_=0;function r_(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Vh=new Jt;function s_(i){ue._getMatrix(Vh,ue.workingColorSpace,i);const t=`mat3( ${Vh.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Ka:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+r_(i.getShaderSource(t),o)}else return s}function a_(i,t){const e=s_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o_(i,t){let e;switch(t){case Yf:e="Linear";break;case jf:e="Reinhard";break;case Kf:e="Cineon";break;case $f:e="ACESFilmic";break;case Jf:e="AgX";break;case Qf:e="Neutral";break;case Zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wa=new U;function l_(){ue.getLuminanceCoefficients(wa);const i=wa.x.toFixed(4),t=wa.y.toFixed(4),e=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function h_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xs(i){return i!==""}function Wh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(i){return i.replace(f_,p_)}const d_=new Map;function p_(i,t){let e=te[t];if(e===void 0){const n=d_.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}const m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(m_,g_)}function g_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function __(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function v_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case jr:case Kr:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Kr:t="ENVMAP_MODE_REFRACTION";break}return t}function y_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fu:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function M_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S_(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=__(e),l=v_(e),h=x_(e),u=y_(e),f=M_(e),m=c_(e),g=h_(s),_=r.createProgram();let p,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),d.length>0&&(d+=`
`)):(p=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),d=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?te.tonemapping_pars_fragment:"",e.toneMapping!==zi?o_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),l_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),a=ac(a),a=Wh(a,e),a=Xh(a,e),o=ac(o),o=Wh(o,e),o=Xh(o,e),a=qh(a),o=qh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=b+p+a,x=b+d+o,w=Hh(r,r.VERTEX_SHADER,y),A=Hh(r,r.FRAGMENT_SHADER,x);r.attachShader(_,w),r.attachShader(_,A),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function P(C){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(_)||"",V=r.getShaderInfoLog(w)||"",Y=r.getShaderInfoLog(A)||"",Z=N.trim(),G=V.trim(),rt=Y.trim();let F=!0,at=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,A);else{const ut=Gh(r,w,"vertex"),bt=Gh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Z+`
`+ut+`
`+bt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(G===""||rt==="")&&(at=!1);at&&(C.diagnostics={runnable:F,programLog:Z,vertexShader:{log:G,prefix:p},fragmentShader:{log:rt,prefix:d}})}r.deleteShader(w),r.deleteShader(A),L=new Ba(r,_),S=u_(r,_)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,n_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let E_=0;class b_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new T_(t),e.set(t,n)),n}}class T_{constructor(t){this.id=E_++,this.code=t,this.usedTimes=0}}function w_(i,t,e,n,r,s,a){const o=new Uc,c=new b_,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,E,C,N,V){const Y=N.fog,Z=V.geometry,G=S.isMeshStandardMaterial?N.environment:null,rt=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),F=rt&&rt.mapping===no?rt.image.height:null,at=g[S.type];S.precision!==null&&(m=r.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bt=ut!==void 0?ut.length:0;let qt=0;Z.morphAttributes.position!==void 0&&(qt=1),Z.morphAttributes.normal!==void 0&&(qt=2),Z.morphAttributes.color!==void 0&&(qt=3);let Kt,Gt,Qt,W;if(at){const Nt=Xn[at];Kt=Nt.vertexShader,Gt=Nt.fragmentShader}else Kt=S.vertexShader,Gt=S.fragmentShader,c.update(S),Qt=c.getVertexShaderID(S),W=c.getFragmentShaderID(S);const et=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Pt=V.isInstancedMesh===!0,dt=V.isBatchedMesh===!0,Ft=!!S.map,oe=!!S.matcap,R=!!rt,Yt=!!S.aoMap,Dt=!!S.lightMap,wt=!!S.bumpMap,ft=!!S.normalMap,le=!!S.displacementMap,yt=!!S.emissiveMap,It=!!S.metalnessMap,_e=!!S.roughnessMap,ce=S.anisotropy>0,T=S.clearcoat>0,v=S.dispersion>0,H=S.iridescence>0,j=S.sheen>0,tt=S.transmission>0,$=ce&&!!S.anisotropyMap,st=T&&!!S.clearcoatMap,J=T&&!!S.clearcoatNormalMap,ct=T&&!!S.clearcoatRoughnessMap,St=H&&!!S.iridescenceMap,nt=H&&!!S.iridescenceThicknessMap,pt=j&&!!S.sheenColorMap,At=j&&!!S.sheenRoughnessMap,vt=!!S.specularMap,lt=!!S.specularColorMap,Ot=!!S.specularIntensityMap,D=tt&&!!S.transmissionMap,it=tt&&!!S.thicknessMap,K=!!S.gradientMap,mt=!!S.alphaMap,I=S.alphaTest>0,z=!!S.alphaHash,Q=!!S.extensions;let ht=zi;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ht=i.toneMapping);const Rt={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:Gt,defines:S.defines,customVertexShaderID:Qt,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:dt,batchingColor:dt&&V._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&V.instanceColor!==null,instancingMorph:Pt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:$r,alphaToCoverage:!!S.alphaToCoverage,map:Ft,matcap:oe,envMap:R,envMapMode:R&&rt.mapping,envMapCubeUVHeight:F,aoMap:Yt,lightMap:Dt,bumpMap:wt,normalMap:ft,displacementMap:f&&le,emissiveMap:yt,normalMapObjectSpace:ft&&S.normalMapType===id,normalMapTangentSpace:ft&&S.normalMapType===Su,metalnessMap:It,roughnessMap:_e,anisotropy:ce,anisotropyMap:$,clearcoat:T,clearcoatMap:st,clearcoatNormalMap:J,clearcoatRoughnessMap:ct,dispersion:v,iridescence:H,iridescenceMap:St,iridescenceThicknessMap:nt,sheen:j,sheenColorMap:pt,sheenRoughnessMap:At,specularMap:vt,specularColorMap:lt,specularIntensityMap:Ot,transmission:tt,transmissionMap:D,thicknessMap:it,gradientMap:K,opaque:S.transparent===!1&&S.blending===Wr&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:I,alphaHash:z,combine:S.combine,mapUv:Ft&&_(S.map.channel),aoMapUv:Yt&&_(S.aoMap.channel),lightMapUv:Dt&&_(S.lightMap.channel),bumpMapUv:wt&&_(S.bumpMap.channel),normalMapUv:ft&&_(S.normalMap.channel),displacementMapUv:le&&_(S.displacementMap.channel),emissiveMapUv:yt&&_(S.emissiveMap.channel),metalnessMapUv:It&&_(S.metalnessMap.channel),roughnessMapUv:_e&&_(S.roughnessMap.channel),anisotropyMapUv:$&&_(S.anisotropyMap.channel),clearcoatMapUv:st&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:J&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(S.sheenRoughnessMap.channel),specularMapUv:vt&&_(S.specularMap.channel),specularColorMapUv:lt&&_(S.specularColorMap.channel),specularIntensityMapUv:Ot&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:it&&_(S.thicknessMap.channel),alphaMapUv:mt&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ft||ce),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(Ft||mt),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:V.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:qt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ft&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===me,decodeVideoTextureEmissive:yt&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Tn,flipSided:S.side===ln,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Q&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q&&S.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function d(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)E.push(C),E.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(E,S),y(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function b(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function y(S,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const E=g[S.type];let C;if(E){const N=Xn[E];C=Yd.clone(N.uniforms)}else C=S.uniforms;return C}function w(S,E){let C;for(let N=0,V=h.length;N<V;N++){const Y=h[N];if(Y.cacheKey===E){C=Y,++C.usedTimes;break}}return C===void 0&&(C=new S_(i,E,S,s),h.push(C)),C}function A(S){if(--S.usedTimes===0){const E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:L}}function A_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function R_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(u,f,m,g,_,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=p),t++,d}function o(u,f,m,g,_,p){const d=a(u,f,m,g,_,p);m.transmission>0?n.push(d):m.transparent===!0?r.push(d):e.push(d)}function c(u,f,m,g,_,p){const d=a(u,f,m,g,_,p);m.transmission>0?n.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||R_),n.length>1&&n.sort(f||jh),r.length>1&&r.sort(f||jh)}function h(){for(let u=t,f=i.length;u<f;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function C_(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new Kh,i.set(n,[a])):r>=s.length?(a=new Kh,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function P_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new se};break;case"SpotLight":e={position:new U,direction:new U,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function L_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let D_=0;function I_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U_(i){const t=new P_,e=L_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const r=new U,s=new xe,a=new xe;function o(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,b=0,y=0,x=0,w=0,A=0,P=0;l.sort(I_);for(let S=0,E=l.length;S<E;S++){const C=l[S],N=C.color,V=C.intensity,Y=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*V,u+=N.g*V,f+=N.b*V;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],V);P++}else if(C.isDirectionalLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const rt=C.shadow,F=e.get(C);F.shadowIntensity=rt.intensity,F.shadowBias=rt.bias,F.shadowNormalBias=rt.normalBias,F.shadowRadius=rt.radius,F.shadowMapSize=rt.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=G,m++}else if(C.isSpotLight){const G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(N).multiplyScalar(V),G.distance=Y,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[_]=G;const rt=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,rt.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=rt.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=rt.intensity,F.shadowBias=rt.bias,F.shadowNormalBias=rt.normalBias,F.shadowRadius=rt.radius,F.shadowMapSize=rt.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=Z,x++}_++}else if(C.isRectAreaLight){const G=t.get(C);G.color.copy(N).multiplyScalar(V),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=G,p++}else if(C.isPointLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const rt=C.shadow,F=e.get(C);F.shadowIntensity=rt.intensity,F.shadowBias=rt.bias,F.shadowNormalBias=rt.normalBias,F.shadowRadius=rt.radius,F.shadowMapSize=rt.mapSize,F.shadowCameraNear=rt.camera.near,F.shadowCameraFar=rt.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=G,g++}else if(C.isHemisphereLight){const G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(V),G.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[d]=G,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==p||L.hemiLength!==d||L.numDirectionalShadows!==b||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==w||L.numLightProbes!==P)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=p,L.hemiLength=d,L.numDirectionalShadows=b,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=w,L.numLightProbes=P,n.version=D_++)}function c(l,h){let u=0,f=0,m=0,g=0,_=0;const p=h.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){const y=l[d];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),u++}else if(y.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:o,setupView:c,state:n}}function $h(i){const t=new U_(i),e=[],n=[];function r(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function N_(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new $h(i),t.set(r,[o])):s>=a.length?(o=new $h(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function B_(i,t,e){let n=new Fc;const r=new zt,s=new zt,a=new ge,o=new sp({depthPacking:nd}),c=new ap,l={},h=e.maxTextureSize,u={[ki]:ln,[ln]:ki,[Tn]:Tn},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:F_,fragmentShader:O_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new He(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uu;let d=this.type;this.render=function(A,P,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const V=d!==oi&&this.type===oi,Y=d===oi&&this.type!==oi;for(let Z=0,G=A.length;Z<G;Z++){const rt=A[Z],F=rt.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const at=F.getFrameExtents();if(r.multiply(at),s.copy(F.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/at.x),r.x=s.x*at.x,F.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/at.y),r.y=s.y*at.y,F.mapSize.y=s.y)),F.map===null||V===!0||Y===!0){const bt=this.type!==oi?{minFilter:Vn,magFilter:Vn}:{};F.map!==null&&F.map.dispose(),F.map=new Mi(r.x,r.y,bt),F.map.texture.name=rt.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const ut=F.getViewportCount();for(let bt=0;bt<ut;bt++){const qt=F.getViewport(bt);a.set(s.x*qt.x,s.y*qt.y,s.x*qt.z,s.y*qt.w),N.viewport(a),F.updateMatrices(rt,bt),n=F.getFrustum(),x(P,L,F.camera,rt,this.type)}F.isPointLightShadow!==!0&&this.type===oi&&b(F,L),F.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(S,E,C)};function b(A,P){const L=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Mi(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,L,f,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,L,m,_,null)}function y(A,P,L,S){let E=null;const C=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)E=C;else if(E=L.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const N=E.uuid,V=P.uuid;let Y=l[N];Y===void 0&&(Y={},l[N]=Y);let Z=Y[V];Z===void 0&&(Z=E.clone(),Y[V]=Z,P.addEventListener("dispose",w)),E=Z}if(E.visible=P.visible,E.wireframe=P.wireframe,S===oi?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:u[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=i.properties.get(E);N.light=L}return E}function x(A,P,L,S,E){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===oi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const V=t.update(A),Y=A.material;if(Array.isArray(Y)){const Z=V.groups;for(let G=0,rt=Z.length;G<rt;G++){const F=Z[G],at=Y[F.materialIndex];if(at&&at.visible){const ut=y(A,at,S,E);A.onBeforeShadow(i,A,P,L,V,ut,F),i.renderBufferDirect(L,null,V,ut,A,F),A.onAfterShadow(i,A,P,L,V,ut,F)}}}else if(Y.visible){const Z=y(A,Y,S,E);A.onBeforeShadow(i,A,P,L,V,Z,null),i.renderBufferDirect(L,null,V,Z,A,null),A.onAfterShadow(i,A,P,L,V,Z,null)}}const N=A.children;for(let V=0,Y=N.length;V<Y;V++)x(N[V],P,L,S,E)}function w(A){A.target.removeEventListener("dispose",w);for(const L in l){const S=l[L],E=A.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const z_={[_l]:vl,[xl]:Sl,[yl]:El,[Yr]:Ml,[vl]:_l,[Sl]:xl,[El]:yl,[Ml]:Yr};function k_(i,t){function e(){let D=!1;const it=new ge;let K=null;const mt=new ge(0,0,0,0);return{setMask:function(I){K!==I&&!D&&(i.colorMask(I,I,I,I),K=I)},setLocked:function(I){D=I},setClear:function(I,z,Q,ht,Rt){Rt===!0&&(I*=ht,z*=ht,Q*=ht),it.set(I,z,Q,ht),mt.equals(it)===!1&&(i.clearColor(I,z,Q,ht),mt.copy(it))},reset:function(){D=!1,K=null,mt.set(-1,0,0,0)}}}function n(){let D=!1,it=!1,K=null,mt=null,I=null;return{setReversed:function(z){if(it!==z){const Q=t.get("EXT_clip_control");z?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),it=z;const ht=I;I=null,this.setClear(ht)}},getReversed:function(){return it},setTest:function(z){z?et(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(z){K!==z&&!D&&(i.depthMask(z),K=z)},setFunc:function(z){if(it&&(z=z_[z]),mt!==z){switch(z){case _l:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=z}},setLocked:function(z){D=z},setClear:function(z){I!==z&&(it&&(z=1-z),i.clearDepth(z),I=z)},reset:function(){D=!1,K=null,mt=null,I=null,it=!1}}}function r(){let D=!1,it=null,K=null,mt=null,I=null,z=null,Q=null,ht=null,Rt=null;return{setTest:function(Nt){D||(Nt?et(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Nt){it!==Nt&&!D&&(i.stencilMask(Nt),it=Nt)},setFunc:function(Nt,ae,fe){(K!==Nt||mt!==ae||I!==fe)&&(i.stencilFunc(Nt,ae,fe),K=Nt,mt=ae,I=fe)},setOp:function(Nt,ae,fe){(z!==Nt||Q!==ae||ht!==fe)&&(i.stencilOp(Nt,ae,fe),z=Nt,Q=ae,ht=fe)},setLocked:function(Nt){D=Nt},setClear:function(Nt){Rt!==Nt&&(i.clearStencil(Nt),Rt=Nt)},reset:function(){D=!1,it=null,K=null,mt=null,I=null,z=null,Q=null,ht=null,Rt=null}}}const s=new e,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,b=null,y=null,x=null,w=null,A=null,P=new se(0,0,0),L=0,S=!1,E=null,C=null,N=null,V=null,Y=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,rt=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=rt>=1):F.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=rt>=2);let at=null,ut={};const bt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),Kt=new ge().fromArray(bt),Gt=new ge().fromArray(qt);function Qt(D,it,K,mt){const I=new Uint8Array(4),z=i.createTexture();i.bindTexture(D,z),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Q=0;Q<K;Q++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(it+Q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return z}const W={};W[i.TEXTURE_2D]=Qt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=Qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=Qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=Qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(Yr),wt(!1),ft(Wc),et(i.CULL_FACE),Yt(Bi);function et(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function _t(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Pt(D,it){return u[D]!==it?(i.bindFramebuffer(D,it),u[D]=it,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function dt(D,it){let K=m,mt=!1;if(D){K=f.get(it),K===void 0&&(K=[],f.set(it,K));const I=D.textures;if(K.length!==I.length||K[0]!==i.COLOR_ATTACHMENT0){for(let z=0,Q=I.length;z<Q;z++)K[z]=i.COLOR_ATTACHMENT0+z;K.length=I.length,mt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,mt=!0);mt&&i.drawBuffers(K)}function Ft(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const oe={[tr]:i.FUNC_ADD,[Rf]:i.FUNC_SUBTRACT,[Cf]:i.FUNC_REVERSE_SUBTRACT};oe[Pf]=i.MIN,oe[Lf]=i.MAX;const R={[Df]:i.ZERO,[If]:i.ONE,[Uf]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function Yt(D,it,K,mt,I,z,Q,ht,Rt,Nt){if(D===Bi){_===!0&&(_t(i.BLEND),_=!1);return}if(_===!1&&(et(i.BLEND),_=!0),D!==Af){if(D!==p||Nt!==S){if((d!==tr||x!==tr)&&(i.blendEquation(i.FUNC_ADD),d=tr,x=tr),Nt)switch(D){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,y=null,w=null,A=null,P.set(0,0,0),L=0,p=D,S=Nt}return}I=I||it,z=z||K,Q=Q||mt,(it!==d||I!==x)&&(i.blendEquationSeparate(oe[it],oe[I]),d=it,x=I),(K!==b||mt!==y||z!==w||Q!==A)&&(i.blendFuncSeparate(R[K],R[mt],R[z],R[Q]),b=K,y=mt,w=z,A=Q),(ht.equals(P)===!1||Rt!==L)&&(i.blendColor(ht.r,ht.g,ht.b,Rt),P.copy(ht),L=Rt),p=D,S=!1}function Dt(D,it){D.side===Tn?_t(i.CULL_FACE):et(i.CULL_FACE);let K=D.side===ln;it&&(K=!K),wt(K),D.blending===Wr&&D.transparent===!1?Yt(Bi):Yt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const mt=D.stencilWrite;o.setTest(mt),mt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),yt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(D){E!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),E=D)}function ft(D){D!==bf?(et(i.CULL_FACE),D!==C&&(D===Wc?i.cullFace(i.BACK):D===Tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),C=D}function le(D){D!==N&&(G&&i.lineWidth(D),N=D)}function yt(D,it,K){D?(et(i.POLYGON_OFFSET_FILL),(V!==it||Y!==K)&&(i.polygonOffset(it,K),V=it,Y=K)):_t(i.POLYGON_OFFSET_FILL)}function It(D){D?et(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function _e(D){D===void 0&&(D=i.TEXTURE0+Z-1),at!==D&&(i.activeTexture(D),at=D)}function ce(D,it,K){K===void 0&&(at===null?K=i.TEXTURE0+Z-1:K=at);let mt=ut[K];mt===void 0&&(mt={type:void 0,texture:void 0},ut[K]=mt),(mt.type!==D||mt.texture!==it)&&(at!==K&&(i.activeTexture(K),at=K),i.bindTexture(D,it||W[D]),mt.type=D,mt.texture=it)}function T(){const D=ut[at];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(D){Kt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Kt.copy(D))}function At(D){Gt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Gt.copy(D))}function vt(D,it){let K=l.get(it);K===void 0&&(K=new WeakMap,l.set(it,K));let mt=K.get(D);mt===void 0&&(mt=i.getUniformBlockIndex(it,D.name),K.set(D,mt))}function lt(D,it){const mt=l.get(it).get(D);c.get(it)!==mt&&(i.uniformBlockBinding(it,mt,D.__bindingPointIndex),c.set(it,mt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,ut={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,b=null,y=null,x=null,w=null,A=null,P=new se(0,0,0),L=0,S=!1,E=null,C=null,N=null,V=null,Y=null,Kt.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:et,disable:_t,bindFramebuffer:Pt,drawBuffers:dt,useProgram:Ft,setBlending:Yt,setMaterial:Dt,setFlipSided:wt,setCullFace:ft,setLineWidth:le,setPolygonOffset:yt,setScissorTest:It,activeTexture:_e,bindTexture:ce,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:H,texImage2D:St,texImage3D:nt,updateUBOMapping:vt,uniformBlockBinding:lt,texStorage2D:J,texStorage3D:ct,texSubImage2D:j,texSubImage3D:tt,compressedTexSubImage2D:$,compressedTexSubImage3D:st,scissor:pt,viewport:At,reset:Ot}}function H_(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new zt,h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return m?new OffscreenCanvas(T,v):Za("canvas")}function _(T,v,H){let j=1;const tt=ce(T);if((tt.width>H||tt.height>H)&&(j=H/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(j*tt.width),st=Math.floor(j*tt.height);u===void 0&&(u=g($,st));const J=v?g($,st):u;return J.width=$,J.height=st,J.getContext("2d").drawImage(T,0,0,$,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+st+")."),J}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function p(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,v,H,j,tt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=v;if(v===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8)),v===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),v===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8)),v===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),v===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),v===i.RGBA){const st=tt?Ka:ue.getTransfer(j);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=st===me?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(T,v){let H;return T?v===null||v===sr||v===Os?H=i.DEPTH24_STENCIL8:v===pi?H=i.DEPTH32F_STENCIL8:v===Fs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===sr||v===Os?H=i.DEPTH_COMPONENT24:v===pi?H=i.DEPTH_COMPONENT32F:v===Fs&&(H=i.DEPTH_COMPONENT16),H}function w(T,v){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Vn&&T.minFilter!==jn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){const v=T.target;v.removeEventListener("dispose",A),L(v),v.isVideoTexture&&h.delete(v)}function P(T){const v=T.target;v.removeEventListener("dispose",P),E(v)}function L(T){const v=n.get(T);if(v.__webglInit===void 0)return;const H=T.source,j=f.get(H);if(j){const tt=j[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(T),Object.keys(j).length===0&&f.delete(H)}n.remove(T)}function S(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const H=T.source,j=f.get(H);delete j[v.__cacheKey],a.memory.textures--}function E(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let tt=0;tt<v.__webglFramebuffer[j].length;tt++)i.deleteFramebuffer(v.__webglFramebuffer[j][tt]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const H=T.textures;for(let j=0,tt=H.length;j<tt;j++){const $=n.get(H[j]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(T)}let C=0;function N(){C=0}function V(){const T=C;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),C+=1,T}function Y(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Z(T,v){const H=n.get(T);if(T.isVideoTexture&&It(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(H,T,v);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+v)}function G(T,v){const H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){W(H,T,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+v)}function rt(T,v){const H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){W(H,T,v);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+v)}function F(T,v){const H=n.get(T);if(T.version>0&&H.__version!==T.version){et(H,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+v)}const at={[wl]:i.REPEAT,[nr]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},ut={[Vn]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[ir]:i.LINEAR_MIPMAP_LINEAR},bt={[rd]:i.NEVER,[hd]:i.ALWAYS,[sd]:i.LESS,[Eu]:i.LEQUAL,[ad]:i.EQUAL,[cd]:i.GEQUAL,[od]:i.GREATER,[ld]:i.NOTEQUAL};function qt(T,v){if(v.type===pi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===jn||v.magFilter===_o||v.magFilter===Qs||v.magFilter===ir||v.minFilter===jn||v.minFilter===_o||v.minFilter===Qs||v.minFilter===ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,at[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,at[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,at[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ut[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ut[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Vn||v.minFilter!==Qs&&v.minFilter!==ir||v.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Kt(T,v){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));const j=v.source;let tt=f.get(j);tt===void 0&&(tt={},f.set(j,tt));const $=Y(v);if($!==T.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[$].usedTimes++;const st=tt[T.__cacheKey];st!==void 0&&(tt[T.__cacheKey].usedTimes--,st.usedTimes===0&&S(v)),T.__cacheKey=$,T.__webglTexture=tt[$].texture}return H}function Gt(T,v,H){return Math.floor(Math.floor(T/H)/v)}function Qt(T,v,H,j){const $=T.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,H,j,v.data);else{$.sort((nt,pt)=>nt.start-pt.start);let st=0;for(let nt=1;nt<$.length;nt++){const pt=$[st],At=$[nt],vt=pt.start+pt.count,lt=Gt(At.start,v.width,4),Ot=Gt(pt.start,v.width,4);At.start<=vt+1&&lt===Ot&&Gt(At.start+At.count-1,v.width,4)===lt?pt.count=Math.max(pt.count,At.start+At.count-pt.start):(++st,$[st]=At)}$.length=st+1;const J=i.getParameter(i.UNPACK_ROW_LENGTH),ct=i.getParameter(i.UNPACK_SKIP_PIXELS),St=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let nt=0,pt=$.length;nt<pt;nt++){const At=$[nt],vt=Math.floor(At.start/4),lt=Math.ceil(At.count/4),Ot=vt%v.width,D=Math.floor(vt/v.width),it=lt,K=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,Ot,D,it,K,H,j,v.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,J),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function W(T,v,H){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);const tt=Kt(T,v),$=v.source;e.bindTexture(j,T.__webglTexture,i.TEXTURE0+H);const st=n.get($);if($.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);const J=ue.getPrimaries(ue.workingColorSpace),ct=v.colorSpace===Fi?null:ue.getPrimaries(v.colorSpace),St=v.colorSpace===Fi||J===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=_(v.image,!1,r.maxTextureSize);nt=_e(v,nt);const pt=s.convert(v.format,v.colorSpace),At=s.convert(v.type);let vt=y(v.internalFormat,pt,At,v.colorSpace,v.isVideoTexture);qt(j,v);let lt;const Ot=v.mipmaps,D=v.isVideoTexture!==!0,it=st.__version===void 0||tt===!0,K=$.dataReady,mt=w(v,nt);if(v.isDepthTexture)vt=x(v.format===zs,v.type),it&&(D?e.texStorage2D(i.TEXTURE_2D,1,vt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,vt,nt.width,nt.height,0,pt,At,null));else if(v.isDataTexture)if(Ot.length>0){D&&it&&e.texStorage2D(i.TEXTURE_2D,mt,vt,Ot[0].width,Ot[0].height);for(let I=0,z=Ot.length;I<z;I++)lt=Ot[I],D?K&&e.texSubImage2D(i.TEXTURE_2D,I,0,0,lt.width,lt.height,pt,At,lt.data):e.texImage2D(i.TEXTURE_2D,I,vt,lt.width,lt.height,0,pt,At,lt.data);v.generateMipmaps=!1}else D?(it&&e.texStorage2D(i.TEXTURE_2D,mt,vt,nt.width,nt.height),K&&Qt(v,nt,pt,At)):e.texImage2D(i.TEXTURE_2D,0,vt,nt.width,nt.height,0,pt,At,nt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){D&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,vt,Ot[0].width,Ot[0].height,nt.depth);for(let I=0,z=Ot.length;I<z;I++)if(lt=Ot[I],v.format!==zn)if(pt!==null)if(D){if(K)if(v.layerUpdates.size>0){const Q=wh(lt.width,lt.height,v.format,v.type);for(const ht of v.layerUpdates){const Rt=lt.data.subarray(ht*Q/lt.data.BYTES_PER_ELEMENT,(ht+1)*Q/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,ht,lt.width,lt.height,1,pt,Rt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,lt.width,lt.height,nt.depth,pt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,I,vt,lt.width,lt.height,nt.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?K&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,lt.width,lt.height,nt.depth,pt,At,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,I,vt,lt.width,lt.height,nt.depth,0,pt,At,lt.data)}else{D&&it&&e.texStorage2D(i.TEXTURE_2D,mt,vt,Ot[0].width,Ot[0].height);for(let I=0,z=Ot.length;I<z;I++)lt=Ot[I],v.format!==zn?pt!==null?D?K&&e.compressedTexSubImage2D(i.TEXTURE_2D,I,0,0,lt.width,lt.height,pt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,I,vt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?K&&e.texSubImage2D(i.TEXTURE_2D,I,0,0,lt.width,lt.height,pt,At,lt.data):e.texImage2D(i.TEXTURE_2D,I,vt,lt.width,lt.height,0,pt,At,lt.data)}else if(v.isDataArrayTexture)if(D){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,vt,nt.width,nt.height,nt.depth),K)if(v.layerUpdates.size>0){const I=wh(nt.width,nt.height,v.format,v.type);for(const z of v.layerUpdates){const Q=nt.data.subarray(z*I/nt.data.BYTES_PER_ELEMENT,(z+1)*I/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,z,nt.width,nt.height,1,pt,At,Q)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,At,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,nt.width,nt.height,nt.depth,0,pt,At,nt.data);else if(v.isData3DTexture)D?(it&&e.texStorage3D(i.TEXTURE_3D,mt,vt,nt.width,nt.height,nt.depth),K&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,At,nt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,nt.width,nt.height,nt.depth,0,pt,At,nt.data);else if(v.isFramebufferTexture){if(it)if(D)e.texStorage2D(i.TEXTURE_2D,mt,vt,nt.width,nt.height);else{let I=nt.width,z=nt.height;for(let Q=0;Q<mt;Q++)e.texImage2D(i.TEXTURE_2D,Q,vt,I,z,0,pt,At,null),I>>=1,z>>=1}}else if(Ot.length>0){if(D&&it){const I=ce(Ot[0]);e.texStorage2D(i.TEXTURE_2D,mt,vt,I.width,I.height)}for(let I=0,z=Ot.length;I<z;I++)lt=Ot[I],D?K&&e.texSubImage2D(i.TEXTURE_2D,I,0,0,pt,At,lt):e.texImage2D(i.TEXTURE_2D,I,vt,pt,At,lt);v.generateMipmaps=!1}else if(D){if(it){const I=ce(nt);e.texStorage2D(i.TEXTURE_2D,mt,vt,I.width,I.height)}K&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,At,nt)}else e.texImage2D(i.TEXTURE_2D,0,vt,pt,At,nt);p(v)&&d(j),st.__version=$.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function et(T,v,H){if(v.image.length!==6)return;const j=Kt(T,v),tt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);const $=n.get(tt);if(tt.version!==$.__version||j===!0){e.activeTexture(i.TEXTURE0+H);const st=ue.getPrimaries(ue.workingColorSpace),J=v.colorSpace===Fi?null:ue.getPrimaries(v.colorSpace),ct=v.colorSpace===Fi||st===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const St=v.isCompressedTexture||v.image[0].isCompressedTexture,nt=v.image[0]&&v.image[0].isDataTexture,pt=[];for(let z=0;z<6;z++)!St&&!nt?pt[z]=_(v.image[z],!0,r.maxCubemapSize):pt[z]=nt?v.image[z].image:v.image[z],pt[z]=_e(v,pt[z]);const At=pt[0],vt=s.convert(v.format,v.colorSpace),lt=s.convert(v.type),Ot=y(v.internalFormat,vt,lt,v.colorSpace),D=v.isVideoTexture!==!0,it=$.__version===void 0||j===!0,K=tt.dataReady;let mt=w(v,At);qt(i.TEXTURE_CUBE_MAP,v);let I;if(St){D&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ot,At.width,At.height);for(let z=0;z<6;z++){I=pt[z].mipmaps;for(let Q=0;Q<I.length;Q++){const ht=I[Q];v.format!==zn?vt!==null?D?K&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q,0,0,ht.width,ht.height,vt,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q,Ot,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q,0,0,ht.width,ht.height,vt,lt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q,Ot,ht.width,ht.height,0,vt,lt,ht.data)}}}else{if(I=v.mipmaps,D&&it){I.length>0&&mt++;const z=ce(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ot,z.width,z.height)}for(let z=0;z<6;z++)if(nt){D?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,pt[z].width,pt[z].height,vt,lt,pt[z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Ot,pt[z].width,pt[z].height,0,vt,lt,pt[z].data);for(let Q=0;Q<I.length;Q++){const Rt=I[Q].image[z].image;D?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q+1,0,0,Rt.width,Rt.height,vt,lt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q+1,Ot,Rt.width,Rt.height,0,vt,lt,Rt.data)}}else{D?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,vt,lt,pt[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Ot,vt,lt,pt[z]);for(let Q=0;Q<I.length;Q++){const ht=I[Q];D?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q+1,0,0,vt,lt,ht.image[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q+1,Ot,vt,lt,ht.image[z])}}}p(v)&&d(i.TEXTURE_CUBE_MAP),$.__version=tt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function _t(T,v,H,j,tt,$){const st=s.convert(H.format,H.colorSpace),J=s.convert(H.type),ct=y(H.internalFormat,st,J,H.colorSpace),St=n.get(v),nt=n.get(H);if(nt.__renderTarget=v,!St.__hasExternalTextures){const pt=Math.max(1,v.width>>$),At=Math.max(1,v.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,ct,pt,At,v.depth,0,st,J,null):e.texImage2D(tt,$,ct,pt,At,0,st,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,tt,nt.__webglTexture,0,le(v)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,tt,nt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(T,v,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const j=v.depthTexture,tt=j&&j.isDepthTexture?j.type:null,$=x(v.stencilBuffer,tt),st=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=le(v);yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,$,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,T)}else{const j=v.textures;for(let tt=0;tt<j.length;tt++){const $=j[tt],st=s.convert($.format,$.colorSpace),J=s.convert($.type),ct=y($.internalFormat,st,J,$.colorSpace),St=le(v);H&&yt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ct,v.width,v.height):yt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ct,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);const tt=j.__webglTexture,$=le(v);if(v.depthTexture.format===Bs)yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(v.depthTexture.format===zs)yt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ft(T){const v=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){const tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=j}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const j=T.texture.mipmaps;j&&j.length>0?dt(v.__webglFramebuffer[0],T):dt(v.__webglFramebuffer,T)}else if(H){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=i.createRenderbuffer(),Pt(v.__webglDepthbuffer[j],T,!1);else{const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else{const j=T.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Pt(v.__webglDepthbuffer,T,!1);else{const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(T,v,H){const j=n.get(T);v!==void 0&&_t(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ft(T)}function R(T){const v=T.texture,H=n.get(T),j=n.get(v);T.addEventListener("dispose",P);const tt=T.textures,$=T.isWebGLCubeRenderTarget===!0,st=tt.length>1;if(st||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,a.memory.textures++),$){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let ct=0;ct<v.mipmaps.length;ct++)H.__webglFramebuffer[J][ct]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(st)for(let J=0,ct=tt.length;J<ct;J++){const St=n.get(tt[J]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&yt(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){const ct=tt[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);const St=s.convert(ct.format,ct.colorSpace),nt=s.convert(ct.type),pt=y(ct.internalFormat,St,nt,ct.colorSpace,T.isXRRenderTarget===!0),At=le(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,pt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),qt(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps&&v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)_t(H.__webglFramebuffer[J][ct],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ct);else _t(H.__webglFramebuffer[J],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);p(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let J=0,ct=tt.length;J<ct;J++){const St=tt[J],nt=n.get(St);let pt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,nt.__webglTexture),qt(pt,St),_t(H.__webglFramebuffer,T,St,i.COLOR_ATTACHMENT0+J,pt,0),p(St)&&d(pt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,j.__webglTexture),qt(J,v),v.mipmaps&&v.mipmaps.length>0)for(let ct=0;ct<v.mipmaps.length;ct++)_t(H.__webglFramebuffer[ct],T,v,i.COLOR_ATTACHMENT0,J,ct);else _t(H.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,J,0);p(v)&&d(J),e.unbindTexture()}T.depthBuffer&&Ft(T)}function Yt(T){const v=T.textures;for(let H=0,j=v.length;H<j;H++){const tt=v[H];if(p(tt)){const $=b(T),st=n.get(tt).__webglTexture;e.bindTexture($,st),d($),e.unbindTexture()}}}const Dt=[],wt=[];function ft(T){if(T.samples>0){if(yt(T)===!1){const v=T.textures,H=T.width,j=T.height;let tt=i.COLOR_BUFFER_BIT;const $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(T),J=v.length>1;if(J)for(let St=0;St<v.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);const ct=T.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let St=0;St<v.length;St++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[St]);const nt=n.get(v[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,tt,i.NEAREST),c===!0&&(Dt.length=0,wt.length=0,Dt.push(i.COLOR_ATTACHMENT0+St),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Dt.push($),wt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let St=0;St<v.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,st.__webglColorRenderbuffer[St]);const nt=n.get(v[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function le(T){return Math.min(r.maxSamples,T.samples)}function yt(T){const v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function It(T){const v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function _e(T,v){const H=T.colorSpace,j=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==$r&&H!==Fi&&(ue.getTransfer(H)===me?(j!==zn||tt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=rt,this.setTextureCube=F,this.rebindTextures=oe,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=yt}function V_(i,t){function e(n,r=Fi){let s;const a=ue.getTransfer(r);if(n===ti)return i.UNSIGNED_BYTE;if(n===Ac)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===sr)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===qs)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===xu)return i.RGB;if(n===zn)return i.RGBA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===Cc)return i.RED_INTEGER;if(n===Mu)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===Ia||n===Ua||n===Na||n===Fa)if(a===me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Pl||n===Ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Rl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Il||n===Ul)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Dl||n===Il)return a===me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===jl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Nl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return a===me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===$l||n===Zl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Kl)return a===me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Ql||n===tc||n===ec)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class X_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Nu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new nn({vertexShader:G_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q_ extends Jr{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,g=null;const _=typeof XRWebGLBinding<"u",p=new X_,d={},b=e.getContextAttributes();let y=null,x=null;const w=[],A=[],P=new zt;let L=null;const S=new on;S.viewport=new ge;const E=new on;E.viewport=new ge;const C=[S,E],N=new fp;let V=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=w[W];return et===void 0&&(et=new Bo,w[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=w[W];return et===void 0&&(et=new Bo,w[W]=et),et.getGripSpace()},this.getHand=function(W){let et=w[W];return et===void 0&&(et=new Bo,w[W]=et),et.getHandSpace()};function Z(W){const et=A.indexOf(W.inputSource);if(et===-1)return;const _t=w[et];_t!==void 0&&(_t.update(W.inputSource,W.frame,l||a),_t.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",rt);for(let W=0;W<w.length;W++){const et=A[W];et!==null&&(A[W]=null,w[W].disconnect(et))}V=null,Y=null,p.reset();for(const W in d)delete d[W];t.setRenderTarget(y),m=null,f=null,u=null,r=null,x=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",G),r.addEventListener("inputsourceschange",rt),b.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Pt=null,dt=null;b.depth&&(dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=b.stencil?zs:Bs,Pt=b.stencil?Os:sr);const Ft={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ft),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Mi(f.textureWidth,f.textureHeight,{format:zn,type:ti,depthTexture:new Uu(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,_t),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Mi(m.framebufferWidth,m.framebufferHeight,{format:zn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Qt.setContext(r),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(W){for(let et=0;et<W.removed.length;et++){const _t=W.removed[et],Pt=A.indexOf(_t);Pt>=0&&(A[Pt]=null,w[Pt].disconnect(_t))}for(let et=0;et<W.added.length;et++){const _t=W.added[et];let Pt=A.indexOf(_t);if(Pt===-1){for(let Ft=0;Ft<w.length;Ft++)if(Ft>=A.length){A.push(_t),Pt=Ft;break}else if(A[Ft]===null){A[Ft]=_t,Pt=Ft;break}if(Pt===-1)break}const dt=w[Pt];dt&&dt.connect(_t)}}const F=new U,at=new U;function ut(W,et,_t){F.setFromMatrixPosition(et.matrixWorld),at.setFromMatrixPosition(_t.matrixWorld);const Pt=F.distanceTo(at),dt=et.projectionMatrix.elements,Ft=_t.projectionMatrix.elements,oe=dt[14]/(dt[10]-1),R=dt[14]/(dt[10]+1),Yt=(dt[9]+1)/dt[5],Dt=(dt[9]-1)/dt[5],wt=(dt[8]-1)/dt[0],ft=(Ft[8]+1)/Ft[0],le=oe*wt,yt=oe*ft,It=Pt/(-wt+ft),_e=It*-wt;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(_e),W.translateZ(It),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),dt[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const ce=oe+It,T=R+It,v=le-_e,H=yt+(Pt-_e),j=Yt*R/T*ce,tt=Dt*R/T*ce;W.projectionMatrix.makePerspective(v,H,j,tt,ce,T),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function bt(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let et=W.near,_t=W.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(_t=p.depthFar)),N.near=E.near=S.near=et,N.far=E.far=S.far=_t,(V!==N.near||Y!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,Y=N.far),N.layers.mask=W.layers.mask|6,S.layers.mask=N.layers.mask&3,E.layers.mask=N.layers.mask&5;const Pt=W.parent,dt=N.cameras;bt(N,Pt);for(let Ft=0;Ft<dt.length;Ft++)bt(dt[Ft],Pt);dt.length===2?ut(N,S,E):N.projectionMatrix.copy(S.projectionMatrix),qt(W,N,Pt)};function qt(W,et,_t){_t===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(_t.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ks*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(W){return d[W]};let Kt=null;function Gt(W,et){if(h=et.getViewerPose(l||a),g=et,h!==null){const _t=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let Pt=!1;_t.length!==N.cameras.length&&(N.cameras.length=0,Pt=!0);for(let R=0;R<_t.length;R++){const Yt=_t[R];let Dt=null;if(m!==null)Dt=m.getViewport(Yt);else{const ft=u.getViewSubImage(f,Yt);Dt=ft.viewport,R===0&&(t.setRenderTargetTextures(x,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(x))}let wt=C[R];wt===void 0&&(wt=new on,wt.layers.enable(R),wt.viewport=new ge,C[R]=wt),wt.matrix.fromArray(Yt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Yt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),R===0&&(N.matrix.copy(wt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pt===!0&&N.cameras.push(wt)}const dt=r.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const R=u.getDepthInformation(_t[0]);R&&R.isValid&&R.texture&&p.init(R,r.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let R=0;R<_t.length;R++){const Yt=_t[R].camera;if(Yt){let Dt=d[Yt];Dt||(Dt=new Nu,d[Yt]=Dt);const wt=u.getCameraImage(Yt);Dt.sourceTexture=wt}}}}for(let _t=0;_t<w.length;_t++){const Pt=A[_t],dt=w[_t];Pt!==null&&dt!==void 0&&dt.update(Pt,et,l||a)}Kt&&Kt(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Qt=new zu;Qt.setAnimationLoop(Gt),this.setAnimationLoop=function(W){Kt=W},this.dispose=function(){}}}const Ki=new ei,Y_=new xe;function j_(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Cu(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,b,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),u(p,d)):d.isMeshPhongMaterial?(s(p,d),h(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,x)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),_(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,b,y):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ln&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ln&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const b=t.get(d),y=b.envMap,x=b.envMapRotation;y&&(p.envMap.value=y,Ki.copy(x),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),p.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(Ki)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,b,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*b,p.scale.value=y*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,b){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const b=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function K_(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){const x=y.program;n.uniformBlockBinding(b,x)}function l(b,y){let x=r[b.id];x===void 0&&(g(b),x=h(b),r[b.id]=x,b.addEventListener("dispose",p));const w=y.program;n.updateUBOMapping(b,w);const A=t.render.frame;s[b.id]!==A&&(f(b),s[b.id]=A)}function h(b){const y=u();b.__bindingPointIndex=y;const x=i.createBuffer(),w=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const y=r[b.id],x=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,P=x.length;A<P;A++){const L=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,E=L.length;S<E;S++){const C=L[S];if(m(C,A,S,w)===!0){const N=C.__offset,V=Array.isArray(C.value)?C.value:[C.value];let Y=0;for(let Z=0;Z<V.length;Z++){const G=V[Z],rt=_(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+Y,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,Y),Y+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,y,x,w){const A=b.value,P=y+"_"+x;if(w[P]===void 0)return typeof A=="number"||typeof A=="boolean"?w[P]=A:w[P]=A.clone(),!0;{const L=w[P];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return w[P]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(b){const y=b.uniforms;let x=0;const w=16;for(let P=0,L=y.length;P<L;P++){const S=Array.isArray(y[P])?y[P]:[y[P]];for(let E=0,C=S.length;E<C;E++){const N=S[E],V=Array.isArray(N.value)?N.value:[N.value];for(let Y=0,Z=V.length;Y<Z;Y++){const G=V[Y],rt=_(G),F=x%w,at=F%rt.boundary,ut=F+at;x+=at,ut!==0&&w-ut<rt.storage&&(x+=w-ut),N.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=rt.storage}}}const A=x%w;return A>0&&(x+=w-A),b.__size=x,b.__cache={},this}function _(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){const y=b.target;y.removeEventListener("dispose",p);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}class Wu{constructor(t={}){const{canvas:e=Ad(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=mn;let A=0,P=0,L=null,S=-1,E=null;const C=new ge,N=new ge;let V=null;const Y=new se(0);let Z=0,G=e.width,rt=e.height,F=1,at=null,ut=null;const bt=new ge(0,0,G,rt),qt=new ge(0,0,G,rt);let Kt=!1;const Gt=new Fc;let Qt=!1,W=!1;const et=new xe,_t=new U,Pt=new ge,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function oe(){return L===null?F:1}let R=n;function Yt(M,O){return e.getContext(M,O)}try{const M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tc}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",I,!1),R===null){const O="webgl2";if(R=Yt(O,M),R===null)throw Yt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Dt,wt,ft,le,yt,It,_e,ce,T,v,H,j,tt,$,st,J,ct,St,nt,pt,At,vt,lt,Ot;function D(){Dt=new ag(R),Dt.init(),vt=new V_(R,Dt),wt=new Q0(R,Dt,t,vt),ft=new k_(R,Dt),wt.reversedDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),le=new cg(R),yt=new A_,It=new H_(R,Dt,ft,yt,wt,vt,le),_e=new eg(x),ce=new sg(x),T=new mp(R),lt=new Z0(R,T),v=new og(R,T,le,lt),H=new ug(R,v,T,le),nt=new hg(R,wt,It),J=new tg(yt),j=new w_(x,_e,ce,Dt,wt,lt,J),tt=new j_(x,yt),$=new C_,st=new N_(Dt),St=new $0(x,_e,ce,ft,H,m,c),ct=new B_(x,H,wt),Ot=new K_(R,le,wt,ft),pt=new J0(R,Dt,le),At=new lg(R,Dt,le),le.programs=j.programs,x.capabilities=wt,x.extensions=Dt,x.properties=yt,x.renderLists=$,x.shadowMap=ct,x.state=ft,x.info=le}D();const it=new q_(x,R);this.xr=it,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const M=Dt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Dt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(M){M!==void 0&&(F=M,this.setSize(G,rt,!1))},this.getSize=function(M){return M.set(G,rt)},this.setSize=function(M,O,X=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=M,rt=O,e.width=Math.floor(M*F),e.height=Math.floor(O*F),X===!0&&(e.style.width=M+"px",e.style.height=O+"px"),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(G*F,rt*F).floor()},this.setDrawingBufferSize=function(M,O,X){G=M,rt=O,F=X,e.width=Math.floor(M*X),e.height=Math.floor(O*X),this.setViewport(0,0,M,O)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(bt)},this.setViewport=function(M,O,X,q){M.isVector4?bt.set(M.x,M.y,M.z,M.w):bt.set(M,O,X,q),ft.viewport(C.copy(bt).multiplyScalar(F).round())},this.getScissor=function(M){return M.copy(qt)},this.setScissor=function(M,O,X,q){M.isVector4?qt.set(M.x,M.y,M.z,M.w):qt.set(M,O,X,q),ft.scissor(N.copy(qt).multiplyScalar(F).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(M){ft.setScissorTest(Kt=M)},this.setOpaqueSort=function(M){at=M},this.setTransparentSort=function(M){ut=M},this.getClearColor=function(M){return M.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,X=!0){let q=0;if(M){let k=!1;if(L!==null){const ot=L.texture.format;k=ot===Lc||ot===Pc||ot===Cc}if(k){const ot=L.texture.type,Et=ot===ti||ot===sr||ot===Fs||ot===Os||ot===Ac||ot===Rc,Ct=St.getClearColor(),Tt=St.getClearAlpha(),Vt=Ct.r,Wt=Ct.g,Bt=Ct.b;Et?(g[0]=Vt,g[1]=Wt,g[2]=Bt,g[3]=Tt,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=Vt,_[1]=Wt,_[2]=Bt,_[3]=Tt,R.clearBufferiv(R.COLOR,0,_))}else q|=R.COLOR_BUFFER_BIT}O&&(q|=R.DEPTH_BUFFER_BIT),X&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",I,!1),St.dispose(),$.dispose(),st.dispose(),yt.dispose(),_e.dispose(),ce.dispose(),H.dispose(),lt.dispose(),Ot.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",fe),it.removeEventListener("sessionend",Ge),Oe.stop()};function K(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const M=le.autoReset,O=ct.enabled,X=ct.autoUpdate,q=ct.needsUpdate,k=ct.type;D(),le.autoReset=M,ct.enabled=O,ct.autoUpdate=X,ct.needsUpdate=q,ct.type=k}function I(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function z(M){const O=M.target;O.removeEventListener("dispose",z),Q(O)}function Q(M){ht(M),yt.remove(M)}function ht(M){const O=yt.get(M).programs;O!==void 0&&(O.forEach(function(X){j.releaseProgram(X)}),M.isShaderMaterial&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,X,q,k,ot){O===null&&(O=dt);const Et=k.isMesh&&k.matrixWorld.determinant()<0,Ct=De(M,O,X,q,k);ft.setMaterial(q,Et);let Tt=X.index,Vt=1;if(q.wireframe===!0){if(Tt=v.getWireframeAttribute(X),Tt===void 0)return;Vt=2}const Wt=X.drawRange,Bt=X.attributes.position;let ne=Wt.start*Vt,pe=(Wt.start+Wt.count)*Vt;ot!==null&&(ne=Math.max(ne,ot.start*Vt),pe=Math.min(pe,(ot.start+ot.count)*Vt)),Tt!==null?(ne=Math.max(ne,0),pe=Math.min(pe,Tt.count)):Bt!=null&&(ne=Math.max(ne,0),pe=Math.min(pe,Bt.count));const we=pe-ne;if(we<0||we===1/0)return;lt.setup(k,q,Ct,X,Tt);let ye,ve=pt;if(Tt!==null&&(ye=T.get(Tt),ve=At,ve.setIndex(ye)),k.isMesh)q.wireframe===!0?(ft.setLineWidth(q.wireframeLinewidth*oe()),ve.setMode(R.LINES)):ve.setMode(R.TRIANGLES);else if(k.isLine){let Ht=q.linewidth;Ht===void 0&&(Ht=1),ft.setLineWidth(Ht*oe()),k.isLineSegments?ve.setMode(R.LINES):k.isLineLoop?ve.setMode(R.LINE_LOOP):ve.setMode(R.LINE_STRIP)}else k.isPoints?ve.setMode(R.POINTS):k.isSprite&&ve.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))ve.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ht=k._multiDrawStarts,be=k._multiDrawCounts,he=k._multiDrawCount,hn=Tt?T.get(Tt).bytesPerElement:1,fr=yt.get(q).currentProgram.getUniforms();for(let un=0;un<he;un++)fr.setValue(R,"_gl_DrawID",un),ve.render(Ht[un]/hn,be[un])}else if(k.isInstancedMesh)ve.renderInstances(ne,we,k.count);else if(X.isInstancedBufferGeometry){const Ht=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,be=Math.min(X.instanceCount,Ht);ve.renderInstances(ne,we,be)}else ve.render(ne,we)};function Rt(M,O,X){M.transparent===!0&&M.side===Tn&&M.forceSinglePass===!1?(M.side=ln,M.needsUpdate=!0,gt(M,O,X),M.side=ki,M.needsUpdate=!0,gt(M,O,X),M.side=Tn):gt(M,O,X)}this.compile=function(M,O,X=null){X===null&&(X=M),d=st.get(X),d.init(O),y.push(d),X.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),M!==X&&M.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();const q=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ot=k.material;if(ot)if(Array.isArray(ot))for(let Et=0;Et<ot.length;Et++){const Ct=ot[Et];Rt(Ct,X,k),q.add(Ct)}else Rt(ot,X,k),q.add(ot)}),d=y.pop(),q},this.compileAsync=function(M,O,X=null){const q=this.compile(M,O,X);return new Promise(k=>{function ot(){if(q.forEach(function(Et){yt.get(Et).currentProgram.isReady()&&q.delete(Et)}),q.size===0){k(M);return}setTimeout(ot,10)}Dt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Nt=null;function ae(M){Nt&&Nt(M)}function fe(){Oe.stop()}function Ge(){Oe.start()}const Oe=new zu;Oe.setAnimationLoop(ae),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(M){Nt=M,it.setAnimationLoop(M),M===null?Oe.stop():Oe.start()},it.addEventListener("sessionstart",fe),it.addEventListener("sessionend",Ge),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,O,L),d=st.get(M,y.length),d.init(O),y.push(d),et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Gt.setFromProjectionMatrix(et,Kn,O.reversedDepth),W=this.localClippingEnabled,Qt=J.init(this.clippingPlanes,W),p=$.get(M,b.length),p.init(),b.push(p),it.enabled===!0&&it.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&Rn(ot,O,-1/0,x.sortObjects)}Rn(M,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(at,ut),Ft=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ft&&St.addToRenderList(p,M),this.info.render.frame++,Qt===!0&&J.beginShadows();const X=d.state.shadowsArray;ct.render(X,M,O),Qt===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,k=p.transmissive;if(d.setupLights(),O.isArrayCamera){const ot=O.cameras;if(k.length>0)for(let Et=0,Ct=ot.length;Et<Ct;Et++){const Tt=ot[Et];$e(q,k,M,Tt)}Ft&&St.render(M);for(let Et=0,Ct=ot.length;Et<Ct;Et++){const Tt=ot[Et];cn(p,M,Tt,Tt.viewport)}}else k.length>0&&$e(q,k,M,O),Ft&&St.render(M),cn(p,M,O);L!==null&&P===0&&(It.updateMultisampleRenderTarget(L),It.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(x,M,O),lt.resetDefaultState(),S=-1,E=null,y.pop(),y.length>0?(d=y[y.length-1],Qt===!0&&J.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Rn(M,O,X,q){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Gt.intersectsSprite(M)){q&&Pt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(et);const Et=H.update(M),Ct=M.material;Ct.visible&&p.push(M,Et,Ct,X,Pt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Gt.intersectsObject(M))){const Et=H.update(M),Ct=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pt.copy(M.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Pt.copy(Et.boundingSphere.center)),Pt.applyMatrix4(M.matrixWorld).applyMatrix4(et)),Array.isArray(Ct)){const Tt=Et.groups;for(let Vt=0,Wt=Tt.length;Vt<Wt;Vt++){const Bt=Tt[Vt],ne=Ct[Bt.materialIndex];ne&&ne.visible&&p.push(M,Et,ne,X,Pt.z,Bt)}}else Ct.visible&&p.push(M,Et,Ct,X,Pt.z,null)}}const ot=M.children;for(let Et=0,Ct=ot.length;Et<Ct;Et++)Rn(ot[Et],O,X,q)}function cn(M,O,X,q){const k=M.opaque,ot=M.transmissive,Et=M.transparent;d.setupLightsView(X),Qt===!0&&J.setGlobalState(x.clippingPlanes,X),q&&ft.viewport(C.copy(q)),k.length>0&&$t(k,O,X),ot.length>0&&$t(ot,O,X),Et.length>0&&$t(Et,O,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function $e(M,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Mi(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?qs:ti,minFilter:ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ot=d.state.transmissionRenderTarget[q.id],Et=q.viewport||C;ot.setSize(Et.z*x.transmissionResolutionScale,Et.w*x.transmissionResolutionScale);const Ct=x.getRenderTarget(),Tt=x.getActiveCubeFace(),Vt=x.getActiveMipmapLevel();x.setRenderTarget(ot),x.getClearColor(Y),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),Ft&&St.render(X);const Wt=x.toneMapping;x.toneMapping=zi;const Bt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),Qt===!0&&J.setGlobalState(x.clippingPlanes,q),$t(M,X,q),It.updateMultisampleRenderTarget(ot),It.updateRenderTargetMipmap(ot),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let pe=0,we=O.length;pe<we;pe++){const ye=O[pe],ve=ye.object,Ht=ye.geometry,be=ye.material,he=ye.group;if(be.side===Tn&&ve.layers.test(q.layers)){const hn=be.side;be.side=ln,be.needsUpdate=!0,Zt(ve,X,q,Ht,be,he),be.side=hn,be.needsUpdate=!0,ne=!0}}ne===!0&&(It.updateMultisampleRenderTarget(ot),It.updateRenderTargetMipmap(ot))}x.setRenderTarget(Ct,Tt,Vt),x.setClearColor(Y,Z),Bt!==void 0&&(q.viewport=Bt),x.toneMapping=Wt}function $t(M,O,X){const q=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ot=M.length;k<ot;k++){const Et=M[k],Ct=Et.object,Tt=Et.geometry,Vt=Et.group;let Wt=Et.material;Wt.allowOverride===!0&&q!==null&&(Wt=q),Ct.layers.test(X.layers)&&Zt(Ct,O,X,Tt,Wt,Vt)}}function Zt(M,O,X,q,k,ot){M.onBeforeRender(x,O,X,q,k,ot),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(x,O,X,q,M,ot),k.transparent===!0&&k.side===Tn&&k.forceSinglePass===!1?(k.side=ln,k.needsUpdate=!0,x.renderBufferDirect(X,O,q,k,M,ot),k.side=ki,k.needsUpdate=!0,x.renderBufferDirect(X,O,q,k,M,ot),k.side=Tn):x.renderBufferDirect(X,O,q,k,M,ot),M.onAfterRender(x,O,X,q,k,ot)}function gt(M,O,X){O.isScene!==!0&&(O=dt);const q=yt.get(M),k=d.state.lights,ot=d.state.shadowsArray,Et=k.state.version,Ct=j.getParameters(M,k.state,ot,O,X),Tt=j.getProgramCacheKey(Ct);let Vt=q.programs;q.environment=M.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(M.isMeshStandardMaterial?ce:_e).get(M.envMap||q.environment),q.envMapRotation=q.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,Vt===void 0&&(M.addEventListener("dispose",z),Vt=new Map,q.programs=Vt);let Wt=Vt.get(Tt);if(Wt!==void 0){if(q.currentProgram===Wt&&q.lightsStateVersion===Et)return Me(M,Ct),Wt}else Ct.uniforms=j.getUniforms(M),M.onBeforeCompile(Ct,x),Wt=j.acquireProgram(Ct,Tt),Vt.set(Tt,Wt),q.uniforms=Ct.uniforms;const Bt=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Bt.clippingPlanes=J.uniform),Me(M,Ct),q.needsLights=hr(M),q.lightsStateVersion=Et,q.needsLights&&(Bt.ambientLightColor.value=k.state.ambient,Bt.lightProbe.value=k.state.probe,Bt.directionalLights.value=k.state.directional,Bt.directionalLightShadows.value=k.state.directionalShadow,Bt.spotLights.value=k.state.spot,Bt.spotLightShadows.value=k.state.spotShadow,Bt.rectAreaLights.value=k.state.rectArea,Bt.ltc_1.value=k.state.rectAreaLTC1,Bt.ltc_2.value=k.state.rectAreaLTC2,Bt.pointLights.value=k.state.point,Bt.pointLightShadows.value=k.state.pointShadow,Bt.hemisphereLights.value=k.state.hemi,Bt.directionalShadowMap.value=k.state.directionalShadowMap,Bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Bt.spotShadowMap.value=k.state.spotShadowMap,Bt.spotLightMatrix.value=k.state.spotLightMatrix,Bt.spotLightMap.value=k.state.spotLightMap,Bt.pointShadowMap.value=k.state.pointShadowMap,Bt.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Wt,q.uniformsList=null,Wt}function Xt(M){if(M.uniformsList===null){const O=M.currentProgram.getUniforms();M.uniformsList=Ba.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function Me(M,O){const X=yt.get(M);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function De(M,O,X,q,k){O.isScene!==!0&&(O=dt),It.resetTextureUnits();const ot=O.fog,Et=q.isMeshStandardMaterial?O.environment:null,Ct=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:$r,Tt=(q.isMeshStandardMaterial?ce:_e).get(q.envMap||Et),Vt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Wt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Bt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,pe=!!X.morphAttributes.color;let we=zi;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(we=x.toneMapping);const ye=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ve=ye!==void 0?ye.length:0,Ht=yt.get(q),be=d.state.lights;if(Qt===!0&&(W===!0||M!==E)){const Ze=M===E&&q.id===S;J.setState(q,M,Ze)}let he=!1;q.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==be.state.version||Ht.outputColorSpace!==Ct||k.isBatchedMesh&&Ht.batching===!1||!k.isBatchedMesh&&Ht.batching===!0||k.isBatchedMesh&&Ht.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ht.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ht.instancing===!1||!k.isInstancedMesh&&Ht.instancing===!0||k.isSkinnedMesh&&Ht.skinning===!1||!k.isSkinnedMesh&&Ht.skinning===!0||k.isInstancedMesh&&Ht.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ht.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ht.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ht.instancingMorph===!1&&k.morphTexture!==null||Ht.envMap!==Tt||q.fog===!0&&Ht.fog!==ot||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==J.numPlanes||Ht.numIntersection!==J.numIntersection)||Ht.vertexAlphas!==Vt||Ht.vertexTangents!==Wt||Ht.morphTargets!==Bt||Ht.morphNormals!==ne||Ht.morphColors!==pe||Ht.toneMapping!==we||Ht.morphTargetsCount!==ve)&&(he=!0):(he=!0,Ht.__version=q.version);let hn=Ht.currentProgram;he===!0&&(hn=gt(q,O,k));let fr=!1,un=!1,ns=!1;const Te=hn.getUniforms(),vn=Ht.uniforms;if(ft.useProgram(hn.program)&&(fr=!0,un=!0,ns=!0),q.id!==S&&(S=q.id,un=!0),fr||E!==M){ft.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Te.setValue(R,"projectionMatrix",M.projectionMatrix),Te.setValue(R,"viewMatrix",M.matrixWorldInverse);const rn=Te.map.cameraPosition;rn!==void 0&&rn.setValue(R,_t.setFromMatrixPosition(M.matrixWorld)),wt.logarithmicDepthBuffer&&Te.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Te.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),E!==M&&(E=M,un=!0,ns=!0)}if(k.isSkinnedMesh){Te.setOptional(R,k,"bindMatrix"),Te.setOptional(R,k,"bindMatrixInverse");const Ze=k.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Te.setValue(R,"boneTexture",Ze.boneTexture,It))}k.isBatchedMesh&&(Te.setOptional(R,k,"batchingTexture"),Te.setValue(R,"batchingTexture",k._matricesTexture,It),Te.setOptional(R,k,"batchingIdTexture"),Te.setValue(R,"batchingIdTexture",k._indirectTexture,It),Te.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&Te.setValue(R,"batchingColorTexture",k._colorsTexture,It));const xn=X.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&nt.update(k,X,hn),(un||Ht.receiveShadow!==k.receiveShadow)&&(Ht.receiveShadow=k.receiveShadow,Te.setValue(R,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(vn.envMap.value=Tt,vn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(vn.envMapIntensity.value=O.environmentIntensity),un&&(Te.setValue(R,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&cr(vn,ns),ot&&q.fog===!0&&tt.refreshFogUniforms(vn,ot),tt.refreshMaterialUniforms(vn,q,F,rt,d.state.transmissionRenderTarget[M.id]),Ba.upload(R,Xt(Ht),vn,It)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ba.upload(R,Xt(Ht),vn,It),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Te.setValue(R,"center",k.center),Te.setValue(R,"modelViewMatrix",k.modelViewMatrix),Te.setValue(R,"normalMatrix",k.normalMatrix),Te.setValue(R,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ze=q.uniformsGroups;for(let rn=0,fo=Ze.length;rn<fo;rn++){const Gi=Ze[rn];Ot.update(Gi,hn),Ot.bind(Gi,hn)}}return hn}function cr(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function hr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,O,X){const q=yt.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),yt.get(M.texture).__webglTexture=O,yt.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){const X=yt.get(M);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0};const ur=R.createFramebuffer();this.setRenderTarget=function(M,O=0,X=0){L=M,A=O,P=X;let q=!0,k=null,ot=!1,Et=!1;if(M){const Tt=yt.get(M);if(Tt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(R.FRAMEBUFFER,null),q=!1;else if(Tt.__webglFramebuffer===void 0)It.setupRenderTarget(M);else if(Tt.__hasExternalTextures)It.rebindTextures(M,yt.get(M.texture).__webglTexture,yt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Bt=M.depthTexture;if(Tt.__boundDepthTexture!==Bt){if(Bt!==null&&yt.has(Bt)&&(M.width!==Bt.image.width||M.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(M)}}const Vt=M.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Et=!0);const Wt=yt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?k=Wt[O][X]:k=Wt[O],ot=!0):M.samples>0&&It.useMultisampledRTT(M)===!1?k=yt.get(M).__webglMultisampledFramebuffer:Array.isArray(Wt)?k=Wt[X]:k=Wt,C.copy(M.viewport),N.copy(M.scissor),V=M.scissorTest}else C.copy(bt).multiplyScalar(F).floor(),N.copy(qt).multiplyScalar(F).floor(),V=Kt;if(X!==0&&(k=ur),ft.bindFramebuffer(R.FRAMEBUFFER,k)&&q&&ft.drawBuffers(M,k),ft.viewport(C),ft.scissor(N),ft.setScissorTest(V),ot){const Tt=yt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,X)}else if(Et){const Tt=O;for(let Vt=0;Vt<M.textures.length;Vt++){const Wt=yt.get(M.textures[Vt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Vt,Wt.__webglTexture,X,Tt)}}else if(M!==null&&X!==0){const Tt=yt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Tt.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(M,O,X,q,k,ot,Et,Ct=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=yt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Tt){ft.bindFramebuffer(R.FRAMEBUFFER,Tt);try{const Vt=M.textures[Ct],Wt=Vt.format,Bt=Vt.type;if(!wt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-q&&X>=0&&X<=M.height-k&&(M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ct),R.readPixels(O,X,q,k,vt.convert(Wt),vt.convert(Bt),ot))}finally{const Vt=L!==null?yt.get(L).__webglFramebuffer:null;ft.bindFramebuffer(R.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(M,O,X,q,k,ot,Et,Ct=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=yt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(Tt=Tt[Et]),Tt)if(O>=0&&O<=M.width-q&&X>=0&&X<=M.height-k){ft.bindFramebuffer(R.FRAMEBUFFER,Tt);const Vt=M.textures[Ct],Wt=Vt.format,Bt=Vt.type;if(!wt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.bufferData(R.PIXEL_PACK_BUFFER,ot.byteLength,R.STREAM_READ),M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ct),R.readPixels(O,X,q,k,vt.convert(Wt),vt.convert(Bt),0);const pe=L!==null?yt.get(L).__webglFramebuffer:null;ft.bindFramebuffer(R.FRAMEBUFFER,pe);const we=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Rd(R,we,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ot),R.deleteBuffer(ne),R.deleteSync(we),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,X=0){const q=Math.pow(2,-X),k=Math.floor(M.image.width*q),ot=Math.floor(M.image.height*q),Et=O!==null?O.x:0,Ct=O!==null?O.y:0;It.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,Et,Ct,k,ot),ft.unbindTexture()};const mf=R.createFramebuffer(),gf=R.createFramebuffer();this.copyTextureToTexture=function(M,O,X=null,q=null,k=0,ot=null){ot===null&&(k!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=k,k=0):ot=0);let Et,Ct,Tt,Vt,Wt,Bt,ne,pe,we;const ye=M.isCompressedTexture?M.mipmaps[ot]:M.image;if(X!==null)Et=X.max.x-X.min.x,Ct=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,Vt=X.min.x,Wt=X.min.y,Bt=X.isBox3?X.min.z:0;else{const xn=Math.pow(2,-k);Et=Math.floor(ye.width*xn),Ct=Math.floor(ye.height*xn),M.isDataArrayTexture?Tt=ye.depth:M.isData3DTexture?Tt=Math.floor(ye.depth*xn):Tt=1,Vt=0,Wt=0,Bt=0}q!==null?(ne=q.x,pe=q.y,we=q.z):(ne=0,pe=0,we=0);const ve=vt.convert(O.format),Ht=vt.convert(O.type);let be;O.isData3DTexture?(It.setTexture3D(O,0),be=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(It.setTexture2DArray(O,0),be=R.TEXTURE_2D_ARRAY):(It.setTexture2D(O,0),be=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);const he=R.getParameter(R.UNPACK_ROW_LENGTH),hn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),fr=R.getParameter(R.UNPACK_SKIP_PIXELS),un=R.getParameter(R.UNPACK_SKIP_ROWS),ns=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ye.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ye.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Vt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Bt);const Te=M.isDataArrayTexture||M.isData3DTexture,vn=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){const xn=yt.get(M),Ze=yt.get(O),rn=yt.get(xn.__renderTarget),fo=yt.get(Ze.__renderTarget);ft.bindFramebuffer(R.READ_FRAMEBUFFER,rn.__webglFramebuffer),ft.bindFramebuffer(R.DRAW_FRAMEBUFFER,fo.__webglFramebuffer);for(let Gi=0;Gi<Tt;Gi++)Te&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yt.get(M).__webglTexture,k,Bt+Gi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yt.get(O).__webglTexture,ot,we+Gi)),R.blitFramebuffer(Vt,Wt,Et,Ct,ne,pe,Et,Ct,R.DEPTH_BUFFER_BIT,R.NEAREST);ft.bindFramebuffer(R.READ_FRAMEBUFFER,null),ft.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||yt.has(M)){const xn=yt.get(M),Ze=yt.get(O);ft.bindFramebuffer(R.READ_FRAMEBUFFER,mf),ft.bindFramebuffer(R.DRAW_FRAMEBUFFER,gf);for(let rn=0;rn<Tt;rn++)Te?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xn.__webglTexture,k,Bt+rn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,xn.__webglTexture,k),vn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ze.__webglTexture,ot,we+rn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ze.__webglTexture,ot),k!==0?R.blitFramebuffer(Vt,Wt,Et,Ct,ne,pe,Et,Ct,R.COLOR_BUFFER_BIT,R.NEAREST):vn?R.copyTexSubImage3D(be,ot,ne,pe,we+rn,Vt,Wt,Et,Ct):R.copyTexSubImage2D(be,ot,ne,pe,Vt,Wt,Et,Ct);ft.bindFramebuffer(R.READ_FRAMEBUFFER,null),ft.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else vn?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(be,ot,ne,pe,we,Et,Ct,Tt,ve,Ht,ye.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(be,ot,ne,pe,we,Et,Ct,Tt,ve,ye.data):R.texSubImage3D(be,ot,ne,pe,we,Et,Ct,Tt,ve,Ht,ye):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ot,ne,pe,Et,Ct,ve,Ht,ye.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ot,ne,pe,ye.width,ye.height,ve,ye.data):R.texSubImage2D(R.TEXTURE_2D,ot,ne,pe,Et,Ct,ve,Ht,ye);R.pixelStorei(R.UNPACK_ROW_LENGTH,he),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,hn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,fr),R.pixelStorei(R.UNPACK_SKIP_ROWS,un),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ns),ot===0&&O.generateMipmaps&&R.generateMipmap(be),ft.unbindTexture()},this.initRenderTarget=function(M){yt.get(M).__webglFramebuffer===void 0&&It.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?It.setTextureCube(M,0):M.isData3DTexture?It.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?It.setTexture2DArray(M,0):It.setTexture2D(M,0),ft.unbindTexture()},this.resetState=function(){A=0,P=0,L=null,ft.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const Xu=i=>(i=Wn.clamp(i,0,1),i*i*(3-2*i)),B=(i,t,e)=>Xu((e-i)/(t-i)),an=Wn.lerp;function qu(i){const t=document.createElement("canvas"),e=t.getContext("2d");t.width=3640,t.height=760,e.font="480 540px Bodoni, Georgia, serif",e.letterSpacing="-25px",e.fillStyle="white";const n="Arkadiy Vuta",r=e.measureText(n).width,s=e.measureText("Arkadiy ").width;e.fillText(n,36,530);const a=e.getImageData(0,0,t.width,t.height).data,o=[],c=[];for(let f=3;f<a.length;f+=4)a[f]<126||(o.push(f>>2),(a[f-16]<128||a[f+16]<128||a[f-16*t.width]<128||a[f+16*t.width]<128)&&c.push(f>>2));let l=41;const h=()=>((l=Math.imul(1664525,l)+1013904223)>>>0)/4294967296,u=new Float32Array(i*4);for(let f=0;f<i;f++){const m=f%5===0?c:o,g=m[Math.floor(m.length*h())],_=g%t.width-36,p=348-Math.floor(g/t.width),d=_>=s;u.set([_/r-.5,p/r,(_-(d?s:0)-(d?r-s:s-110)/2)/(s-110),(p+(d?-274:274))/(s-110)],f*4)}return new en(u,4)}const Ir=[[0,-.61,-.11,11.8],[.86,-.265,.131,8.2],[1.57,.014,-.037,5.76],[2.33,.235,.167,3.34],[2.81,.266,.183,2.61],[3.5,.26,.184,2.38],[4.04,.133,.07,1.59],[4.55,-.174,-.12,.63],[4.88,-.254,-.054,.51],[5.42,-.142,.074,.76],[6.12,.026,.078,1.12],[6.92,0,.041,.99]],Ur=new on(53,1,.04,25),$o=new U;function $_(i,t){let e=0;for(;e<Ir.length-2&&i>Ir[e+1][0];)e++;const n=Ir[e],r=Ir[e+1],s=Ir[e-1]||n,a=Ir[e+2]||r,o=r[0]-n[0],c=Math.max(0,Math.min((i-n[0])/o,1)),l=Xu(c),h=f=>an(n[f],r[f],l)+c*(1-c)*o*((1-c)*(r[f]-s[f])/(r[0]-s[0])-c*(a[f]-n[f])/(a[0]-n[0])),u=h(3);return Ur.aspect=t,Ur.updateProjectionMatrix(),Ur.position.set(.042*Math.sin(i*1.41),.023*Math.cos(i*1.21),.055*Math.sin(i*1.4)),Ur.updateMatrixWorld(),$o.set(h(1)*Math.min(2.15,t)*u,h(2)*u,-u).project(Ur),[$o.x*t*.5,$o.y*.5,.132/(u+Ur.position.z)]}const pn=Array.from({length:48},()=>new U);class Z_{constructor(){Lt(this,"value",0);Lt(this,"first",!0);Lt(this,"beat",0);Lt(this,"cursor",new zt);Lt(this,"speed",new zt);Lt(this,"time",0);Lt(this,"seen",-1);Lt(this,"resetTrail",!0);Lt(this,"phase",0)}get atHome(){return this.beat===0}clearTrail(){this.resetTrail=!0}replay(){this.time=0,this.seen=-1,this.resetTrail=!0,this.value=0,this.phase=0,this.beat=0,this.speed.set(0,0),this.cursor.set(0,0)}tick(t,e,n,r,s){e<.14?this.beat=0:e>=1.13?this.beat=2:e>=.25&&e<=1.02?this.beat=1:this.first&&(this.beat=e>=.25?1:0);const a=B(.42,1,e),o=B(1,1.14,e),c=.905+.095*a+.23*o,l=n||s?e:this.beat===0?0:this.beat===1?c:1.99;if(this.first||n||s)this.value=l;else{const h=l-this.value,u=B(1.26,1.46,this.value)*(1-B(1.62,1.78,this.value)),f=1-B(.94,1.22,this.value),m=h<0?1.43-.78*f:this.value>1.1?.61-.23*u:.635;this.value+=Math.sign(h)*Math.min(Math.abs(h)*(1-Math.exp(-t*13)),t*(m+Math.max(0,Math.abs(h)-.74)*(.94-.72*f)))}return this.first&&e>.1&&(this.time=8),this.first=!1,this.time+=t,(n||this.value>.27)&&(this.time=8),this.seen<0&&this.time>1.64&&r&&(this.seen=this.time),this.seen>0&&this.time<2.84&&(this.time=Math.min(2.84,this.time+t*.48)),this.value<.7?this.phase=0:this.phase+=t*(1-B(1.15,1.55,this.value)),this.time}pose(t,e,n,r,s,a){const o=this.time,c=this.value,l=Math.min(t,2.15),h=t<.93,u=1-B(5.12,6.88,o),f=B(.005,.315,c),m=B(.246,.75,c),g=B(.675,.965,c),_=B(1.16,1.54,c),p=B(1.53,1.78,c),[d,b,y]=$_(o,t),x=Math.sin(e*1.14),w=r?n:J_;this.speed.addScaledVector(Q_.copy(w).sub(this.cursor),Math.min(s,.05)*32),this.speed.multiplyScalar(Math.exp(-s*6.3)),this.cursor.addScaledVector(this.speed,Math.min(s,.05));const A=this.cursor.x*.21,P=this.cursor.y*.18;let L=an(.021*Math.sin(e*.67)+A,d,u),S=an(.05+.024*x+P,b,u),E=an(.142+.004*x,y,u)*Math.min(1,t*1.72);const C=this.phase*.37+.84,N=Math.sin(C),V=l*.357*Math.cos(C),Y=.049+(h?.233:.194)*Math.tanh(N*2.6);L=an(L,(-.39+.78*m)*l,f),S=an(S,.152-.154*Math.sin(m*4.9+.13)+.038*Math.cos(c*15),f),E=an(E,.047+.017*Math.sin(m*Math.PI),f),L=an(L,V,g),S=an(S,Y,g),E=an(E,(.033+.024*Math.abs(N))*Math.min(1,t*1.52),g),L=an(L,l*.086*(1-p),_),S=an(S,.177-.239*p,_),E=an(E,.084*(1-.48*p),_),a&&(L=0,S=.05);const Z=Math.max((1-B(2.23,2.98,o))*.99,B(3.34,4.4,o)*(1-B(4.86,6.75,o)),f*(1-g*.49)*(1-_));return{cx:L,cy:S,radius:E,flight:Z,orbit:C}}record(t,e,n,r){Math.hypot(t.x-pn[0].x,t.y-pn[0].y)>.38&&this.clearTrail();const s=r?0:B(.035,.2,this.value)*(1-B(.62,.85,this.value));for(let a=pn.length-1;a>=0;a--)if(!a||this.resetTrail||r)pn[a].set(t.x,t.y,e);else{const o=n*43,c=Math.max(0,a-o),l=Math.floor(c);if(pn[a].lerpVectors(pn[l],pn[l+1],c-l),s>0||pn[a].z>e*1.6){const h=e*(1.15-.95*B(0,22,a));pn[a].z=Math.min(pn[a].z,e*1.6,an(.2,h,s))}}this.resetTrail=!1}}const J_=new zt,Q_=new zt,Nr=i=>document.getElementById(i),fi=(i,t,e)=>i+(t-i)*e,ee=(i,t)=>({x:i,y:t}),bn=(i,t,e)=>ee(fi(i.x,t.x,e),fi(i.y,t.y,e)),Ci=()=>Math.min(innerHeight,innerWidth),ds=i=>ee((i.x-innerWidth*.5)/innerHeight,.5-i.y/innerHeight),li=()=>innerWidth<=760,Vr=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y),oc="av-constellation-v1",qn=[],Zh=[[.018,-.51],[.135,-.139],[.51,-.105],[.201,.103],[.339,.427],[-.016,.236],[-.315,.398],[-.208,.084],[-.498,-.121],[-.112,-.144],[.018,-.51]];for(let i=0;i<101;i++){const t=Math.min(9,Math.floor(i/10)),e=i/10-t,n=Zh[t],r=Zh[t+1];qn.push({x:fi(n[0],r[0],e)+Math.sin(e*Math.PI)*.012*Math.cos(i*.28),y:fi(n[1],r[1],e)+.013*Math.sin(Math.PI*e),t:i/100,lift:i===0})}function Ls(i,t){const e=i.length-1,n=i[e].t*t;let r=0;for(;r<e&&i[r+1].t<=n;)r++;const s=i[r],a=i[Math.min(r+1,e)],o=a.lift?s:bn(s,a,Math.max(0,(n-s.t)/Math.max(1e-5,a.t-s.t)));return{i:r,at:o}}function tv(i){const t=i.map(c=>c.x),e=i.map(c=>c.y),n=Math.min(...t),r=Math.min(...e),s=Math.max(...t)-n,a=Math.max(...e)-r,o=Math.max(s,a,.001);return i.map(c=>({x:(c.x-n-.5*s)/o,y:(c.y-r-.5*a)/o,t:c.t,lift:c.lift}))}function kn(i,t,e){return ee(t.x+i.x*e,t.y+i.y*e)}function gn(i,t,e,n=!1){const r=i.createRadialGradient(t.x,t.y,0,t.x,t.y,e);r.addColorStop(0,"#fffde8"),r.addColorStop(.08,n?"#bcfaff":"#ffdda6"),r.addColorStop(.24,n?"#73ccff80":"#ffb74891"),r.addColorStop(.51,n?"#2979db31":"#fd721627"),r.addColorStop(1,"#fb940000"),i.fillStyle=r,i.fillRect(t.x-e,t.y-e,2*e,2*e)}function xi(i,t,e,n){gn(i,t,e*3,n),i.fillStyle=n?"#d9f9ff":"#fff2cb",i.beginPath();for(let r=0;r<8;r++){const s=r*Math.PI/4,a=r%2?e*.14:e;i.lineTo(t.x+a*.83*Math.cos(s),t.y+a*1.26*Math.sin(s))}i.fill()}function Pi(i,t,e,n,r,s,a=!1,o=0,c=0,l=n){if(!t.length||e<=0)return n;const{i:h,at:u}=Ls(t,e),f=kn(u,n,r),m=i.globalAlpha,g=new Path2D,_=[];let p;const d=[];for(let b=0;b<=h;b++){const y=t[b],x=kn(y,n,r);y.lift||!p?g.moveTo(x.x,x.y):g.lineTo(x.x,x.y),(!p||y.lift||Vr(p,x)>Math.max(7,r*.093)||b===h)&&(_.push(x),p=x);const w=b&&!y.lift?Math.min(17,Math.ceil(Vr(x,kn(t[b-1],n,r))/4)):1;for(let A=0;A<w;A++)d.push(bn(x,kn(t[Math.max(0,b-1)],n,r),A/w))}g.lineTo(f.x,f.y),i.save(),i.globalCompositeOperation="lighter",i.lineCap="round",i.lineJoin="round",i.globalAlpha=m*(1-B(.01,.46,c))*(1-.84*o),i.shadowBlur=12,i.shadowColor=a?"#68ccff":"#ff974a",i.strokeStyle=a?"#5cbaff55":"#ffc87c55",i.lineWidth=4.5,i.stroke(g),i.strokeStyle=a?"#bdeaff":"#ffe1a1",i.lineWidth=1.27,i.stroke(g),i.shadowBlur=0,i.fillStyle=a?"#afeaff":"#ffdd99";for(let b=0;b<d.length;b++){const y=d[b],x=b*.61803%1,w=B(x*.39,.6+x*.4,c),A=bn(y,l,w),P=b*13.19+s*.87,L=2+7*x*x+Math.sin(s+P)*1.8+Math.sin(Math.PI*w)*r*.29;i.globalAlpha=m*(.37+.38*Math.sin(b*4+s*1.17)**2)*(1-.82*o)*(1-w),i.fillRect(A.x+Math.sin(P)*L,A.y+Math.cos(P)*L,1+x,1+x)}if(o>0)for(let b=0;b<_.length;b++)i.globalAlpha=m*o*(.85+.15*Math.sin(b+s)),xi(i,_[b],Math.min(1,.43+r/218)*(2.7+3.6*Math.cos(18*b)**6),a);return i.globalAlpha=m*(1-o)*(1-c),e<1&&xi(i,f,8,a),i.restore(),f}function za(i){const t=[.83,1.27,1.62,1.94,2.24,2.72];for(let e=0;e<5;e++)if(i<t[e+1]){const n=Math.max(0,(i-t[e])/(t[e+1]-t[e]));return(e+.32*n+.68*B(0,1,n))*.2}return 1}function ev(i,t,e,n,r,s){if(n>=3.88)return;i.save();const a=i.globalAlpha,o=za(n),c=B(2.72,3.8,n);i.globalCompositeOperation="lighter";const l=B(.17,.55,n)*(1-B(.78,1.56,n));if(l>0){const u=ee(s.x+e*(li()?.06:.39),s.y+e*(li()?.36:.13)),f=r.x-u.x,m=r.y-u.y;for(const g of[-1,1]){i.beginPath();for(let _=0;_<=74;_++){const p=_/74,d=bn(u,r,p),b=Math.sin(Math.PI*p)*(.16+g*.065*Math.sin(p*7-8*n));d.x-=m*b,d.y+=f*b,i.lineTo(d.x,d.y);const y=(p+3-1.6*n+g*.17)%1;i.globalAlpha=a*l*(.08+.68*y**6),_%2===0&&gn(i,d,e*(.027+.049*y**5),g<0)}i.globalAlpha=a*l*.55,i.strokeStyle=g<0?"#99e7ff":"#ffce87",i.lineWidth=.85,i.stroke()}}const h=B(.1,.68,n)*(1-B(.74,1.34,n));i.globalAlpha=a*h*.68,gn(i,r,e*.66,!0);for(let u=0;u<118&&h>0;u++){const f=u*.618034%1,m=(f+.95*n)%1,g=u*2.4+m*1.7,_=e*(1-m)**2*(.22+.94*(u*.37%1));i.globalAlpha=a*h*Math.sin(m*Math.PI)*.82,i.fillStyle=u%4?"#a9eaff":"#ffe6b4",i.fillRect(r.x+_*Math.cos(g),r.y+_*Math.sin(g),1.6,1.6)}for(let u=0;u<5;u++){const f=kn(qn[u*20],t,e),m=B(u*.2-.014,u*.2+.02,o),g=Math.exp(-18*Math.abs(o-u*.2));i.globalAlpha=a*m*B(.75,.85,n)*(1-B(3.13,3.77,n)),xi(i,f,e*(.028+.045*g+.064*Math.sin(Math.PI*c)),!0)}if(o>0&&o<1)for(let u=1;u<=38;u++){const f=u/38,m=kn(Ls(qn,Math.max(0,o-f*.122)).at,t,e);i.globalAlpha=a*(1-f)*.23,gn(i,m,e*(.124-.084*f),!0)}if(n>=2.72){const u=B(2.72,2.83,n)*(1-B(2.83,3.44,n));i.globalAlpha=a*u*.63,gn(i,t,e*1.12,!0),xi(i,t,e*.18*u,!0);const f=B(2.72,3.54,n);for(let m=0;m<320;m++){const g=m*2.4,_=m*.73129%1,p=e*(.08+f**.55*(.91+.32*_*_));i.globalAlpha=a*u*(.26+.73*_),i.fillStyle=m%5?"#b4eaff":"#ffe6b4",i.fillRect(t.x+p*Math.cos(g),t.y+p*Math.sin(g),1.6,1.6)}i.fillStyle="#abedff";for(let m=0;m<145;m++){const g=qn[m%5*20],_=m*.618%1,p=B(0,.52+.48*_,c),d=m*2.4,b=kn(g,t,e*(1+p*(.42+_))),y=e*p*.32;i.globalAlpha=a*(1-p)*(.32+.68*_),i.fillRect(b.x+y*Math.cos(d),b.y+y*Math.sin(d),1+_,1+_)}}i.restore()}function nv(){try{const i=JSON.parse(localStorage.getItem(oc)||"[]");if(Array.isArray(i)&&i.length>1&&i.length<=512&&i.every(t=>Number.isFinite(t.x)&&Number.isFinite(t.y)&&Math.abs(t.x)<=.51&&Math.abs(t.y)<=.51&&Number.isFinite(t.t)&&typeof t.lift=="boolean"))return i}catch{}return[]}function iv(i){if(i.length<18)return!1;const t=(a,o)=>Math.min(...i.filter(c=>c.x>=a&&c.x<=o).map(c=>c.y)),e=t(-.44,-.115),n=t(.115,.44),r=t(-.055,.055),s=i.reduce((a,o)=>a.y>o.y?a:o);return Math.abs(s.x)<.205&&s.y>.26&&Math.max(e,n)<-.18&&r>Math.max(e,n)+.065&&r<.08&&i.some(a=>a.x<-.27&&a.y>-.12)&&i.some(a=>a.x>.27&&a.y>-.12)}class rv{constructor(){Lt(this,"saved",nv());Lt(this,"record",[]);Lt(this,"raw",[]);Lt(this,"path",[]);Lt(this,"replay",Nr("remember"));Lt(this,"quote",Nr("recall"));Lt(this,"save",Nr("keep"));Lt(this,"t",0);Lt(this,"stage",0);Lt(this,"now",0);Lt(this,"share",-1);Lt(this,"offering",!1);Lt(this,"near",0);Lt(this,"approached",!1);Lt(this,"anchor",ee(0,0));Lt(this,"end",-1);Lt(this,"show",0);Lt(this,"mode",-1);Lt(this,"still",!1);Lt(this,"userProgress",0);Lt(this,"extent",0);Lt(this,"starPos",ee(0,0));Lt(this,"nib",ee(0,0));Lt(this,"receiver",ee(0,0));Lt(this,"message","");Lt(this,"origin",ee(0,0));Lt(this,"travel",0);Lt(this,"idle",0);Lt(this,"spark",0);Lt(this,"pool",0);Lt(this,"available",!1);Lt(this,"home",Nr("home"));Lt(this,"sparkTarget",Nr("sparkTarget"));Lt(this,"stroke",null);Lt(this,"raised",-1);Lt(this,"lastNote",-1);Lt(this,"speed",0);Lt(this,"lastMove",-1);Lt(this,"drawingOffset",0);Lt(this,"visible",!1);Lt(this,"lookBack",0);Lt(this,"tail",0);Lt(this,"play",!1);Lt(this,"weight",0);Lt(this,"arm",null);Lt(this,"aim",null);Lt(this,"joy",0);Lt(this,"heart",!1);this.replay.onclick=()=>this.begin(this.message),this.save.onclick=()=>{try{this.saved.length?(localStorage.removeItem(oc),this.saved=[]):this.record.length&&(localStorage.setItem(oc,JSON.stringify(this.record)),this.saved=this.record.slice()),this.updateSave()}catch{this.save.textContent="Storage unavailable"}},this.updateSave();const t=s=>Vr(ee(s.clientX,s.clientY),this.anchor)<Math.max(54,Ci()*.109),e=s=>s.target===this.home||s.target===this.sparkTarget;this.home.addEventListener("pointerdown",s=>{!e(s)||!s.isPrimary||s.button!==0||this.stroke!==null||document.hidden||(this.offering&&t(s)&&this.take(ee(s.clientX,s.clientY)),this.available&&(s.preventDefault(),this.stroke=s.pointerId,this.home.setPointerCapture(s.pointerId),document.documentElement.classList.add("drawing-light"),this.sample(s,!0)))}),addEventListener("pointermove",s=>{if(this.offering&&s.isPrimary&&(this.approached=e(s)&&t(s)&&s.buttons===0,this.approached||(this.near=0)),s.pointerId===this.stroke){if(!(s.buttons&1)||document.hidden||Math.abs(scrollY-this.drawingOffset)>4||s.clientX<0||s.clientX>=innerWidth||s.clientY<0||s.clientY>=innerHeight){this.collect();return}this.sample(s,!1)}}),addEventListener("pointerup",s=>{s.pointerId===this.stroke&&(s.clientX>=0&&s.clientX<innerWidth&&s.clientY>=0&&s.clientY<innerHeight&&this.sample(s,!1),this.lift())});const n=()=>{this.near=0,this.approached=!1,this.available&&this.collect()},r=s=>{s.pointerId===this.stroke&&n()};this.home.addEventListener("lostpointercapture",r),addEventListener("pointercancel",r),document.documentElement.addEventListener("pointerleave",r),addEventListener("blur",n),document.addEventListener("visibilitychange",()=>{document.hidden&&n()}),addEventListener("keydown",s=>{s.key==="Escape"&&n()})}take(t){this.drawingOffset=scrollY,this.origin=ee(t.x/innerHeight,t.y/innerHeight),this.share=this.now,this.available=!0,this.offering=!1,this.home.classList.add("ready-to-draw"),vs(2*t.x/innerWidth-1)}get trail(){return this.record.length?this.record:this.saved}get warmth(){return this.record.length?B(.6,1.59,this.now-this.end):this.familiar?.73:0}get heartBeat(){const t=this.now-this.end;return this.heart&&!this.still&&this.mode===0?B(1.27,2.15,t)*(1-B(3.21,4.38,t)):0}get doze(){return B(8,11,this.idle)}get familiar(){return this.saved.length>0}get giving(){return this.available}sample(t,e){const n=ee(t.clientX/innerHeight,t.clientY/innerHeight),r=this.raw.at(-1),s=r?Vr(n,r):0;if(!(!e&&s<.003)){if(this.raw.length>=512&&(this.raw=this.raw.filter((a,o,c)=>{var l;return a.lift||((l=c[o+1])==null?void 0:l.lift)||o%2===0||o===c.length-1}),this.raw.length>=512)){this.collect();return}if(e)this.speed=0;else{this.travel+=s;const a=Math.max(8,t.timeStamp-this.lastMove);this.speed=fi(this.speed,Math.min(1,s*640/a),.32),this.now-this.lastNote>.29&&(As(t.clientX/innerWidth,Math.round(this.speed*3),.023),this.lastNote=this.now)}this.lastMove=t.timeStamp,this.raw.push({...n,t:Math.max(this.now-this.share,((r==null?void 0:r.t)??0)+.001),lift:e})}}lift(){const t=this.stroke;t!==null&&(this.stroke=null,this.raised=this.now,document.documentElement.classList.remove("drawing-light"),this.home.hasPointerCapture(t)&&this.home.releasePointerCapture(t))}disarm(){this.lift(),this.available=!1,this.home.classList.remove("ready-to-draw")}updateSave(){this.save.hidden=!this.saved.length&&!this.record.length,this.save.textContent=this.saved.length?"Forget saved constellation":"Keep my constellation on this device"}collect(){if(this.disarm(),this.end=this.now,this.raw.length>=6&&this.travel>.137*Ci()/innerHeight){const t=this.raw[0].t;this.record=tv(this.raw).map(e=>({...e,t:e.t-t})),this.heart=iv(this.record),this.updateSave()}}reset(){this.disarm(),this.origin=this.nib=ee(0,0),this.speed=0,this.lastNote=-1,this.heart=!1,this.record=[],this.path=[],this.raw=[],this.stage=0,this.share=this.end=-1,this.available=this.offering=this.approached=!1,this.near=0,this.travel=0,this.raised=-1,this.idle=0,this.lookBack=0,this.updateSave()}begin(t){this.message=t,this.t=0,this.path=this.record.length?this.record:this.saved,this.replay.hidden=!this.path.length,this.quote.textContent=this.path.length?"Do you remember this?":t}get duration(){var t;return Math.min(4.8,Math.max(1.62,(((t=this.path.at(-1))==null?void 0:t.t)||0)*1.06))}step(t,e,n,r,s,a,o,c,l,h){this.now+=t,e!==this.mode&&e===Ye&&(this.show=0),(e!==0||!c||o)&&(this.idle=0),this.mode=e,this.still=n,this.arm=this.aim=null,this.weight=0,this.joy=0,this.play=!0,this.spark=0,e===Ye&&(this.show+=t);const u=innerWidth,f=innerHeight,m=li(),g=e===0&&s<.25;this.visible=g;const _=g&&l&&!n&&!o&&!document.hidden;if(_||(this.offering=this.approached=!1,this.near=0),this.available&&(!_||Math.abs(scrollY-this.drawingOffset)>4)&&this.collect(),!g&&this.end<0&&(this.origin=ee(this.nib.x/f,this.nib.y/f),this.end=this.now),_&&r>6.94&&this.end<0){const y=this.stage;this.stage+=t,y<.62&&this.stage>=.62&&As(.47,0,.044),y<2.72&&this.stage>=2.72&&As(.56,3,.056)}this.available&&(this.stroke===null&&this.raised>=0&&this.now-this.raised>2.25||!this.raw.length&&this.now-this.share>8)&&this.collect();const p=this.stage,d=this.end<0?0:this.now-this.end;if(this.pool=B(.14,1.76,d),this.tail=1-B(1.27,2.24,d),this.lookBack=this.saved.length?B(1.18,2.65,r)*(1-B(3.03,3.77,r)):0,this.sparkTarget.hidden=!(_&&p>=3.95&&this.end<0),this.sparkTarget.classList.toggle("prompt",!this.sparkTarget.hidden&&p>4.32&&!this.raw.length),g&&!n){const y=1-B(.01,.24,s),x=a.x!==4&&_&&Math.abs(a.y)<.405;if(this.weight=y*B(0,.85,p)*this.tail,this.lookBack>0&&(this.aim=ds(this.keepsake()),this.lookBack>.79&&(this.arm=this.aim)),this.weight>0){this.play=!1;const w=B(3.02,3.95,p);this.starPos=bn(ee(u*(m?.49:.567),f*(m?.522:.455)),ee(u*(m?.77:.716),f*(m?.35:.275)),w),this.extent=Math.min(Ci()*(m?.34:.27),f*.24)*(1-.74*w)*(1+.12*Math.sin(Math.PI*B(2.72,3.23,p)));const A=kn(Ls(qn,za(p)).at,this.starPos,this.extent),P=B(.24,.83,p),L=ee(u*(m?.47:.407),f*(m?.354:.49)),S=bn(L,A,P);S.y-=Math.sin(Math.PI*P)*this.extent*(m?.055:.35);const E=this.raw.at(-1),C=this.available&&E?ee(E.x*f,E.y*f):x?ee(u*.5+a.x*f,(.5-a.y)*f):E?ee(E.x*f,E.y*f):ee(u*.53,f*(m?.538:.49));this.anchor=ee(u*(m?.5:.55),f*(m?.49:.445)+Ci()*.011*Math.sin(2.08*p)),this.offering=p>=3.95&&this.share<0&&this.end<0&&_;const N=Math.max(54,Ci()*.109),V=x?1-B(N*.24,N*1.86,Vr(C,this.anchor)):0;this.offering&&(this.near=this.approached&&x&&Vr(C,this.anchor)<N?this.near+t:0,this.near>=.35?this.take(C):p>17&&(this.origin=ee(this.anchor.x/f,this.anchor.y/f),this.offering=!1,this.collect()));const Y=this.share>=0?1:V*(.24+.76*B(0,.36,this.near));if(this.nib=bn(S,bn(this.anchor,C,Y),w),this.nib.x+=Math.sin(Math.PI*w)*this.extent*.48,this.offering){const G=Math.sin(Math.PI*B(5.2,7.6,p))*(1-V);this.nib.x+=G*N*.43,this.nib.y-=G*N*.31}const Z=this.share<0?0:B(.08,.84,this.now-this.share);if(this.end>=0){const G=this.raw.at(-1)||this.origin;this.nib=bn(ee(G.x*f,G.y*f),this.receiver,this.pool)}this.aim=ds(this.nib),Z<.77&&this.end<0&&(this.arm=this.aim),this.offering&&x?this.aim=ds(bn(this.nib,C,.67)):this.end>=0&&d<1.4&&(this.arm=this.aim),this.spark=B(.12,.57,p)*(1-this.pool)*y*(this.offering?.79+.21*Math.sin(p*4.3):1),this.available&&this.stroke===null&&E&&(this.spark*=.35),this.joy=.78*Math.sin(Math.PI*B(2.72,3.84,p))+B(.62,1.54,d)*(1-B(1.54,2.65,d))}else if(this.end>=0&&_&&(!x||c)){if(this.idle+=t,this.idle>2.3&&this.idle<8.4&&this.heartBeat===0){const w=this.idle-2.3;this.nib=ee(u*.5+Ci()*.238*Math.sin(w*1.32),f*.46+Ci()*.186*Math.cos(w*2.64)),this.spark=.64*B(0,.49,w)*y*(1-B(5.2,6.1,w)),this.aim=ds(this.nib),Math.cos(w*1.32)>.14&&(this.arm=this.aim)}}else this.idle=0}if(e!==4)return;this.t+=t*h,this.userProgress=n?1:B(0,.3,this.t)*Math.max(0,Math.min(1,(this.t-2.14)/this.duration)),this.path.length&&this.userProgress===1&&this.quote.textContent!=="I do."&&(this.quote.textContent="I do.");const{tip:b}=this.recollection();!n&&this.t>.79&&this.t<(this.path.length?2.35+this.duration:2.08)&&(this.arm=ds(b),this.aim=this.arm)}keepsake(){return ee(innerWidth*(li()?.689:.742),innerHeight*.244)}pose(t,e,n){const r=li(),s=this.weight,a=Math.sin(Math.PI*B(.01,.83,this.stage)),o=Math.sin(Math.PI*B(2.72,3.68,this.stage)),c=za(this.stage)*Math.PI*2,l=.021*Math.sin(c)-.025*a-.035*o,h=.021*Math.cos(c)-.021-.028*a+.014*o,u=fi(t,innerWidth/innerHeight*(r?-.061:-.151)+l*(r?.45:1),s),f=fi(e,(r?.218:.058)+h*(r?.52:1),s);return this.receiver=ee(innerWidth*.5+u*innerHeight,(.5-f)*innerHeight),{cx:u,cy:f,r:fi(n,r?.067:.119,s)*(1+.108*this.joy)}}recollection(){const t=innerWidth,e=innerHeight,n=li(),r=Math.min(n?.69*t:.337*t,n?.192*e:.302*e),s=this.still?1:B(.82,2.02,this.t),a=B(1.93,2.43,this.t),o=ee(t*(n?.5:.727),e*(n?.293:.48)),c=bn(o,ee(t*(n?.18:.576),e*(n?.202:.328)),a),l=r*fi(.68,.353,a),h=this.path.length&&this.t>=2.14?kn(Ls(this.path,this.userProgress).at,o,r):kn(Ls(qn,s).at,c,l);return{span:r,f:s,org:c,r:l,tip:h,pos:o}}offset(){const t=this.still?1:B(.15,1.16,this.t);return{x:li()?0:.055*t,y:(li()?.075:.145)*t}}bridgeTrace(t,e,n,r,s){s>=1||Pi(t,this.trail.length?this.trail:qn,1,n,r,e,!1,0,s,n)}gift(t,e,n){if(n<.6)return;const r=ee(innerWidth*.5+e.x*innerHeight,(.5-e.y)*innerHeight),s=Nr("lastStar").getBoundingClientRect(),a=ee(s.x+s.width*.5,s.y+s.height*.5),o=B(1.94,2.22,n),c=B(2.13,3.55,n);t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=B(.64,1.21,n)*(1-c);const l=bn(r,a,o);if(xi(t,l,5+4*Math.sin(o*Math.PI),!1),gn(t,l,28+49*o*(1-c)),o>.52)for(let h=0;h<54;h++){const u=h*2.4+c*.69,f=c**.69*(16+49*(.831*h%1)),m=ee(l.x+f*Math.sin(u),l.y+f*Math.cos(u)-c*39);gn(t,m,2+4*(.237*h%1),h%4===1)}t.restore()}draw(t,e,n=1){const r=innerWidth,s=innerHeight;if(t.save(),t.globalAlpha=1,this.visible){if(this.saved.length&&(t.globalAlpha=.48+.46*this.lookBack,Pi(t,this.saved,1,this.keepsake(),Ci()*.132,e,!1,1)),this.weight>0&&(t.globalAlpha=this.weight,Pi(t,qn,za(this.stage),this.starPos,this.extent,e,!0,B(2.91,3.81,this.stage)*.83,this.pool,this.receiver),this.end<0&&ev(t,this.starPos,this.extent,this.stage,this.nib,this.receiver),this.pool<1&&Pi(t,this.raw,1,ee(0,0),s,e,!1,0,this.pool,this.receiver)),this.available&&this.raw.length){const a=this.raw.at(-1),o=this.now-this.share-a.t,c=this.speed*(1-B(.02,.23,o));t.save(),t.globalCompositeOperation="lighter";for(let l=this.raw.length-1;l>=Math.max(0,this.raw.length-96);l--){const h=this.raw[l],u=this.now-this.share-h.t;if(u>.82)break;const f=kn(h,ee(0,0),s);if(t.globalAlpha=.22*(1-u/.82),gn(t,f,8+(1-c)*10),h.lift)break}this.stroke!==null&&(t.globalAlpha=.53,gn(t,this.nib,33+29*(1-c))),t.restore()}if(this.spark>0){t.globalAlpha=this.spark,xi(t,this.nib,8+2*Math.sin(e*4),!1),gn(t,this.nib,45,!1);for(let a=0;a<12;a++){const o=e*1.33+a*2.4,c=6+21*(.5+.5*Math.sin(a*3.6+e*2));gn(t,ee(this.nib.x+c*Math.cos(o),this.nib.y+c*Math.sin(o)),3+a%5)}}}if(this.mode===4){t.globalAlpha=n;const{span:a,f:o,org:c,r:l,tip:h,pos:u}=this.recollection();if(Pi(t,qn,o,c,l,e,!0,B(2.04,2.51,this.t)),this.path.length){const f=this.still?1:B(this.duration+2.32,this.duration+3.45,this.t);t.globalAlpha=n,Pi(t,this.path,this.userProgress,u,a,e,!1,f)}this.arm&&gn(t,h,22)}if(this.mode===Ye){const a=this.still?12:this.show,o=this.record.length?this.record:this.saved,c=Math.min(s*.25,r*.34),l=li(),h=B(2.27,4.35,a);t.globalAlpha=n*h,Pi(t,qn,1,ee(r*(o.length?l?.78:.645:.5),s*(l?.245:.27)),c*.52,e,!0,1),o.length&&Pi(t,o,1,ee(r*(l?.243:.34),s*(l?.265:.305)),c,e,!1,1)}t.restore()}}const sv=Math.PI,lc=2*sv;function cc(i,t,e,n,r,s=1){const a=i.createRadialGradient(t,e,0,t,e,n);a.addColorStop(0,r),a.addColorStop(.24,r+"5a"),a.addColorStop(1,r+"00"),i.save(),i.globalAlpha*=s,i.fillStyle=a,i.fillRect(t-n,e-n,n*2,n*2),i.restore()}const hc=Array.from({length:630},(i,t)=>{const e=t*2.399963,n=(t+.5)/630,r=Math.sqrt(n);return{x:Math.cos(e)*r,y:Math.sin(e)*r,k:t*.1321%1,r}});function Yu(i,t,e,n,r,s=0,a=0,o=!1,c=0){i.save(),i.translate(t,e),i.rotate(.32*c),i.scale(1-.15*c,1-.21*c),cc(i,0,0,n*1.85,o?"#cf8034":"#367aaa",.49),i.fillStyle="#0315317a",i.beginPath();for(let l=0;l<=48;l++){const h=lc*l/48,u=n*(.86+.11*Math.cos(3*h+r)+.09*Math.cos(5*h+r*.83));i.lineTo(u*Math.cos(h),u*Math.sin(h))}i.fill(),i.globalCompositeOperation="lighter";for(const l of hc){const h=.16*Math.sin(r*1.46+4*l.y+2*l.x)+1,u=l.k>.74?(l.k-.74)*3.84:0,f=n*h*(l.x+.18*Math.sin(l.y*4+r))+u*s,m=n*h*(l.y+.13*Math.cos(l.x*5+r*.8))+u*a,g=.87+l.r*l.r*n*.036;i.fillStyle=l.r>.82?o?"#ffe4bb9a":"#c3ecffcd":o?"#fab7804d":"#7ccfff57",i.fillRect(f,m,g,g)}for(const l of[-1,1])cc(i,l*n*.19,0,n*.44,"#ffb05e",.68),i.fillStyle="#fff6d6",i.beginPath(),i.ellipse(l*n*.19-c*n*.12,c*n*.18,n*.044,n*.119,0,0,lc),i.fill();i.restore()}function av(i,t,e,n,r,s,a){const o=innerWidth,c=innerHeight;if(i.save(),i.globalCompositeOperation="lighter",i.globalAlpha=a,e<.96){const l=o/2+r.x*c,h=c*(.5-r.y);if(h>.54*c&&s<2){for(let u=0;u<117;u++){const f=hc[u*5],m=s*.42+.41;i.fillStyle="rgba(79,237,255,"+Math.max(0,(1-s*.67)*.65)+")",i.fillRect(l+f.x*m*147,h+f.y*m*56+Math.sin(u+t*3)*4,1.5,1.1)}cc(i,l,h,64,"#2ddff4",.57*Math.exp(-s*2.4))}}if(e<=.19){i.restore();return}i.globalAlpha=a*B(.19,.91,e);for(let l=0;l<156;l++){const h=hc[l*3],u=.3+h.k,f=(h.x*.59+.5)*o+Math.sin(t*.5+l)*u*12,m=(1-(h.y+1+t*u*.032+n*.31)%1)*c,g=.6+u*u*(l%8===0?5:1.44);i.lineWidth=.8,i.strokeStyle="#8bdfff43",i.beginPath(),i.arc(f,m,g,0,lc),i.stroke(),i.strokeStyle="#ccffff83",i.beginPath(),i.arc(f,m,g*.75,3.7,5.2),i.stroke()}i.restore()}const Mn=(i,t,e)=>i+(t-i)*e,ov=matchMedia("(max-aspect-ratio:1/1), (max-width:760px) and (orientation:portrait)"),Jh=matchMedia("(prefers-reduced-motion:reduce)");function lv(i,t){const e=document.querySelector("#vzn"),n=e.parentElement,r=e.querySelector(".city"),s=r.querySelector("video"),a=e.querySelector("#lightBridge"),o=a.querySelector("span"),c=document.querySelector("#vznFilm"),l=document.querySelector("#sound"),h=e.querySelector("#bridgeLine"),u=e.querySelector(".nextGame"),f=document.querySelector("#watchVzn"),m=16.74,g=19.06,_=30.08;let p="poster",d=!1,b=!1,y=0,x=0,w=0,A=null,P=null;const L={x:0,y:0},S={x:0,y:0,r:0},E=F=>F.target===e&&Math.hypot(F.clientX-S.x,F.clientY-S.y)<S.r;e.addEventListener("pointermove",F=>{e.style.cursor=E(F)?"pointer":""}),e.addEventListener("click",F=>{E(F)&&!C()&&p!=="complete"&&p!=="film"&&!a.hidden&&G()});const C=()=>p==="playing"||p==="casting",N=(F,at,ut)=>{e.style.cursor="",r.className="city "+F,o.textContent=at,a.setAttribute("aria-label",ut)};function V(){clearTimeout(y),A=P=null,s.pause(),p="complete",N("complete","Replay bridge","Replay bridge recording")}function Y(){p!=="poster"||s.error||(p="ready",s.preload="metadata",s.currentTime=m)}s.onloadedmetadata=()=>{p==="ready"&&Math.abs(s.currentTime-m)>.04&&(s.currentTime=m)},s.onseeked=()=>{p==="ready"&&Math.abs(s.currentTime-m)<.04&&(r.className="city bridge")},s.onplaying=()=>{p==="playing"&&(r.className="city running bridge")},s.ontimeupdate=()=>{if(p!=="playing"||s.seeking)return;if(s.currentTime>=_){V();return}const F=s.currentTime>26.3?"A separate playtest checked the crossing.":s.currentTime>22.4?"It placed 16 lights in the running game.":"I asked an AI agent to light the bridge.";F!==h.textContent&&(h.textContent=F)},s.onerror=()=>{c.open&&c.close(),V(),a.hidden=!0,document.querySelector("#indexFilm").disabled=!0,f.disabled=!0,f.textContent="Film unavailable"};function Z(){p==="casting"&&(p="playing",N("running bridge","Skip","Skip bridge recording"),h.textContent="I asked an AI agent to light the bridge.",s.currentTime=g,s.play().catch(()=>{p==="playing"&&V()}))}function G(){if(C()){V();return}p==="film"||s.error||(p="casting",x=performance.now(),w=0,N("casting bridge","Skip","Skip bridge recording"),s.currentTime=m,As(0,0,.08),Jh.matches?Z():y=window.setTimeout(Z,1100))}a.onpointerdown=F=>{!F.isPrimary||F.button!==0||C()||Jh.matches||(L.x=F.clientX,L.y=F.clientY,a.setPointerCapture(F.pointerId))},a.onpointermove=F=>{a.hasPointerCapture(F.pointerId)&&Math.hypot(F.clientX-L.x,F.clientY-L.y)>5&&(A={x:F.clientX,y:F.clientY})},a.onpointerup=F=>{a.hasPointerCapture(F.pointerId)&&(P=A,A=null)},a.onpointercancel=()=>{A=P=null},a.onclick=G,new IntersectionObserver(([F])=>{d=F.isIntersecting,n.classList.toggle("crossing",d),d&&!i&&Y(),!d&&C()&&V()},{threshold:0}).observe(r),i&&r.classList.add("loading"),document.addEventListener("keydown",F=>{if(F.key!=="Enter"||F.repeat||!d||a.hidden||F.target!==document.body||document.querySelector("dialog[open]"))return;const at=r.getBoundingClientRect();at.top<innerHeight*.5&&at.bottom>innerHeight*.33&&(F.preventDefault(),a.click())}),f.onclick=()=>{clearTimeout(y),p="film",r.className="city complete",c.querySelector("div").append(s),s.controls=!0,s.muted=l.dataset.muted==="true",s.currentTime=0,c.showModal(),ja(!0),s.play().catch(()=>{})},c.querySelectorAll("[data-cue]").forEach(F=>{F.onclick=()=>{s.currentTime=Number(F.dataset.cue),s.play().catch(()=>{})}}),c.onclose=()=>{c.open||(V(),s.controls=!1,s.muted=!0,r.append(s),ja(!1))},document.addEventListener("visibilitychange",()=>{document.hidden&&(C()?V():p==="film"&&s.pause())});function rt(F,at,ut,bt,qt){const Kt=innerWidth,Gt=innerHeight,Qt=Kt/Gt,W=ov.matches,et=e.getBoundingClientRect(),_t=r.getBoundingClientRect(),Pt=K=>({x:(K.x-Kt*.5)/Gt,y:.5-K.y/Gt});C()&&et.top<-.2*Gt&&V();const dt=p==="complete",Ft=B(.04,.53,-et.top/Gt),oe=1-B(.03,.5,et.top/Gt),R=p==="playing"?Math.max(0,s.currentTime-g):0,Yt=p==="casting"?B(0,1.1,(performance.now()-x)/1e3):p==="playing"?1:0,Dt=!C()&&!dt&&!a.hidden,wt=bt?0:B(.1,3.15,R),ft={x:Kt*.5,y:et.top+et.height*(W?.46:.54)},le=A||P||ft,yt={x:Mn(le.x,ft.x,Yt),y:Mn(le.y,ft.y,Yt)},It=Pt(yt),_e=ut?1-B(.04,.31,Math.hypot(at.x-It.x,at.y-It.y)):0,ce=bt?0:Math.sin(F*1.63)*.012,T=Dt?_e:0;let v=dt?W?.73:.745:Mn(W?.72:.655,.5,wt),H=dt?W?.274:.78:Mn(W?.325:.34,W?.44:.49,wt)-Math.sin(wt*Math.PI)*.079;v+=T*(W?-.035:-.026),H+=ce+T*.032,A&&(v+=Math.max(-.16,Math.min(.16,(A.x-ft.x)*.38/Kt)),H+=Math.max(-.1,Math.min(.1,(A.y-ft.y)*.38/Gt)));const tt=Math.min(W?.062:.106,Qt*.13)*(dt?.61:1)*(1+.06*T)*(1-.27*Yt)*(1-B(1.75,3.54,R)),$=Math.sin(Ft*Math.PI),st=Pt(qt),J=bt?0:B(W?.24:.105,.49,-et.top/Gt),ct=Mn(Qt*(Mn(Mn(.88,v,oe),W?.92:.75,Ft)-.5),st.x,J),St=Mn(Mn(Mn(.12,.5-H,oe),W?.03:-.13,Ft),st.y,J),nt=tt*(.35+.65*oe)*(1-.56*Ft)*(1-.93*J),pt=Dt||p==="casting"?oe*(1-Ft)*(1-B(.36,.97,Yt)):0,At=dt&&!W?u.getBoundingClientRect():null,vt=At?Pt({x:At.left-18,y:At.top+At.height*.5}):null,lt=vt?B(.1,.97,oe)*(1-B(0,.35,Ft)):0,Ot=lt?vt:pt>0?It:null,D=Ot||{x:dt?Qt*.32:0,y:dt?-.4:-.08};if(R>.38&&p==="playing"){b=!0;const K=[.38,1.06,1.81,2.62];w<K.length&&R>=K[w]&&(As(w%2?.26:-.26,[0,1,3,2][w],.057),w++)}function it(K,mt,I,z){if(S.x=Kt/2+mt.x*Gt,S.y=(.5-mt.y)*Gt,S.r=d&&Dt?I*Gt*1.3:0,!d)return;K.save();const Q=oe*(1-Ft);if(z&&I>0&&Yu(K,Kt/2+mt.x*Gt,(.5-mt.y)*Gt,I*Gt,F,0,0,b),K.globalCompositeOperation="lighter",vt&&At&&lt&&(K.globalAlpha=lt,xi(K,{x:At.left-18,y:At.top+At.height*.5},6,!1)),Dt||p==="casting"){K.globalAlpha=Q*(1-B(.76,1,Yt));const ht=Math.min(96,Math.min(Kt,Gt)*(W?.12:.09));bt||t.bridgeTrace(K,F,yt,ht,Yt),gn(K,yt,ht*(.69+T*.22)),xi(K,yt,(bt?8:9+1.6*Math.sin(F*3.6))+T*3,!1)}if(!bt&&C()&&R<1.1){const ht=Yt*.76+R*.61;for(const Rt of[-1,1])for(let Nt=0;Nt<60;Nt++){const ae=ht-Nt*.008;if(ae<=0||ae>=1.2)continue;const fe=B(0,1,ae),Ge=Math.sin(Math.PI*fe),Oe={x:Mn(ft.x,Kt*(.5+Rt*.38),fe),y:Mn(ft.y,_t.top+_t.height*.76,fe)-Ge*_t.height*.18};K.globalAlpha=Q*(1-Nt/60)*(1-B(.95,1.2,ae))*(1-B(.55,1,R)),Nt?(K.fillStyle="#ffd393",K.fillRect(Oe.x+Ge*Math.sin(Nt*5)*3,Oe.y+Ge*Math.cos(Nt*8)*6,2,2)):xi(K,Oe,9,!1)}}K.restore()}return{cx:ct,cy:St,size:nt,arm:Ot,reach:Math.max(pt,lt),gaze:D,paint:it,wind:bt?0:Math.max($*.78,Math.sin(wt*Math.PI)*.46),warm:dt||C()?1:T*.5}}return{dialog:c,pose:rt,get lit(){return b},reset(){b=!1,C()&&V(),p==="complete"&&!s.error&&(p="poster",N(i?"loading":"","Light the bridge","Light the bridge — play recorded demo"))}}}function cv(i){const t=new Vi(2,2,216,112),e=new He(t,new nn({uniforms:i,depthWrite:!1,depthTest:!1,transparent:!0,side:Tn,vertexShader:`
    uniform float time,aspect,dive,age,phase;
    uniform vec2 pointer;
    varying vec3 P,slope;
    varying float layer,flash;
    float level(vec2 p){
      float t=time*.42;
      return .044*sin(p.y*2.83+p.x*1.32+t*1.25)
        +.024*sin(p.y*5.6-p.x*1.88-t*2.)
        +.014*sin(6.5*p.y+4.3*p.x+t*2.6+.8*sin(p.x*2.4-.7*t))
        +.008*cos(p.y*14.-4.6*p.x-t*3.4);
    }
    void main(){
      float u=position.x*.55*aspect,v=(1.-position.y)*.5;
      float h=.012+.77*v*v,z=1./h;
      vec2 p=vec2(u*z,z);
      float y=level(p);
      vec2 q=vec2(u,-.045-h);
      float d=length((q-pointer)*vec2(1.,2.6));
      float ripple=exp(-abs(d-age*.33)*37.-age*2.3)*smoothstep(.06,.25,h);
      float impact=exp(-abs(length(vec2(q.x,(q.y+.112)*2.8))-.78*phase)*16.-max(phase,0.)*1.4);
      y+=.037*ripple+.034*impact;
      flash=ripple+.75*impact;
      layer=h;
      P=vec3(p.x,y,p.y);
      float e=.018;
      slope=vec3(level(p-vec2(e,0.))-level(p+vec2(e,0.)),2.*e,
                 level(p-vec2(0.,e))-level(p+vec2(0.,e)));
      gl_Position=vec4(2.*u/aspect,2.*(q.y+h*y+.73*dive),0.,1.);
    }`,fragmentShader:`
    uniform float time,dive,sea;
    varying vec3 P,slope;
    varying float layer,flash;
    void main(){
      vec3 N=normalize(slope);
      if(N.y<0.)N=-N;
      N.x+=.024*sin(P.z*24.+P.x*11.+time*.87);
      N.z+=.016*cos(18.*P.z-19.*P.x+time);
      vec3 V=normalize(vec3(0.,1.,0.)-P);
      vec3 R=reflect(-V,normalize(N));
      float shine=pow(max(0.,dot(R,normalize(vec3(.03,.125,1.)))),139.);
      float rim=smoothstep(.14,.43,R.y);
      vec3 sky=mix(vec3(.104,.31,.47),vec3(.01,.053,.092),rim);
      vec3 color=sky*(.68+.32*cos(4.8*P.x))+.92*shine*vec3(.71,.96,1.);
      color+=vec3(.05,.96,1.)*flash*(.64+N.z);
      float alpha=sea*(1.-smoothstep(.05,.48,dive))*smoothstep(.024,.096,layer)
        *(.14+.18*rim+.22*shine+.5*flash);
      gl_FragColor=vec4(color,min(.8,alpha));
    }`}));return e.material.forceSinglePass=!0,e.frustumCulled=!1,e.renderOrder=.44,e}function hv(i){const t=new Ue,e=[],n=[];for(let a=0;a<6;a++)for(let o=0;o<=142;o++){const c=e.length/3;e.push(o/142,-1,a,o/142,1,a),o&&n.push(c-2,c-1,c,c,c-1,c+1)}t.setAttribute("position",new Ve(e,3)),t.setIndex(n);const r=new nn({uniforms:i,depthTest:!1,depthWrite:!1,side:Tn,transparent:!0,blending:gi,vertexShader:`
   uniform float time,wind,aspect,journey;
   uniform vec3 track[48];
   varying vec3 flow;
   varying float intensity;
   vec3 pos(float s){
    float x=clamp(s*47.,0.,46.999);
    int i=int(x);
    return mix(track[i],track[i+1],fract(x));
   }
   void main(){
    float u=position.x,y=position.y,i=position.z;
    vec3 p=pos(u);
    vec2 dir=pos(u-.057).xy-pos(u+.057).xy;
    float stride=length(dir);
    vec2 tangent=normalize(dir+vec2(.00001));
    vec2 normal=vec2(-tangent.y,tangent.x);
    float f=time*1.17+u*(4.2+i*.23)+i*2.4;
    float size=(.68+.68*sin(3.14159*u))*(.98-.58*u)*1.39;
    float plate=.21+.12*cos(u*13.+i+time);
    float fold=sin(f)+.15*sin(u*9.+i-time*.4)+plate*y*cos(f+.31);
    vec2 point=p.xy+normal*fold*size*p.z;
    flow=vec3(u,y,i);
    intensity=smoothstep(.001,.042,stride)*wind*wind*
    smoothstep(0.,.133,u)*(1.-smoothstep(.24,1.,u));
    gl_Position=vec4(point*2./vec2(aspect,1.),0.,1.);
   }`,fragmentShader:`
   uniform float time;
   varying vec3 flow;
   varying float intensity;
   void main(){
    float x=flow.x,v=flow.y,i=flow.z;
    float ridges=pow(.5+.5*sin(18.*v+x*7.+time+i),8.);
    float fire=pow(.5+.5*sin(x*9.-time*1.27+i*1.5),6.);
    vec3 hue=mix(vec3(.19,.56,.94),vec3(1.,.61,.26),fire);
    float feather=(1.-v*v)*(.14+.084*ridges)+.41*pow(abs(v),17.);
    gl_FragColor=vec4(hue,intensity*feather);
   }`});r.forceSinglePass=!0;const s=new He(t,r);return s.frustumCulled=!1,s.renderOrder=.7,s}const uv=`
attribute vec4 letter;
uniform vec3 track[48];
vec3 sampleTrail(float f){
 float offset=clamp(f*47.,0.,46.999);
 int k=int(offset);
 return mix(track[k],track[k+1],fract(offset));
}
`,ju=`
float speed=wind;
float filament=smoothstep(.12,.365,z)*speed;
float lane=floor(y*9.),alongTrail=clamp((z-.245)/.755,0.,1.);
float angle=lane*2.4+alongTrail*(4.2+lane*.23)+t*1.17;
vec3 past=sampleTrail(alongTrail);
vec2 tangent=sampleTrail(alongTrail-.034).xy-sampleTrail(alongTrail+.034).xy;
float stride=length(tangent);
tangent=normalize(tangent+vec2(.00012,.00008));
vec2 normal=vec2(-tangent.y,tangent.x);
float span=(.68+.68*sin(3.14159*alongTrail))*(.98-.58*alongTrail);
float fold=(sin(angle)+(.17+.31*cos(angle))*sin(x*3.14159)+rare*n.y)*span*1.39;
vec2 ribbon=past.xy+past.z*(normal*fold+tangent*(x-.5)*.34);
ribbon+=past.z*vec2(sin(6.*alongTrail+t+lane),cos(8.*alongTrail-t+lane))*.14;
screen=mix(screen,ribbon,filament);
vec2 pivot=normalize(track[0].xy-track[5].xy+vec2(.00006));
vec2 headOffset=screen-center;
screen+=speed*(1.-filament)*(.34*dot(headOffset,pivot)*pivot-.26*dot(headOffset,vec2(-pivot.y,pivot.x))*vec2(-pivot.y,pivot.x));
tint+=vec3(.21,.42,.62)*speed*(.15+u*.85);
float gold=pow(max(0.,cos(angle-.3)),8.);
tint=mix(tint,(vec3(.36,.72,1.)+gold*vec3(1.4,.63,.15))*(.23+u*1.52),filament);
opacity=mix(opacity,(.72-.49*alongTrail)*(.34+.66*x),filament);
float dotSize=res.y*size*(.011+.019*u+.073*pow(v,47.))*(1.-.46*trail+.29*arm)*(1.+p.z*.16);
dotSize=mix(dotSize,res.y*past.z*(.008+.024*u+.065*pow(v,34.)),filament);
float distanceFade=arrival*(1.-smoothstep(.016,.085,size));
opacity*=1.-.48*distanceFade;
float soft=.46*distanceFade;
float title=0.;
float rest=smoothstep(.64,.84,journey)*(1.-smoothstep(1.57,1.73,journey));
tint+=rest*(vec3(.34,.43,.54)*(.38+u*.68)+vec3(.64,.24,.03)*edge);
dotSize*=1.+.34*rest;
opacity=mix(opacity,max(.56,opacity),rest);
if(journey>.012&&journey<2.03&&fract(x*19.)<.775){
 bool portrait=aspect<.93;
 vec2 xy=portrait?letter.zw:letter.xy;
 vec2 target=xy*(portrait?aspect*.861:min(aspect*.86,1.81));
 target.y+=portrait?.053:.041;
 // Lift the letters as the first drops separate from the baseline.
 target.y+=.052*smoothstep(1.,1.32,journey);
 target*=1.-.085*smoothstep(.90,1.08,journey);
 float column=xy.x+.5;
 float onset=.12+column*.39+.09*y;
 float dispersal=smoothstep(onset,onset+.213,journey);
 title=dispersal;
 float swirl=sin(dispersal*3.14159);
 float planeTurn=clamp(view.x,-.74,.74)*.14*(1.-swirl);
 float zDepth=(z-.5)*.016+swirl*(1.45*v-.37)+target.x*planeTurn+target.y*view.y*.11;
 zDepth+=pow(u,24.)*.17*rest;
 target.x*=cos(planeTurn);
 float mist=pow(u,16.);
 target+=vec2(sin(a*2.+t*.45),cos(y*13.-t*.57))*(mist*.037+.00014);
 vec2 world=target+swirl*vec2(.13*sin(7.*y+a+t*.24),.24*sin(6.283*z+xy.x*5.+t*.41));
 world+=swirl*vec2(.17*sin(column*5.+journey*6.),.095*cos(column*9.+journey*8.));
 float depth=max(.083,1.-zDepth);
 vec2 projection=(world+view*zDepth*.36)/depth;
 vec2 away=target-pointer;
 projection+=away*exp(-dot(away,away)*330.)*(.89+.49*u)*(1.-smoothstep(.16,.89,age));
 vec2 slip=target-center;
 float indent=exp(-dot(slip,slip)*220.)*(.26+.74*smoothstep(-.14,.5,cos(orbit)));
 projection+=slip*indent*(.62+.8*u)*(.86+.14*cos(orbit));
 float height=clamp((xy.y+.12)*4.,0.,1.);
 float rainStart=1.116+.184*height+.137*y+.051*sin(10.*xy.x+1.2);
 float rain=smoothstep(rainStart,rainStart+.292,journey);
 float land=smoothstep(rainStart+.263,rainStart+.45,journey);
 float melt=smoothstep(.01,.56,rain)*(1.-smoothstep(.57,1.,rain));
 float vein=floor((xy.x+.6)*93.);
 float k=rain*rain;
 projection.x+=melt*((vein+.5)/93.-.6-xy.x)*.81;
 k+=melt*.23*pow(abs(sin(vein*442.12)),4.)*(.24+z*.76);
 float surfaceY=-.084-.019*sin(18.*xy.x)-.114*v;
 projection.y=mix(projection.y,surfaceY,k)+.038*sin(land*3.14159)*u;
 projection.x+=sin(3.14159*rain)*(.012+.018*z)*sin(x*7.+time)+land*(u-.5)*.16;
 screen=mix(screen,projection,title);
 float band=.5+.5*sin(14.*xy.x-3.*xy.y+t*.59);
 float sun=exp(-abs(1.9*xy.x+.55*xy.y+.56*sin(t*.49))*4.);
 vec3 pearl=mix(vec3(.31,.61,.92),vec3(.89,.97,1.),.21+.79*band);
 pearl=mix(pearl,vec3(1.,.79,.51),sun);
 pearl*=.64+.57*y+.32*pow(z,7.)+.33*band;
 pearl+=vec3(1.,.77,.52)*smoothstep(.64,.95,indent)*1.24;
 float sparkle=pow(max(0.,sin(41.*v+t*1.62)),31.);
 pearl+=vec3(.44,.57,.64)*sparkle;
 pearl=mix(pearl,vec3(.61,.79,.98)*(.61+u)+sun*vec3(.72,.41,.24),rain);
 tint=mix(tint,pearl+vec3(.23,.52,.71)*melt*pow(u,6.),title);
 soft=title;
 opacity=mix(opacity,(1.-land)*(.96-.84*mist)*(.71+.29*y)*(1.-.95*indent),title);
 float px=(portrait?.0028:.00259)*min(1.32,aspect)*res.y;
 float nearBlur=max(0.,1./depth-1.4);
 dotSize=mix(dotSize,max(1.32,px*(.53+.79*z+sparkle*.32+mist*1.32))*(1.+nearBlur*1.64),title);
 opacity*=1./(1.+nearBlur*1.8);
}
gl_Position=vec4(screen*2./vec2(aspect,1.),0.,1.);
if(journey<2.03){
 if(title<.001&&journey>.72&&journey<1.5&&cos(orbit)<0.){
  opacity*=.65+.35*smoothstep(.08,.21,abs(screen.y-.04));
 }
}
// A paused head leaves many coincident history samples. Fade the stationary
// end of a moving ribbon before it piles up into a second silhouette.
float pile=smoothstep(.04,.18,alongTrail)*(1.-smoothstep(.0008,.018,stride));
float launch=1.-smoothstep(.26,.65,journey);
pile=max(pile,launch*smoothstep(.07,.34,alongTrail));
opacity*=1.-pile*smoothstep(.31,.82,filament)*(1.-title)*smoothstep(.02,.11,journey);
feather=soft;
gl_PointSize=clamp(dotSize,1.,36.);
`,Zo=[["The Quire","Document workspace","I proposed a shared viewer and worked on its interface, PDF support and releases. The team brought documents, drawing and video calls into one workspace.","Move to fan the pages. Tap to turn a layer.","https://thequire.app/","The Quire"],["Fake Interior Pro v2","Window parallax","An Unreal Engine shader that gives a flat window the illusion of depth. This room is a browser study of the same effect.","Move across the glass. Tap to switch the lamp.","https://www.fab.com/sellers/ArkForge","ArkForge on Fab"],["EchoPath","Replay mechanic","In Unreal Engine, players can record their actions and solve a puzzle alongside a past version of themselves. Try it here with a trail of light.","Visit blue first, then meet your echo at gold.","https://www.fab.com/sellers/ArkForge","ArkForge on Fab"]],fv=2*Math.PI,Aa=(i,t,e)=>i+(t-i)*(1-Math.exp(-e*6));function dv(i,t,e,n=1){const r=new rp(new Ue().setFromPoints(t),new Du({color:e,transparent:!0,opacity:n}));return i.add(r),r}function Se(i,t,e,n,r,s,a,o,c=!1){const l=c?new ar({color:o}):new Fu({color:o,roughness:.68}),h=new He(new Qr(r,s,a),l);return h.position.set(t,e,n),i.add(h),h}function pv(){const i=document.createElement("canvas");i.width=i.height=96;const t=i.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);return e.addColorStop(0,"white"),e.addColorStop(.16,"#fff9"),e.addColorStop(.43,"#fff3"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,96,96),new Iu(i)}function mv(i){return Array.from({length:5},(t,e)=>{const n=document.createElement("canvas");n.width=480,n.height=600;const r=n.getContext("2d"),s=r.createLinearGradient(0,0,480,600);s.addColorStop(0,"#709ed7ed"),s.addColorStop(.36,"#234777bc"),s.addColorStop(1,"#08162b9c"),r.fillStyle=s,r.fillRect(0,0,480,600),r.strokeStyle="#b8edff",r.lineWidth=5,r.strokeRect(2,2,476,596),r.fillStyle="#f4faff",r.font="21px monospace",r.fillText("0"+(e+1)+"    /    THE QUIRE",42,64),r.font="italic 66px Georgia",r.fillText(["Notes","Images","Markup","Studies","Layers"][e],40,148),r.lineWidth=1.7;for(let c=0;c<27;c++){r.beginPath();for(let l=0;l<400;l++){const h=l/400;r.lineTo(40+l,283+c*3.6+Math.sin(h*8+c*.048+e)*Math.sin(h*Math.PI)*106)}r.stroke()}r.fillStyle="#ddf3ffbf";for(let c=0;c<6;c++)r.fillRect(42,463+c*17,c===5?175:391,3);const a=new Iu(n);a.colorSpace=mn;const o=new He(new Vi(1.27,1.59),new ar({map:a,side:Tn,transparent:!0,depthWrite:!1}));return o.renderOrder=e,i.add(o),o})}function gv(i,t,e,n){const r=new mi;i.add(r),r.add(e);const s=[5401480,5996927,8943483][n];for(const h of[-.84,.84])Se(r,h,0,-.76,.08,2.06,1.68,2701645);for(const h of[-1,1])Se(r,0,h,-.76,1.68,.08,1.66,3746859);Se(r,0,0,-1.58,1.65,2,.04,[2835280,2180153,4534600][n]);for(let h=0;h<12;h++)Se(r,-.75+.137*h,-.959,-.77,.131,.009,1.55,h%3===0?5518374:4205355);if(n===1){for(let h=0;h<4;h++){const u=-.68+h*.213,f=.44+.36*Math.sin(h*32)**2;Se(r,u,-.135,-1.19,.16,.14,.17,9589042),Se(r,u,-.07+f*.5,-1.2,.012,f,.012,6792568);for(let m=0;m<6;m++){const g=Se(r,u+.048*(m%2?1:-1),-.05+f*(.24+m*.13),-1.19,.123,.056,.086,m%2?7777381:3373139);g.rotation.z=m%2?.45:-.48}}Se(r,-.37,-.224,-1.16,.91,.058,.5,9860436)}else if(n===2){Se(r,-.29,.35,-1.48,.87,.76,.075,9197379),Se(r,-.29,.35,-1.43,.8,.69,.033,1057601,!0);for(let f=0;f<36;f++)Se(r,-.29+.34*Math.cos(f*75),.35+.3*Math.sin(f*48),-1.4,.011,.012,.01,15914900,!0);const h=new He(new so(.142,32,24),new ar({color:13953023}));h.position.set(-.33,.374,-1.397),r.add(h);const u=h.clone();u.material=new ar({color:1057601}),u.position.set(-.273,.41,-1.35),r.add(u)}else for(let h=0;h<3;h++){Se(r,-.43,.076+h*.29,-1.44,.67,.024,.22,6571822);for(let u=0;u<8;u++){const f=.1+.12*(Math.sin(u*612+h*365)+1)/2;Se(r,-.719+u*.064,.09+h*.29+f*.5,-1.4,.055,f,.12,[9062706,3097669,8607299,9664600][(u+h)%4])}}Se(r,.18,-.25,-1.08,1.2,.058,.59,9129249);for(const h of[-.32,.68])Se(r,h,-.6,-.93,.047,.73,.047,3350040);Se(r,.05,-.197,-.98,.31,.042,.24,9799801),Se(r,-.04,-.53,-.55,.47,.058,.4,8012324);for(const h of[-.22,.14])for(const u of[-.7,-.4])Se(r,h,-.73,u,.03,.47,.03,5322013);Se(r,-.04,-.335,-.359,.454,.34,.033,4728344),Se(r,.425,.535,-.9,.009,.91,.009,1183500);const a=new He(new Oc(.074,.18,.152,32),new Fu({color:10246437}));a.position.set(.425,.12,-.9),r.add(a);const o=new cp([16756313,11730862,15108018][n],2.2,3);o.position.set(.425,.018,-.91),r.add(o);const c=new Oa(new Ps({map:t,color:[16757337,12844993,16755919][n],transparent:!0,depthWrite:!1,blending:gi}));c.position.set(.425,.02,-.72),c.scale.setScalar(.85),r.add(c);for(const h of[-.823,.823,0])Se(r,h,0,.065,h===0?.021:.052,2.04,.065,s);for(const h of[-1,1,.46])Se(r,0,h,.074,1.7,h===.46?.018:.056,.08,s);const l=Se(r,0,.99,.117,1.65,.013,.006,12050431,!0);return(h,u,f,m)=>{r.rotation.y=.43*h+.18*Math.sin(m*.46),r.rotation.x=.31*u+.055,o.intensity=f?1.15+.037*Math.sin(m*2):.002,c.visible=f,l.visible=f,e.position.set((n===1?.23:-.459)+.097*h,(n===2?-.45:-.041)+.05*Math.sin(1.76*m)+(f?-.052:.026),n===2?-.28:-.818),e.scale.setScalar(f?.8:1.08),e.rotation.y=.48*h+.09*Math.sin(m),e.rotation.x=.19*u,e.children[0].rotation.y=m*.74}}function _v(){const i=new Float32Array(31500);for(let r=0;r<i.length;r+=3)i[r]=r*.618033989%1,i[r+1]=(r+77)*.69155843%1,i[r+2]=r*1.1278299%1;const t=new Ue;t.setAttribute("position",new en(i,3));const e={time:{value:0},portrait:{value:0},ratio:{value:1},fade:{value:1},shift:{value:0},focus:{value:-2}},n=new Vs(t,new nn({uniforms:e,transparent:!0,blending:gi,depthTest:!1,depthWrite:!1,vertexShader:`
   uniform float time,portrait,ratio,fade,shift,focus;
   varying vec3 light;
   void main(){
    float v=position.y,w=position.z;
    float u=fract(position.x+time*(.019+.023*floor(3.*v)/3.));
    float x=(u-.5)*1.23;
    float k=x*10.37;
    float b=sin(k+.28*sin(time*.39));
    float z=sin(k*2.+time*.43+v*6.283);
    float width=.018+.086*pow(abs(cos(k)),4.);
    float filament=sin(k*1.4+floor(v*7.)*4.72+time*.42);
    float drift=width*(filament*.58+(w-.5)*.55+.16*z)+shift*.16*z;
    float curve=b*(.105+.008*sin(time*.64))+drift;
    vec2 screen=mix(vec2(x,.067+curve),vec2(-.258-curve*.76,-x*.819-.023),portrait);
    float lamp=exp(-abs(x-focus)*11.);
    float lightwave=pow(.5+.5*cos(k-time*1.12),4.);
    vec3 hue=mix(vec3(.265,.622,1.),vec3(1.,.59,.235),.8*exp(-abs(x)*8.)+.21*lightwave);
    light=hue*fade*(.15+.53*lightwave+.43*lamp)*(.29+.88*w*w)*smoothstep(.0,.13,min(u,1.-u));
    gl_PointSize=ratio*mix(1.35,5.5,pow(w,9.));
    gl_Position=vec4(2.*screen,.78,1.);
   }`,fragmentShader:`varying vec3 light;
   void main(){vec2 d=gl_PointCoord*2.-1.;gl_FragColor=vec4(light,exp(-3.3*dot(d,d)));}`}));return n.frustumCulled=!1,n.renderOrder=-5,{stream:n,uniforms:e}}function vv(i,t){i.innerHTML=`<canvas aria-hidden="true"></canvas>
 <small class="studio">05 &nbsp; / &nbsp; Workshop</small>
 <div class="exhibits">${Zo.map(([I,z],Q)=>`<button class="afg-btn" aria-expanded="false"><span>${I}</span><small>${z} &nbsp; ↗</small></button>`).join("")}</div>
 <div class="afg-details" data-open="false" hidden>
 <div class="painting" tabindex="0" role="application" aria-label="Interactive study. Use the arrows and Space."></div>
 <div class="legend"><small></small><h3></h3><p></p><a class="line" target="_blank" rel="noopener"></a></div>
 <button class="collapse">× &nbsp; Close</button><div class="keys"><button aria-label="Previous study">←</button><span></span><button aria-label="Next study">→</button></div>
 </div>`;const e=I=>i.querySelector(I),n=e("canvas"),r=e(".afg-details"),s=e(".exhibits"),a=e(".painting"),o=Array.from(i.querySelectorAll(".afg-btn")),c=matchMedia("(prefers-reduced-motion:reduce)");let l=-1,h=0,u=-1,f=0,m=0,g=0,_=0,p=0,d=!0,b=!1,y=!1,x=[],w=0,A=!1,P=!1,L=!1,S="draw";const E=new U(-.71,.28,0),C=new U(.71,-.28,0),N=e(".keys span");function V(I){N.textContent!==I&&(N.textContent=I)}function Y(){L=!1,S="draw",y=!1,x=[],A=!0,at=F,w=0,P=!1,V("Carry the light through blue, then release.")}const Z=document.createElement("button");Z.className="retry",Z.textContent="Reset ↻";const G=document.createElement("button");G.className="line preview",G.textContent="View workspace +",G.onclick=()=>document.querySelector("#desk").showModal(),e(".legend").append(G),r.append(Z),Z.onclick=()=>{Y(),a.focus({preventScroll:!0})};const rt=Array.from({length:181},(I,z)=>{const Q=fv*z/180;return new U(1.09*Math.cos(Q),.58*Math.sin(2*Q),.24*Math.sin(Q))});let F=rt,at=F,ut=[];const bt=new Set;function qt(){const I=t();if(bt.clear(),ut=[],F=rt,I.length<2)return;const z=I.at(-1).t||1;F=I.map((Q,ht)=>(ht&&Q.lift&&bt.add(ht),ut.push(Q.t/z),new U(1.83*Q.x,-1.83*Q.y,0)))}let Kt=0;const Gt=document.createElement("button");Gt.className="line rooms",e(".legend").append(Gt);const Qt=()=>{Gt.textContent=["01  Study","02  Greenhouse","03  Night sky"][Kt]+"  →"};Qt(),Gt.onclick=()=>{Kt=(Kt+1)%3,Qt(),d=!0};function W(I){const z=l;if(u=-1,x=[],A=!0,Gt.hidden=I!==1,G.hidden=I!==0,Z.hidden=I!==2||!R,l=I,r.hidden=I<0,r.dataset.open=String(I>=0),s.hidden=I>=0,o.forEach((Rt,Nt)=>Rt.setAttribute("aria-expanded",String(I===Nt))),f=m=0,y=!1,I<0){z>=0&&o[z].focus({preventScroll:!0});return}const Q=Zo[I];e(".legend small").textContent=Q[1],e(".legend h3").textContent=Q[0],e(".legend p").textContent=Q[2];const ht=e(".legend a");ht.href=Q[4],ht.textContent=Q[5]+" ↗",e(".keys span").textContent=R?Q[3]:"WebGL 2 required",I===2&&R&&(qt(),Y(),F!==rt&&V("Your first light. Drag through blue to leave a new echo.")),a.focus({preventScroll:!0}),z>=0&&(h=.34)}o.forEach((I,z)=>{I.onclick=()=>W(z),I.onpointerenter=()=>u=z,I.onpointerleave=()=>u=-1,I.onfocus=()=>{I.matches(":focus-visible")&&(u=z)},I.onblur=()=>u=-1}),e(".collapse").onclick=I=>{W(-1),I.detail>0&&o.forEach(z=>z.blur())},e(".keys button:first-child").onclick=()=>W((l+2)%3),e(".keys button:last-child").onclick=()=>W((l+1)%3),i.addEventListener("keydown",I=>{I.key==="Escape"&&l>=0&&W(-1)});function et(){l===0&&(p++,It.forEach((I,z)=>I.renderOrder=(z+p)%5)),l===1&&(d=!d)}function _t(){const I=dt.clone();(!x.length||x.at(-1).distanceTo(I)>.02)&&x.push(I),x.length>400&&x.shift()}function Pt(){x.length>2&&(at=x.slice(),w=0,P=!0,at.some(I=>I.distanceTo(E)<.28)?(S="follow",V("Stay on gold while your echo returns to blue.")):V("Pass through blue before letting go.")),A=!0,y=!1,x=[]}const dt=new U,Ft=new dp;function oe(){if(l!==2)return;const I=a.getBoundingClientRect(),z=n.getBoundingClientRect(),Q=(I.x+(f+1)*I.width/2-z.x)/z.width*2-1,ht=1-(I.y+(m+1)*I.height/2-z.y)/z.height*2;Ft.setFromCamera(new zt(Q,ht),wt),Ft.ray.intersectPlane(new Ui(new U(0,0,1),0),dt),ft[2].worldToLocal(dt),dt.clamp(new U(-1.34,-1.04,0),new U(1.34,1.04,0))}i.onpointermove=I=>{const z=(l>=0?a:i).getBoundingClientRect();f=Wn.clamp((I.clientX-z.left)*2/z.width-1,-1,1),m=Wn.clamp((I.clientY-z.top)*2/z.height-1,-1,1),l===2&&R&&(L=!1,oe()),y&&_t()},a.onpointerdown=I=>{R&&(!I.isPrimary||I.button!==0||(I.preventDefault(),a.setPointerCapture(I.pointerId),et(),l===2&&(y=S==="draw",x=[],i.onpointermove(I),y&&_t())))},a.onpointerup=Pt,a.onpointercancel=Pt,a.onlostpointercapture=()=>{y&&Pt()},addEventListener("blur",()=>{y&&Pt()}),a.onkeydown=I=>{R&&((I.key===" "||I.key==="Enter")&&(I.preventDefault(),et(),l===2&&Pt()),I.key.startsWith("Arrow")&&(I.preventDefault(),f=Wn.clamp(f+(I.key==="ArrowRight"?.18:I.key==="ArrowLeft"?-.18:0),-1,1),m=Wn.clamp(m+(I.key==="ArrowDown"?.18:I.key==="ArrowUp"?-.18:0),-1,1),l===2&&(L=!0,oe(),S==="draw"&&(y=!0,_t()))))};const R=n.getContext("webgl2",{alpha:!0,antialias:!0});if(!R){i.classList.add("static-lab");return}const Yt=new Wu({canvas:n,context:R,alpha:!0,antialias:!0}),Dt=new ro,wt=new on(34,1,.1,64);wt.position.z=8;const ft=Zo.map(()=>{const I=new mi;return Dt.add(I),I}),le=new U,yt=pv(),It=mv(ft[0]);Dt.add(new op(12703999,7361875,1.42));const _e=new up(10473215,1.12);_e.position.set(-3,4,1),Dt.add(_e);const ce=[E,C].map((I,z)=>{const Q=new mi;ft[2].add(Q),Q.position.copy(I);const ht=z?16757836:6936319,Rt=new Oa(new Ps({map:yt,color:ht,transparent:!0,blending:gi,depthWrite:!1}));Rt.scale.setScalar(.68),Q.add(Rt);for(let Nt=0;Nt<4;Nt++){const ae=Se(Q,0,0,0,.012,Nt%2?.23:.392,.012,ht,!0);ae.rotation.z=Nt*Math.PI/4}return Q}),T=dv(ft[2],at,9551598,.76),v=Array.from({length:3},(I,z)=>{const Q=new mi;ft[2].add(Q);const ht=new Float32Array(1600*3);for(let ae=0;ae<1600;ae++){const fe=ae*2.399,Ge=ae/800-1,Oe=Math.sqrt(1-Ge*Ge)*(.145+.031*Math.cos(ae*.324));ht.set([Oe*Math.cos(fe),Ge*.151,Oe*Math.sin(fe)],ae*3)}const Rt=new Ue;Rt.setAttribute("position",new en(ht,3));const Nt=new Vs(Rt,new ic({size:.021,color:z===0?10342399:15049574,transparent:!0,opacity:.85-z*.19,map:yt,blending:gi,depthWrite:!1}));Q.add(Nt);for(const ae of[-1,1]){const fe=new He(new so(.013),new ar({color:16774341}));fe.position.set(ae*.041,.01,.177),fe.scale.y=2.45,Q.add(fe)}return Q}),H=new Oa(new Ps({map:yt,color:16774341,transparent:!0,depthTest:!1}));H.scale.setScalar(.11),ft[2].add(H);const j=v[0].clone(),tt=j.children[0];tt.material=tt.material.clone(),tt.material.opacity=.38,tt.material.color.set(6722751);for(const I of j.children.slice(1))I.scale.multiplyScalar(1.27);const $=[0,1,2].map(I=>{const z=new mi;return ft[1].add(z),{g:z,frame:gv(z,yt,I===0?j:j.clone(),I)}}),st=new Ue,J=[];for(let I=0;I<1600;I++){const z=I*2.399,Q=I*.19832%1,ht=.95+.67*Q;J.push(ht*Math.cos(z),ht*Math.sin(z)*.85,Math.sin(I*634)*.62)}st.setAttribute("position",new Ve(J,3));const ct=ft.map((I,z)=>{const Q=new Vs(st,new ic({size:.029,map:yt,transparent:!0,depthWrite:!1,color:z===1?16767891:8965375,opacity:.35}));return I.add(Q),Q}),{stream:St,uniforms:nt}=_v();Dt.add(St);const pt=ft.map((I,z)=>{const Q=[4099029,15440720,7969018][z],ht=new Oa(new Ps({map:yt,color:Q,transparent:!0,blending:gi,depthWrite:!1}));return ht.scale.setScalar(5.8),ht.position.z=-.91,ht.renderOrder=-4,I.add(ht),ht});let At=0,vt=0,lt=0,Ot=0,D=0,it=0,K=0;function mt(I){if(!b||(K=requestAnimationFrame(mt),I-At<6))return;const z=Math.min(.085,(I-At)*.001);At=I;const Q=c.matches,ht=innerWidth<=760;Q||(vt+=z);const Rt=document.body.classList.contains("economy")?1:1.6;(lt!==i.clientWidth||Ot!==i.clientHeight||it!==Rt)&&(it=Rt,lt=i.clientWidth,Ot=i.clientHeight,Yt.setPixelRatio(Math.min(it,devicePixelRatio)),Yt.setSize(lt,Ot,!1),wt.aspect=lt/Ot,wt.updateProjectionMatrix());const Nt=Q?1:1-Math.exp(-z*7);h+=(+(l>=0)-h)*Nt,g+=(f-g)*Nt,_+=(m-_)*Nt;const ae=16*Math.tan(17*Math.PI/180),fe=ae*lt/Ot,Ge=Math.min(fe*(ht?.129:.099),ae*(ht?.083:.145)),Oe=Math.min(fe*(ht?.32:.196),ae*(ht?.173:.248)),Rn=Q?0:Wn.clamp(i.getBoundingClientRect().top/Ot,-1,1)*(1-h),cn=Q||l===2?0:1-h;nt.time.value=vt,nt.portrait.value=+ht,nt.ratio.value=Yt.getPixelRatio(),nt.fade.value=1-h,nt.shift.value=Rn,nt.focus.value=(u<0?-5:u-1)*.303,St.visible=h<.995,ft.forEach(($t,Zt)=>{const gt=l===Zt,Xt=gt?h:0,Me=ht?-.258*fe:(Zt-1)*.303*fe,De=ht?(.225-.248*Zt)*ae:.067*ae,cr=gt?Ge+(Oe-Ge)*Xt:Ge*(1-h)*(u===Zt?1.04:1);$t.scale.setScalar(Aa($t.scale.x,Math.max(1e-4,cr),Q?4:z)),$t.position.x=Me+(fe*(ht?0:.207)-Me)*Xt,$t.position.y=De+((ht?.202:.027)*ae-De)*Xt+Math.sin(vt*.94+Zt)*.032;const hr=l<0&&u===Zt,ur=Rn*(1.12+.7*Math.cos(Zt*2.2));$t.position.z=Aa($t.position.z,cn*(hr?.41:0)-ur,Q?4:z),l===2&&($t.position.z=0),$t.rotation.y=cn*(g*.119+.04*Math.sin(.76*vt+Zt*1.4))+ur*.61,$t.rotation.x=cn*_*.095-ur*.16,$t.rotation.z=ur*.108,pt[Zt].material.opacity=Aa(pt[Zt].material.opacity,hr?.52:l<0?.28:.15,Q?4:z),$t.visible=$t.scale.x>.009,ct[Zt].rotation.set(.36,Math.sin(.24*vt+Zt)*.32,.08*vt)}),D=l!==0?0:Q?2:Math.min(2,D+z),It.forEach(($t,Zt)=>{const gt=(Zt+p)%5-2,Xt=l===0?1-Wn.smoothstep(D,.15+Zt*.098,1.01+Zt*.107):0;$t.rotation.x=-.91-_*.29+.48*Xt,$t.rotation.z=.37+g*.47+.04*gt+Xt*(Zt-2)*.59;const Me=l<0&&u===0&&!Q?.128:0;$t.position.lerp(le.set(gt*(.067+g*.07+Me)+Xt*1.42*Math.cos(Zt*2.4),gt*(.263+.068*_)+Xt*1.16*Math.sin(Zt*2.4),gt*.064-.31*Xt),Nt),$t.rotation.y=Aa($t.rotation.y,p*Math.PI*2+(Zt-2)*.033,Q?4:z)}),$.forEach(({g:$t,frame:Zt},gt)=>{$t.visible=Kt===gt,$t.visible&&Zt(g,_,d,vt)}),w+=z*(Q&&!P?0:.237),Q&&w>=1&&(w=0,P=S==="follow");const $e=x.length>1?x:at;if(x.length>1||A||!T.geometry.index){const $t=[];for(let Zt=1;Zt<$e.length;Zt++)($e!==F||!bt.has(Zt))&&$t.push(Zt-1,Zt);T.geometry.dispose(),T.geometry=new Ue().setFromPoints($e),T.geometry.setIndex($t),A=!1}T.visible=!y||x.length>1,H.visible=l===2&&L&&S!=="solved",H.visible&&H.position.copy(dt),v.forEach(($t,Zt)=>{if($t.visible=!y,y)return;const gt=(w+1-Zt*.19)%1;if($e===F&&ut.length){let De=0;for(;De+1<ut.length&&ut[De+1]<=gt;)De++;const cr=(ut[De+1]??1)-ut[De],hr=bt.has(De+1)||cr<1e-4?0:(gt-ut[De])/cr;$t.position.lerpVectors($e[De],$e[De+1]||$e[De],hr),$t.children[0].rotation.y=vt*1.17+Zt;return}const Xt=Math.max(0,gt)*($e.length-1),Me=Math.floor(Xt);$t.position.lerpVectors($e[Me],$e[Me+1]||$e[Me],Xt-Me),$t.children[0].rotation.y=vt*1.17+Zt});for(const $t of ce)$t.visible=l===2;if(l===2){const $t=S==="follow"&&v[0].position.distanceTo(E)<.28,Zt=S==="follow"&&dt.distanceTo(C)<.28;$t&&Zt&&(S="solved",V("Together. Both stars are alight.")),ce.forEach((gt,Xt)=>{const Me=S==="solved"||(Xt?Zt:$t);gt.scale.setScalar(Me?1.48:.91+.079*Math.sin(vt*3.1+Xt))})}Yt.render(Dt,wt)}new IntersectionObserver(([I])=>{b!==I.isIntersecting&&(b=I.isIntersecting,b?K=requestAnimationFrame(mt):cancelAnimationFrame(K))},{rootMargin:"120px 0px"}).observe(i)}const xv={quire:["7,18 24,13 40,22 56,13 73,18 73,54 56,50 40,59 24,50 7,54 7,18","40,22 40,59","24,13 24,50"],parallax:["14,14 63,14 63,62 14,62 14,14","14,14 30,27 52,27 63,14","14,62 30,47 52,47 63,62","30,27 30,47","52,27 52,47"],echo:["6,42 22,19 46,21 61,38 45,55 22,55 13,47 6,42","32,31 42,41 32,50","46,21 56,14 73,30 61,38"],board:["41,7 74,29 41,55 6,31 41,7","6,31 6,40 41,65 74,39 74,29","24,18 58,42","24,43 56,17","41,55 41,65"],kelvin:["40,37 30,17 43,6 59,15 40,37","40,37 61,27 73,42 61,56 40,37","40,37 49,58 36,68 21,58 40,37","40,37 19,47 7,33 19,18 40,37"],toolkit:["40,6 68,21 68,53 40,68 12,53 12,21 40,6","12,21 40,37 68,21","40,37 40,68","26,13 54,29 54,46 40,54 26,46 26,29 54,13"]};function yv(i){for(const t of i.querySelectorAll(".sign")){const e=xv[t.dataset.sign],n=new Set(e.join(" ").split(" "));t.innerHTML='<svg viewBox="0 0 80 74" fill="none">'+e.map(r=>'<polyline stroke="currentColor" stroke-opacity=".68" points="'+r+'"/>').join("")+Array.from(n,(r,s)=>{const[a,o]=r.split(",");return'<circle cx="'+a+'" cy="'+o+'" r="'+(s%4===0?2.8:1.75)+'" fill="currentColor"/>'}).join("")+"</svg>"}}function Mv(i,t){const e=i.clientWidth,n=i.clientHeight,r=Math.min(devicePixelRatio,1.8,2800/e);if(!e||!n)return;i.width=Math.round(e*r),i.height=Math.round(n*r);const s=i.getContext("2d");if(!s)return;s.scale(r,r);let a=34369;const o=()=>(a=Math.imul(a,16807)>>>0)/4294967296,c=()=>o()+o()+o()+o()-2,l=(p,d,b,y)=>{s.fillStyle=y,s.beginPath(),s.arc(p,d,b,0,Math.PI*2),s.fill()};function h(p,d,b,y){const x=s.createRadialGradient(p,d,0,p,d,b);x.addColorStop(0,y),x.addColorStop(1,"transparent"),s.fillStyle=x,s.fillRect(p-b,d-b,2*b,2*b)}const u=t[2].x<t[1].x,f=u?[{x:-e*.18,y:n*.43},t[0],t[1],{x:e*.505,y:t[1].y+n*.052},{x:e*.495,y:t[2].y-n*.065},t[2],t[3],{x:1.18*e,y:n*.34}]:[{x:-e*.16,y:n*.66},...t,{x:1.15*e,y:n*.19}],m=p=>{const d=Math.floor(p),b=p-d,y=f[Math.max(0,d-1)],x=f[d],w=f[d+1],A=f[Math.min(d+2,f.length-1)],P=L=>x[L]+.5*b*(w[L]-y[L]+b*(2*y[L]-5*x[L]+4*w[L]-A[L]+b*(-y[L]+3*x[L]-3*w[L]+A[L])));return{x:P("x"),y:P("y")}},g=f.length-1;s.globalCompositeOperation="lighter";for(let p=0;p<Math.min(e*n/400,4800);p++){const d=o()*e,b=o()*n,y=o()**7;s.globalAlpha=.16+.64*o(),l(d,b,.18+y*.83,"#b2d8ff"),y>.86&&h(d,b,3+4*y,"#4c89c077")}const _=Math.min(n,e)*(u?.087:.14);for(let p=0;p<340;p++){const d=o()*g,b=m(d);s.globalAlpha=.025,h(b.x+c()*_,b.y+c()*_,_*(.15+o()),d>2.3&&d<3.4?"#c77c50":"#3973a5")}for(let p=0;p<4;p++){s.beginPath();for(let d=0;d<700;d++){const b=d/700*g,y=m(b);s.lineTo(y.x,y.y+_*(.11*p*Math.sin(b*2.7+p)+.14*Math.sin(b*3)))}s.globalAlpha=p===0?.28:.13,s.lineWidth=p===0?.9:.6,s.strokeStyle="#b3ddff",s.stroke()}for(let p=0;p<Math.min(16e3,e*10);p++){const d=o()*g,b=m(d),y=o()**5,x=b.y+_*(.14*Math.sin(d*3)+c()*(.032+o()**2*.62));s.globalAlpha=.1+o()*.51,l(b.x,x,.16+y*.72,o()<.22?"#ffce92":"#95ccff"),y>.976&&(h(b.x,x,6,"#83baff9e"),l(b.x,x,1.07,"#ebf7ff"))}for(const p of[.61,1.47,2.61,3.49,4.44]){const d=m(p),b=d.x,y=d.y+_*.14*Math.sin(p*3);s.globalAlpha=.95,h(b,y,22,"#68afff55"),h(b,y,6,"#acd6ffc9"),l(b,y,1.45,"white"),s.fillStyle="#c1ebff",s.fillRect(b-5,y-.25,10,.5),s.fillRect(b-.24,y-8,.48,16)}}function Sv(i){const t=i.querySelector("canvas"),e=Array.from(i.querySelectorAll(".major .world"));yv(i);let n="";const r=()=>{if(!i.open)return;const a=t.getBoundingClientRect(),o=e.map(l=>{const h=l.getBoundingClientRect();return{x:h.left-a.left+h.width/2,y:h.top-a.top+h.height/2}}),c=[a.width,a.height,devicePixelRatio,...o.flatMap(l=>[l.x,l.y])].join("/");c!==n&&(n=c,Mv(t,o))},s=new ResizeObserver(r);s.observe(t);for(const a of e)s.observe(a);return i.addEventListener("toggle",r),r}function Ev(i,t,e){const[n,r]=t.querySelectorAll("video"),s=document.querySelector("#pauseReel"),a=document.querySelectorAll("[data-light]"),o=t.querySelector("nav"),c=t.querySelector(".experiment"),l=t.querySelectorAll(".shot"),h=document.getElementById("sound"),u=()=>i.play().catch(()=>{i.controls=!0});function f(){s.textContent=i.paused?"▶":"Ⅱ",s.setAttribute("aria-label",i.paused?"Play preview":"Pause preview");const y=i.currentTime>=7;a.forEach((x,w)=>{const A=y===(w===1);x.setAttribute("aria-pressed",String(A)),A&&x.style.setProperty("--progress",Math.min(100,(i.currentTime-7*w)/7*100)+"%")})}s.onclick=()=>i.paused?u():i.pause(),a.forEach(y=>y.onclick=()=>{const x=Number(y.dataset.light);i.currentTime=x+(i.paused?3.6:0),i.paused&&i.readyState===0&&(i.preload="auto"),f()});for(const y of["play","pause","timeupdate","seeked"])i.addEventListener(y,f);f();let m=n,g=!1;function _(){const y=n.currentTime;let x=0;m!==r&&(l.forEach((w,A)=>{y>=Number(w.dataset.time)&&(x=A)}),l.forEach((w,A)=>w.setAttribute("aria-pressed",String(A===x))))}function p(y,x=!1){const w=x?r:n;t.open||(t.showModal(),n.muted=h.dataset.muted==="true",ja(!0),e()),w!==m&&m.pause(),m=w,n.hidden=o.hidden=x,r.hidden=c.hidden=!x,m.currentTime=y,m.play().catch(()=>{}),_()}n.addEventListener("timeupdate",_),l.forEach(y=>y.onclick=()=>p(Number(y.dataset.time))),c.querySelector("button").onclick=()=>{p(0),n.focus()},document.getElementById("watch").onclick=()=>p(0),t.addEventListener("close",()=>{t.open||(m.pause(),ja(!1),e())}),document.addEventListener("visibilitychange",()=>{t.open&&(document.hidden?(g=!m.paused,m.pause()):g&&m.play().catch(()=>{}))});const d=document.querySelector("#notes"),b=document.querySelector("#waterNotes");document.querySelector('[data-note="water"]').onclick=()=>{d.querySelector("div").replaceChildren(b.content.cloneNode(!0)),d.showModal(),d.scrollTop=0},d.addEventListener("click",y=>{const x=y.target.closest("[data-jump]");x&&(d.close(),p(Number(x.dataset.jump),x.id==="barrel"))})}const ui=new Z_,$n=document.querySelector("#sky"),di=$n.getContext("webgl2",{antialias:!1,alpha:!1});di||document.body.classList.add("no-gl");const In=di&&new Wu({canvas:$n,context:di}),$s=new ro,Jo=new Nc,Ut={};for(let i of"arrival recognition dolly warmth heart nap midnight joy curiosity journey wind orbit time aspect size spill gravity pulse returnLight reach impact sea dive phase age hit water mind awake blink".split(" "))Ut[i]={value:0};for(let i of["view","hand","pointer","center","look","res"])Ut[i]={value:new zt};Ut.track={value:pn};const kc=`uniform vec2 view; uniform float arrival,recognition,dolly,warmth,heart,nap,midnight,joy,curiosity,wind,journey,orbit,time,aspect,size,spill,gravity,pulse,returnLight,reach,impact,sea,dive,phase,age,hit,water,mind,awake,blink;
uniform vec2 hand,pointer,center,look,res;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
`;function Ku(i,t){let e=new He(new Vi(2,2),new nn({uniforms:Ut,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:kc+i}));e.frustumCulled=!1,e.renderOrder=t,$s.add(e)}Ku(`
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
`,0);let Qo=34;function _n(){return Qo=Math.imul(1664525,Qo)+1013904223>>>0,Qo/4294967296}const Gs=55e3,es=new Ue,uc=new Float32Array(Gs*3);for(let i=0;i<uc.length;i++)uc[i]=_n();es.setAttribute("position",new en(uc,3));const yi=new Vs(es,new nn({uniforms:Ut,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:kc+`
${uv}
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
${ju}}
`,fragmentShader:`
varying vec3 tint;varying float opacity,feather;
void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;
float shine=exp(-16.*dot(q-vec2(.39,-.52),q-vec2(.39,-.52)));
vec3 orb=vec3(.006,.014,.024)+tint*(.18+.64*r+1.85*shine);
gl_FragColor=vec4(mix(orb,tint*(1.08-.41*r),feather),opacity*(1.-smoothstep(mix(.68,.11,feather),1.,r)));}`})),$u=cv(Ut);$s.add($u);const Zu=hv(Ut);$s.add(Zu);yi.renderOrder=1;yi.frustumCulled=!1;$s.add(yi);Ku(`void main(){
vec2 p=((gl_FragCoord.xy-.5*res)/res.y-center)/size-look*.26;
p.y-=p.x*(.09*sin(time*.75)+.06+.13*curiosity);
p.x=abs(p.x)-.176-.046*hit;
float bloom=exp(-length(p)*13.);
p.y+=joy*(.052*smoothstep(.0,.05,abs(p.x)));
p.y/=max(.025,blink*awake*(1.-nap*.94));
float d=length(p/vec2(.028+.024*nap+.012*joy,.084))/(1.+.22*curiosity);
float alpha=awake*(.61*bloom+1.-smoothstep(.68,1.24,d));
gl_FragColor=vec4(mix(vec3(1.,.62,.32),vec3(1.,.975,.87),1.-smoothstep(.8,1.6,d)),alpha);}
`,2);const Mt=i=>document.querySelector(i),jt=new rv,Ds=matchMedia("(prefers-reduced-motion:reduce)");function bv(i){try{return localStorage.getItem("av-"+i)}catch{return null}}function Tv(i,t){try{localStorage.setItem("av-"+i,t)}catch{}}const Hc=!!bv("met");let or=0,oo=!1,ka=0,Qh=0;function Ju(i=!1){const t=i?"You lit the bridge.":or>1?"You kept reaching back.":or?"I remember when you reached out.":oo?"You stopped to watch the water.":Hc?"You’ve been here before.":"This is where we met.";jt.begin(t)}Ju();Ef(Mt("#sound"));const Ke=Mt("#links"),wv=Sv(Ke);function lo(i){i!==Ke.open&&(i?(Ke.hidden=!1,Ke.showModal(),Ke.scrollTop=0,wv()):(Ke.close(),Ke.hidden=!0),ho(),Mt("#menu").setAttribute("aria-expanded",String(i)),Mt("#menu b").textContent=i?"−":"+")}Mt("#quickCV").onclick=()=>Mt("#about a[download]").click();Ke.oncancel=i=>{i.preventDefault(),lo(!1)};Mt("#menu").onclick=()=>lo(!Ke.open);Ke.addEventListener("click",i=>{var e;const t=i.target;if(!t.closest("#quality")&&(t===Ke||t.closest("a,button"))){const n=(e=t.closest("[data-study]"))==null?void 0:e.dataset.study;lo(!1),t.closest("#indexFilm")&&(Mt("#vzn").scrollIntoView({behavior:"instant"}),Mt("#watchVzn").focus({preventScroll:!0}),Mt("#watchVzn").click()),n!==void 0&&document.querySelectorAll(".afg-btn")[Number(n)].click()}});const qr=Mt("#desk"),ys=Mt(".magnify");ys.onclick=i=>{const t=ys.getAttribute("aria-pressed")==="true",e=ys.getBoundingClientRect(),n=i.detail?(i.clientX-e.left)/e.width:.5,r=i.detail?(i.clientY-e.top)/e.height:.5;ys.setAttribute("aria-pressed",String(!t));const s=Mt("#desk img");qr.scrollTo(n*s.clientWidth-qr.clientWidth/2,r*s.clientHeight-qr.clientHeight/2)};qr.onclose=()=>ys.setAttribute("aria-pressed","false");Mt("#lab").onclick=()=>{Mt("aside").hidden=!Mt("aside").hidden};Mt("#closeLab").onclick=()=>{Mt("aside").hidden=!0};document.addEventListener("keydown",i=>{i.key==="Escape"&&(lo(!1),Mt("aside").hidden=!0)});const Av="vutaarkadii@gmail.com";Mt("#copy").onclick=async()=>{var i,t;try{await navigator.clipboard.writeText(Av),Mt("#copy").textContent="Copied"}catch{const e=new Range;e.selectNodeContents(Mt("#contact h2 a")),(i=getSelection())==null||i.removeAllRanges(),(t=getSelection())==null||t.addRange(e),Mt("#copy").textContent=document.execCommand("copy")?"Copied":"Press Ctrl+C"}setTimeout(()=>Mt("#copy").textContent="Copy email",2300)};const fc={asya:["One conversation","I originally planned separate steps for text, images and memory. Now a single model call produces both the reply and a decision about what to remember. A fallback handles outages.","Asya runs on Azure using Python, aiogram and SQLite. She supports Russian and English. The light in this scene replays a brief trail from first contact, if you left one. It stays on this device and sends nothing to the bot."],vzn:["Light the bridge","I connected AI agents to VZN through the Model Context Protocol (MCP). An agent can inspect the scene, place objects and see the result while the game runs.","In this recording, the agent placed 16 lights along the bridge. I added the prompt in the edit. A separate automated playtest checked that the player could cross.","I also use VZN to build Car Wash Crew, a co-op game for up to four players."],wash:["One shift","The ticket tells the crew what needs doing. One person can tackle the mud while another applies foam or handles the next order. Working alone means planning that same sequence yourself.","I’m developing the game solo in VZN. Earnings go into equipment and additional wash bays, giving the crew more ways to divide the work. The game supports online and LAN co-op."]};document.querySelectorAll('[data-note]:not([data-note="water"])').forEach(i=>i.onclick=()=>{const[t,...e]=fc[i.dataset.note];Mt("#notes div").innerHTML="<h3>"+t+"</h3>"+e.map(n=>"<p>"+n+"</p>").join(""),i.dataset.note==="asya"&&Rv(),Mt("#notes").showModal()});function Rv(){const i=[["My first demo is on Friday.","What would you like me to remember about it?","It’s a water simulation.","How did the water demo go on Friday?"],["I’m learning German.","Should we practise a little each day?","Let’s start with coffee.","Einen Kaffee, bitte. Remember our first lesson?"]],t=jt.trail.length,e=t?"The trail of light you left is still here.":oo?"I remember you stopping at the water.":or?"You reached out first.":"You met in the dark.";i.push(["Who has been following me?",e,"Does it have a name?",t?"Lumen. It kept your light all this way.":"Lumen. It usually travels alone."]);const n=Mt("#notes div");let r=0,s=0;function a(){const o=i[s];n.innerHTML='<small>Scripted example · Local only</small><h3>Asya</h3><div class="chat"></div>';const c=Mt("#notes .chat");function l(h,u){const f=document.createElement("button");f.className="line",f.textContent=h,f.onclick=u,c.append(f)}r?(c.innerHTML="<p>"+o[0]+"</p><p>"+o[1]+"</p>",r===1?l(o[2],()=>{r=2,a()}):(c.innerHTML+="<p>"+o[2]+"</p><small>Another day</small><p>"+o[3]+"</p>",l("Start over ↻",()=>{r=0,a()}))):i.forEach((h,u)=>l(h[0],()=>{s=u,r=1,a()})),n.insertAdjacentHTML("beforeend","<details><summary>How I built it</summary><p>"+fc.asya[1]+"</p><p>"+fc.asya[2]+"</p></details>")}a()}var au;const Qu=(au=navigator.connection)==null?void 0:au.saveData,Is=lv(Qu,jt),Cv=Mt("#vzn video"),An=Array.from(document.querySelectorAll("#reel video, #wash video")),Zs=An[0],Ws=Mt("#cinema");Ev(Zs,Ws,ho);Mt("#credits").onclick=()=>{Mt("#notes div").innerHTML='<h3>Sound</h3><p><a href="https://freesound.org/people/Luftrum/sounds/48412/">oceanwavescrushing.wav ↗</a> by Luftrum, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Edited by Porrumentzio for Blanket, excerpted, looped and mixed here.</p><p>Birds by kvgarlic, wind by felix.blume and stream by gluckose via <a href="https://github.com/rafaelmardojai/blanket/blob/master/SOUNDS_LICENSING.md">Blanket ↗</a>. Kawai piano from the <a href="https://github.com/sgossner/VCSL">Versilian Community Sample Library ↗</a>. CC0.</p>',Mt("#notes").showModal()};Mt("#drafts pre").textContent=ju.trim().split(`
`).slice(2,12).join(`
`);const dc=new WeakSet;let tf=!1,pc=!1,mc=!1;function co(i,t){t=t&&!document.hidden&&!Ke.open&&!Ws.open;const e=t?"yes":"no";i.dataset.active!==e&&(i.dataset.active=e,t?!Ds.matches&&!dc.has(i)&&i.play().catch(n=>{n.name!=="AbortError"&&i.dataset.active==="yes"&&(i.controls=!0)}):i.pause())}function Vc(){co(Zs,tf&&mc)}An.forEach(i=>{i.addEventListener("pause",()=>{i.dataset.active==="yes"&&!document.hidden&&dc.add(i)}),i.addEventListener("play",()=>dc.delete(i)),new IntersectionObserver(([t])=>{i===Zs?(tf=t.intersectionRatio>=.22,Vc()):(pc=t.intersectionRatio>=.62,co(i,pc))},{threshold:[0,.22,.62]}).observe(i)});function ho(){Vc(),co(An[1],pc)}document.addEventListener("visibilitychange",ho);let gc=Ds.matches;function Pv(){if(gc!==Ds.matches)if(gc=Ds.matches,Ds.matches){Us=!1;for(const i of An)(i!==Zs||!Ws.open)&&co(i,!1)}else{for(const i of An)i.paused&&(i.dataset.active="no");ho()}}const Ji=Mt(".window"),Ms=Mt(".meniscus"),tu=Mt("#rinse"),eu=Mt("#rewash"),tl=Mt("#wash .copy"),Lv=Mt(".memory");let ef=0;const _c={x:0,y:0};function Dv(i,t,e,n){const r=n?1:B(e?-.78:-.94,-.076,i),s=n?0:B(-.98,-.2,t),a=n||document.activeElement===tu||document.activeElement===eu?1:B(-.39,-.12,i)*(1-B(-.94,-.59,t));for(const m of[tu,eu])m.style.opacity=String(a),m.style.pointerEvents=a>.3?"":"none";const o=r>0&&r<1,c=e?50:72-21*r,l=e?43:39+8*r,h=(.061*r+r**2*.91)*Math.hypot(innerWidth,ef),u=e?0:i*innerHeight*(1-B(-.64,-.035,i))*.95;if(Ji.style.translate=o?"0 "+u+"px":"",Ji.style.scale=String(1+.09*s),Ji.style.opacity=String(B(0,.12,r)*(1-.98*s)),Ji.style.clipPath=o?"circle("+h+"px at "+c+"% "+l+"%)":"",Ji.style.pointerEvents=r>.86?"":"none",Ms.style.opacity=String(o?B(0,.21,r)*(1-B(.47,.73,r)):0),o){const m=Ji.getBoundingClientRect();_c.x=m.left+m.width*c/100,_c.y=m.top+m.height*l/100,Ms.style.setProperty("--mx",c+"%"),Ms.style.setProperty("--my",l+"%"),Ms.style.setProperty("--r",h+"px")}const f=n||tl.contains(document.activeElement)?1:B(-.58,-.16,i);tl.style.opacity=String(f),tl.style.translate=f===1?"":"0 "+(1-f)*26+"px"}const Gn=Mt("#foam"),Ee=Gn.getContext("2d");Gn.width=1050;Gn.height=780;for(let i=0;i<2350;i++){let t=_n()*1050,e=_n()*780,n=4+_n()*36;const r=Ee.createRadialGradient(t-n*.34,e-n*.46,0,t,e,n);r.addColorStop(0,"#fffdecb8"),r.addColorStop(.47,"#c6e7ee40"),r.addColorStop(.88,"#dae9ed16"),r.addColorStop(1,"#fffcdf99"),Ee.fillStyle=r,Ee.beginPath(),Ee.arc(t,e,n,0,7),Ee.fill()}Ee.globalCompositeOperation="destination-out";let Qn=0,Ss=850,Ha=285,Ie=0;const Fn=[],vc=new Set;function nf(i,t,e){const n=Ee.createRadialGradient(i,t,0,i,t,e);n.addColorStop(0,"#000"),n.addColorStop(.65,"#000"),n.addColorStop(1,"#0000"),Ee.fillStyle=n,Ee.fillRect(i-e,t-e,e*2,e*2)}const Iv=Array.from({length:74},()=>({x:_n()*1050,y:_n()*780,r:2+_n()**3*17})),Si=document.createElement("canvas");Si.width=1050;Si.height=780;Si.style.pointerEvents="none";const je=Si.getContext("2d");Ms.after(Si);const Uv=Ee.getImageData(0,0,1050,780);function rf(){Ee.putImageData(Uv,0,0),Ss=850,Ha=285,Qn=0,Ie=0,Fn.length=0,vc.clear(),Si.style.opacity="",Gn.style.opacity="",Gn.style.pointerEvents="",Mt("#rewash").hidden=!0,Mt("#rinse").textContent="Skip wash ↗"}Mt("#rewash").onclick=()=>{rf(),An[1].play().catch(()=>{})};function Nv(i){je.clearRect(0,0,1050,780);for(const t of Iv){t.y=(t.y+i*t.r*t.r*.31)%780;const e=t.x+2*Math.sin(t.y*.033),n=je.createRadialGradient(e-.4*t.r,t.y-.44*t.r,0,e,t.y,t.r);n.addColorStop(0,"#fff9"),n.addColorStop(.22,"#cceaff25"),n.addColorStop(.67,"#213c4e10"),n.addColorStop(.9,"#102a4c65"),n.addColorStop(1,"#fffbdd80"),je.fillStyle=n,je.beginPath(),je.arc(e,t.y,t.r,0,7),je.fill()}}function Fv(i,t){for(Ie+=i,Nv(i);Fn.length>1&&Fn[1].t<Ie-.32;)Fn.shift();const e=Fn[0]&&Ie-Fn[0].t<1.38,n=e?1050-Fn[0].x:(Mc()?586:765)+135*Math.cos(3.4*Ie),r=e?Fn[0].y:(Mc()?266:177)+93*Math.sin(4.5*Ie)+Math.min(240,Ie*38);Ss+=(n-Ss)*(1-Math.exp(-i*7)),Ha+=(r-Ha)*(1-Math.exp(-i*7));const s=B(1.76,2.35,Ie)*(1-B(3.37,4.03,Ie)),a=B(3.93,4.38,Ie)*(1-B(4.82,5.47,Ie)),o=Ss+56*Math.cos(Ie*6)*(1-s),c=Ha+24;if(Ie>.48&&t>.5&&nf(o,c,116),Ie-i<2.52&&Ie>=2.52&&Qn<999){Ee.save(),Ee.globalCompositeOperation="source-over";for(let u=0;u<480;u++){const f=u*2.4,m=Math.sqrt(u*.731%1),g=o+82*m*Math.cos(f),_=c+62*m*Math.sin(f);Math.abs(Math.abs(g-o)-16)<7&&Math.abs(_-c)<17||(Ee.beginPath(),Ee.arc(g,_,1.2+3.6*m,0,Math.PI*2),Ee.fillStyle=m>.72?"#dcf5ff87":"#d0e6fa2d",Ee.fill())}Ee.restore()}if(e&&a>.45&&Qn<999){Ee.save(),Ee.globalCompositeOperation="source-over";for(let u=0;u<10;u++){const f=o-44+78*Math.sin(u*8.4),m=c+63+29*Math.cos(u*5.1),g=8+9*Math.sin(u*1.7)**2,_=Ee.createRadialGradient(f-3,m-4,1,f,m,g);_.addColorStop(0,"#fffadbbc"),_.addColorStop(.55,"#ade0ef3b"),_.addColorStop(.91,"#edfbff9d"),_.addColorStop(1,"#fff0"),Ee.fillStyle=_,Ee.fillRect(f-g,m-g,g*2,g*2)}Ee.restore()}const l=Si.clientWidth/Math.max(1,Si.clientHeight);je.save(),je.globalAlpha=t,je.translate(o,c);const h=l*780/1050;if(je.scale(1,h),a>0){je.fillStyle="rgba(210,235,250,"+a*.44+")";for(let u=0;u<36;u++)je.beginPath(),je.arc(u*3-69,59+Math.cos(u*.31)*15,9+5*Math.sin(u*2),0,7),je.fill()}Yu(je,0,0,Math.min(69,54/h)*(1+.46*s),Ie,(Ss-o)*2,-58,Is.lit&&Ie<2.5,a),je.restore()}function uo(){Mt("#rewash").hidden=!1,Si.style.opacity="0",Gn.style.opacity="0",Gn.style.pointerEvents="none",Mt("#rinse").textContent=An[1].paused?"Play gameplay ▷":"Pause gameplay Ⅱ",Qn=999}Gn.style.transition="opacity 1.25s";function sf(i){if(Qn===999||ci!==Br)return;const t=Gn.getBoundingClientRect(),e=(i.clientX-t.left)*1050/t.width,n=(i.clientY-t.top)*780/t.height;nf(e,n,120),Fn.push({x:e,y:n,t:Ie}),Fn.length>128&&Fn.shift(),vc.add(Math.floor(e/83)+Math.floor(n/82)*16),Qn=vc.size,Qn>=27&&uo()}Gn.onpointermove=sf;Gn.onpointerdown=sf;Mt("#rinse").onclick=()=>{Qn<999?uo():An[1].paused?An[1].play():An[1].pause()};for(const i of["play","pause"])An[1].addEventListener(i,()=>{Qn===999&&uo()});vv(Mt("#more"),()=>jt.trail);const Ov=Mt("#intro p"),nu=Ut.view.value;es.setAttribute("letter",qu(Gs));document.fonts.load("480 540px Bodoni").then(()=>es.setAttribute("letter",qu(Gs)));di&&document.body.classList.add("cinema");const re=Ut.pointer.value,sn=Ut.hand.value;re.set(4,4);const Bv=Array.from(document.querySelectorAll("main > section"));let Sn=[],ci=-1,xc=0,yc=0,Un=40,ke=0,En=0,Fr=0,Li=0,el=0,Zn=0,Di=10,Va=!1,Us=!1,$i=0,nl=[0,0],Xs=0,hi=0,Pe=!1,Es=!1;const il=Array.from(document.querySelectorAll("aside input")),Mc=()=>innerWidth<=760;function af(){Sn=Bv.map(i=>i.offsetTop),ef=Ji.offsetHeight}new ResizeObserver(af).observe(Mt("main"));function Js(){af(),document.body.classList.toggle("economy",Zn===1);const i=Math.min([1.5,1,2][Zn],devicePixelRatio,[1750,1024,2500][Zn]/Math.max(innerWidth,innerHeight));In&&(In.getPixelRatio()!==i||$n.width!==Math.floor(innerWidth*i)||$n.height!==Math.floor(innerHeight*i))&&(ui.clearTrail(),In.setDrawingBufferSize(innerWidth,innerHeight,i)),Ut.res.value.set($n.width,$n.height),Ut.aspect.value=innerWidth/innerHeight}onresize=Js;Js();document.fonts.ready.then(Js);Mt("#quality").onclick=()=>{qa=0,Zn=(Zn+1)%3,Mt("#quality").textContent="Quality · "+["Auto","Low","High"][Zn],Js()};let Oi=0,Ns=6,bs=0,rl=0,Or=0,Ra=0;const sl=new zt,al=new zt,Ga=new zt,of=new zt;function lf(i){const t=(i.clientX-innerWidth/2)/innerHeight,e=.5-i.clientY/innerHeight;if(re.x!==4&&(Xs=Math.min(1,Xs+Math.hypot(re.x-t,re.y-e)*1.45)),ci===0&&re.x!==4&&!jt.giving){const n=Ut.center.value,r=Math.hypot(t-n.x,e-n.y),s=re.distanceTo(n)-r;bs=Math.max(0,bs*Math.exp(-Un*15)+s),r<.24&&bs>(Un<.14?.082:.155)&&Oi<.12&&!Pe&&(bs=0,Ga.set(n.x-t,n.y-e).normalize(),Oi=Hc||or>0?.48:1)}Ns=6,re.set(t,e),hi=0,Un=0}addEventListener("pointermove",lf);addEventListener("pointerdown",i=>{!i.isPrimary||i.button!==0||(lf(i),i.target.closest("button,a,input,video,dialog,aside")||(Pe=!0))});addEventListener("pointercancel",()=>{Pe=!1,re.set(4,4)});addEventListener("pointerup",i=>{Pe=!1,i.pointerType==="touch"&&re.set(4,4)});document.body.onpointerleave=()=>{re.x!==4&&(of.copy(re),Ns=0),re.set(4,4),Pe=!1};Mt("#again").onclick=()=>{scrollTo({top:0,behavior:"instant"}),jt.reset(),Is.reset(),or=0,oo=!1,ka=0,ui.replay(),rf(),Us=!0,Va=!1,En=0,Di=10,ws=Pe=Es=!1,Ii=Xs=Oi=bs=0,Qi=4,re.set(4,4)};function ps(i){return i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)}const ol=new zt,Ae=new zt,ze=new zt,zv=Mt("#veil"),kv=Mt("#contact>div"),Sc=new Mi(1,1,{depthBuffer:!1}),rr=new Mi(1,1,{depthBuffer:!1}),cf=new ro,hf=new ro;Object.assign(Ut,{field:{value:Sc.texture},film:{value:rr.texture},mirror:{value:0},split:{value:0}});const uf=new Vs(es,new nn({uniforms:Ut,transparent:!0,depthWrite:!1,depthTest:!1,blending:gi,vertexShader:yi.material.vertexShader.replace(/gl_PointSize=[^;]+;/,"gl_PointSize=max(2.,res.y*size*.027);opacity*=1.-feather;"),fragmentShader:`varying float opacity;
 void main(){vec2 z=gl_PointCoord*2.-1.;float d=1.-dot(z,z);if(d<0.)discard;
 gl_FragColor=vec4(vec3(.017*d*d*opacity),1.);}`}));uf.frustumCulled=!1;cf.add(uf);const ff=new He(new Vi(2,2),new nn({uniforms:Ut,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:kc+`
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
 }`}));ff.frustumCulled=!1;hf.add(ff);let Wa=!1;function Hv(){if(!In)return;const i=$n.width,t=$n.height;(rr.width!==i||rr.height!==t)&&(Wa=!1,rr.setSize(i,t),Sc.setSize(Math.ceil(i/3),Math.ceil(t/3))),In.setRenderTarget(rr),In.render($s,Jo),(yi.visible||!Wa)&&(In.setRenderTarget(Sc),yi.visible?In.render(cf,Jo):In.clear(),Wa=!yi.visible),In.setRenderTarget(null),In.render(hf,Jo)}const Ts=Mt("#motes"),Ce=Ts.getContext("2d"),Vv=Array.from({length:340},()=>({x:_n(),y:_n(),z:_n(),vx:0,vy:0}));let iu=!1;function Gv(i,t,e){if((Ts.width!==innerWidth||Ts.height!==innerHeight)&&(Ts.width=innerWidth,Ts.height=innerHeight),Ce.clearRect(0,0,innerWidth,innerHeight),Ce.globalAlpha=1,!t)return;const n=innerWidth/innerHeight,r=re.x/n+.5,s=.5-re.y;for(const a of Vv){const o=(r-a.x)*n,c=s-a.y,l=Math.hypot(o,c)+.002;let h=e?Math.exp(-l*(Pe?4:12)):0;const u=Pe?.53:hi>.44?.094:-.15,f=Pe?.45:.092;if(iu&&!Pe&&l<.14&&(a.vx-=o/l*.42,a.vy-=c/l*.42),a.vx+=(h*(u*o-f*c)/l-a.vx*1.7)*i,a.vy+=(h*(u*c+f*o)/l-a.vy*1.7)*i,a.x=(1+a.x+i*(a.vx+.004*Math.sin(ke*.42+a.z*12)*a.z)/n)%1,a.y=(1+a.y+i*(a.vy+.006*a.z))%1,a.z>.975){const g=a.x*innerWidth+Math.sin(ke*.32+a.y*15)*48,_=a.y*innerHeight,p=8+12*Math.sin(a.z*233)**2,d=Ce.createRadialGradient(g,_,0,g,_,p);d.addColorStop(0,"#b9e4ff"),d.addColorStop(.28,"#8abbde78"),d.addColorStop(1,"#609dce00"),Ce.globalAlpha=.118*t,Ce.fillStyle=d,Ce.fillRect(g-p,_-p,p*2,p*2);continue}Ce.globalAlpha=t*.23*(.27+a.z)+h*.3*t,Ce.fillStyle=h>.18?"#ffe2bb":"#92c3da",Ce.beginPath(),Ce.arc(a.x*innerWidth,a.y*innerHeight,.34+.89*a.z+h*.7,0,Math.PI*2),Ce.fill()}Ce.globalAlpha=1,iu=Pe}let lr=!1,ll=1;const Xa=Mt("#reel"),Wv=Mt(".waterName"),cl=Mt(".bottom"),Xv=Mt("#reel .copy");let zr=!1,Ec=!1,eo=location.hash==="#contact";Mt("#contact").addEventListener("focusin",()=>{eo=!0});Ke.addEventListener("click",i=>{eo=!!i.target.closest('a[href="#contact"]'),Ec=!!i.target.closest('a[href="#reel"]')});Xa.addEventListener("focusin",()=>{zr=!0});const Hn=Mt("#freeze");Hn.onpointerdown=i=>{i.isTrusted&&Hn.setPointerCapture(i.pointerId),lr=!0};Hn.onpointerup=Hn.onpointercancel=Hn.onlostpointercapture=Hn.onblur=()=>{lr=!1};Hn.onkeydown=i=>{(i.key===" "||i.key==="Enter")&&(i.preventDefault(),lr=!0)};Hn.onkeyup=()=>{lr=!1};addEventListener("blur",()=>{lr=!1,Pe=!1});const ru=new Date().getHours();Ut.midnight.value=ru>=21||ru<6?1:0;let qa=0,hl=0,Qi=4,Ii=0,ws=!1,qe=0,Ca=!1;const qv=Mt("#drafts"),Yv=Mt("header"),su=Mt("#lastStar");let Dn=0,ms=0,Pa=0,La=0;document.addEventListener("visibilitychange",()=>{if(document.hidden)La=performance.now(),Pe=lr=!1;else if(La){const i=performance.now();yc+=i-La,xc=i,La=0,ui.clearTrail()}});function df(){Mt("#lastStar").classList.add("spark"),setTimeout(()=>Mt("#lastStar").classList.remove("spark"),2400)}Mt("#contact h2 a").addEventListener("click",df);Mt("#copy").addEventListener("click",df);function pf(i){requestAnimationFrame(pf);let t=(i-xc)/1e3;if(t<.006)return;const e=Math.min(.1,t);if(xc=i,Is.dialog.open||Ws.open||Ke.open||(Zn===0&&t<.24&&!document.hidden&&(qa=Math.max(0,qa+(t>.042?1:-.56))),Zn===0&&qa>=95&&(Zn=1,Mt("#quality").textContent="Quality · Low",Js()),document.hidden))return;Pv();const n=gc&&!Us,r=re.x!==4&&Un<.32,s=innerWidth/innerHeight,a=Mc(),o=scrollY,c=o+innerHeight*.49;let l=0;for(;l<Sn.length-1&&c>=Sn[l+1];)l++;const h=ci<0,u=ci!==l,f=ci>=0&&Math.abs(l-ci)>1;f&&(ui.clearTrail(),En=Ii=0,Di=10,Qi=4,ws=Es=!1,Pa=o/innerHeight),u&&l===3&&(zr=Ec||Xa.contains(document.activeElement),Ec=!1),l!==3&&(zr=!1),u&&(ci===Ye&&(eo=!1),nl=[Fr,Li],yc=i,ci=l,hu(l),!n&&!Qu&&(l===2&&(Zs.preload="auto"),l===gs&&(An[1].preload="auto")),l===Ye&&(qe=0,Dn=0,ms=0,Ca=!1),l>0&&(Va=!0));const m=o/innerHeight;Pa+=((n?0:m)-Pa)*(1-Math.exp(-e*4.1));const g=Math.min(Math.abs(o-Sn[l]),Math.abs(o-(Sn[l+1]??Sn[l])));Yv.style.setProperty("--shade",l<3?"0":B(.05,.24,g/innerHeight).toFixed(2));const _=gt=>(o-Sn[gt])/Math.max(1,Sn[gt+1]-Sn[gt]),p=_(2),d=o<Sn[1]?_(0):1+_(1),b=ui.tick(Math.min(t,.13),Math.min(2.1,Math.max(0,d)),n,r,d>2.38||ci>2),y=n?l<2?0:2.1:ui.value;y<1.95?hl=0:hl+=e;const x=n?14:(i-yc)/1e3,w=l===2||l===3,A=(gt,Xt,Me)=>nl[gt]+(Xt-nl[gt])*ps(x/Me),P=Wn.clamp(_(3),0,1);n||f||l<3||l>4||h?$i=P:$i+=(P-$i)*(1-Math.exp(-e*11));const L=!n&&(l===3||l===4),S=Math.min(P,$i),E=B(a?.29:.36,.92,S),C=n?1:B(.64,.94,S);l===4&&u&&Ju(Is.lit),jt.step(e,l,n,b,y,re,!Mt("aside").hidden||Ke.open||qr.open,hi>3.4,ui.atHome,C);const N=l<=2,V=B(1.18,1.42,y)*(1-B(1.66,1.81,y));Ut.mirror.value=V,Fr=N?B(1.245,1.85,y):L?1-B(.08,.86,$i):A(0,+w,1.13),Li=N?B(1.657,1.85,y):L?1-E:A(1,+w,1.36),el=n?+(l===4):B(.28,.99,$i)*(1-B(.04,.78,_(4))),Wv.style.opacity=String(!di||n?1:B(1.76,1.97,y)*(1-B(.105,.29,p))),Ov.style.opacity=String(di&&!n?B(.71,.9,y)*(1-B(1.12,1.3,y)):1),cl.style.opacity=String(1-B(.01,.18,d)),cl.style.pointerEvents=d>.18?"none":"";const Y=l===0&&b<5.61&&o<10&&!n&&!!di;document.body.classList.toggle("quiet",Y),Y&&(cl.style.opacity=""),document.body.classList.toggle("listening",Y&&(r||Un<1.6||Mt("#sound").getAttribute("aria-pressed")==="true")),l!==2||Li<.96||p>.12||Math.abs(o-Qh)>3?(Qh=o,ka=0):!Ke.open&&!qr.open&&!Ws.open&&Mt("aside").hidden&&(ka+=e,ka>=1.8&&(oo=!0)),zv.style.opacity=String(el);const Z=B(.095,.885,p),G=Ut.dive.value,rt=Z-G,F=B(.21,.39,G)*(1-B(.66,.84,G)),at=1.35,ut=2.6,bt=.71,qt=(1.55-.96*F)/(1+(at-1)*F+(ut-1)*B(.67,.8,G)),Kt=1.48-.57*F-.69*B(.68,.82,G),Gt=rt<0?Kt:qt+B(1,1.22,p)*3,Qt=n||!w||!di||zr&&l===3;Ut.dive.value=Qt||Math.abs(rt)<5e-4?Z:G+Math.sign(rt)*Math.min(Math.abs(rt)*(1-Math.exp(-e*13)),e*Gt);const W=Qt?1:B(bt,.98,Ut.dive.value);zr&&p>=.985&&(zr=!1),Xa.style.opacity=String(W),Xa.style.pointerEvents=W<.16?"none":"",Xv.style.translate=W>0&&W<1?"0 "+(1-W)*18+"px":"";const et=W>=.24;et!==mc&&(mc=et,Vc());const _t=o<Sn[dr]?_(is)-1:_(dr);Math.abs(_t)<1.2&&qv.style.setProperty("--offset",String(n?0:_t)),Ut.spill.value=+L;const Pt=_(4)-1,dt=_(gs)-1,Ft=_(Br)-1;(dt>-1.16&&Ft<.22||u)&&Dv(dt,Ft,a,n);const oe=n?0:B(-.996,a?-.842:-.68,Pt);if(l===4&&(oe>0||C<1))if(oe>=1||C<.8)jt.arm=jt.aim=null;else{const gt=oe*(a?.49:.37)-(1-C)*.13;jt.arm&&(jt.arm.y+=gt),jt.aim&&jt.aim!==jt.arm&&(jt.aim.y+=gt)}const R=C*(1-oe);Lv.style.opacity=String(R),l===Br&&Qn<999&&(n||dt>.31||Ie>12?uo():Fv(e,B(-.48,-.25,dt)*(1-B(-.96,-.71,Ft))));const Yt=B(2.27,2.98,b),Dt=l===0&&!n?(1-B(5.43,6.43,b))*(1-B(.003,.164,y)):0,wt=Dt*B(2.23,2.89,b)*(1-B(3.77,4.8,b));Ut.arrival.value=Dt,Ut.recognition.value=wt;const ft=Yt*(1-B(3.44,3.98,b)),le=l===2&&!n&&p<.12&&Li>.96&&(lr||Pe);ll+=((le?.035:1)-ll)*(1-Math.exp(-e*6.4)),Hn.hidden=n||l!==2||y<1.88||p>.12;const yt=le?"Release to resume":"Hold to slow time";Hn.textContent!==yt&&(Hn.textContent=yt),n||(ke+=e*(1-.83*ft)*Number(il[1].value)*ll),hi+=e,Un+=e,Ns+=e,Oi*=Math.exp(-e*3.5),Di+=e,Xs*=Math.exp(-e*3);const It=re.x!==4&&!n,_e=l===0&&y<.01&&b>6.2&&!jt.arm&&!jt.weight&&!Pe&&!n&&Ns>1.44;if(Ra=_e?Ra+e:0,_e&&Ra>rl){const gt=re.x>0?-1:1;sl.set(gt*(.19+_n()*.23)*Math.min(s,1.4),.13+_n()*.21),rl=Ra+4.7+_n()*2.5,Or=1.9}_e||(rl=1.15,Or=0),Or=Math.max(0,Or-e*(r?6:1));const ce=B(.06,.92,Or)*(1-B(1.54,1.9,Or))*(1-jt.doze);al.lerp(sl,1-Math.exp(-e*4.8));const T=l===0&&y<.1||l===Ye,v=T&&!Va&&!n&&b>6.12&&jt.weight<.08,H=l!==Ye||Un<Dn&&re.y>-.06,j=T&&H&&It&&(Pe||hi<5)&&b>5.75&&!n&&(!jt.weight||jt.play);ws&&!Pe&&(Qi=0),ws=l===0&&Pe&&j&&!jt.giving,Ii+=((ws?1:0)-Ii)*(1-Math.exp(-e*4)),Qi+=e;const tt=T&&l===0&&!n?Math.sin(Math.min(1,Qi/1.95)*Math.PI):0;if(l===Ye&&!n){const gt=Dn;Dn+=e,gt<2.19&&Dn>=2.19&&vs(0),qe>8.42&&r&&(Ca=!0,qe=0,ms=1.44,vs(.46)),ms=Math.max(0,ms-e),(!Ca||hi>2.15)&&(qe+=e),hi>2.15&&(Ca=!1)}const $=!Mt("aside").hidden;let st=0,J=.048,ct=Math.min(.132,s*.2);[4,dr].includes(l)&&(st=a?0:s*.227,J=a?l===4?.276:.228:.07,ct*=a?.78:.9);const St=ui.pose(s,ke,re,j&&l===0,e,n);Ut.wind.value=N&&!n?St.flight:0,Ut.journey.value=y,Ut.orbit.value=St.orbit;const nt=B(.28,.435,Ut.dive.value)*(1-B(.67,.91,Ut.dive.value)),pt=N&&!n?St.flight*B(.012,.19,St.radius):0,At=n?0:l===0?B(3.4,4.54,b)-2*B(4.54,4.97,b)+B(4.97,6.21,b):0,vt=n?0:B(-.89,-.56,dt)*(1-B(-.56,-.17,dt)),lt=n?0:B(-.95,-.62,Ft)*(1-B(-.62,-.13,Ft)),Ot=l===Ye&&!n?B(6.31,7.15,qe)*(1-B(7.63,8.96,qe)):0,D=N?a?St.cx*4:St.cx*1.33:Ut.center.value.x*2/s,it=pt+(w&&!n?nt*.17:0)+vt*.235+lt*.21+Ot*.18;if(Mf(w?Ut.dive.value*1.6-.8:D,it,N&&!n?y:0,n?0:l===0?B(5.08,5.74,b)*(1-B(6.13,6.79,b)):w?nt*.9:0,At,Math.max(Math.abs(At),lt,vt,Ot)),nu.lerp(It&&!n?Ae.copy(re).clampLength(0,.8):Ae.set(0,0),1-Math.exp(-3.3*e)),N&&!n&&(st=St.cx,J=St.cy,ct=St.radius),N&&n&&l===1&&(ct=.001),l===0&&!n){const gt=wt*(1-B(3.33,3.99,b));if(st+=gt*s*.024,J+=gt*.017,ct*=1-.107*gt+.041*Dt*B(3.87,4.36,b),jt.familiar&&y<.12){const De=B(1.47,2.43,b)*(1-B(3.03,3.77,b));st+=(s*(a?.121:.175)-st)*De,J+=(.172-J)*De,ct+=.013*De}const Xt=Oi*B(5.3,5.8,b)*(1-B(.02,.21,y));st+=Ga.x*.117*Xt,J+=Ga.y*.117*Xt,ct*=1-.18*Xt,st+=al.x*.27*ce,J+=al.y*.24*ce,ct*=1-.104*ce;const Me=Ii*.89;It&&(st+=(re.x-st)*Me,J+=(re.y-J)*Me),ct*=1-.47*Ii,st+=tt*Math.min(.39,s*.33)*Math.sin(Qi*3.56),J+=tt*.225*Math.cos(Qi*3.56),Ut.wind.value=Math.max(Ut.wind.value,tt*.92)}if(jt.weight>0){const gt=jt.pose(st,J,ct);st=gt.cx,J=gt.cy,ct=gt.r}if(l===0&&(J-=jt.doze*(.049+.008*Math.sin(ke*1.33)),ct*=1+.043*jt.doze*Math.sin(ke*1.33)),L&&l===3&&P>0&&(st=a?0:s*.227,J=a?.276:.07,ct*=a?.78*.74:.9*.82),l===4){const gt=jt.offset();st+=gt.x*C,J+=gt.y*C,ct*=a?.74:.82;const Xt=n?0:B(-.98,-.5,Pt);st+=(s*.38-st)*Xt,J+=(.12-J)*Xt,ct+=(Math.min(.106,s*.13)*.35-ct)*Xt,Ut.wind.value=.58*Math.sin(Math.PI*Xt)}const K=l===gs?Is.pose(ke,re,It,n,_c):null,mt=B(0,1.44,ms),I=mt+.51*B(2.53,4.59,qe)+.49*B(6.43,9.04,qe),z=B(4.32,4.92,qe)*(1-B(5.84,6.56,qe));if(l>=dr&&(kv.style.opacity=String(n||eo?1:B(.18,.84,_t))),l===Ye){su.style.opacity=String(n?1:B(1.92,2.27,Dn));const gt=Math.sin(I*Math.PI);J=.106+I*.218+.014*Math.sin(ke)+.105*gt-.039*z,st=s*(.325*I-.049*z-.156*gt*mt),ct*=.82-.777*I+.076*z,Ut.wind.value=n?0:Math.max(B(6.31,7.15,qe)*(1-B(7.63,8.96,qe)),Math.sin(mt*Math.PI))*.79,j&&qe<1.96&&(st+=re.x*.17*(1-mt),J+=re.y*.12*(1-mt))}if(K&&(st=K.cx,J=K.cy,ct=K.size,Ut.wind.value=K.wind),l===Br){const gt=n?0:B(-.9,-.49,Ft);st=s*(a?.437:.24-.25*Math.sin(Math.PI*gt)),J=a?.185-.472*gt:.046+.248*Math.sin(gt*2.5),ct*=.009+(a?.166:.27)*gt,Ut.wind.value=(a?.24:.69)*Math.sin(gt*Math.PI)}const Q=l===is&&!!document.querySelector(".afg-details[data-open=true]");if(l===is){const gt=document.querySelector("#more .afg-btn:is(:hover,:focus-visible)"),Xt=gt?Array.prototype.indexOf.call(gt.parentElement.children,gt)-1:Math.sin(ke*.43);if(st=a?s*(.27-.036*Xt):Xt*s*.301,J=(a?.368:.324)+.032*Math.cos(ke*.82),a&&!n){const Me=B(-.51,-.03,Ft);J+=(1-Me)*(-.283-J),st+=(1-Me)*(.434*s-st)}ct*=gt?.296:.236,Ut.wind.value=n?0:Math.min(.63,Math.abs(Ut.center.value.x-st)*1.97),Q&&(st=a?s*.02:-s*.35,J=a?.38:.255,ct*=document.querySelector("#more .rooms:not([hidden])")?0:a?.55:.86)}if(l===dr&&(st=a?0:s*.22,J=a?.244:.035,ct*=a?.79:.91),!n&&l===dr){const gt=B(-.54,-.04,_t),Xt=B(.04,.64,_t),Me=a?.248:.061;st+=s*((1-gt)*.12-Xt*.133),J=Me+.14*(1-gt)+.106*Xt+.019*Math.sin(ke*.96),Ut.wind.value=.52*Math.sin(Math.PI*(gt+Xt-Math.floor(gt+Xt)))}const ht=n?0:Wn.clamp(m-Pa,-.77,.77);nu.y+=ht*e*.34;const Rt=Ut.center.value,Nt=n||N||f?1:1-Math.exp(-e*(K||a&&l===4&&Pt>-.99?9:a&&l===is?7:3.2));Ae.set(st,J);const ae=N&&!n&&!f&&y>.001&&y<1.17,fe=B(0,.09,y)*(1-B(.97,1.17,y)),Ge=ae?Math.min(1-fe*Math.exp(-e*12),e*2.35/Math.max(.001,Rt.distanceTo(Ae))):Nt;if(Rt.lerp(Ae,Ge),L&&P>0&&P<1){const gt=(Sn[4]-o)/innerHeight,Xt=a?Math.max(gt,.6*(1-$i)):Math.min(.33,gt*.53);Rt.y=J-Xt}yf(2*Rt.x/s,l===0&&!n&&b>6.53&&b<10.5,Ut.dive.value);const Oe=ct*(1-(n?0:.09*Xs));if(Ut.size.value+=(Oe-Ut.size.value)*Nt,ui.record(Rt,Ut.size.value,e,n),Ut.wind.value>0&&(!N||y>.05)){const gt=Math.hypot(Rt.x-pn[8].x,Rt.y-pn[8].y);Ut.wind.value*=B(.002,.032,gt)}const Rn=l===Ye&&Dn>.4&&Dn<2.35&&!n,cn=!!(K!=null&&K.arm)||!!jt.arm||(v||j&&(l!==Ye||qe<2.5&&mt<.36)||Rn)&&Ii<.27&&tt<.15;if(K!=null&&K.arm)Ae.set(K.arm.x,K.arm.y);else if(jt.arm)Ae.copy(jt.arm);else if(Rn){const gt=su.getBoundingClientRect(),Xt=B(.38,1.87,Dn);Ae.set(Rt.x*(1-Xt)-Math.sin(Xt*Math.PI)*Math.min(s*.19,.126),Rt.y*(1-Xt)+(.5-(gt.top+2)/innerHeight)*Xt)}else cn&&j?Ae.copy(re):Ae.set(.165*Math.min(1,s),-.084);if(Ae.distanceTo(Rt)>.71&&!Pe&&!Rn&&!jt.arm&&Ae.sub(Rt).setLength(.71).add(Rt),cn||Ae.copy(Rt),En||sn.copy(Rt),jt.arm||K!=null&&K.arm?sn.copy(Ae):sn.lerp(Ae,1-Math.exp(-e*(Pe?15:7))),En+=((cn?1:0)-En)*(1-Math.exp(-e*(cn?3.5:4))),K&&(En=K.reach),!cn&&En<.01&&(En=0),v&&En>.94&&(sn.distanceTo(Ae)<.02||b>8.1)&&(ol.copy(sn),Di=0,Va=!0,Tv("met","1"),j&&sn.distanceTo(re)<.035&&or++,vs(sn.x*2/s)),!cn&&Di<1.25&&T&&Ii<.25&&tt<.15&&(En=1,sn.copy(ol)),j&&sn.distanceTo(re)>.09&&(Es=!0),j&&Es&&sn.distanceTo(re)<.023&&Di>1.2&&En>.87&&(ol.copy(sn),Di=0,Es=!1,or++,vs(sn.x*2/s)),ze.set((Yt-1)*1.64,.51*(1-Yt)),Yt===1&&It&&ze.copy(re).sub(Rt).multiplyScalar(2.2).clampLength(0,.88),wt>.001){const gt=It&&Un<2.4?Ae.copy(re):Ae.set(0,-.04);ze.lerp(gt.sub(Rt).multiplyScalar(2.42).clampLength(0,1.03),wt)}if(v&&!j&&ze.set(.34,-.21),l===Ye&&(Rn?ze.copy(sn).sub(Rt).multiplyScalar(4.5).clampLength(0,1.12):mt>.1?ze.set(-.77,-.54):qe>2.35&&ze.set(1.32-1.74*z,.62-1.04*z)),l===0&&b>8&&hi>4&&ze.set(.55*Math.sin(ke*.63),.29*Math.cos(ke*.89)),l===is&&!Q&&ze.set(a?-.63:0,-.91),l===2&&x<1.27&&ze.set(.13,-.94*B(.2,.7,x)),l===0&&ce>0&&ze.lerp(Ae.copy(sl).multiplyScalar(3.4),Math.sqrt(ce)),l===0&&Oi>.05&&b>5.8&&!n&&ze.lerp(Ae.copy(Ga).negate(),Oi),jt.aim&&ze.copy(jt.aim).sub(Rt).multiplyScalar(2.7).clampLength(0,1.08),l===0&&Ns<1.44&&ze.copy(of).sub(Rt).multiplyScalar(2.5).clampLength(0,1.07),K){const gt=K.gaze;ze.set(gt.x-Rt.x,gt.y-Rt.y).multiplyScalar(3.4).clampLength(0,1),It&&Un<1.7&&ze.lerp(Ae.copy(re).sub(Rt).multiplyScalar(3).clampLength(0,1),.64)}n&&ze.set(0,0),Ut.look.value.lerp(ze,1-Math.exp(-e*10));const $t=n?0:Math.max(.88*wt*ps(1-Math.abs(b-3.33)*7.2),ps(1-Math.abs(ke%6.6-5.96)*6),l===Ye?ps(1-Math.abs(qe-5.38)*3.1):0),Zt={dolly:ht,warmth:Math.max(jt.warmth,(K==null?void 0:K.warm)??0),nap:jt.doze,heart:jt.heartBeat,joy:jt.joy,curiosity:jt.weight*.74+(l===0&&It&&hi<1?.25:0),time:ke,sea:Fr,water:Li,mind:el,reach:En,hit:0,impact:10,phase:N?(y-1.739)*6+Math.min(6,hl):10,age:n?10:Un,pulse:Di,gravity:$?+il[0].value:1,returnLight:l>=4||Hc?1:0,awake:(l===Br?1-B(-.46,-.3,dt):1)*Yt*(1-ps((Li-.43)/.25))*B(.006,.028,Ut.size.value),blink:1-.99*Math.max($t,l===0&&!n?B(.32,.89,Oi):0)};for(const gt in Zt)Ut[gt].value=Zt[gt];$u.visible=Fr>.005&&Ut.dive.value<.48,Zu.visible=Ut.wind.value>.1&&Li<.2,yi.visible=Li<1&&Ut.size.value>.003&&(l!==Br||Ft>-.9),es.setDrawRange(0,y>.05&&y<1.9?Gs:$?+il[2].value:Zn===1?33e3:Gs),(l!==gs||Cv.paused||yi.visible||!Wa||u||rr.width!==$n.width||rr.height!==$n.height)&&Hv(),Gv(e,n?0:T?1:l===1?.5:l===4?.45:0,It&&T),w&&!n&&Fr>0&&W<1&&av(Ce,ke,Ut.dive.value,Ut.dive.value,re,Un,Fr*(1-W)),l===4?(Ce.save(),Ce.translate(0,innerHeight*((1-C)*.13-oe*(a?.49:.37))),R>0&&jt.draw(Ce,ke,R),Ce.restore()):jt.draw(Ce,ke),K==null||K.paint(Ce,Rt,Ut.size.value,!di),l===Ye&&!n&&Dn<3.57&&jt.gift(Ce,sn,Dn),Us&&b>8&&(Us=!1)}requestAnimationFrame(pf);
