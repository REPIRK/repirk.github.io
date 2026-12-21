var mf=Object.defineProperty;var gf=(i,e,t)=>e in i?mf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Re=(i,e,t)=>gf(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Ks=5,Fr=6,is=7,ur=8,Yt=9;let Ne,In,Xn,Ga,nu,iu,gs,Ca,zr,ll,Fn=!1,di=0,Bc,cl;const Vr=[],_f=[new URL(""+new URL("night-B-zBROK5.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("waves-D7qT3qyA.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("embers-8TFW_eN3.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("reach-D7MwCSHC.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("birds-IPBhoztm.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("stream-B7JV-Fml.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("wind-wq_E1EQa.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("memory-CgUxOcgN.mp3",import.meta.url).href,import.meta.url),new URL(""+new URL("chime-DleXG_kj.mp3",import.meta.url).href,import.meta.url)],hl=[[.32,0,0,0,0,0,.055,0],[.29,0,.068,0,0,0,.053,.12],[.11,.36,0,0,0,0,.087,0],[.26,.28,.06,0,0,.29,0,0],[.075,0,.18,0,0,0,0,.46],[.19,0,.075,0,0,0,.13,0],[0,0,.037,0,.24,.12,.049,0],[.24,0,.118,0,0,0,.032,.08],[.21,0,.06,0,0,0,.05,.17],[.18,0,.13,0,0,0,.046,.3]];let Li,ul,lo,fr,co=!1;function vf(i,e,t){if(e||(co=!1),!Fn)return;const n=Ne.currentTime,r=di===3||di===2?t:0;if(Xn.frequency.setTargetAtTime(12600*Math.exp(-3.28*r),n,.16),fr&&fr.pan.setTargetAtTime(Math.min(.87,Math.max(-.87,i)),n,.12),!co&&e&&ul&&di===0){co=!0;const s=Ne.createBufferSource(),a=Ne.createGain();fr=Ne.createStereoPanner(),fr.pan.value=Math.min(.86,Math.max(-.86,i)),s.buffer=ul,a.gain.value=.206,s.connect(fr).connect(a).connect(Xn),s.onended=()=>{lo===s&&(fr=void 0,lo=void 0)},s.start(),lo=s}}function ru(i){Li=Ne.createBufferSource(),Li.buffer=i,Li.loop=!0,Li.connect(Vr[7]),Li.start()}function xf(i,e,t,n=0,r=0,s=0){if(!Fn||!zr)return;const a=Math.exp(-((t-1.72)**2)*81),o=Ne.currentTime;nu.playbackRate.setTargetAtTime(.74+.085*r,o,.11),iu.frequency.setTargetAtTime(1230+1110*Math.abs(r)-420*s,o,.13),gs.gain.setTargetAtTime(.18*s,o,.22),Ca.gain.setTargetAtTime(1-.95*n,o,.096),ll.pan.setTargetAtTime(Math.min(.93,Math.max(-.93,i)),o,.068),zr.gain.setTargetAtTime(.39*e+.31*a,o,.121)}function su(i){if(Fn&&i!==di&&(i===4||i===Yt)&&Li){const e=Vr[7],t=Ne.currentTime;e.gain.setTargetAtTime(0,t,.21),Li.stop(t+1.45);const n=Vr[7]=Ne.createGain();n.gain.value=0,n.connect(Xn),ru(Li.buffer)}di=i,Fn&&(Vr.forEach((e,t)=>e.gain.setTargetAtTime(hl[i][t],Ne.currentTime,.86)),Xn.frequency.setTargetAtTime(i===3?510:12500,Ne.currentTime,.51))}let ho=-10;function uo(i,e,t){if(!Fn||di!==0)return;const n=Ne.createOscillator(),r=Ne.createGain(),s=Ne.createStereoPanner(),a=Ne.currentTime;n.frequency.value=[293.665,440,587.33,659.255][e],s.pan.value=Math.max(-.8,Math.min(.8,2*i-1)),r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(t,a+.032),r.gain.exponentialRampToValueAtTime(1e-4,a+1.5),n.connect(r).connect(s).connect(Xn),n.start(a),n.stop(a+1.52)}function _s(i){if(!Fn||!cl||Ne.currentTime-ho<2.5)return;ho=Ne.currentTime;const e=Ne.createBufferSource(),t=Ne.createGain();e.buffer=cl,e.playbackRate.value=.81+Math.random()*.18,Ga.pan.setTargetAtTime(Math.min(.86,Math.max(-.86,i)),ho,.04),t.gain.value=.19,e.connect(t).connect(Ga),e.start()}async function yf(){if(In=Ne.createGain(),In.gain.value=0,In.connect(Ne.destination),Xn=Ne.createBiquadFilter(),Xn.frequency.value=12e3,Ca=Ne.createGain(),Xn.connect(Ca),Ca.connect(In),Ga=Ne.createStereoPanner(),Ga.connect(In),(await Promise.allSettled(_f.map(async(e,t)=>{const n=await Ne.decodeAudioData(await(await fetch(e)).arrayBuffer());if(t===8){ul=n;return}if(t===3){cl=n;return}if(t===7){const a=Vr[t]=Ne.createGain();a.gain.value=hl[di][t],a.connect(Xn),ru(n);return}if(t===6){const a=nu=Ne.createBufferSource(),o=iu=Ne.createBiquadFilter();o.type="lowpass",o.frequency.value=1230,zr=Ne.createGain(),zr.gain.value=0,ll=Ne.createStereoPanner(),a.buffer=n,a.loop=!0,a.playbackRate.value=.74,a.connect(o).connect(zr).connect(ll).connect(In),gs=Ne.createGain(),gs.gain.value=0,zr.connect(gs);for(const[c,l]of[[.066,-.68],[.112,.52]]){const u=Ne.createDelay(.2),h=Ne.createStereoPanner();u.delayTime.value=c,h.pan.value=l,gs.connect(u).connect(h).connect(In)}a.start(0,2)}const r=Vr[t]=Ne.createGain(),s=Ne.createBufferSource();s.buffer=n,s.loop=!0,r.gain.value=hl[di][t],s.connect(r).connect(Xn),s.start()}))).every(e=>e.status==="rejected"))throw Error("No playable audio")}let au=!1;function zc(i){au=i,In&&In.gain.setTargetAtTime(Fn&&!i?.71:0,Ne.currentTime,i?.07:.38)}function Mf(i){let e=!0,t=!1;const n=i.querySelector("span");function r(){const o=!!Ne&&Ne.state==="running";Fn=t&&e&&o&&!document.hidden,n.textContent=e?o?"Sound on":"Enable sound":"Sound off",i.setAttribute("aria-pressed",String(e&&o)),i.title=e&&o?"Mute":"Play sound",t&&(In.gain.cancelScheduledValues(Ne.currentTime),In.gain.setTargetAtTime(Fn&&!au?.71:0,Ne.currentTime,Fn?.38:.1),Fn&&su(di))}function s(){if(!(!e||document.hidden))try{Ne||(Ne=new AudioContext,Ne.onstatechange=r,Bc=yf(),Bc.then(()=>{t=!0,r()}).catch(()=>{i.disabled=!0,n.textContent="No audio"})),Ne.state!=="running"&&Ne.resume().then(r).catch(r),r()}catch{i.disabled=!0,n.textContent="No audio"}}function a(o){!e||(Ne==null?void 0:Ne.state)==="running"||i.contains(o.target)||s()}for(const o of["pointerdown","pointerup","keydown","click"])document.addEventListener(o,a,!0);i.dataset.muted="false",i.onclick=()=>{e=!(e&&(Ne==null?void 0:Ne.state)==="running"),i.dataset.muted=String(!e),e?s():r()},document.addEventListener("visibilitychange",()=>{document.hidden?(r(),Ne&&Ne.suspend()):e&&s()}),s()}function Sf(i){const t=document.querySelector("#vzn").querySelector(".city"),n=t.querySelector("video"),r=t.querySelector("button"),s=document.querySelector("#vznFilm"),a=r.querySelector("span"),o=document.querySelector("#sound"),c=16.74,l=19.06,u=30.08;let h="poster",f=!1;function p(){n.pause(),t.classList.remove("bridge","running"),t.classList.add("complete"),h="complete",a.textContent="Replay bridge",r.setAttribute("aria-label","Replay bridge recording"),r.querySelector("b").textContent="↻"}function g(){h!=="poster"||n.error||(h="ready",n.preload="metadata",n.currentTime=c)}n.onloadedmetadata=()=>{h==="ready"&&Math.abs(n.currentTime-c)>.04&&(n.currentTime=c)},n.onseeked=()=>{h==="ready"&&Math.abs(n.currentTime-c)<.04&&t.classList.add("bridge")},n.onplaying=()=>{h==="playing"&&t.classList.add("bridge")},n.ontimeupdate=()=>{h==="playing"&&!n.seeking&&n.currentTime>=u&&p()},n.onerror=()=>{s.open&&s.close(),p(),r.hidden=!0,document.querySelector("#indexFilm").disabled=!0,document.querySelector("#watchVzn").disabled=!0,document.querySelector("#watchVzn").textContent="Film unavailable"},r.onclick=()=>{if(h==="playing"){p();return}h="playing",t.classList.remove("complete"),t.classList.add("running"),r.setAttribute("aria-label","Skip bridge recording"),a.textContent="Skip",r.querySelector("b").textContent="→",n.currentTime=l,n.play().catch(()=>{h==="playing"&&p()})},new IntersectionObserver(([m])=>{f=m.isIntersecting,f&&!i&&g(),!f&&h==="playing"&&p()},{threshold:0}).observe(t),document.addEventListener("keydown",m=>{if(m.key!=="Enter"||m.repeat||!f||r.hidden||m.target!==document.body||document.querySelector("dialog[open]"))return;const d=t.getBoundingClientRect();d.top<innerHeight*.5&&d.bottom>innerHeight*.5&&(m.preventDefault(),r.click())});function _(){h="film",t.classList.remove("running","bridge"),s.querySelector("div").append(n),n.controls=!0,n.muted=o.dataset.muted==="true",n.currentTime=0,s.showModal(),zc(!0),n.play().catch(()=>{})}return document.querySelector("#watchVzn").onclick=_,s.querySelectorAll("[data-cue]").forEach(m=>{m.onclick=()=>{n.currentTime=Number(m.dataset.cue),n.play().catch(()=>{})}}),s.onclose=()=>{p(),n.controls=!1,n.muted=!0,t.insertBefore(n,r),zc(!1)},document.addEventListener("visibilitychange",()=>{document.hidden&&(h==="playing"?p():h==="film"&&n.pause())}),s}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yc="180",Ef=0,kc=1,bf=2,ou=1,Tf=2,ri=3,Oi=0,on=1,bn=2,Ni=0,Gr=1,pi=2,Hc=3,Vc=4,wf=5,Ji=100,Af=101,Rf=102,Cf=103,Pf=104,Lf=200,Df=201,If=202,Uf=203,fl=204,dl=205,Nf=206,Ff=207,Of=208,Bf=209,zf=210,kf=211,Hf=212,Vf=213,Gf=214,pl=0,ml=1,gl=2,qr=3,_l=4,vl=5,xl=6,yl=7,lu=0,Wf=1,Xf=2,Fi=0,qf=1,Yf=2,jf=3,Kf=4,Zf=5,$f=6,Jf=7,cu=300,Yr=301,jr=302,Ml=303,Sl=304,$a=306,El=1e3,er=1001,bl=1002,kn=1003,Qf=1004,Zs=1005,qn=1006,fo=1007,tr=1008,$n=1009,hu=1010,uu=1011,Is=1012,Mc=1013,ir=1014,ui=1015,Vs=1016,Sc=1017,Ec=1018,Us=1020,fu=35902,du=35899,pu=1021,mu=1022,On=1023,Ns=1026,Fs=1027,gu=1028,bc=1029,_u=1030,Tc=1031,wc=1033,Pa=33776,La=33777,Da=33778,Ia=33779,Tl=35840,wl=35841,Al=35842,Rl=35843,Cl=36196,Pl=37492,Ll=37496,Dl=37808,Il=37809,Ul=37810,Nl=37811,Fl=37812,Ol=37813,Bl=37814,zl=37815,kl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,jl=36495,Kl=36283,Zl=36284,$l=36285,Jl=36286,ed=3200,td=3201,vu=0,nd=1,Di="",pn="srgb",Kr="srgb-linear",Wa="linear",dt="srgb",dr=7680,Gc=519,id=512,rd=513,sd=514,xu=515,ad=516,od=517,ld=518,cd=519,Ql=35044,Wc="300 es",Yn=2e3,Xa=2001;class Jr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xc=1234567;const ws=Math.PI/180,Os=180/Math.PI;function mi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Ac(i,e){return(i%e+e)%e}function hd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ud(i,e,t){return i!==e?(t-i)/(e-i):0}function As(i,e,t){return(1-t)*i+t*e}function fd(i,e,t,n){return As(i,e,1-Math.exp(-t*n))}function dd(i,e=1){return e-Math.abs(Ac(i,e*2)-e)}function pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _d(i,e){return i+Math.random()*(e-i)}function vd(i){return i*(.5-Math.random())}function xd(i){i!==void 0&&(Xc=i);let e=Xc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yd(i){return i*ws}function Md(i){return i*Os}function Sd(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Td(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Gn={DEG2RAD:ws,RAD2DEG:Os,generateUUID:mi,clamp:Qe,euclideanModulo:Ac,mapLinear:hd,inverseLerp:ud,lerp:As,damp:fd,pingpong:dd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:_d,randFloatSpread:vd,seededRandom:xd,degToRad:yd,radToDeg:Md,isPowerOfTwo:Sd,ceilPowerOfTwo:Ed,floorPowerOfTwo:bd,setQuaternionFromProperEuler:Td,normalize:ut,denormalize:Nn};class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gs{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3];const f=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==f||l!==p||u!==g){let m=1-o;const d=c*f+l*p+u*g+h*_,b=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){const A=Math.sqrt(E),R=Math.atan2(A,d*b);m=Math.sin(m*R)/A,o=Math.sin(o*R)/A}const y=o*b;if(c=c*m+f*y,l=l*m+p*y,u=u*m+g*y,h=h*m+_*y,m===1-o){const A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[a],f=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-o*p,e[t+2]=l*g+u*p+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),h=o(s/2),f=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const po=new U,qc=new Gs;class Ye{constructor(e,t,n,r,s,a,o,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],_=r[0],m=r[3],d=r[6],b=r[1],E=r[4],y=r[7],A=r[2],R=r[5],P=r[8];return s[0]=a*_+o*b+c*A,s[3]=a*m+o*E+c*R,s[6]=a*d+o*y+c*P,s[1]=l*_+u*b+h*A,s[4]=l*m+u*E+h*R,s[7]=l*d+u*y+h*P,s[2]=f*_+p*b+g*A,s[5]=f*m+p*E+g*R,s[8]=f*d+p*y+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*s,p=l*s-a*c,g=t*h+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*l-u*n)*_,e[2]=(o*n-r*a)*_,e[3]=f*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mo.makeScale(e,t)),this}rotate(e){return this.premultiply(mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const mo=new Ye;function yu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){const i=qa("canvas");return i.style.display="block",i}const Yc={};function Bs(i){i in Yc||(Yc[i]=!0,console.warn(i))}function Ad(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const jc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){const i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Di?Wa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:e,whitePoint:n,transfer:Wa,toXYZ:jc,fromXYZ:Kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:jc,fromXYZ:Kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}const ot=Rd();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let pr;class Cd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=qa("canvas")),pr.width=e.width,pr.height=e.height;const r=pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=gi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Pd=0;class Rc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(go(r[a].image)):s.push(go(r[a]))}else s=go(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ld=0;const _o=new U;class Qt extends Jr{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=er,r=er,s=qn,a=tr,o=On,c=$n,l=Qt.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=mi(),this.name="",this.source=new Rc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_o).x}get height(){return this.source.getSize(_o).y}get depth(){return this.source.getSize(_o).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case El:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case El:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=cu;Qt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,r=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,y=(p+1)/2,A=(d+1)/2,R=(u+f)/4,P=(h+_)/4,I=(g+m)/4;return E>y&&E>A?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=R/n,s=P/n):y>A?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=R/r,s=I/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=P/s,r=I/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(f-u)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dd extends Jr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Qt(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Rc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends Dd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Mu extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Id extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ws{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(s,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Js.subVectors(this.max,rs),mr.subVectors(e.a,rs),gr.subVectors(e.b,rs),_r.subVectors(e.c,rs),yi.subVectors(gr,mr),Mi.subVectors(_r,gr),Vi.subVectors(mr,_r);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Vi.z,Vi.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Vi.z,0,-Vi.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Vi.y,Vi.x,0];return!vo(t,mr,gr,_r,Js)||(t=[1,0,0,0,1,0,0,0,1],!vo(t,mr,gr,_r,Js))?!1:(Qs.crossVectors(yi,Mi),t=[Qs.x,Qs.y,Qs.z],vo(t,mr,gr,_r,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qn=[new U,new U,new U,new U,new U,new U,new U,new U],An=new U,$s=new Ws,mr=new U,gr=new U,_r=new U,yi=new U,Mi=new U,Vi=new U,rs=new U,Js=new U,Qs=new U,Gi=new U;function vo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Gi.fromArray(i,s);const o=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),c=e.dot(Gi),l=t.dot(Gi),u=n.dot(Gi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Ud=new Ws,ss=new U,xo=new U;class Xs{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ud.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);const t=ss.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ss,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(xo)),this.expandByPoint(ss.copy(e.center).sub(xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ei=new U,yo=new U,ea=new U,Si=new U,Mo=new U,ta=new U,So=new U;class Ja{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yo.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(yo);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ea),o=Si.dot(this.direction),c=-Si.dot(ea),l=Si.lengthSq(),u=Math.abs(1-a*a);let h,f,p,g;if(u>0)if(h=a*c-o,f=a*o-c,g=s*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+f*(f+2*c)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(yo).addScaledVector(ea,f),p}intersectSphere(e,t){ei.subVectors(e.center,this.origin);const n=ei.dot(this.direction),r=ei.dot(ei)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,r,s){Mo.subVectors(t,e),ta.subVectors(n,e),So.crossVectors(Mo,ta);let a=this.direction.dot(So),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);const c=o*this.direction.dot(ta.crossVectors(Si,ta));if(c<0)return null;const l=o*this.direction.dot(Mo.cross(Si));if(l<0||c+l>a)return null;const u=-o*Si.dot(So);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,n,r,s,a,o,c,l,u,h,f,p,g,_,m){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,h,f,p,g,_,m)}set(e,t,n,r,s,a,o,c,l,u,h,f,p,g,_,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,p=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,p=c*h,g=l*u,_=l*h;t[0]=f+_*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,p=c*h,g=l*u,_=l*h;t[0]=f-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,p=a*h,g=o*u,_=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Fd)}lookAt(e,t,n){const r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Ei.crossVectors(n,un),Ei.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ei.crossVectors(n,un)),Ei.normalize(),na.crossVectors(un,Ei),r[0]=Ei.x,r[4]=na.x,r[8]=un.x,r[1]=Ei.y,r[5]=na.y,r[9]=un.y,r[2]=Ei.z,r[6]=na.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],b=n[3],E=n[7],y=n[11],A=n[15],R=r[0],P=r[4],I=r[8],S=r[12],M=r[1],C=r[5],N=r[9],H=r[13],q=r[2],Z=r[6],G=r[10],se=r[14],W=r[3],he=r[7],de=r[11],Te=r[15];return s[0]=a*R+o*M+c*q+l*W,s[4]=a*P+o*C+c*Z+l*he,s[8]=a*I+o*N+c*G+l*de,s[12]=a*S+o*H+c*se+l*Te,s[1]=u*R+h*M+f*q+p*W,s[5]=u*P+h*C+f*Z+p*he,s[9]=u*I+h*N+f*G+p*de,s[13]=u*S+h*H+f*se+p*Te,s[2]=g*R+_*M+m*q+d*W,s[6]=g*P+_*C+m*Z+d*he,s[10]=g*I+_*N+m*G+d*de,s[14]=g*S+_*H+m*se+d*Te,s[3]=b*R+E*M+y*q+A*W,s[7]=b*P+E*C+y*Z+A*he,s[11]=b*I+E*N+y*G+A*de,s[15]=b*S+E*H+y*se+A*Te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+s*c*h-r*l*h-s*o*f+n*l*f+r*o*p-n*c*p)+_*(+t*c*p-t*l*f+s*a*f-r*a*p+r*l*u-s*c*u)+m*(+t*l*h-t*o*p-s*a*h+n*a*p+s*o*u-n*l*u)+d*(-r*o*u-t*c*h+t*o*f+r*a*h-n*a*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],b=h*m*l-_*f*l+_*c*p-o*m*p-h*c*d+o*f*d,E=g*f*l-u*m*l-g*c*p+a*m*p+u*c*d-a*f*d,y=u*_*l-g*h*l+g*o*p-a*_*p-u*o*d+a*h*d,A=g*h*c-u*_*c-g*o*f+a*_*f+u*o*m-a*h*m,R=t*b+n*E+r*y+s*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return e[0]=b*P,e[1]=(_*f*s-h*m*s-_*r*p+n*m*p+h*r*d-n*f*d)*P,e[2]=(o*m*s-_*c*s+_*r*l-n*m*l-o*r*d+n*c*d)*P,e[3]=(h*c*s-o*f*s-h*r*l+n*f*l+o*r*p-n*c*p)*P,e[4]=E*P,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*d+t*f*d)*P,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*d-t*c*d)*P,e[7]=(a*f*s-u*c*s+u*r*l-t*f*l-a*r*p+t*c*p)*P,e[8]=y*P,e[9]=(g*h*s-u*_*s-g*n*p+t*_*p+u*n*d-t*h*d)*P,e[10]=(a*_*s-g*o*s+g*n*l-t*_*l-a*n*d+t*o*d)*P,e[11]=(u*o*s-a*h*s-u*n*l+t*h*l+a*n*p-t*o*p)*P,e[12]=A*P,e[13]=(u*_*r-g*h*r+g*n*f-t*_*f-u*n*m+t*h*m)*P,e[14]=(g*o*r-a*_*r-g*n*c+t*_*c+a*n*m-t*o*m)*P,e[15]=(a*h*r-u*o*r+u*n*c-t*h*c-a*n*f+t*o*f)*P,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,f=s*l,p=s*u,g=s*h,_=a*u,m=a*h,d=o*h,b=c*l,E=c*u,y=c*h,A=n.x,R=n.y,P=n.z;return r[0]=(1-(_+d))*A,r[1]=(p+y)*A,r[2]=(g-E)*A,r[3]=0,r[4]=(p-y)*R,r[5]=(1-(f+d))*R,r[6]=(m+b)*R,r[7]=0,r[8]=(g+E)*P,r[9]=(m-b)*P,r[10]=(1-(f+_))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=vr.set(r[0],r[1],r[2]).length();const a=vr.set(r[4],r[5],r[6]).length(),o=vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Rn.copy(this);const l=1/s,u=1/a,h=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Yn,c=!1){const l=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r);let g,_;if(c)g=s/(a-s),_=a*s/(a-s);else if(o===Yn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Xa)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Yn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r);let g,_;if(c)g=1/(a-s),_=a/(a-s);else if(o===Yn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Xa)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vr=new U,Rn=new gt,Nd=new U(0,0,0),Fd=new U(1,1,1),Ei=new U,na=new U,un=new U,Zc=new gt,$c=new Gs;class Jn{constructor(e=0,t=0,n=0,r=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class Cc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Od=0;const Jc=new U,xr=new Gs,ti=new gt,ia=new U,as=new U,Bd=new U,zd=new Gs,Qc=new U(1,0,0),eh=new U(0,1,0),th=new U(0,0,1),nh={type:"added"},kd={type:"removed"},yr={type:"childadded",child:null},Eo={type:"childremoved",child:null};class Rt extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new U,t=new Jn,n=new Gs,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ye}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Qc,e)}rotateY(e){return this.rotateOnAxis(eh,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qc,e)}translateY(e){return this.translateOnAxis(eh,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(as,ia,this.up):ti.lookAt(ia,as,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(ti),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),yr.child=e,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kd),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,Bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Rt.DEFAULT_UP=new U(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new U,ni=new U,bo=new U,ii=new U,Mr=new U,Sr=new U,ih=new U,To=new U,wo=new U,Ao=new U,Ro=new pt,Co=new pt,Po=new pt;class Tn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cn.subVectors(e,t),r.cross(Cn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Cn.subVectors(r,t),ni.subVectors(n,t),bo.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(ni),c=Cn.dot(bo),l=ni.dot(ni),u=ni.dot(bo),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(l*c-o*u)*f,g=(a*u-o*c)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(o,ii.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ro.setScalar(0),Co.setScalar(0),Po.setScalar(0),Ro.fromBufferAttribute(e,t),Co.fromBufferAttribute(e,n),Po.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ro,s.x),a.addScaledVector(Co,s.y),a.addScaledVector(Po,s.z),a}static isFrontFacing(e,t,n,r){return Cn.subVectors(n,t),ni.subVectors(e,t),Cn.cross(ni).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Cn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Mr.subVectors(r,n),Sr.subVectors(s,n),To.subVectors(e,n);const c=Mr.dot(To),l=Sr.dot(To);if(c<=0&&l<=0)return t.copy(n);wo.subVectors(e,r);const u=Mr.dot(wo),h=Sr.dot(wo);if(u>=0&&h<=u)return t.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Mr,a);Ao.subVectors(e,s);const p=Mr.dot(Ao),g=Sr.dot(Ao);if(g>=0&&p<=g)return t.copy(s);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Sr,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return ih.subVectors(s,r),o=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(ih,o);const d=1/(m+_+f);return a=_*d,o=f*d,t.copy(n).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ot.workingColorSpace){if(e=Ac(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Lo(a,s,e+1/3),this.g=Lo(a,s,e),this.b=Lo(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=pn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){const n=Su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return ot.workingToColorSpace(Wt.copy(this),e),Math.round(Qe(Wt.r*255,0,255))*65536+Math.round(Qe(Wt.g*255,0,255))*256+Math.round(Qe(Wt.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,r=Wt.g,s=Wt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=pn){ot.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,r=Wt.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(ra);const n=As(bi.h,ra.h,t),r=As(bi.s,ra.s,t),s=As(bi.l,ra.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new tt;tt.NAMES=Su;let Hd=0;class Bi extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Gr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=dl,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gr&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fl&&(n.blendSrc=this.blendSrc),this.blendDst!==dl&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class rr extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new U,sa=new Ie;let Vd=0;class en{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}}class Eu extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class bu extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ht extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Gd=0;const yn=new gt,Do=new Rt,Er=new U,fn=new Ws,os=new Ws,Nt=new U;class Lt extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yu(e)?bu:Eu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Do.lookAt(e),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];os.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(fn.min,os.min),fn.expandByPoint(Nt),Nt.addVectors(fn.max,os.max),fn.expandByPoint(Nt)):(fn.expandByPoint(os.min),fn.expandByPoint(os.max))}fn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Nt.fromBufferAttribute(o,l),c&&(Er.fromBufferAttribute(e,l),Nt.add(Er)),r=Math.max(r,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new U,c[I]=new U;const l=new U,u=new U,h=new U,f=new Ie,p=new Ie,g=new Ie,_=new U,m=new U;function d(I,S,M){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,I),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),u.sub(l),h.sub(l),p.sub(f),g.sub(f);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),o[I].add(_),o[S].add(_),o[M].add(_),c[I].add(m),c[S].add(m),c[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,S=b.length;I<S;++I){const M=b[I],C=M.start,N=M.count;for(let H=C,q=C+N;H<q;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const E=new U,y=new U,A=new U,R=new U;function P(I){A.fromBufferAttribute(r,I),R.copy(A);const S=o[I];E.copy(S),E.sub(A.multiplyScalar(A.dot(S))).normalize(),y.crossVectors(R,S);const C=y.dot(c[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,C)}for(let I=0,S=b.length;I<S;++I){const M=b[I],C=M.start,N=M.count;for(let H=C,q=C+N;H<q;H+=3)P(e.getX(H+0)),P(e.getX(H+1)),P(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const r=new U,s=new U,a=new U,o=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new en(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rh=new gt,Wi=new Ja,aa=new Xs,sh=new U,oa=new U,la=new U,ca=new U,Io=new U,ha=new U,ah=new U,ua=new U;class Ot extends Rt{constructor(e=new Lt,t=new rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ha.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],h=s[c];u!==0&&(Io.fromBufferAttribute(h,e),a?ha.addScaledVector(Io,u):ha.addScaledVector(Io.sub(t),u))}t.add(ha)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),Wi.copy(e.ray).recast(e.near),!(aa.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(aa,sh)===null||Wi.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(rh.copy(s).invert(),Wi.copy(e.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,A=E;y<A;y+=3){const R=o.getX(y),P=o.getX(y+1),I=o.getX(y+2);r=fa(this,d,e,n,l,u,h,R,P,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const b=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);r=fa(this,a,e,n,l,u,h,b,E,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,A=E;y<A;y+=3){const R=y,P=y+1,I=y+2;r=fa(this,d,e,n,l,u,h,R,P,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const b=m,E=m+1,y=m+2;r=fa(this,a,e,n,l,u,h,b,E,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Wd(i,e,t,n,r,s,a,o){let c;if(e.side===on?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Oi,o),c===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ua);return l<t.near||l>t.far?null:{distance:l,point:ua.clone(),object:i}}function fa(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,oa),i.getVertexPosition(c,la),i.getVertexPosition(l,ca);const u=Wd(i,e,t,n,oa,la,ca,ah);if(u){const h=new U;Tn.getBarycoord(ah,oa,la,ca,h),r&&(u.uv=Tn.getInterpolatedAttribute(r,o,c,l,h,new Ie)),s&&(u.uv1=Tn.getInterpolatedAttribute(s,o,c,l,h,new Ie)),a&&(u.normal=Tn.getInterpolatedAttribute(a,o,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new U,materialIndex:0};Tn.getNormal(oa,la,ca,f.normal),u.face=f,u.barycoord=h}return u}class Qr extends Lt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(h,2));function g(_,m,d,b,E,y,A,R,P,I,S){const M=y/P,C=A/I,N=y/2,H=A/2,q=R/2,Z=P+1,G=I+1;let se=0,W=0;const he=new U;for(let de=0;de<G;de++){const Te=de*C-H;for(let qe=0;qe<Z;qe++){const nt=qe*M-N;he[_]=nt*b,he[m]=Te*E,he[d]=q,l.push(he.x,he.y,he.z),he[_]=0,he[m]=0,he[d]=R>0?1:-1,u.push(he.x,he.y,he.z),h.push(qe/P),h.push(1-de/I),se+=1}}for(let de=0;de<I;de++)for(let Te=0;Te<P;Te++){const qe=f+Te+Z*de,nt=f+Te+Z*(de+1),rt=f+(Te+1)+Z*(de+1),$e=f+(Te+1)+Z*de;c.push(qe,nt,$e),c.push(nt,rt,$e),W+=6}o.addGroup(p,W,S),p+=W,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Jt(i){const e={};for(let t=0;t<i.length;t++){const n=Zr(i[t]);for(const r in n)e[r]=n[r]}return e}function Xd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const qd={clone:Zr,merge:Jt};var Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Pc extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new U,oh=new Ie,lh=new Ie;class an extends Pc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,oh,lh),t.subVectors(lh,oh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ws*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const br=-90,Tr=1;class Kd extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new an(br,Tr,e,t);r.layers=this.layers,this.add(r);const s=new an(br,Tr,e,t);s.layers=this.layers,this.add(s);const a=new an(br,Tr,e,t);a.layers=this.layers,this.add(a);const o=new an(br,Tr,e,t);o.layers=this.layers,this.add(o);const c=new an(br,Tr,e,t);c.layers=this.layers,this.add(c);const l=new an(br,Tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wu extends Qt{constructor(e=[],t=Yr,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zd extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qr(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ni});s.uniforms.tEquirect.value=t;const a=new Ot(r,s),o=t.minFilter;return t.minFilter===tr&&(t.minFilter=qn),new Kd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class fi extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $d={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($d)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Qa extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Jd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $t=new U;class Ya{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),r=ut(r,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ya(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rs extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let wr;const ls=new U,Ar=new U,Rr=new U,Cr=new Ie,cs=new Ie,Au=new gt,da=new U,hs=new U,pa=new U,ch=new Ie,No=new Ie,hh=new Ie;class Ua extends Rt{constructor(e=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Lt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jd(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new Ya(n,3,0,!1)),wr.setAttribute("uv",new Ya(n,2,3,!1))}this.geometry=wr,this.material=e,this.center=new Ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),Au.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Rr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;ma(da.set(-.5,-.5,0),Rr,a,Ar,r,s),ma(hs.set(.5,-.5,0),Rr,a,Ar,r,s),ma(pa.set(.5,.5,0),Rr,a,Ar,r,s),ch.set(0,0),No.set(1,0),hh.set(1,1);let o=e.ray.intersectTriangle(da,hs,pa,!1,ls);if(o===null&&(ma(hs.set(-.5,.5,0),Rr,a,Ar,r,s),No.set(0,1),o=e.ray.intersectTriangle(da,pa,hs,!1,ls),o===null))return;const c=e.ray.origin.distanceTo(ls);c<e.near||c>e.far||t.push({distance:c,point:ls.clone(),uv:Tn.getInterpolation(ls,da,hs,pa,ch,No,hh,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ma(i,e,t,n,r,s){Cr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(cs.x=s*Cr.x-r*Cr.y,cs.y=r*Cr.x+s*Cr.y):cs.copy(Cr),i.copy(e),i.x+=cs.x,i.y+=cs.y,i.applyMatrix4(Au)}const Fo=new U,Qd=new U,ep=new Ye;class Pi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Fo.subVectors(n,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Fo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ep.getNormalMatrix(e),r=this.coplanarPoint(Fo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new Xs,tp=new Ie(.5,.5),ga=new U;class Lc{constructor(e=new Pi,t=new Pi,n=new Pi,r=new Pi,s=new Pi,a=new Pi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],p=s[7],g=s[8],_=s[9],m=s[10],d=s[11],b=s[12],E=s[13],y=s[14],A=s[15];if(r[0].setComponents(l-a,p-u,d-g,A-b).normalize(),r[1].setComponents(l+a,p+u,d+g,A+b).normalize(),r[2].setComponents(l+o,p+h,d+_,A+E).normalize(),r[3].setComponents(l-o,p-h,d-_,A-E).normalize(),n)r[4].setComponents(c,f,m,y).normalize(),r[5].setComponents(l-c,p-f,d-m,A-y).normalize();else if(r[4].setComponents(l-c,p-f,d-m,A-y).normalize(),t===Yn)r[5].setComponents(l+c,p+f,d+m,A+y).normalize();else if(t===Xa)r[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);const t=tp.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ga.x=r.normal.x>0?e.max.x:e.min.x,ga.y=r.normal.y>0?e.max.y:e.min.y,ga.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ru extends Bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ja=new U,Ka=new U,uh=new gt,us=new Ja,_a=new Xs,Oo=new U,fh=new U;class np extends Rt{constructor(e=new Lt,t=new Ru){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ja.fromBufferAttribute(t,r-1),Ka.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ja.distanceTo(Ka);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),_a.radius+=s,e.ray.intersectsSphere(_a)===!1)return;uh.copy(r).invert(),us.copy(e.ray).applyMatrix4(uh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const d=u.getX(_),b=u.getX(_+1),E=va(this,e,us,c,d,b,_);E&&t.push(E)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),d=va(this,e,us,c,_,m,g-1);d&&t.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const d=va(this,e,us,c,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){const _=va(this,e,us,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function va(i,e,t,n,r,s,a){const o=i.geometry.attributes.position;if(ja.fromBufferAttribute(o,r),Ka.fromBufferAttribute(o,s),t.distanceSqToSegment(ja,Ka,Oo,fh)>n)return;Oo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Oo);if(!(l<e.near||l>e.far))return{distance:l,point:fh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const dh=new U,ph=new U;class ip extends np{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)dh.fromBufferAttribute(t,r),ph.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+dh.distanceTo(ph);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ec extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const mh=new gt,tc=new Ja,xa=new Xs,ya=new U;class zs extends Rt{constructor(e=new Lt,t=new ec){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),xa.radius+=s,e.ray.intersectsSphere(xa)===!1)return;mh.copy(r).invert(),tc.copy(e.ray).applyMatrix4(mh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,_=p;g<_;g++){const m=l.getX(g);ya.fromBufferAttribute(h,m),gh(ya,m,c,r,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,_=p;g<_;g++)ya.fromBufferAttribute(h,g),gh(ya,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function gh(i,e,t,n,r,s,a){const o=tc.distanceSqToPoint(i);if(o<t){const c=new U;tc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Cu extends Qt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pu extends Qt{constructor(e,t,n=ir,r,s,a,o=kn,c=kn,l,u=Ns,h=1){if(u!==Ns&&u!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Lu extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Dc extends Lt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],p=[];let g=0;const _=[],m=n/2;let d=0;b(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(p,2));function b(){const y=new U,A=new U;let R=0;const P=(t-e)/n;for(let I=0;I<=s;I++){const S=[],M=I/s,C=M*(t-e)+e;for(let N=0;N<=r;N++){const H=N/r,q=H*c+o,Z=Math.sin(q),G=Math.cos(q);A.x=C*Z,A.y=-M*n+m,A.z=C*G,h.push(A.x,A.y,A.z),y.set(Z,P,G).normalize(),f.push(y.x,y.y,y.z),p.push(H,1-M),S.push(g++)}_.push(S)}for(let I=0;I<r;I++)for(let S=0;S<s;S++){const M=_[S][I],C=_[S+1][I],N=_[S+1][I+1],H=_[S][I+1];(e>0||S!==0)&&(u.push(M,C,H),R+=3),(t>0||S!==s-1)&&(u.push(C,N,H),R+=3)}l.addGroup(d,R,0),d+=R}function E(y){const A=g,R=new Ie,P=new U;let I=0;const S=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=r;N++){const q=N/r*c+o,Z=Math.cos(q),G=Math.sin(q);P.x=S*G,P.y=m*M,P.z=S*Z,h.push(P.x,P.y,P.z),f.push(0,M,0),R.x=Z*.5+.5,R.y=G*.5*M+.5,p.push(R.x,R.y),g++}for(let N=0;N<r;N++){const H=A+N,q=C+N;y===!0?u.push(q,q+1,H):u.push(q+1,q,H),I+=3}l.addGroup(d,I,y===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zi extends Lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,h=e/o,f=t/c,p=[],g=[],_=[],m=[];for(let d=0;d<u;d++){const b=d*f-a;for(let E=0;E<l;E++){const y=E*h-s;g.push(y,-b,0),_.push(0,0,1),m.push(E/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<o;b++){const E=b+l*d,y=b+l*(d+1),A=b+1+l*(d+1),R=b+1+l*d;p.push(E,y,R),p.push(y,A,R)}this.setIndex(p),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class eo extends Lt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new U,f=new U,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){const b=[],E=d/n;let y=0;d===0&&a===0?y=.5/t:d===n&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){const R=A/t;h.x=-e*Math.cos(r+R*s)*Math.sin(a+E*o),h.y=e*Math.cos(a+E*o),h.z=e*Math.sin(r+R*s)*Math.sin(a+E*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(R+y,1-E),b.push(l++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){const E=u[d][b+1],y=u[d][b],A=u[d+1][b],R=u[d+1][b+1];(d!==0||a>0)&&p.push(E,y,R),(d!==n-1||c<Math.PI)&&p.push(y,A,R)}this.setIndex(p),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Du extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vu,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rp extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sp extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ic extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ap extends Ic{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Bo=new gt,_h=new U,vh=new U;class Iu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lc,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_h.setFromMatrixPosition(e.matrixWorld),t.position.copy(_h),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),Bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xh=new gt,fs=new U,zo=new U;class op extends Iu{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fs.setFromMatrixPosition(e.matrixWorld),n.position.copy(fs),zo.copy(n.position),zo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zo),n.updateMatrixWorld(),r.makeTranslation(-fs.x,-fs.y,-fs.z),xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh,n.coordinateSystem,n.reversedDepth)}}class lp extends Ic{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new op}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Uu extends Pc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class cp extends Iu{constructor(){super(new Uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hp extends Ic{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new cp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class up extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const yh=new gt;class fp{constructor(e,t,n=0,r=1/0){this.ray=new Ja(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yh),this}intersectObject(e,t=!0,n=[]){return nc(e,this,n,t),n.sort(Mh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)nc(e[r],this,n,t);return n.sort(Mh),n}}function Mh(i,e){return i.distance-e.distance}function nc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)nc(s[a],e,t,!0)}}function Sh(i,e,t,n){const r=dp(n);switch(t){case pu:return i*e;case gu:return i*e/r.components*r.byteLength;case bc:return i*e/r.components*r.byteLength;case _u:return i*e*2/r.components*r.byteLength;case Tc:return i*e*2/r.components*r.byteLength;case mu:return i*e*3/r.components*r.byteLength;case On:return i*e*4/r.components*r.byteLength;case wc:return i*e*4/r.components*r.byteLength;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ql:case Yl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $l:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dp(i){switch(i){case $n:case hu:return{byteLength:1,components:1};case Is:case uu:case Vs:return{byteLength:2,components:1};case Sc:case Ec:return{byteLength:2,components:4};case ir:case Mc:case ui:return{byteLength:4,components:1};case fu:case du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function pp(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,H0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:_p,alphamap_pars_fragment:vp,alphatest_fragment:xp,alphatest_pars_fragment:yp,aomap_fragment:Mp,aomap_pars_fragment:Sp,batching_pars_vertex:Ep,batching_vertex:bp,begin_vertex:Tp,beginnormal_vertex:wp,bsdfs:Ap,iridescence_fragment:Rp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Ip,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:Bp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Kp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:om,envmap_vertex:$p,fog_vertex:Jp,fog_pars_vertex:Qp,fog_fragment:em,fog_pars_fragment:tm,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:rm,lights_lambert_pars_fragment:sm,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:ym,map_fragment:Mm,map_pars_fragment:Sm,map_particle_fragment:Em,map_particle_pars_fragment:bm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Im,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:jm,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:$m,shadowmap_vertex:Jm,shadowmask_pars_fragment:Qm,skinbase_vertex:e0,skinning_pars_vertex:t0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:r0,specularmap_pars_fragment:s0,tonemapping_fragment:a0,tonemapping_pars_fragment:o0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:f0,worldpos_vertex:d0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:_0,cube_vert:v0,cube_frag:x0,depth_vert:y0,depth_frag:M0,distanceRGBA_vert:S0,distanceRGBA_frag:E0,equirect_vert:b0,equirect_frag:T0,linedashed_vert:w0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:P0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:I0,meshnormal_vert:U0,meshnormal_frag:N0,meshphong_vert:F0,meshphong_frag:O0,meshphysical_vert:B0,meshphysical_frag:z0,meshtoon_vert:k0,meshtoon_frag:H0,points_vert:V0,points_frag:G0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},me={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Wn={basic:{uniforms:Jt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Jt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Jt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Jt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Jt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Jt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Jt([me.points,me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Jt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Jt([me.common,me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Jt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Jt([me.sprite,me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Jt([me.common,me.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Jt([me.lights,me.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Wn.physical={uniforms:Jt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Ma={r:0,b:0,g:0},qi=new Jn,j0=new gt;function K0(i,e,t,n,r,s,a){const o=new tt(0);let c=s===!0?0:1,l,u,h=null,f=0,p=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function _(E){let y=!1;const A=g(E);A===null?d(o,c):A&&A.isColor&&(d(A,1),y=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,y){const A=g(y);A&&(A.isCubeTexture||A.mapping===$a)?(u===void 0&&(u=new Ot(new Qr(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Zr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),qi.copy(y.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(qi)),u.material.toneMapped=ot.getTransfer(A.colorSpace)!==dt,(h!==A||f!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,p=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ot(new zi(2,2),new tn({name:"BackgroundMaterial",uniforms:Zr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ot.getTransfer(A.colorSpace)!==dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function d(E,y){E.getRGB(Ma,Tu(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,y,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),c=y,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,d(o,c)},render:_,addToRenderList:m,dispose:b}}function Z0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(M,C,N,H,q){let Z=!1;const G=h(H,N,C);s!==G&&(s=G,l(s.object)),Z=p(M,H,N,q),Z&&g(M,H,N,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(M,C,N,H),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,C,N){const H=N.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let Z=q[C.id];Z===void 0&&(Z={},q[C.id]=Z);let G=Z[H];return G===void 0&&(G=f(c()),Z[H]=G),G}function f(M){const C=[],N=[],H=[];for(let q=0;q<t;q++)C[q]=0,N[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:H,object:M,attributes:{},index:null}}function p(M,C,N,H){const q=s.attributes,Z=C.attributes;let G=0;const se=N.getAttributes();for(const W in se)if(se[W].location>=0){const de=q[W];let Te=Z[W];if(Te===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),de===void 0||de.attribute!==Te||Te&&de.data!==Te.data)return!0;G++}return s.attributesNum!==G||s.index!==H}function g(M,C,N,H){const q={},Z=C.attributes;let G=0;const se=N.getAttributes();for(const W in se)if(se[W].location>=0){let de=Z[W];de===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));const Te={};Te.attribute=de,de&&de.data&&(Te.data=de.data),q[W]=Te,G++}s.attributes=q,s.attributesNum=G,s.index=H}function _(){const M=s.newAttributes;for(let C=0,N=M.length;C<N;C++)M[C]=0}function m(M){d(M,0)}function d(M,C){const N=s.newAttributes,H=s.enabledAttributes,q=s.attributeDivisors;N[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),q[M]!==C&&(i.vertexAttribDivisor(M,C),q[M]=C)}function b(){const M=s.newAttributes,C=s.enabledAttributes;for(let N=0,H=C.length;N<H;N++)C[N]!==M[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function E(M,C,N,H,q,Z,G){G===!0?i.vertexAttribIPointer(M,C,N,q,Z):i.vertexAttribPointer(M,C,N,H,q,Z)}function y(M,C,N,H){_();const q=H.attributes,Z=N.getAttributes(),G=C.defaultAttributeValues;for(const se in Z){const W=Z[se];if(W.location>=0){let he=q[se];if(he===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),he!==void 0){const de=he.normalized,Te=he.itemSize,qe=e.get(he);if(qe===void 0)continue;const nt=qe.buffer,rt=qe.type,$e=qe.bytesPerElement,K=rt===i.INT||rt===i.UNSIGNED_INT||he.gpuType===Mc;if(he.isInterleavedBufferAttribute){const ee=he.data,ve=ee.stride,Ce=he.offset;if(ee.isInstancedInterleavedBuffer){for(let Me=0;Me<W.locationSize;Me++)d(W.location+Me,ee.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<W.locationSize;Me++)m(W.location+Me);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Me=0;Me<W.locationSize;Me++)E(W.location+Me,Te/W.locationSize,rt,de,ve*$e,(Ce+Te/W.locationSize*Me)*$e,K)}else{if(he.isInstancedBufferAttribute){for(let ee=0;ee<W.locationSize;ee++)d(W.location+ee,he.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ee=0;ee<W.locationSize;ee++)m(W.location+ee);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let ee=0;ee<W.locationSize;ee++)E(W.location+ee,Te/W.locationSize,rt,de,Te*$e,Te/W.locationSize*ee*$e,K)}}else if(G!==void 0){const de=G[se];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(W.location,de);break;case 3:i.vertexAttrib3fv(W.location,de);break;case 4:i.vertexAttrib4fv(W.location,de);break;default:i.vertexAttrib1fv(W.location,de)}}}}b()}function A(){I();for(const M in n){const C=n[M];for(const N in C){const H=C[N];for(const q in H)u(H[q].object),delete H[q];delete C[N]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const N in C){const H=C[N];for(const q in H)u(H[q].object),delete H[q];delete C[N]}delete n[M.id]}function P(M){for(const C in n){const N=n[C];if(N[M.id]===void 0)continue;const H=N[M.id];for(const q in H)u(H[q].object),delete H[q];delete N[M.id]}}function I(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function $0(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function J0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==On&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const I=P===Vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==$n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ui&&!I)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:A,maxSamples:R}}function Q0(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Pi,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const b=s?0:n,E=b*4;let y=d.clippingState||null;c.value=y,y=u(g,f,E,p);for(let A=0;A!==E;++A)y[A]=t[A];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=p+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,y=p;E!==_;++E,y+=4)a.copy(h[E]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function eg(i){let e=new WeakMap;function t(a,o){return o===Ml?a.mapping=Yr:o===Sl&&(a.mapping=jr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ml||o===Sl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Zd(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const kr=4,Eh=[.125,.215,.35,.446,.526,.582],Qi=20,ko=new Uu,bh=new tt;let Ho=null,Vo=0,Go=0,Wo=!1;const Zi=(1+Math.sqrt(5))/2,Pr=1/Zi,Th=[new U(-Zi,Pr,0),new U(Zi,Pr,0),new U(-Pr,0,Zi),new U(Pr,0,Zi),new U(0,Zi,-Pr),new U(0,Zi,Pr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],tg=new U;class wh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=tg}=s;Ho=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ho,Vo,Go),this._renderer.xr.enabled=Wo,e.scissorTest=!1,Sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yr||e.mapping===jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ho=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Vs,format:On,colorSpace:Kr,depthBuffer:!1},r=Ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(s)),this._blurMaterial=ig(s,e,t)}return r}_compileMaterial(e){const t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,ko)}_sceneToCubeUV(e,t,n,r,s){const c=new an(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(bh),h.toneMapping=Fi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new rr({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new Ot(new Qr,_);let d=!1;const b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,d=!0):(_.color.copy(bh),d=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(c.up.set(0,l[E],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[E],s.y,s.z)):y===1?(c.up.set(0,0,l[E]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[E],s.z)):(c.up.set(0,l[E],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[E]));const A=this._cubeSize;Sa(r,y*A,E>2?A:0,A,A),h.setRenderTarget(r),d&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Yr||e.mapping===jr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Sa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ko)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Th[(r-s-1)%Th.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ot(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Qi-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Qi;m>Qi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);const d=[];let b=0;for(let P=0;P<Qi;++P){const I=P/_,S=Math.exp(-I*I/2);d.push(S),P===0?b+=S:P<m&&(b+=2*S)}for(let P=0;P<d.length;P++)d[P]=d[P]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;const y=this._sizeLods[r],A=3*y*(r>E-kr?r-E+kr:0),R=4*(this._cubeSize-y);Sa(t,A,R,3*y,2*y),c.setRenderTarget(t),c.render(h,ko)}}function ng(i){const e=[],t=[],n=[];let r=i;const s=i-kr+1+Eh.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>i-kr?c=Eh[a-i+kr-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,d=1,b=new Float32Array(_*g*p),E=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let R=0;R<p;R++){const P=R%3*2/3-1,I=R>2?0:-1,S=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];b.set(S,_*g*R),E.set(f,m*g*R);const M=[R,R,R,R,R,R];y.set(M,d*g*R)}const A=new Lt;A.setAttribute("position",new en(b,_)),A.setAttribute("uv",new en(E,m)),A.setAttribute("faceIndex",new en(y,d)),e.push(A),r>kr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ah(i,e,t){const n=new vi(i,e,t);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ig(i,e,t){const n=new Float32Array(Qi),r=new U(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Rh(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Ch(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function rg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ml||c===Sl,u=c===Yr||c===jr;if(l||u){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new wh(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new wh(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function sg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ag(i,e,t,n){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(h){const f=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const b=p.array;_=p.version;for(let E=0,y=b.length;E<y;E+=3){const A=b[E+0],R=b[E+1],P=b[E+2];f.push(A,R,R,P,P,A)}}else if(g!==void 0){const b=g.array;_=g.version;for(let E=0,y=b.length/3-1;E<y;E+=3){const A=E+0,R=E+1,P=E+2;f.push(A,R,R,P,P,A)}}else return;const m=new(yu(f)?bu:Eu)(f,1);m.version=_;const d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){const f=s.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function og(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,s,f*a),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*a,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,_,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*_[b];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function lg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function cg(i,e,t){const n=new WeakMap,r=new pt;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let E=0;p===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let y=o.attributes.position.count*E,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const R=new Float32Array(y*A*4*h),P=new Mu(R,y,A,h);P.type=ui,P.needsUpdate=!0;const I=E*4;for(let M=0;M<h;M++){const C=m[M],N=d[M],H=b[M],q=y*A*4*M;for(let Z=0;Z<C.count;Z++){const G=Z*I;p===!0&&(r.fromBufferAttribute(C,Z),R[q+G+0]=r.x,R[q+G+1]=r.y,R[q+G+2]=r.z,R[q+G+3]=0),g===!0&&(r.fromBufferAttribute(N,Z),R[q+G+4]=r.x,R[q+G+5]=r.y,R[q+G+6]=r.z,R[q+G+7]=0),_===!0&&(r.fromBufferAttribute(H,Z),R[q+G+8]=r.x,R[q+G+9]=r.y,R[q+G+10]=r.z,R[q+G+11]=H.itemSize===4?r.w:1)}}f={count:h,texture:P,size:new Ie(y,A)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function hg(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const Fu=new Qt,Ph=new Pu(1,1),Ou=new Mu,Bu=new Id,zu=new wu,Lh=[],Dh=[],Ih=new Float32Array(16),Uh=new Float32Array(9),Nh=new Float32Array(4);function es(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Lh[r];if(s===void 0&&(s=new Float32Array(r),Lh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function to(i,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ug(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function mg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),It(t,n)}}function gg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),It(t,n)}}function _g(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),It(t,n)}}function vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Sg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function wg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ph.compareFunction=xu,s=Ph):s=Fu,t.setTexture2D(e||s,r)}function Ag(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Bu,r)}function Rg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||zu,r)}function Cg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ou,r)}function Pg(i){switch(i){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return Eg;case 36295:return bg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Lg(i,e){i.uniform1fv(this.addr,e)}function Dg(i,e){const t=es(e,this.size,2);i.uniform2fv(this.addr,t)}function Ig(i,e){const t=es(e,this.size,3);i.uniform3fv(this.addr,t)}function Ug(i,e){const t=es(e,this.size,4);i.uniform4fv(this.addr,t)}function Ng(i,e){const t=es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fg(i,e){const t=es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Og(i,e){const t=es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bg(i,e){i.uniform1iv(this.addr,e)}function zg(i,e){i.uniform2iv(this.addr,e)}function kg(i,e){i.uniform3iv(this.addr,e)}function Hg(i,e){i.uniform4iv(this.addr,e)}function Vg(i,e){i.uniform1uiv(this.addr,e)}function Gg(i,e){i.uniform2uiv(this.addr,e)}function Wg(i,e){i.uniform3uiv(this.addr,e)}function Xg(i,e){i.uniform4uiv(this.addr,e)}function qg(i,e,t){const n=this.cache,r=e.length,s=to(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Fu,s[a])}function Yg(i,e,t){const n=this.cache,r=e.length,s=to(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Bu,s[a])}function jg(i,e,t){const n=this.cache,r=e.length,s=to(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||zu,s[a])}function Kg(i,e,t){const n=this.cache,r=e.length,s=to(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ou,s[a])}function Zg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ig;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Kg}}class $g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pg(t.type)}}class Jg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}}class Qg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Xo=/(\w+)(\])?(\[|\.)?/g;function Fh(i,e){i.seq.push(e),i.map[e.id]=e}function e_(i,e,t){const n=i.name,r=n.length;for(Xo.lastIndex=0;;){const s=Xo.exec(n),a=Xo.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Fh(t,l===void 0?new $g(o,i,e):new Jg(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Qg(o),Fh(t,h)),t=h}}}class Na{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);e_(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Oh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const t_=37297;let n_=0;function i_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Bh=new Ye;function r_(i){ot._getMatrix(Bh,ot.workingColorSpace,i);const e=`mat3( ${Bh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Wa:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+i_(i.getShaderSource(e),o)}else return s}function s_(i,e){const t=r_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a_(i,e){let t;switch(e){case qf:t="Linear";break;case Yf:t="Reinhard";break;case jf:t="Cineon";break;case Kf:t="ACESFilmic";break;case $f:t="AgX";break;case Jf:t="Neutral";break;case Zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ea=new U;function o_(){ot.getLuminanceCoefficients(Ea);const i=Ea.x.toFixed(4),e=Ea.y.toFixed(4),t=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function c_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vs(i){return i!==""}function kh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(i){return i.replace(u_,d_)}const f_=new Map;function d_(i,e){let t=Ke[e];if(t===void 0){const n=f_.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ic(t)}const p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(p_,m_)}function m_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function g_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ou?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function __(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yr:case jr:e="ENVMAP_TYPE_CUBE";break;case $a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function v_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case jr:e="ENVMAP_MODE_REFRACTION";break}return e}function x_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lu:e="ENVMAP_BLENDING_MULTIPLY";break;case Wf:e="ENVMAP_BLENDING_MIX";break;case Xf:e="ENVMAP_BLENDING_ADD";break}return e}function y_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M_(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=g_(t),l=__(t),u=v_(t),h=x_(t),f=y_(t),p=l_(t),g=c_(s),_=r.createProgram();let m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),d.length>0&&(d+=`
`)):(m=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),d=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Fi?a_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,s_("linearToOutputTexel",t.outputColorSpace),o_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),a=ic(a),a=kh(a,t),a=Hh(a,t),o=ic(o),o=kh(o,t),o=Hh(o,t),a=Vh(a),o=Vh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const E=b+m+a,y=b+d+o,A=Oh(r,r.VERTEX_SHADER,E),R=Oh(r,r.FRAGMENT_SHADER,y);r.attachShader(_,A),r.attachShader(_,R),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function P(C){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(A)||"",q=r.getShaderInfoLog(R)||"",Z=N.trim(),G=H.trim(),se=q.trim();let W=!0,he=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,R);else{const de=zh(r,A,"vertex"),Te=zh(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Z+`
`+de+`
`+Te)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(G===""||se==="")&&(he=!1);he&&(C.diagnostics={runnable:W,programLog:Z,vertexShader:{log:G,prefix:m},fragmentShader:{log:se,prefix:d}})}r.deleteShader(A),r.deleteShader(R),I=new Na(r,_),S=h_(r,_)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,t_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=R,this}let S_=0;class E_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new b_(e),t.set(e,n)),n}}class b_{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}}function T_(i,e,t,n,r,s,a){const o=new Cc,c=new E_,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,N,H){const q=N.fog,Z=H.geometry,G=S.isMeshStandardMaterial?N.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),W=se&&se.mapping===$a?se.image.height:null,he=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Te=de!==void 0?de.length:0;let qe=0;Z.morphAttributes.position!==void 0&&(qe=1),Z.morphAttributes.normal!==void 0&&(qe=2),Z.morphAttributes.color!==void 0&&(qe=3);let nt,rt,$e,K;if(he){const Ve=Wn[he];nt=Ve.vertexShader,rt=Ve.fragmentShader}else nt=S.vertexShader,rt=S.fragmentShader,c.update(S),$e=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);const ee=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ce=H.isInstancedMesh===!0,Me=H.isBatchedMesh===!0,He=!!S.map,_t=!!S.matcap,w=!!se,et=!!S.aoMap,Ue=!!S.lightMap,Ae=!!S.bumpMap,ge=!!S.normalMap,ct=!!S.displacementMap,Ee=!!S.emissiveMap,Fe=!!S.metalnessMap,vt=!!S.roughnessMap,lt=S.anisotropy>0,T=S.clearcoat>0,v=S.dispersion>0,z=S.iridescence>0,Y=S.sheen>0,Q=S.transmission>0,j=lt&&!!S.anisotropyMap,le=T&&!!S.clearcoatMap,$=T&&!!S.clearcoatNormalMap,ce=T&&!!S.clearcoatRoughnessMap,Se=z&&!!S.iridescenceMap,te=z&&!!S.iridescenceThicknessMap,pe=Y&&!!S.sheenColorMap,Pe=Y&&!!S.sheenRoughnessMap,xe=!!S.specularMap,ue=!!S.specularColorMap,Oe=!!S.specularIntensityMap,L=Q&&!!S.transmissionMap,ie=Q&&!!S.thicknessMap,ae=!!S.gradientMap,ye=!!S.alphaMap,D=S.alphaTest>0,B=!!S.alphaHash,J=!!S.extensions;let ne=Fi;S.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ne=i.toneMapping);const je={shaderID:he,shaderType:S.type,shaderName:S.name,vertexShader:nt,fragmentShader:rt,defines:S.defines,customVertexShaderID:$e,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Me,batchingColor:Me&&H._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&H.instanceColor!==null,instancingMorph:Ce&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Kr,alphaToCoverage:!!S.alphaToCoverage,map:He,matcap:_t,envMap:w,envMapMode:w&&se.mapping,envMapCubeUVHeight:W,aoMap:et,lightMap:Ue,bumpMap:Ae,normalMap:ge,displacementMap:f&&ct,emissiveMap:Ee,normalMapObjectSpace:ge&&S.normalMapType===nd,normalMapTangentSpace:ge&&S.normalMapType===vu,metalnessMap:Fe,roughnessMap:vt,anisotropy:lt,anisotropyMap:j,clearcoat:T,clearcoatMap:le,clearcoatNormalMap:$,clearcoatRoughnessMap:ce,dispersion:v,iridescence:z,iridescenceMap:Se,iridescenceThicknessMap:te,sheen:Y,sheenColorMap:pe,sheenRoughnessMap:Pe,specularMap:xe,specularColorMap:ue,specularIntensityMap:Oe,transmission:Q,transmissionMap:L,thicknessMap:ie,gradientMap:ae,opaque:S.transparent===!1&&S.blending===Gr&&S.alphaToCoverage===!1,alphaMap:ye,alphaTest:D,alphaHash:B,combine:S.combine,mapUv:He&&_(S.map.channel),aoMapUv:et&&_(S.aoMap.channel),lightMapUv:Ue&&_(S.lightMap.channel),bumpMapUv:Ae&&_(S.bumpMap.channel),normalMapUv:ge&&_(S.normalMap.channel),displacementMapUv:ct&&_(S.displacementMap.channel),emissiveMapUv:Ee&&_(S.emissiveMap.channel),metalnessMapUv:Fe&&_(S.metalnessMap.channel),roughnessMapUv:vt&&_(S.roughnessMap.channel),anisotropyMapUv:j&&_(S.anisotropyMap.channel),clearcoatMapUv:le&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:$&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(S.sheenRoughnessMap.channel),specularMapUv:xe&&_(S.specularMap.channel),specularColorMapUv:ue&&_(S.specularColorMap.channel),specularIntensityMapUv:Oe&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:ie&&_(S.thicknessMap.channel),alphaMapUv:ye&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ge||lt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(He||ye),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:qe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:He&&S.map.isVideoTexture===!0&&ot.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:Ee&&S.emissiveMap.isVideoTexture===!0&&ot.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===bn,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:J&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&S.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function d(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(M,S),E(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function E(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const M=g[S.type];let C;if(M){const N=Wn[M];C=qd.clone(N.uniforms)}else C=S.uniforms;return C}function A(S,M){let C;for(let N=0,H=u.length;N<H;N++){const q=u[N];if(q.cacheKey===M){C=q,++C.usedTimes;break}}return C===void 0&&(C=new M_(i,M,S,s),u.push(C)),C}function R(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function P(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:A,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:I}}function w_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function A_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,f,p,g,_,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=m),e++,d}function o(h,f,p,g,_,m){const d=a(h,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(h,f,p,g,_,m){const d=a(h,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||A_),n.length>1&&n.sort(f||Wh),r.length>1&&r.sort(f||Wh)}function u(){for(let h=e,f=i.length;h<f;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function R_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Xh,i.set(n,[a])):r>=s.length?(a=new Xh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function C_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new tt};break;case"SpotLight":t={position:new U,direction:new U,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function P_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let L_=0;function D_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I_(i){const e=new C_,t=P_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const r=new U,s=new gt,a=new gt;function o(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,b=0,E=0,y=0,A=0,R=0,P=0;l.sort(D_);for(let S=0,M=l.length;S<M;S++){const C=l[S],N=C.color,H=C.intensity,q=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=N.r*H,h+=N.g*H,f+=N.b*H;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],H);P++}else if(C.isDirectionalLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const se=C.shadow,W=t.get(C);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=G,p++}else if(C.isSpotLight){const G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(N).multiplyScalar(H),G.distance=q,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[_]=G;const se=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,se.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[_]=se.matrix,C.castShadow){const W=t.get(C);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=Z,y++}_++}else if(C.isRectAreaLight){const G=e.get(C);G.color.copy(N).multiplyScalar(H),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const se=C.shadow,W=t.get(C);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=G,g++}else if(C.isHemisphereLight){const G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(H),G.groundColor.copy(C.groundColor).multiplyScalar(H),n.hemi[d]=G,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==b||I.numPointShadows!==E||I.numSpotShadows!==y||I.numSpotMaps!==A||I.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=b,I.numPointShadows=E,I.numSpotShadows=y,I.numSpotMaps=A,I.numLightProbes=P,n.version=L_++)}function c(l,u){let h=0,f=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){const E=l[d];if(E.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(E.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function qh(i){const e=new I_(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function U_(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new qh(i),e.set(r,[o])):s>=a.length?(o=new qh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`;function O_(i,e,t){let n=new Lc;const r=new Ie,s=new Ie,a=new pt,o=new rp({depthPacking:td}),c=new sp,l={},u=t.maxTextureSize,h={[Oi]:on,[on]:Oi,[bn]:bn},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:N_,fragmentShader:F_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ot(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let d=this.type;this.render=function(R,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ni),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const H=d!==ri&&this.type===ri,q=d===ri&&this.type!==ri;for(let Z=0,G=R.length;Z<G;Z++){const se=R[Z],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const he=W.getFrameExtents();if(r.multiply(he),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/he.x),r.x=s.x*he.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/he.y),r.y=s.y*he.y,W.mapSize.y=s.y)),W.map===null||H===!0||q===!0){const Te=this.type!==ri?{minFilter:kn,magFilter:kn}:{};W.map!==null&&W.map.dispose(),W.map=new vi(r.x,r.y,Te),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const de=W.getViewportCount();for(let Te=0;Te<de;Te++){const qe=W.getViewport(Te);a.set(s.x*qe.x,s.y*qe.y,s.x*qe.z,s.y*qe.w),N.viewport(a),W.updateMatrices(se,Te),n=W.getFrustum(),y(P,I,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===ri&&b(W,I),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,C)};function b(R,P){const I=e.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new vi(r.x,r.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,I,f,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,I,p,_,null)}function E(R,P,I,S){let M=null;const C=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const N=M.uuid,H=P.uuid;let q=l[N];q===void 0&&(q={},l[N]=q);let Z=q[H];Z===void 0&&(Z=M.clone(),q[H]=Z,P.addEventListener("dispose",A)),M=Z}if(M.visible=P.visible,M.wireframe=P.wireframe,S===ri?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:h[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=i.properties.get(M);N.light=I}return M}function y(R,P,I,S,M){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===ri)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const H=e.update(R),q=R.material;if(Array.isArray(q)){const Z=H.groups;for(let G=0,se=Z.length;G<se;G++){const W=Z[G],he=q[W.materialIndex];if(he&&he.visible){const de=E(R,he,S,M);R.onBeforeShadow(i,R,P,I,H,de,W),i.renderBufferDirect(I,null,H,de,R,W),R.onAfterShadow(i,R,P,I,H,de,W)}}}else if(q.visible){const Z=E(R,q,S,M);R.onBeforeShadow(i,R,P,I,H,Z,null),i.renderBufferDirect(I,null,H,Z,R,null),R.onAfterShadow(i,R,P,I,H,Z,null)}}const N=R.children;for(let H=0,q=N.length;H<q;H++)y(N[H],P,I,S,M)}function A(R){R.target.removeEventListener("dispose",A);for(const I in l){const S=l[I],M=R.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const B_={[pl]:ml,[gl]:xl,[_l]:yl,[qr]:vl,[ml]:pl,[xl]:gl,[yl]:_l,[vl]:qr};function z_(i,e){function t(){let L=!1;const ie=new pt;let ae=null;const ye=new pt(0,0,0,0);return{setMask:function(D){ae!==D&&!L&&(i.colorMask(D,D,D,D),ae=D)},setLocked:function(D){L=D},setClear:function(D,B,J,ne,je){je===!0&&(D*=ne,B*=ne,J*=ne),ie.set(D,B,J,ne),ye.equals(ie)===!1&&(i.clearColor(D,B,J,ne),ye.copy(ie))},reset:function(){L=!1,ae=null,ye.set(-1,0,0,0)}}}function n(){let L=!1,ie=!1,ae=null,ye=null,D=null;return{setReversed:function(B){if(ie!==B){const J=e.get("EXT_clip_control");B?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),ie=B;const ne=D;D=null,this.setClear(ne)}},getReversed:function(){return ie},setTest:function(B){B?ee(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(B){ae!==B&&!L&&(i.depthMask(B),ae=B)},setFunc:function(B){if(ie&&(B=B_[B]),ye!==B){switch(B){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case qr:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=B}},setLocked:function(B){L=B},setClear:function(B){D!==B&&(ie&&(B=1-B),i.clearDepth(B),D=B)},reset:function(){L=!1,ae=null,ye=null,D=null,ie=!1}}}function r(){let L=!1,ie=null,ae=null,ye=null,D=null,B=null,J=null,ne=null,je=null;return{setTest:function(Ve){L||(Ve?ee(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Ve){ie!==Ve&&!L&&(i.stencilMask(Ve),ie=Ve)},setFunc:function(Ve,ht,xt){(ae!==Ve||ye!==ht||D!==xt)&&(i.stencilFunc(Ve,ht,xt),ae=Ve,ye=ht,D=xt)},setOp:function(Ve,ht,xt){(B!==Ve||J!==ht||ne!==xt)&&(i.stencilOp(Ve,ht,xt),B=Ve,J=ht,ne=xt)},setLocked:function(Ve){L=Ve},setClear:function(Ve){je!==Ve&&(i.clearStencil(Ve),je=Ve)},reset:function(){L=!1,ie=null,ae=null,ye=null,D=null,B=null,J=null,ne=null,je=null}}}const s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,E=null,y=null,A=null,R=null,P=new tt(0,0,0),I=0,S=!1,M=null,C=null,N=null,H=null,q=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,se=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=se>=2);let he=null,de={};const Te=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),nt=new pt().fromArray(Te),rt=new pt().fromArray(qe);function $e(L,ie,ae,ye){const D=new Uint8Array(4),B=i.createTexture();i.bindTexture(L,B),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<ae;J++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(ie+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return B}const K={};K[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(qr),Ae(!1),ge(kc),ee(i.CULL_FACE),et(Ni);function ee(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function ve(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Ce(L,ie){return h[L]!==ie?(i.bindFramebuffer(L,ie),h[L]=ie,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ie),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Me(L,ie){let ae=p,ye=!1;if(L){ae=f.get(ie),ae===void 0&&(ae=[],f.set(ie,ae));const D=L.textures;if(ae.length!==D.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let B=0,J=D.length;B<J;B++)ae[B]=i.COLOR_ATTACHMENT0+B;ae.length=D.length,ye=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ae)}function He(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const _t={[Ji]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};_t[Cf]=i.MIN,_t[Pf]=i.MAX;const w={[Lf]:i.ZERO,[Df]:i.ONE,[If]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Of]:i.DST_COLOR,[Nf]:i.DST_ALPHA,[Uf]:i.ONE_MINUS_SRC_COLOR,[dl]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[kf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function et(L,ie,ae,ye,D,B,J,ne,je,Ve){if(L===Ni){_===!0&&(ve(i.BLEND),_=!1);return}if(_===!1&&(ee(i.BLEND),_=!0),L!==wf){if(L!==m||Ve!==S){if((d!==Ji||y!==Ji)&&(i.blendEquation(i.FUNC_ADD),d=Ji,y=Ji),Ve)switch(L){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,E=null,A=null,R=null,P.set(0,0,0),I=0,m=L,S=Ve}return}D=D||ie,B=B||ae,J=J||ye,(ie!==d||D!==y)&&(i.blendEquationSeparate(_t[ie],_t[D]),d=ie,y=D),(ae!==b||ye!==E||B!==A||J!==R)&&(i.blendFuncSeparate(w[ae],w[ye],w[B],w[J]),b=ae,E=ye,A=B,R=J),(ne.equals(P)===!1||je!==I)&&(i.blendColor(ne.r,ne.g,ne.b,je),P.copy(ne),I=je),m=L,S=!1}function Ue(L,ie){L.side===bn?ve(i.CULL_FACE):ee(i.CULL_FACE);let ae=L.side===on;ie&&(ae=!ae),Ae(ae),L.blending===Gr&&L.transparent===!1?et(Ni):et(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const ye=L.stencilWrite;o.setTest(ye),ye&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function ge(L){L!==Ef?(ee(i.CULL_FACE),L!==C&&(L===kc?i.cullFace(i.BACK):L===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),C=L}function ct(L){L!==N&&(G&&i.lineWidth(L),N=L)}function Ee(L,ie,ae){L?(ee(i.POLYGON_OFFSET_FILL),(H!==ie||q!==ae)&&(i.polygonOffset(ie,ae),H=ie,q=ae)):ve(i.POLYGON_OFFSET_FILL)}function Fe(L){L?ee(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function vt(L){L===void 0&&(L=i.TEXTURE0+Z-1),he!==L&&(i.activeTexture(L),he=L)}function lt(L,ie,ae){ae===void 0&&(he===null?ae=i.TEXTURE0+Z-1:ae=he);let ye=de[ae];ye===void 0&&(ye={type:void 0,texture:void 0},de[ae]=ye),(ye.type!==L||ye.texture!==ie)&&(he!==ae&&(i.activeTexture(ae),he=ae),i.bindTexture(L,ie||K[L]),ye.type=L,ye.texture=ie)}function T(){const L=de[he];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(L){nt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),nt.copy(L))}function Pe(L){rt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),rt.copy(L))}function xe(L,ie){let ae=l.get(ie);ae===void 0&&(ae=new WeakMap,l.set(ie,ae));let ye=ae.get(L);ye===void 0&&(ye=i.getUniformBlockIndex(ie,L.name),ae.set(L,ye))}function ue(L,ie){const ye=l.get(ie).get(L);c.get(ie)!==ye&&(i.uniformBlockBinding(ie,ye,L.__bindingPointIndex),c.set(ie,ye))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},he=null,de={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,E=null,y=null,A=null,R=null,P=new tt(0,0,0),I=0,S=!1,M=null,C=null,N=null,H=null,q=null,nt.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:ve,bindFramebuffer:Ce,drawBuffers:Me,useProgram:He,setBlending:et,setMaterial:Ue,setFlipSided:Ae,setCullFace:ge,setLineWidth:ct,setPolygonOffset:Ee,setScissorTest:Fe,activeTexture:vt,bindTexture:lt,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:z,texImage2D:Se,texImage3D:te,updateUBOMapping:xe,uniformBlockBinding:ue,texStorage2D:$,texStorage3D:ce,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:j,compressedTexSubImage3D:le,scissor:pe,viewport:Pe,reset:Oe}}function k_(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,u=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):qa("canvas")}function _(T,v,z){let Y=1;const Q=lt(T);if((Q.width>z||Q.height>z)&&(Y=z/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor(Y*Q.width),le=Math.floor(Y*Q.height);h===void 0&&(h=g(j,le));const $=v?g(j,le):h;return $.width=j,$.height=le,$.getContext("2d").drawImage(T,0,0,j,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+le+")."),$}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,v,z,Y,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=v;if(v===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),v===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){const le=Q?Wa:ot.getTransfer(Y);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=le===dt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(T,v){let z;return T?v===null||v===ir||v===Us?z=i.DEPTH24_STENCIL8:v===ui?z=i.DEPTH32F_STENCIL8:v===Is&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ir||v===Us?z=i.DEPTH_COMPONENT24:v===ui?z=i.DEPTH_COMPONENT32F:v===Is&&(z=i.DEPTH_COMPONENT16),z}function A(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==kn&&T.minFilter!==qn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function R(T){const v=T.target;v.removeEventListener("dispose",R),I(v),v.isVideoTexture&&u.delete(v)}function P(T){const v=T.target;v.removeEventListener("dispose",P),M(v)}function I(T){const v=n.get(T);if(v.__webglInit===void 0)return;const z=T.source,Y=f.get(z);if(Y){const Q=Y[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(T),Object.keys(Y).length===0&&f.delete(z)}n.remove(T)}function S(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const z=T.source,Y=f.get(z);delete Y[v.__cacheKey],a.memory.textures--}function M(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let Q=0;Q<v.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const z=T.textures;for(let Y=0,Q=z.length;Y<Q;Y++){const j=n.get(z[Y]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(z[Y])}n.remove(T)}let C=0;function N(){C=0}function H(){const T=C;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),C+=1,T}function q(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Z(T,v){const z=n.get(T);if(T.isVideoTexture&&Fe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){const Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,T,v);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function G(T,v){const z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){K(z,T,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function se(T,v){const z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){K(z,T,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function W(T,v){const z=n.get(T);if(T.version>0&&z.__version!==T.version){ee(z,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}const he={[El]:i.REPEAT,[er]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},de={[kn]:i.NEAREST,[Qf]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},Te={[id]:i.NEVER,[cd]:i.ALWAYS,[rd]:i.LESS,[xu]:i.LEQUAL,[sd]:i.EQUAL,[ld]:i.GEQUAL,[ad]:i.GREATER,[od]:i.NOTEQUAL};function qe(T,v){if(v.type===ui&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===qn||v.magFilter===fo||v.magFilter===Zs||v.magFilter===tr||v.minFilter===qn||v.minFilter===fo||v.minFilter===Zs||v.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,he[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,he[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,he[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Te[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===kn||v.minFilter!==Zs&&v.minFilter!==tr||v.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function nt(T,v){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",R));const Y=v.source;let Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));const j=q(v);if(j!==T.__cacheKey){Q[j]===void 0&&(Q[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[j].usedTimes++;const le=Q[T.__cacheKey];le!==void 0&&(Q[T.__cacheKey].usedTimes--,le.usedTimes===0&&S(v)),T.__cacheKey=j,T.__webglTexture=Q[j].texture}return z}function rt(T,v,z){return Math.floor(Math.floor(T/z)/v)}function $e(T,v,z,Y){const j=T.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,Y,v.data);else{j.sort((te,pe)=>te.start-pe.start);let le=0;for(let te=1;te<j.length;te++){const pe=j[le],Pe=j[te],xe=pe.start+pe.count,ue=rt(Pe.start,v.width,4),Oe=rt(pe.start,v.width,4);Pe.start<=xe+1&&ue===Oe&&rt(Pe.start+Pe.count-1,v.width,4)===ue?pe.count=Math.max(pe.count,Pe.start+Pe.count-pe.start):(++le,j[le]=Pe)}j.length=le+1;const $=i.getParameter(i.UNPACK_ROW_LENGTH),ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let te=0,pe=j.length;te<pe;te++){const Pe=j[te],xe=Math.floor(Pe.start/4),ue=Math.ceil(Pe.count/4),Oe=xe%v.width,L=Math.floor(xe/v.width),ie=ue,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Oe,L,ie,ae,z,Y,v.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,$),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function K(T,v,z){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);const Q=nt(T,v),j=v.source;t.bindTexture(Y,T.__webglTexture,i.TEXTURE0+z);const le=n.get(j);if(j.version!==le.__version||Q===!0){t.activeTexture(i.TEXTURE0+z);const $=ot.getPrimaries(ot.workingColorSpace),ce=v.colorSpace===Di?null:ot.getPrimaries(v.colorSpace),Se=v.colorSpace===Di||$===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let te=_(v.image,!1,r.maxTextureSize);te=vt(v,te);const pe=s.convert(v.format,v.colorSpace),Pe=s.convert(v.type);let xe=E(v.internalFormat,pe,Pe,v.colorSpace,v.isVideoTexture);qe(Y,v);let ue;const Oe=v.mipmaps,L=v.isVideoTexture!==!0,ie=le.__version===void 0||Q===!0,ae=j.dataReady,ye=A(v,te);if(v.isDepthTexture)xe=y(v.format===Fs,v.type),ie&&(L?t.texStorage2D(i.TEXTURE_2D,1,xe,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,xe,te.width,te.height,0,pe,Pe,null));else if(v.isDataTexture)if(Oe.length>0){L&&ie&&t.texStorage2D(i.TEXTURE_2D,ye,xe,Oe[0].width,Oe[0].height);for(let D=0,B=Oe.length;D<B;D++)ue=Oe[D],L?ae&&t.texSubImage2D(i.TEXTURE_2D,D,0,0,ue.width,ue.height,pe,Pe,ue.data):t.texImage2D(i.TEXTURE_2D,D,xe,ue.width,ue.height,0,pe,Pe,ue.data);v.generateMipmaps=!1}else L?(ie&&t.texStorage2D(i.TEXTURE_2D,ye,xe,te.width,te.height),ae&&$e(v,te,pe,Pe)):t.texImage2D(i.TEXTURE_2D,0,xe,te.width,te.height,0,pe,Pe,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,xe,Oe[0].width,Oe[0].height,te.depth);for(let D=0,B=Oe.length;D<B;D++)if(ue=Oe[D],v.format!==On)if(pe!==null)if(L){if(ae)if(v.layerUpdates.size>0){const J=Sh(ue.width,ue.height,v.format,v.type);for(const ne of v.layerUpdates){const je=ue.data.subarray(ne*J/ue.data.BYTES_PER_ELEMENT,(ne+1)*J/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,ne,ue.width,ue.height,1,pe,je)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,ue.width,ue.height,te.depth,pe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,D,xe,ue.width,ue.height,te.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,ue.width,ue.height,te.depth,pe,Pe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,D,xe,ue.width,ue.height,te.depth,0,pe,Pe,ue.data)}else{L&&ie&&t.texStorage2D(i.TEXTURE_2D,ye,xe,Oe[0].width,Oe[0].height);for(let D=0,B=Oe.length;D<B;D++)ue=Oe[D],v.format!==On?pe!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,D,0,0,ue.width,ue.height,pe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,D,xe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(i.TEXTURE_2D,D,0,0,ue.width,ue.height,pe,Pe,ue.data):t.texImage2D(i.TEXTURE_2D,D,xe,ue.width,ue.height,0,pe,Pe,ue.data)}else if(v.isDataArrayTexture)if(L){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,xe,te.width,te.height,te.depth),ae)if(v.layerUpdates.size>0){const D=Sh(te.width,te.height,v.format,v.type);for(const B of v.layerUpdates){const J=te.data.subarray(B*D/te.data.BYTES_PER_ELEMENT,(B+1)*D/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,B,te.width,te.height,1,pe,Pe,J)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,Pe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,te.width,te.height,te.depth,0,pe,Pe,te.data);else if(v.isData3DTexture)L?(ie&&t.texStorage3D(i.TEXTURE_3D,ye,xe,te.width,te.height,te.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,Pe,te.data)):t.texImage3D(i.TEXTURE_3D,0,xe,te.width,te.height,te.depth,0,pe,Pe,te.data);else if(v.isFramebufferTexture){if(ie)if(L)t.texStorage2D(i.TEXTURE_2D,ye,xe,te.width,te.height);else{let D=te.width,B=te.height;for(let J=0;J<ye;J++)t.texImage2D(i.TEXTURE_2D,J,xe,D,B,0,pe,Pe,null),D>>=1,B>>=1}}else if(Oe.length>0){if(L&&ie){const D=lt(Oe[0]);t.texStorage2D(i.TEXTURE_2D,ye,xe,D.width,D.height)}for(let D=0,B=Oe.length;D<B;D++)ue=Oe[D],L?ae&&t.texSubImage2D(i.TEXTURE_2D,D,0,0,pe,Pe,ue):t.texImage2D(i.TEXTURE_2D,D,xe,pe,Pe,ue);v.generateMipmaps=!1}else if(L){if(ie){const D=lt(te);t.texStorage2D(i.TEXTURE_2D,ye,xe,D.width,D.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Pe,te)}else t.texImage2D(i.TEXTURE_2D,0,xe,pe,Pe,te);m(v)&&d(Y),le.__version=j.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ee(T,v,z){if(v.image.length!==6)return;const Y=nt(T,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);const j=n.get(Q);if(Q.version!==j.__version||Y===!0){t.activeTexture(i.TEXTURE0+z);const le=ot.getPrimaries(ot.workingColorSpace),$=v.colorSpace===Di?null:ot.getPrimaries(v.colorSpace),ce=v.colorSpace===Di||le===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const Se=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,pe=[];for(let B=0;B<6;B++)!Se&&!te?pe[B]=_(v.image[B],!0,r.maxCubemapSize):pe[B]=te?v.image[B].image:v.image[B],pe[B]=vt(v,pe[B]);const Pe=pe[0],xe=s.convert(v.format,v.colorSpace),ue=s.convert(v.type),Oe=E(v.internalFormat,xe,ue,v.colorSpace),L=v.isVideoTexture!==!0,ie=j.__version===void 0||Y===!0,ae=Q.dataReady;let ye=A(v,Pe);qe(i.TEXTURE_CUBE_MAP,v);let D;if(Se){L&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Oe,Pe.width,Pe.height);for(let B=0;B<6;B++){D=pe[B].mipmaps;for(let J=0;J<D.length;J++){const ne=D[J];v.format!==On?xe!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,0,0,ne.width,ne.height,xe,ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,Oe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,0,0,ne.width,ne.height,xe,ue,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,Oe,ne.width,ne.height,0,xe,ue,ne.data)}}}else{if(D=v.mipmaps,L&&ie){D.length>0&&ye++;const B=lt(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Oe,B.width,B.height)}for(let B=0;B<6;B++)if(te){L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,pe[B].width,pe[B].height,xe,ue,pe[B].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Oe,pe[B].width,pe[B].height,0,xe,ue,pe[B].data);for(let J=0;J<D.length;J++){const je=D[J].image[B].image;L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,0,0,je.width,je.height,xe,ue,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,Oe,je.width,je.height,0,xe,ue,je.data)}}else{L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,xe,ue,pe[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Oe,xe,ue,pe[B]);for(let J=0;J<D.length;J++){const ne=D[J];L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,0,0,xe,ue,ne.image[B]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,Oe,xe,ue,ne.image[B])}}}m(v)&&d(i.TEXTURE_CUBE_MAP),j.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ve(T,v,z,Y,Q,j){const le=s.convert(z.format,z.colorSpace),$=s.convert(z.type),ce=E(z.internalFormat,le,$,z.colorSpace),Se=n.get(v),te=n.get(z);if(te.__renderTarget=v,!Se.__hasExternalTextures){const pe=Math.max(1,v.width>>j),Pe=Math.max(1,v.height>>j);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,ce,pe,Pe,v.depth,0,le,$,null):t.texImage2D(Q,j,ce,pe,Pe,0,le,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ee(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,te.__webglTexture,0,ct(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,te.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(T,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const Y=v.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,j=y(v.stencilBuffer,Q),le=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=ct(v);Ee(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,j,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,T)}else{const Y=v.textures;for(let Q=0;Q<Y.length;Q++){const j=Y[Q],le=s.convert(j.format,j.colorSpace),$=s.convert(j.type),ce=E(j.internalFormat,le,$,j.colorSpace),Se=ct(v);z&&Ee(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ce,v.width,v.height):Ee(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ce,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ce,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);const Q=Y.__webglTexture,j=ct(v);if(v.depthTexture.format===Ns)Ee(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Fs)Ee(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function He(T){const v=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const Y=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Y}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Y=T.texture.mipmaps;Y&&Y.length>0?Me(v.__webglFramebuffer[0],T):Me(v.__webglFramebuffer,T)}else if(z){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ce(v.__webglDepthbuffer[Y],T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,j)}}else{const Y=T.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ce(v.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(T,v,z){const Y=n.get(T);v!==void 0&&ve(Y.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&He(T)}function w(T){const v=T.texture,z=n.get(T),Y=n.get(v);T.addEventListener("dispose",P);const Q=T.textures,j=T.isWebGLCubeRenderTarget===!0,le=Q.length>1;if(le||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,a.memory.textures++),j){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let ce=0;ce<v.mipmaps.length;ce++)z.__webglFramebuffer[$][ce]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(le)for(let $=0,ce=Q.length;$<ce;$++){const Se=n.get(Q[$]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ee(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){const ce=Q[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);const Se=s.convert(ce.format,ce.colorSpace),te=s.convert(ce.type),pe=E(ce.internalFormat,Se,te,ce.colorSpace,T.isXRRenderTarget===!0),Pe=ct(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,pe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),qe(i.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps&&v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)ve(z.__webglFramebuffer[$][ce],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce);else ve(z.__webglFramebuffer[$],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(v)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let $=0,ce=Q.length;$<ce;$++){const Se=Q[$],te=n.get(Se);let pe=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,te.__webglTexture),qe(pe,Se),ve(z.__webglFramebuffer,T,Se,i.COLOR_ATTACHMENT0+$,pe,0),m(Se)&&d(pe)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,Y.__webglTexture),qe($,v),v.mipmaps&&v.mipmaps.length>0)for(let ce=0;ce<v.mipmaps.length;ce++)ve(z.__webglFramebuffer[ce],T,v,i.COLOR_ATTACHMENT0,$,ce);else ve(z.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,$,0);m(v)&&d($),t.unbindTexture()}T.depthBuffer&&He(T)}function et(T){const v=T.textures;for(let z=0,Y=v.length;z<Y;z++){const Q=v[z];if(m(Q)){const j=b(T),le=n.get(Q).__webglTexture;t.bindTexture(j,le),d(j),t.unbindTexture()}}}const Ue=[],Ae=[];function ge(T){if(T.samples>0){if(Ee(T)===!1){const v=T.textures,z=T.width,Y=T.height;let Q=i.COLOR_BUFFER_BIT;const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(T),$=v.length>1;if($)for(let Se=0;Se<v.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);const ce=T.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Se=0;Se<v.length;Se++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[Se]);const te=n.get(v[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,Q,i.NEAREST),c===!0&&(Ue.length=0,Ae.length=0,Ue.push(i.COLOR_ATTACHMENT0+Se),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ue.push(j),Ae.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let Se=0;Se<v.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,le.__webglColorRenderbuffer[Se]);const te=n.get(v[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ct(T){return Math.min(r.maxSamples,T.samples)}function Ee(T){const v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Fe(T){const v=a.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function vt(T,v){const z=T.colorSpace,Y=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Kr&&z!==Di&&(ot.getTransfer(z)===dt?(Y!==On||Q!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function lt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=_t,this.setupRenderTarget=w,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ee}function H_(i,e){function t(n,r=Di){let s;const a=ot.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===Sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hu)return i.BYTE;if(n===uu)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===ir)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===On)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===gu)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===_u)return i.RG;if(n===Tc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Pa||n===La||n===Da||n===Ia)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===wl||n===Al||n===Rl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Ll)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Cl||n===Pl)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Il||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Dl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===jl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ql)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===Zl||n===$l||n===Jl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Kl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`;class W_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new tn({vertexShader:V_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X_ extends Jr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new W_,d={},b=t.getContextAttributes();let E=null,y=null;const A=[],R=[],P=new Ie;let I=null;const S=new an;S.viewport=new pt;const M=new an;M.viewport=new pt;const C=[S,M],N=new up;let H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ee=A[K];return ee===void 0&&(ee=new Uo,A[K]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(K){let ee=A[K];return ee===void 0&&(ee=new Uo,A[K]=ee),ee.getGripSpace()},this.getHand=function(K){let ee=A[K];return ee===void 0&&(ee=new Uo,A[K]=ee),ee.getHandSpace()};function Z(K){const ee=R.indexOf(K.inputSource);if(ee===-1)return;const ve=A[ee];ve!==void 0&&(ve.update(K.inputSource,K.frame,l||a),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",se);for(let K=0;K<A.length;K++){const ee=R[K];ee!==null&&(R[K]=null,A[K].disconnect(ee))}H=null,q=null,m.reset();for(const K in d)delete d[K];e.setRenderTarget(E),p=null,f=null,h=null,r=null,y=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",G),r.addEventListener("inputsourceschange",se),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ce=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=b.stencil?Fs:Ns,Ce=b.stencil?Us:ir);const He={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(He),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new vi(f.textureWidth,f.textureHeight,{format:On,type:$n,depthTexture:new Pu(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ve={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new vi(p.framebufferWidth,p.framebufferHeight,{format:On,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),$e.setContext(r),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(K){for(let ee=0;ee<K.removed.length;ee++){const ve=K.removed[ee],Ce=R.indexOf(ve);Ce>=0&&(R[Ce]=null,A[Ce].disconnect(ve))}for(let ee=0;ee<K.added.length;ee++){const ve=K.added[ee];let Ce=R.indexOf(ve);if(Ce===-1){for(let He=0;He<A.length;He++)if(He>=R.length){R.push(ve),Ce=He;break}else if(R[He]===null){R[He]=ve,Ce=He;break}if(Ce===-1)break}const Me=A[Ce];Me&&Me.connect(ve)}}const W=new U,he=new U;function de(K,ee,ve){W.setFromMatrixPosition(ee.matrixWorld),he.setFromMatrixPosition(ve.matrixWorld);const Ce=W.distanceTo(he),Me=ee.projectionMatrix.elements,He=ve.projectionMatrix.elements,_t=Me[14]/(Me[10]-1),w=Me[14]/(Me[10]+1),et=(Me[9]+1)/Me[5],Ue=(Me[9]-1)/Me[5],Ae=(Me[8]-1)/Me[0],ge=(He[8]+1)/He[0],ct=_t*Ae,Ee=_t*ge,Fe=Ce/(-Ae+ge),vt=Fe*-Ae;if(ee.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(vt),K.translateZ(Fe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Me[10]===-1)K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const lt=_t+Fe,T=w+Fe,v=ct-vt,z=Ee+(Ce-vt),Y=et*w/T*lt,Q=Ue*w/T*lt;K.projectionMatrix.makePerspective(v,z,Y,Q,lt,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Te(K,ee){ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ee=K.near,ve=K.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),N.near=M.near=S.near=ee,N.far=M.far=S.far=ve,(H!==N.near||q!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,q=N.far),N.layers.mask=K.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;const Ce=K.parent,Me=N.cameras;Te(N,Ce);for(let He=0;He<Me.length;He++)Te(Me[He],Ce);Me.length===2?de(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),qe(K,N,Ce)};function qe(K,ee,ve){ve===null?K.matrix.copy(ee.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Os*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return d[K]};let nt=null;function rt(K,ee){if(u=ee.getViewerPose(l||a),g=ee,u!==null){const ve=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ce=!1;ve.length!==N.cameras.length&&(N.cameras.length=0,Ce=!0);for(let w=0;w<ve.length;w++){const et=ve[w];let Ue=null;if(p!==null)Ue=p.getViewport(et);else{const ge=h.getViewSubImage(f,et);Ue=ge.viewport,w===0&&(e.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(y))}let Ae=C[w];Ae===void 0&&(Ae=new an,Ae.layers.enable(w),Ae.viewport=new pt,C[w]=Ae),Ae.matrix.fromArray(et.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(et.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),w===0&&(N.matrix.copy(Ae.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ce===!0&&N.cameras.push(Ae)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const w=h.getDepthInformation(ve[0]);w&&w.isValid&&w.texture&&m.init(w,r.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let w=0;w<ve.length;w++){const et=ve[w].camera;if(et){let Ue=d[et];Ue||(Ue=new Lu,d[et]=Ue);const Ae=h.getCameraImage(et);Ue.sourceTexture=Ae}}}}for(let ve=0;ve<A.length;ve++){const Ce=R[ve],Me=A[ve];Ce!==null&&Me!==void 0&&Me.update(Ce,ee,l||a)}nt&&nt(K,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const $e=new Nu;$e.setAnimationLoop(rt),this.setAnimationLoop=function(K){nt=K},this.dispose=function(){}}}const Yi=new Jn,q_=new gt;function Y_(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Tu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,b,E,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),_(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,b,E):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===on&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===on&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const b=e.get(d),E=b.envMap,y=b.envMapRotation;E&&(m.envMap.value=E,Yi.copy(y),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(Yi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function j_(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,E){const y=E.program;n.uniformBlockBinding(b,y)}function l(b,E){let y=r[b.id];y===void 0&&(g(b),y=u(b),r[b.id]=y,b.addEventListener("dispose",m));const A=E.program;n.updateUBOMapping(b,A);const R=e.render.frame;s[b.id]!==R&&(f(b),s[b.id]=R)}function u(b){const E=h();b.__bindingPointIndex=E;const y=i.createBuffer(),A=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const E=r[b.id],y=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,P=y.length;R<P;R++){const I=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,M=I.length;S<M;S++){const C=I[S];if(p(C,R,S,A)===!0){const N=C.__offset,H=Array.isArray(C.value)?C.value:[C.value];let q=0;for(let Z=0;Z<H.length;Z++){const G=H[Z],se=_(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+q,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,q),q+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,E,y,A){const R=b.value,P=E+"_"+y;if(A[P]===void 0)return typeof R=="number"||typeof R=="boolean"?A[P]=R:A[P]=R.clone(),!0;{const I=A[P];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return A[P]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(b){const E=b.uniforms;let y=0;const A=16;for(let P=0,I=E.length;P<I;P++){const S=Array.isArray(E[P])?E[P]:[E[P]];for(let M=0,C=S.length;M<C;M++){const N=S[M],H=Array.isArray(N.value)?N.value:[N.value];for(let q=0,Z=H.length;q<Z;q++){const G=H[q],se=_(G),W=y%A,he=W%se.boundary,de=W+he;y+=he,de!==0&&A-de<se.storage&&(y+=A-de),N.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=se.storage}}}const R=y%A;return R>0&&(y+=A-R),b.__size=y,b.__cache={},this}function _(b){const E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function m(b){const E=b.target;E.removeEventListener("dispose",m);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function d(){for(const b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}class ku{constructor(e={}){const{canvas:t=wd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const b=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1;this._outputColorSpace=pn;let R=0,P=0,I=null,S=-1,M=null;const C=new pt,N=new pt;let H=null;const q=new tt(0);let Z=0,G=t.width,se=t.height,W=1,he=null,de=null;const Te=new pt(0,0,G,se),qe=new pt(0,0,G,se);let nt=!1;const rt=new Lc;let $e=!1,K=!1;const ee=new gt,ve=new U,Ce=new pt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function _t(){return I===null?W:1}let w=n;function et(x,F){return t.getContext(x,F)}try{const x={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yc}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",D,!1),w===null){const F="webgl2";if(w=et(F,x),w===null)throw et(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ue,Ae,ge,ct,Ee,Fe,vt,lt,T,v,z,Y,Q,j,le,$,ce,Se,te,pe,Pe,xe,ue,Oe;function L(){Ue=new sg(w),Ue.init(),xe=new H_(w,Ue),Ae=new J0(w,Ue,e,xe),ge=new z_(w,Ue),Ae.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),ct=new lg(w),Ee=new w_,Fe=new k_(w,Ue,ge,Ee,Ae,xe,ct),vt=new eg(y),lt=new rg(y),T=new pp(w),ue=new Z0(w,T),v=new ag(w,T,ct,ue),z=new hg(w,v,T,ct),te=new cg(w,Ae,Fe),$=new Q0(Ee),Y=new T_(y,vt,lt,Ue,Ae,ue,$),Q=new Y_(y,Ee),j=new R_,le=new U_(Ue),Se=new K0(y,vt,lt,ge,z,p,c),ce=new O_(y,z,Ae),Oe=new j_(w,ct,Ae,ge),pe=new $0(w,Ue,ct),Pe=new og(w,Ue,ct),ct.programs=Y.programs,y.capabilities=Ae,y.extensions=Ue,y.properties=Ee,y.renderLists=j,y.shadowMap=ce,y.state=ge,y.info=ct}L();const ie=new X_(y,w);this.xr=ie,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const x=Ue.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Ue.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(x){x!==void 0&&(W=x,this.setSize(G,se,!1))},this.getSize=function(x){return x.set(G,se)},this.setSize=function(x,F,V=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=x,se=F,t.width=Math.floor(x*W),t.height=Math.floor(F*W),V===!0&&(t.style.width=x+"px",t.style.height=F+"px"),this.setViewport(0,0,x,F)},this.getDrawingBufferSize=function(x){return x.set(G*W,se*W).floor()},this.setDrawingBufferSize=function(x,F,V){G=x,se=F,W=V,t.width=Math.floor(x*V),t.height=Math.floor(F*V),this.setViewport(0,0,x,F)},this.getCurrentViewport=function(x){return x.copy(C)},this.getViewport=function(x){return x.copy(Te)},this.setViewport=function(x,F,V,X){x.isVector4?Te.set(x.x,x.y,x.z,x.w):Te.set(x,F,V,X),ge.viewport(C.copy(Te).multiplyScalar(W).round())},this.getScissor=function(x){return x.copy(qe)},this.setScissor=function(x,F,V,X){x.isVector4?qe.set(x.x,x.y,x.z,x.w):qe.set(x,F,V,X),ge.scissor(N.copy(qe).multiplyScalar(W).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(x){ge.setScissorTest(nt=x)},this.setOpaqueSort=function(x){he=x},this.setTransparentSort=function(x){de=x},this.getClearColor=function(x){return x.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(x=!0,F=!0,V=!0){let X=0;if(x){let O=!1;if(I!==null){const oe=I.texture.format;O=oe===wc||oe===Tc||oe===bc}if(O){const oe=I.texture.type,_e=oe===$n||oe===ir||oe===Is||oe===Us||oe===Sc||oe===Ec,we=Se.getClearColor(),be=Se.getClearAlpha(),ze=we.r,ke=we.g,Le=we.b;_e?(g[0]=ze,g[1]=ke,g[2]=Le,g[3]=be,w.clearBufferuiv(w.COLOR,0,g)):(_[0]=ze,_[1]=ke,_[2]=Le,_[3]=be,w.clearBufferiv(w.COLOR,0,_))}else X|=w.COLOR_BUFFER_BIT}F&&(X|=w.DEPTH_BUFFER_BIT),V&&(X|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",D,!1),Se.dispose(),j.dispose(),le.dispose(),Ee.dispose(),vt.dispose(),lt.dispose(),z.dispose(),ue.dispose(),Oe.dispose(),Y.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",xt),ie.removeEventListener("sessionend",_n),zt.stop()};function ae(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const x=ct.autoReset,F=ce.enabled,V=ce.autoUpdate,X=ce.needsUpdate,O=ce.type;L(),ct.autoReset=x,ce.enabled=F,ce.autoUpdate=V,ce.needsUpdate=X,ce.type=O}function D(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function B(x){const F=x.target;F.removeEventListener("dispose",B),J(F)}function J(x){ne(x),Ee.remove(x)}function ne(x){const F=Ee.get(x).programs;F!==void 0&&(F.forEach(function(V){Y.releaseProgram(V)}),x.isShaderMaterial&&Y.releaseShaderCache(x))}this.renderBufferDirect=function(x,F,V,X,O,oe){F===null&&(F=Me);const _e=O.isMesh&&O.matrixWorld.determinant()<0,we=Kt(x,F,V,X,O);ge.setMaterial(X,_e);let be=V.index,ze=1;if(X.wireframe===!0){if(be=v.getWireframeAttribute(V),be===void 0)return;ze=2}const ke=V.drawRange,Le=V.attributes.position;let Je=ke.start*ze,ft=(ke.start+ke.count)*ze;oe!==null&&(Je=Math.max(Je,oe.start*ze),ft=Math.min(ft,(oe.start+oe.count)*ze)),be!==null?(Je=Math.max(Je,0),ft=Math.min(ft,be.count)):Le!=null&&(Je=Math.max(Je,0),ft=Math.min(ft,Le.count));const Tt=ft-Je;if(Tt<0||Tt===1/0)return;ue.setup(O,X,we,V,be);let yt,mt=pe;if(be!==null&&(yt=T.get(be),mt=Pe,mt.setIndex(yt)),O.isMesh)X.wireframe===!0?(ge.setLineWidth(X.wireframeLinewidth*_t()),mt.setMode(w.LINES)):mt.setMode(w.TRIANGLES);else if(O.isLine){let Be=X.linewidth;Be===void 0&&(Be=1),ge.setLineWidth(Be*_t()),O.isLineSegments?mt.setMode(w.LINES):O.isLineLoop?mt.setMode(w.LINE_LOOP):mt.setMode(w.LINE_STRIP)}else O.isPoints?mt.setMode(w.POINTS):O.isSprite&&mt.setMode(w.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))mt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Be=O._multiDrawStarts,Et=O._multiDrawCounts,at=O._multiDrawCount,cn=be?T.get(be).bytesPerElement:1,hr=Ee.get(X).currentProgram.getUniforms();for(let hn=0;hn<at;hn++)hr.setValue(w,"_gl_DrawID",hn),mt.render(Be[hn]/cn,Et[hn])}else if(O.isInstancedMesh)mt.renderInstances(Je,Tt,O.count);else if(V.isInstancedBufferGeometry){const Be=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Et=Math.min(V.instanceCount,Be);mt.renderInstances(Je,Tt,Et)}else mt.render(Je,Tt)};function je(x,F,V){x.transparent===!0&&x.side===bn&&x.forceSinglePass===!1?(x.side=on,x.needsUpdate=!0,Ge(x,F,V),x.side=Oi,x.needsUpdate=!0,Ge(x,F,V),x.side=bn):Ge(x,F,V)}this.compile=function(x,F,V=null){V===null&&(V=x),d=le.get(V),d.init(F),E.push(d),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),x!==V&&x.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();const X=new Set;return x.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const oe=O.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const we=oe[_e];je(we,V,O),X.add(we)}else je(oe,V,O),X.add(oe)}),d=E.pop(),X},this.compileAsync=function(x,F,V=null){const X=this.compile(x,F,V);return new Promise(O=>{function oe(){if(X.forEach(function(_e){Ee.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){O(x);return}setTimeout(oe,10)}Ue.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Ve=null;function ht(x){Ve&&Ve(x)}function xt(){zt.stop()}function _n(){zt.start()}const zt=new Nu;zt.setAnimationLoop(ht),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(x){Ve=x,ie.setAnimationLoop(x),x===null?zt.stop():zt.start()},ie.addEventListener("sessionstart",xt),ie.addEventListener("sessionend",_n),this.render=function(x,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(F),F=ie.getCamera()),x.isScene===!0&&x.onBeforeRender(y,x,F,I),d=le.get(x,E.length),d.init(F),E.push(d),ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),rt.setFromProjectionMatrix(ee,Yn,F.reversedDepth),K=this.localClippingEnabled,$e=$.init(this.clippingPlanes,K),m=j.get(x,b.length),m.init(),b.push(m),ie.enabled===!0&&ie.isPresenting===!0){const oe=y.xr.getDepthSensingMesh();oe!==null&&ln(oe,F,-1/0,y.sortObjects)}ln(x,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(he,de),He=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,He&&Se.addToRenderList(m,x),this.info.render.frame++,$e===!0&&$.beginShadows();const V=d.state.shadowsArray;ce.render(V,x,F),$e===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(d.setupLights(),F.isArrayCamera){const oe=F.cameras;if(O.length>0)for(let _e=0,we=oe.length;_e<we;_e++){const be=oe[_e];Vt(X,O,x,be)}He&&Se.render(x);for(let _e=0,we=oe.length;_e<we;_e++){const be=oe[_e];ki(m,x,be,be.viewport)}}else O.length>0&&Vt(X,O,x,F),He&&Se.render(x),ki(m,x,F);I!==null&&P===0&&(Fe.updateMultisampleRenderTarget(I),Fe.updateRenderTargetMipmap(I)),x.isScene===!0&&x.onAfterRender(y,x,F),ue.resetDefaultState(),S=-1,M=null,E.pop(),E.length>0?(d=E[E.length-1],$e===!0&&$.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ln(x,F,V,X){if(x.visible===!1)return;if(x.layers.test(F.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(F);else if(x.isLight)d.pushLight(x),x.castShadow&&d.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||rt.intersectsSprite(x)){X&&Ce.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ee);const _e=z.update(x),we=x.material;we.visible&&m.push(x,_e,we,V,Ce.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||rt.intersectsObject(x))){const _e=z.update(x),we=x.material;if(X&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ce.copy(x.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ce.copy(_e.boundingSphere.center)),Ce.applyMatrix4(x.matrixWorld).applyMatrix4(ee)),Array.isArray(we)){const be=_e.groups;for(let ze=0,ke=be.length;ze<ke;ze++){const Le=be[ze],Je=we[Le.materialIndex];Je&&Je.visible&&m.push(x,_e,Je,V,Ce.z,Le)}}else we.visible&&m.push(x,_e,we,V,Ce.z,null)}}const oe=x.children;for(let _e=0,we=oe.length;_e<we;_e++)ln(oe[_e],F,V,X)}function ki(x,F,V,X){const O=x.opaque,oe=x.transmissive,_e=x.transparent;d.setupLightsView(V),$e===!0&&$.setGlobalState(y.clippingPlanes,V),X&&ge.viewport(C.copy(X)),O.length>0&&We(O,F,V),oe.length>0&&We(oe,F,V),_e.length>0&&We(_e,F,V),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Vt(x,F,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new vi(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Vs:$n,minFilter:tr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const oe=d.state.transmissionRenderTarget[X.id],_e=X.viewport||C;oe.setSize(_e.z*y.transmissionResolutionScale,_e.w*y.transmissionResolutionScale);const we=y.getRenderTarget(),be=y.getActiveCubeFace(),ze=y.getActiveMipmapLevel();y.setRenderTarget(oe),y.getClearColor(q),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),He&&Se.render(V);const ke=y.toneMapping;y.toneMapping=Fi;const Le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),$e===!0&&$.setGlobalState(y.clippingPlanes,X),We(x,V,X),Fe.updateMultisampleRenderTarget(oe),Fe.updateRenderTargetMipmap(oe),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ft=0,Tt=F.length;ft<Tt;ft++){const yt=F[ft],mt=yt.object,Be=yt.geometry,Et=yt.material,at=yt.group;if(Et.side===bn&&mt.layers.test(X.layers)){const cn=Et.side;Et.side=on,Et.needsUpdate=!0,re(mt,V,X,Be,Et,at),Et.side=cn,Et.needsUpdate=!0,Je=!0}}Je===!0&&(Fe.updateMultisampleRenderTarget(oe),Fe.updateRenderTargetMipmap(oe))}y.setRenderTarget(we,be,ze),y.setClearColor(q,Z),Le!==void 0&&(X.viewport=Le),y.toneMapping=ke}function We(x,F,V){const X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,oe=x.length;O<oe;O++){const _e=x[O],we=_e.object,be=_e.geometry,ze=_e.group;let ke=_e.material;ke.allowOverride===!0&&X!==null&&(ke=X),we.layers.test(V.layers)&&re(we,F,V,be,ke,ze)}}function re(x,F,V,X,O,oe){x.onBeforeRender(y,F,V,X,O,oe),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),O.onBeforeRender(y,F,V,X,x,oe),O.transparent===!0&&O.side===bn&&O.forceSinglePass===!1?(O.side=on,O.needsUpdate=!0,y.renderBufferDirect(V,F,X,O,x,oe),O.side=Oi,O.needsUpdate=!0,y.renderBufferDirect(V,F,X,O,x,oe),O.side=bn):y.renderBufferDirect(V,F,X,O,x,oe),x.onAfterRender(y,F,V,X,O,oe)}function Ge(x,F,V){F.isScene!==!0&&(F=Me);const X=Ee.get(x),O=d.state.lights,oe=d.state.shadowsArray,_e=O.state.version,we=Y.getParameters(x,O.state,oe,F,V),be=Y.getProgramCacheKey(we);let ze=X.programs;X.environment=x.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(x.isMeshStandardMaterial?lt:vt).get(x.envMap||X.environment),X.envMapRotation=X.environment!==null&&x.envMap===null?F.environmentRotation:x.envMapRotation,ze===void 0&&(x.addEventListener("dispose",B),ze=new Map,X.programs=ze);let ke=ze.get(be);if(ke!==void 0){if(X.currentProgram===ke&&X.lightsStateVersion===_e)return Ut(x,we),ke}else we.uniforms=Y.getUniforms(x),x.onBeforeCompile(we,y),ke=Y.acquireProgram(we,be),ze.set(be,ke),X.uniforms=we.uniforms;const Le=X.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Le.clippingPlanes=$.uniform),Ut(x,we),X.needsLights=lr(x),X.lightsStateVersion=_e,X.needsLights&&(Le.ambientLightColor.value=O.state.ambient,Le.lightProbe.value=O.state.probe,Le.directionalLights.value=O.state.directional,Le.directionalLightShadows.value=O.state.directionalShadow,Le.spotLights.value=O.state.spot,Le.spotLightShadows.value=O.state.spotShadow,Le.rectAreaLights.value=O.state.rectArea,Le.ltc_1.value=O.state.rectAreaLTC1,Le.ltc_2.value=O.state.rectAreaLTC2,Le.pointLights.value=O.state.point,Le.pointLightShadows.value=O.state.pointShadow,Le.hemisphereLights.value=O.state.hemi,Le.directionalShadowMap.value=O.state.directionalShadowMap,Le.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Le.spotShadowMap.value=O.state.spotShadowMap,Le.spotLightMatrix.value=O.state.spotLightMatrix,Le.spotLightMap.value=O.state.spotLightMap,Le.pointShadowMap.value=O.state.pointShadowMap,Le.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=ke,X.uniformsList=null,ke}function st(x){if(x.uniformsList===null){const F=x.currentProgram.getUniforms();x.uniformsList=Na.seqWithValue(F.seq,x.uniforms)}return x.uniformsList}function Ut(x,F){const V=Ee.get(x);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Kt(x,F,V,X,O){F.isScene!==!0&&(F=Me),Fe.resetTextureUnits();const oe=F.fog,_e=X.isMeshStandardMaterial?F.environment:null,we=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Kr,be=(X.isMeshStandardMaterial?lt:vt).get(X.envMap||_e),ze=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ke=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!V.morphAttributes.position,Je=!!V.morphAttributes.normal,ft=!!V.morphAttributes.color;let Tt=Fi;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Tt=y.toneMapping);const yt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,mt=yt!==void 0?yt.length:0,Be=Ee.get(X),Et=d.state.lights;if($e===!0&&(K===!0||x!==M)){const Zt=x===M&&X.id===S;$.setState(X,x,Zt)}let at=!1;X.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Et.state.version||Be.outputColorSpace!==we||O.isBatchedMesh&&Be.batching===!1||!O.isBatchedMesh&&Be.batching===!0||O.isBatchedMesh&&Be.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Be.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Be.instancing===!1||!O.isInstancedMesh&&Be.instancing===!0||O.isSkinnedMesh&&Be.skinning===!1||!O.isSkinnedMesh&&Be.skinning===!0||O.isInstancedMesh&&Be.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Be.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Be.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Be.instancingMorph===!1&&O.morphTexture!==null||Be.envMap!==be||X.fog===!0&&Be.fog!==oe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==$.numPlanes||Be.numIntersection!==$.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==ke||Be.morphTargets!==Le||Be.morphNormals!==Je||Be.morphColors!==ft||Be.toneMapping!==Tt||Be.morphTargetsCount!==mt)&&(at=!0):(at=!0,Be.__version=X.version);let cn=Be.currentProgram;at===!0&&(cn=Ge(X,F,O));let hr=!1,hn=!1,ns=!1;const bt=cn.getUniforms(),vn=Be.uniforms;if(ge.useProgram(cn.program)&&(hr=!0,hn=!0,ns=!0),X.id!==S&&(S=X.id,hn=!0),hr||M!==x){ge.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),bt.setValue(w,"projectionMatrix",x.projectionMatrix),bt.setValue(w,"viewMatrix",x.matrixWorldInverse);const nn=bt.map.cameraPosition;nn!==void 0&&nn.setValue(w,ve.setFromMatrixPosition(x.matrixWorld)),Ae.logarithmicDepthBuffer&&bt.setValue(w,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&bt.setValue(w,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,hn=!0,ns=!0)}if(O.isSkinnedMesh){bt.setOptional(w,O,"bindMatrix"),bt.setOptional(w,O,"bindMatrixInverse");const Zt=O.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),bt.setValue(w,"boneTexture",Zt.boneTexture,Fe))}O.isBatchedMesh&&(bt.setOptional(w,O,"batchingTexture"),bt.setValue(w,"batchingTexture",O._matricesTexture,Fe),bt.setOptional(w,O,"batchingIdTexture"),bt.setValue(w,"batchingIdTexture",O._indirectTexture,Fe),bt.setOptional(w,O,"batchingColorTexture"),O._colorsTexture!==null&&bt.setValue(w,"batchingColorTexture",O._colorsTexture,Fe));const xn=V.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&te.update(O,V,cn),(hn||Be.receiveShadow!==O.receiveShadow)&&(Be.receiveShadow=O.receiveShadow,bt.setValue(w,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(vn.envMap.value=be,vn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(vn.envMapIntensity.value=F.environmentIntensity),hn&&(bt.setValue(w,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&or(vn,ns),oe&&X.fog===!0&&Q.refreshFogUniforms(vn,oe),Q.refreshMaterialUniforms(vn,X,W,se,d.state.transmissionRenderTarget[x.id]),Na.upload(w,st(Be),vn,Fe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Na.upload(w,st(Be),vn,Fe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&bt.setValue(w,"center",O.center),bt.setValue(w,"modelViewMatrix",O.modelViewMatrix),bt.setValue(w,"normalMatrix",O.normalMatrix),bt.setValue(w,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Zt=X.uniformsGroups;for(let nn=0,oo=Zt.length;nn<oo;nn++){const Hi=Zt[nn];Oe.update(Hi,cn),Oe.bind(Hi,cn)}}return cn}function or(x,F){x.ambientLightColor.needsUpdate=F,x.lightProbe.needsUpdate=F,x.directionalLights.needsUpdate=F,x.directionalLightShadows.needsUpdate=F,x.pointLights.needsUpdate=F,x.pointLightShadows.needsUpdate=F,x.spotLights.needsUpdate=F,x.spotLightShadows.needsUpdate=F,x.rectAreaLights.needsUpdate=F,x.hemisphereLights.needsUpdate=F}function lr(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(x,F,V){const X=Ee.get(x);X.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ee.get(x.texture).__webglTexture=F,Ee.get(x.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:V,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,F){const V=Ee.get(x);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const cr=w.createFramebuffer();this.setRenderTarget=function(x,F=0,V=0){I=x,R=F,P=V;let X=!0,O=null,oe=!1,_e=!1;if(x){const be=Ee.get(x);if(be.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(w.FRAMEBUFFER,null),X=!1;else if(be.__webglFramebuffer===void 0)Fe.setupRenderTarget(x);else if(be.__hasExternalTextures)Fe.rebindTextures(x,Ee.get(x.texture).__webglTexture,Ee.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Le=x.depthTexture;if(be.__boundDepthTexture!==Le){if(Le!==null&&Ee.has(Le)&&(x.width!==Le.image.width||x.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(x)}}const ze=x.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(_e=!0);const ke=Ee.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?O=ke[F][V]:O=ke[F],oe=!0):x.samples>0&&Fe.useMultisampledRTT(x)===!1?O=Ee.get(x).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[V]:O=ke,C.copy(x.viewport),N.copy(x.scissor),H=x.scissorTest}else C.copy(Te).multiplyScalar(W).floor(),N.copy(qe).multiplyScalar(W).floor(),H=nt;if(V!==0&&(O=cr),ge.bindFramebuffer(w.FRAMEBUFFER,O)&&X&&ge.drawBuffers(x,O),ge.viewport(C),ge.scissor(N),ge.setScissorTest(H),oe){const be=Ee.get(x.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,V)}else if(_e){const be=F;for(let ze=0;ze<x.textures.length;ze++){const ke=Ee.get(x.textures[ze]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+ze,ke.__webglTexture,V,be)}}else if(x!==null&&V!==0){const be=Ee.get(x.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,be.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(x,F,V,X,O,oe,_e,we=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ee.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){ge.bindFramebuffer(w.FRAMEBUFFER,be);try{const ze=x.textures[we],ke=ze.format,Le=ze.type;if(!Ae.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=x.width-X&&V>=0&&V<=x.height-O&&(x.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+we),w.readPixels(F,V,X,O,xe.convert(ke),xe.convert(Le),oe))}finally{const ze=I!==null?Ee.get(I).__webglFramebuffer:null;ge.bindFramebuffer(w.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(x,F,V,X,O,oe,_e,we=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ee.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be)if(F>=0&&F<=x.width-X&&V>=0&&V<=x.height-O){ge.bindFramebuffer(w.FRAMEBUFFER,be);const ze=x.textures[we],ke=ze.format,Le=ze.type;if(!Ae.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Je),w.bufferData(w.PIXEL_PACK_BUFFER,oe.byteLength,w.STREAM_READ),x.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+we),w.readPixels(F,V,X,O,xe.convert(ke),xe.convert(Le),0);const ft=I!==null?Ee.get(I).__webglFramebuffer:null;ge.bindFramebuffer(w.FRAMEBUFFER,ft);const Tt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Ad(w,Tt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Je),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,oe),w.deleteBuffer(Je),w.deleteSync(Tt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,F=null,V=0){const X=Math.pow(2,-V),O=Math.floor(x.image.width*X),oe=Math.floor(x.image.height*X),_e=F!==null?F.x:0,we=F!==null?F.y:0;Fe.setTexture2D(x,0),w.copyTexSubImage2D(w.TEXTURE_2D,V,0,0,_e,we,O,oe),ge.unbindTexture()};const df=w.createFramebuffer(),pf=w.createFramebuffer();this.copyTextureToTexture=function(x,F,V=null,X=null,O=0,oe=null){oe===null&&(O!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=O,O=0):oe=0);let _e,we,be,ze,ke,Le,Je,ft,Tt;const yt=x.isCompressedTexture?x.mipmaps[oe]:x.image;if(V!==null)_e=V.max.x-V.min.x,we=V.max.y-V.min.y,be=V.isBox3?V.max.z-V.min.z:1,ze=V.min.x,ke=V.min.y,Le=V.isBox3?V.min.z:0;else{const xn=Math.pow(2,-O);_e=Math.floor(yt.width*xn),we=Math.floor(yt.height*xn),x.isDataArrayTexture?be=yt.depth:x.isData3DTexture?be=Math.floor(yt.depth*xn):be=1,ze=0,ke=0,Le=0}X!==null?(Je=X.x,ft=X.y,Tt=X.z):(Je=0,ft=0,Tt=0);const mt=xe.convert(F.format),Be=xe.convert(F.type);let Et;F.isData3DTexture?(Fe.setTexture3D(F,0),Et=w.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Fe.setTexture2DArray(F,0),Et=w.TEXTURE_2D_ARRAY):(Fe.setTexture2D(F,0),Et=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,F.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,F.unpackAlignment);const at=w.getParameter(w.UNPACK_ROW_LENGTH),cn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),hr=w.getParameter(w.UNPACK_SKIP_PIXELS),hn=w.getParameter(w.UNPACK_SKIP_ROWS),ns=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,yt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,yt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,ze),w.pixelStorei(w.UNPACK_SKIP_ROWS,ke),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Le);const bt=x.isDataArrayTexture||x.isData3DTexture,vn=F.isDataArrayTexture||F.isData3DTexture;if(x.isDepthTexture){const xn=Ee.get(x),Zt=Ee.get(F),nn=Ee.get(xn.__renderTarget),oo=Ee.get(Zt.__renderTarget);ge.bindFramebuffer(w.READ_FRAMEBUFFER,nn.__webglFramebuffer),ge.bindFramebuffer(w.DRAW_FRAMEBUFFER,oo.__webglFramebuffer);for(let Hi=0;Hi<be;Hi++)bt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ee.get(x).__webglTexture,O,Le+Hi),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,oe,Tt+Hi)),w.blitFramebuffer(ze,ke,_e,we,Je,ft,_e,we,w.DEPTH_BUFFER_BIT,w.NEAREST);ge.bindFramebuffer(w.READ_FRAMEBUFFER,null),ge.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(O!==0||x.isRenderTargetTexture||Ee.has(x)){const xn=Ee.get(x),Zt=Ee.get(F);ge.bindFramebuffer(w.READ_FRAMEBUFFER,df),ge.bindFramebuffer(w.DRAW_FRAMEBUFFER,pf);for(let nn=0;nn<be;nn++)bt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,xn.__webglTexture,O,Le+nn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,xn.__webglTexture,O),vn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Zt.__webglTexture,oe,Tt+nn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Zt.__webglTexture,oe),O!==0?w.blitFramebuffer(ze,ke,_e,we,Je,ft,_e,we,w.COLOR_BUFFER_BIT,w.NEAREST):vn?w.copyTexSubImage3D(Et,oe,Je,ft,Tt+nn,ze,ke,_e,we):w.copyTexSubImage2D(Et,oe,Je,ft,ze,ke,_e,we);ge.bindFramebuffer(w.READ_FRAMEBUFFER,null),ge.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else vn?x.isDataTexture||x.isData3DTexture?w.texSubImage3D(Et,oe,Je,ft,Tt,_e,we,be,mt,Be,yt.data):F.isCompressedArrayTexture?w.compressedTexSubImage3D(Et,oe,Je,ft,Tt,_e,we,be,mt,yt.data):w.texSubImage3D(Et,oe,Je,ft,Tt,_e,we,be,mt,Be,yt):x.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,oe,Je,ft,_e,we,mt,Be,yt.data):x.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,oe,Je,ft,yt.width,yt.height,mt,yt.data):w.texSubImage2D(w.TEXTURE_2D,oe,Je,ft,_e,we,mt,Be,yt);w.pixelStorei(w.UNPACK_ROW_LENGTH,at),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,cn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,hr),w.pixelStorei(w.UNPACK_SKIP_ROWS,hn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ns),oe===0&&F.generateMipmaps&&w.generateMipmap(Et),ge.unbindTexture()},this.initRenderTarget=function(x){Ee.get(x).__webglFramebuffer===void 0&&Fe.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Fe.setTextureCube(x,0):x.isData3DTexture?Fe.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Fe.setTexture2DArray(x,0):Fe.setTexture2D(x,0),ge.unbindTexture()},this.resetState=function(){R=0,P=0,I=null,ge.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const Hu=i=>(i=Gn.clamp(i,0,1),i*i*(3-2*i)),k=(i,e,t)=>Hu((t-i)/(e-i)),sn=Gn.lerp;function Vu(i){const e=document.createElement("canvas"),t=e.getContext("2d");e.width=3640,e.height=760,t.font="480 540px Bodoni, Georgia, serif",t.letterSpacing="-25px",t.fillStyle="white";const n="Arkadiy Vuta",r=t.measureText(n).width,s=t.measureText("Arkadiy ").width;t.fillText(n,36,530);const a=t.getImageData(0,0,e.width,e.height).data,o=[],c=[];for(let f=3;f<a.length;f+=4)a[f]<126||(o.push(f>>2),(a[f-16]<128||a[f+16]<128||a[f-16*e.width]<128||a[f+16*e.width]<128)&&c.push(f>>2));let l=41;const u=()=>((l=Math.imul(1664525,l)+1013904223)>>>0)/4294967296,h=new Float32Array(i*4);for(let f=0;f<i;f++){const p=f%5===0?c:o,g=p[Math.floor(p.length*u())],_=g%e.width-36,m=348-Math.floor(g/e.width),d=_>=s;h.set([_/r-.5,m/r,(_-(d?s:0)-(d?r-s:s-110)/2)/(s-110),(m+(d?-274:274))/(s-110)],f*4)}return new en(h,4)}const Lr=[[0,-.61,-.11,11.8],[.86,-.265,.131,8.2],[1.57,.014,-.037,5.76],[2.33,.235,.167,3.34],[2.81,.266,.183,2.61],[3.5,.26,.184,2.38],[4.04,.133,.07,1.59],[4.55,-.174,-.12,.63],[4.88,-.254,-.054,.51],[5.42,-.142,.074,.76],[6.12,.026,.078,1.12],[6.92,0,.041,.99]],Dr=new an(53,1,.04,25),qo=new U;function K_(i,e){let t=0;for(;t<Lr.length-2&&i>Lr[t+1][0];)t++;const n=Lr[t],r=Lr[t+1],s=Lr[t-1]||n,a=Lr[t+2]||r,o=r[0]-n[0],c=Math.max(0,Math.min((i-n[0])/o,1)),l=Hu(c),u=f=>sn(n[f],r[f],l)+c*(1-c)*o*((1-c)*(r[f]-s[f])/(r[0]-s[0])-c*(a[f]-n[f])/(a[0]-n[0])),h=u(3);return Dr.aspect=e,Dr.updateProjectionMatrix(),Dr.position.set(.042*Math.sin(i*1.41),.023*Math.cos(i*1.21),.055*Math.sin(i*1.4)),Dr.updateMatrixWorld(),qo.set(u(1)*Math.min(2.15,e)*h,u(2)*h,-h).project(Dr),[qo.x*e*.5,qo.y*.5,.132/(h+Dr.position.z)]}const dn=Array.from({length:48},()=>new U);class Z_{constructor(){Re(this,"value",0);Re(this,"first",!0);Re(this,"beat",0);Re(this,"cursor",new Ie);Re(this,"speed",new Ie);Re(this,"time",0);Re(this,"seen",-1);Re(this,"resetTrail",!0);Re(this,"phase",0)}get atHome(){return this.beat===0}clearTrail(){this.resetTrail=!0}replay(){this.time=0,this.seen=-1,this.resetTrail=!0,this.value=0,this.phase=0,this.beat=0,this.speed.set(0,0),this.cursor.set(0,0)}tick(e,t,n,r,s){t<.14?this.beat=0:t>=1.13?this.beat=2:t>=.25&&t<=1.02?this.beat=1:this.first&&(this.beat=t>=.25?1:0);const a=k(.42,1,t),o=k(1,1.14,t),c=.905+.095*a+.23*o,l=n||s?t:this.beat===0?0:this.beat===1?c:1.99;if(this.first||n||s)this.value=l;else{const u=l-this.value,h=k(1.26,1.46,this.value)*(1-k(1.62,1.78,this.value)),f=1-k(.94,1.22,this.value),p=u<0?1.43-.78*f:this.value>1.1?.61-.23*h:.635;this.value+=Math.sign(u)*Math.min(Math.abs(u)*(1-Math.exp(-e*13)),e*(p+Math.max(0,Math.abs(u)-.74)*(.94-.72*f)))}return this.first&&t>.1&&(this.time=8),this.first=!1,this.time+=e,(n||this.value>.27)&&(this.time=8),this.seen<0&&this.time>1.64&&r&&(this.seen=this.time),this.seen>0&&this.time<2.84&&(this.time=Math.min(2.84,this.time+e*.48)),this.value<.7?this.phase=0:this.phase+=e*(1-k(1.15,1.55,this.value)),this.time}pose(e,t,n,r,s,a){const o=this.time,c=this.value,l=Math.min(e,2.15),u=e<.93,h=1-k(5.12,6.88,o),f=k(.005,.315,c),p=k(.246,.75,c),g=k(.675,.965,c),_=k(1.16,1.54,c),m=k(1.53,1.78,c),[d,b,E]=K_(o,e),y=Math.sin(t*1.14),A=r?n:$_;this.speed.addScaledVector(J_.copy(A).sub(this.cursor),Math.min(s,.05)*32),this.speed.multiplyScalar(Math.exp(-s*6.3)),this.cursor.addScaledVector(this.speed,Math.min(s,.05));const R=this.cursor.x*.21,P=this.cursor.y*.18;let I=sn(.021*Math.sin(t*.67)+R,d,h),S=sn(.05+.024*y+P,b,h),M=sn(.142+.004*y,E,h)*Math.min(1,e*1.72);const C=this.phase*.37+.84,N=Math.sin(C),H=l*.357*Math.cos(C),q=.049+(u?.233:.194)*Math.tanh(N*2.6);I=sn(I,(-.39+.78*p)*l,f),S=sn(S,.152-.154*Math.sin(p*4.9+.13)+.038*Math.cos(c*15),f),M=sn(M,.047+.017*Math.sin(p*Math.PI),f),I=sn(I,H,g),S=sn(S,q,g),M=sn(M,(.033+.024*Math.abs(N))*Math.min(1,e*1.52),g),I=sn(I,l*.086*(1-m),_),S=sn(S,.177-.239*m,_),M=sn(M,.084*(1-.48*m),_),a&&(I=0,S=.05);const Z=Math.max((1-k(2.23,2.98,o))*.99,k(3.34,4.4,o)*(1-k(4.86,6.75,o)),f*(1-g*.49)*(1-_));return{cx:I,cy:S,radius:M,flight:Z,orbit:C}}record(e,t,n,r){Math.hypot(e.x-dn[0].x,e.y-dn[0].y)>.38&&this.clearTrail();const s=r?0:k(.035,.2,this.value)*(1-k(.62,.85,this.value));for(let a=dn.length-1;a>=0;a--)if(!a||this.resetTrail||r)dn[a].set(e.x,e.y,t);else{const o=n*43,c=Math.max(0,a-o),l=Math.floor(c);if(dn[a].lerpVectors(dn[l],dn[l+1],c-l),s>0||dn[a].z>t*1.6){const u=t*(1.15-.95*k(0,22,a));dn[a].z=Math.min(dn[a].z,t*1.6,sn(.2,u,s))}}this.resetTrail=!1}}const $_=new Ie,J_=new Ie;function Q_(i){const e=new zi(2,2,216,112),t=new Ot(e,new tn({uniforms:i,depthWrite:!1,depthTest:!1,transparent:!0,side:bn,vertexShader:`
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
    }`}));return t.material.forceSinglePass=!0,t.frustumCulled=!1,t.renderOrder=.44,t}const Ir=i=>document.getElementById(i),ci=(i,e,t)=>i+(e-i)*t,Ze=(i,e)=>({x:i,y:e}),Sn=(i,e,t)=>Ze(ci(i.x,e.x,t),ci(i.y,e.y,t)),wi=()=>Math.min(innerHeight,innerWidth),ds=i=>Ze((i.x-innerWidth*.5)/innerHeight,.5-i.y/innerHeight),si=()=>innerWidth<=760,Hr=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),rc="av-constellation-v1",hi=[],Yh=[[.018,-.51],[.135,-.139],[.51,-.105],[.201,.103],[.339,.427],[-.016,.236],[-.315,.398],[-.208,.084],[-.498,-.121],[-.112,-.144],[.018,-.51]];for(let i=0;i<101;i++){const e=Math.min(9,Math.floor(i/10)),t=i/10-e,n=Yh[e],r=Yh[e+1];hi.push({x:ci(n[0],r[0],t)+Math.sin(t*Math.PI)*.012*Math.cos(i*.28),y:ci(n[1],r[1],t)+.013*Math.sin(Math.PI*t),t:i/100,lift:i===0})}function Cs(i,e){const t=i.length-1,n=i[t].t*e;let r=0;for(;r<t&&i[r+1].t<=n;)r++;const s=i[r],a=i[Math.min(r+1,t)],o=a.lift?s:Sn(s,a,Math.max(0,(n-s.t)/Math.max(1e-5,a.t-s.t)));return{i:r,at:o}}function ev(i){const e=i.map(c=>c.x),t=i.map(c=>c.y),n=Math.min(...e),r=Math.min(...t),s=Math.max(...e)-n,a=Math.max(...t)-r,o=Math.max(s,a,.001);return i.map(c=>({x:(c.x-n-.5*s)/o,y:(c.y-r-.5*a)/o,t:c.t,lift:c.lift}))}function Bn(i,e,t){return Ze(e.x+i.x*t,e.y+i.y*t)}function En(i,e,t,n=!1){const r=i.createRadialGradient(e.x,e.y,0,e.x,e.y,t);r.addColorStop(0,"#fffde8"),r.addColorStop(.08,n?"#bcfaff":"#ffdda6"),r.addColorStop(.24,n?"#73ccff80":"#ffb74891"),r.addColorStop(.51,n?"#2979db31":"#fd721627"),r.addColorStop(1,"#fb940000"),i.fillStyle=r,i.fillRect(e.x-t,e.y-t,2*t,2*t)}function $r(i,e,t,n){En(i,e,t*3,n),i.fillStyle=n?"#d9f9ff":"#fff2cb",i.beginPath();for(let r=0;r<8;r++){const s=r*Math.PI/4,a=r%2?t*.14:t;i.lineTo(e.x+a*.83*Math.cos(s),e.y+a*1.26*Math.sin(s))}i.fill()}function ji(i,e,t,n,r,s,a=!1,o=0,c=0,l=n){if(!e.length||t<=0)return n;const{i:u,at:h}=Cs(e,t),f=Bn(h,n,r),p=i.globalAlpha,g=new Path2D,_=[];let m;const d=[];for(let b=0;b<=u;b++){const E=e[b],y=Bn(E,n,r);E.lift||!m?g.moveTo(y.x,y.y):g.lineTo(y.x,y.y),(!m||E.lift||Hr(m,y)>Math.max(7,r*.093)||b===u)&&(_.push(y),m=y);const A=b&&!E.lift?Math.min(17,Math.ceil(Hr(y,Bn(e[b-1],n,r))/4)):1;for(let R=0;R<A;R++)d.push(Sn(y,Bn(e[Math.max(0,b-1)],n,r),R/A))}g.lineTo(f.x,f.y),i.save(),i.globalCompositeOperation="lighter",i.lineCap="round",i.lineJoin="round",i.globalAlpha=p*(1-k(.01,.46,c))*(1-.84*o),i.shadowBlur=12,i.shadowColor=a?"#68ccff":"#ff974a",i.strokeStyle=a?"#5cbaff55":"#ffc87c55",i.lineWidth=4.5,i.stroke(g),i.strokeStyle=a?"#bdeaff":"#ffe1a1",i.lineWidth=1.27,i.stroke(g),i.shadowBlur=0,i.fillStyle=a?"#afeaff":"#ffdd99";for(let b=0;b<d.length;b++){const E=d[b],y=b*.61803%1,A=k(y*.39,.6+y*.4,c),R=Sn(E,l,A),P=b*13.19+s*.87,I=2+7*y*y+Math.sin(s+P)*1.8+Math.sin(Math.PI*A)*r*.29;i.globalAlpha=p*(.37+.38*Math.sin(b*4+s*1.17)**2)*(1-.82*o)*(1-A),i.fillRect(R.x+Math.sin(P)*I,R.y+Math.cos(P)*I,1+y,1+y)}if(o>0)for(let b=0;b<_.length;b++)i.globalAlpha=p*o*(.85+.15*Math.sin(b+s)),$r(i,_[b],Math.min(1,.43+r/218)*(2.7+3.6*Math.cos(18*b)**6),a);return i.globalAlpha=p*(1-o)*(1-c),t<1&&$r(i,f,8,a),i.restore(),f}function Fa(i){const e=[.83,1.27,1.62,1.94,2.24,2.72];for(let t=0;t<5;t++)if(i<e[t+1]){const n=Math.max(0,(i-e[t])/(e[t+1]-e[t]));return(t+.32*n+.68*k(0,1,n))*.2}return 1}function tv(i,e,t,n,r,s){if(n>=3.88)return;i.save();const a=i.globalAlpha,o=Fa(n),c=k(2.72,3.8,n);i.globalCompositeOperation="lighter";const l=k(.17,.55,n)*(1-k(.78,1.56,n));if(l>0){const h=Ze(s.x+t*(si()?.06:.39),s.y+t*(si()?.36:.13)),f=r.x-h.x,p=r.y-h.y;for(const g of[-1,1]){i.beginPath();for(let _=0;_<=74;_++){const m=_/74,d=Sn(h,r,m),b=Math.sin(Math.PI*m)*(.16+g*.065*Math.sin(m*7-8*n));d.x-=p*b,d.y+=f*b,i.lineTo(d.x,d.y);const E=(m+3-1.6*n+g*.17)%1;i.globalAlpha=a*l*(.08+.68*E**6),_%2===0&&En(i,d,t*(.027+.049*E**5),g<0)}i.globalAlpha=a*l*.55,i.strokeStyle=g<0?"#99e7ff":"#ffce87",i.lineWidth=.85,i.stroke()}}const u=k(.1,.68,n)*(1-k(.74,1.34,n));i.globalAlpha=a*u*.68,En(i,r,t*.66,!0);for(let h=0;h<118&&u>0;h++){const f=h*.618034%1,p=(f+.95*n)%1,g=h*2.4+p*1.7,_=t*(1-p)**2*(.22+.94*(h*.37%1));i.globalAlpha=a*u*Math.sin(p*Math.PI)*.82,i.fillStyle=h%4?"#a9eaff":"#ffe6b4",i.fillRect(r.x+_*Math.cos(g),r.y+_*Math.sin(g),1.6,1.6)}for(let h=0;h<5;h++){const f=Bn(hi[h*20],e,t),p=k(h*.2-.014,h*.2+.02,o),g=Math.exp(-18*Math.abs(o-h*.2));i.globalAlpha=a*p*k(.75,.85,n)*(1-k(3.13,3.77,n)),$r(i,f,t*(.028+.045*g+.064*Math.sin(Math.PI*c)),!0)}if(o>0&&o<1)for(let h=1;h<=38;h++){const f=h/38,p=Bn(Cs(hi,Math.max(0,o-f*.122)).at,e,t);i.globalAlpha=a*(1-f)*.23,En(i,p,t*(.124-.084*f),!0)}if(n>=2.72){const h=k(2.72,2.83,n)*(1-k(2.83,3.44,n));i.globalAlpha=a*h*.63,En(i,e,t*1.12,!0),$r(i,e,t*.18*h,!0);const f=k(2.72,3.54,n);for(let p=0;p<320;p++){const g=p*2.4,_=p*.73129%1,m=t*(.08+f**.55*(.91+.32*_*_));i.globalAlpha=a*h*(.26+.73*_),i.fillStyle=p%5?"#b4eaff":"#ffe6b4",i.fillRect(e.x+m*Math.cos(g),e.y+m*Math.sin(g),1.6,1.6)}i.fillStyle="#abedff";for(let p=0;p<145;p++){const g=hi[p%5*20],_=p*.618%1,m=k(0,.52+.48*_,c),d=p*2.4,b=Bn(g,e,t*(1+m*(.42+_))),E=t*m*.32;i.globalAlpha=a*(1-m)*(.32+.68*_),i.fillRect(b.x+E*Math.cos(d),b.y+E*Math.sin(d),1+_,1+_)}}i.restore()}function nv(){try{const i=JSON.parse(localStorage.getItem(rc)||"[]");if(Array.isArray(i)&&i.length>1&&i.length<=512&&i.every(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)&&Math.abs(e.x)<=.51&&Math.abs(e.y)<=.51&&Number.isFinite(e.t)&&typeof e.lift=="boolean"))return i}catch{}return[]}function iv(i){if(i.length<18)return!1;const e=(a,o)=>Math.min(...i.filter(c=>c.x>=a&&c.x<=o).map(c=>c.y)),t=e(-.44,-.115),n=e(.115,.44),r=e(-.055,.055),s=i.reduce((a,o)=>a.y>o.y?a:o);return Math.abs(s.x)<.205&&s.y>.26&&Math.max(t,n)<-.18&&r>Math.max(t,n)+.065&&r<.08&&i.some(a=>a.x<-.27&&a.y>-.12)&&i.some(a=>a.x>.27&&a.y>-.12)}class rv{constructor(){Re(this,"saved",nv());Re(this,"record",[]);Re(this,"raw",[]);Re(this,"path",[]);Re(this,"replay",Ir("remember"));Re(this,"quote",Ir("recall"));Re(this,"save",Ir("keep"));Re(this,"t",0);Re(this,"stage",0);Re(this,"now",0);Re(this,"share",-1);Re(this,"offering",!1);Re(this,"near",0);Re(this,"approached",!1);Re(this,"anchor",Ze(0,0));Re(this,"end",-1);Re(this,"show",0);Re(this,"mode",-1);Re(this,"still",!1);Re(this,"userProgress",0);Re(this,"extent",0);Re(this,"starPos",Ze(0,0));Re(this,"nib",Ze(0,0));Re(this,"receiver",Ze(0,0));Re(this,"message","");Re(this,"origin",Ze(0,0));Re(this,"travel",0);Re(this,"idle",0);Re(this,"spark",0);Re(this,"pool",0);Re(this,"available",!1);Re(this,"home",Ir("home"));Re(this,"sparkTarget",Ir("sparkTarget"));Re(this,"stroke",null);Re(this,"raised",-1);Re(this,"lastNote",-1);Re(this,"speed",0);Re(this,"lastMove",-1);Re(this,"drawingOffset",0);Re(this,"visible",!1);Re(this,"lookBack",0);Re(this,"tail",0);Re(this,"play",!1);Re(this,"weight",0);Re(this,"arm",null);Re(this,"aim",null);Re(this,"joy",0);Re(this,"heart",!1);this.replay.onclick=()=>this.begin(this.message),this.save.onclick=()=>{try{this.saved.length?(localStorage.removeItem(rc),this.saved=[]):this.record.length&&(localStorage.setItem(rc,JSON.stringify(this.record)),this.saved=this.record.slice()),this.updateSave()}catch{this.save.textContent="Storage unavailable"}},this.updateSave();const e=s=>Hr(Ze(s.clientX,s.clientY),this.anchor)<Math.max(54,wi()*.109),t=s=>s.target===this.home||s.target===this.sparkTarget;this.home.addEventListener("pointerdown",s=>{!t(s)||!s.isPrimary||s.button!==0||this.stroke!==null||document.hidden||(this.offering&&e(s)&&this.take(Ze(s.clientX,s.clientY)),this.available&&(s.preventDefault(),this.stroke=s.pointerId,this.home.setPointerCapture(s.pointerId),document.documentElement.classList.add("drawing-light"),this.sample(s,!0)))}),addEventListener("pointermove",s=>{if(this.offering&&s.isPrimary&&(this.approached=t(s)&&e(s)&&s.buttons===0,this.approached||(this.near=0)),s.pointerId===this.stroke){if(!(s.buttons&1)||document.hidden||Math.abs(scrollY-this.drawingOffset)>4||s.clientX<0||s.clientX>=innerWidth||s.clientY<0||s.clientY>=innerHeight){this.collect();return}this.sample(s,!1)}}),addEventListener("pointerup",s=>{s.pointerId===this.stroke&&(s.clientX>=0&&s.clientX<innerWidth&&s.clientY>=0&&s.clientY<innerHeight&&this.sample(s,!1),this.lift())});const n=()=>{this.near=0,this.approached=!1,this.available&&this.collect()},r=s=>{s.pointerId===this.stroke&&n()};this.home.addEventListener("lostpointercapture",r),addEventListener("pointercancel",r),document.documentElement.addEventListener("pointerleave",r),addEventListener("blur",n),document.addEventListener("visibilitychange",()=>{document.hidden&&n()}),addEventListener("keydown",s=>{s.key==="Escape"&&n()})}take(e){this.drawingOffset=scrollY,this.origin=Ze(e.x/innerHeight,e.y/innerHeight),this.share=this.now,this.available=!0,this.offering=!1,this.home.classList.add("ready-to-draw"),_s(2*e.x/innerWidth-1)}get trail(){return this.record.length?this.record:this.saved}get warmth(){return this.record.length?k(.6,1.59,this.now-this.end):this.familiar?.73:0}get heartBeat(){const e=this.now-this.end;return this.heart&&!this.still&&this.mode===0?k(1.27,2.15,e)*(1-k(3.21,4.38,e)):0}get doze(){return k(8,11,this.idle)}get familiar(){return this.saved.length>0}get giving(){return this.available}sample(e,t){const n=Ze(e.clientX/innerHeight,e.clientY/innerHeight),r=this.raw.at(-1),s=r?Hr(n,r):0;if(!(!t&&s<.003)){if(this.raw.length>=512&&(this.raw=this.raw.filter((a,o,c)=>{var l;return a.lift||((l=c[o+1])==null?void 0:l.lift)||o%2===0||o===c.length-1}),this.raw.length>=512)){this.collect();return}if(t)this.speed=0;else{this.travel+=s;const a=Math.max(8,e.timeStamp-this.lastMove);this.speed=ci(this.speed,Math.min(1,s*640/a),.32),this.now-this.lastNote>.29&&(uo(e.clientX/innerWidth,Math.round(this.speed*3),.023),this.lastNote=this.now)}this.lastMove=e.timeStamp,this.raw.push({...n,t:Math.max(this.now-this.share,((r==null?void 0:r.t)??0)+.001),lift:t})}}lift(){const e=this.stroke;e!==null&&(this.stroke=null,this.raised=this.now,document.documentElement.classList.remove("drawing-light"),this.home.hasPointerCapture(e)&&this.home.releasePointerCapture(e))}disarm(){this.lift(),this.available=!1,this.home.classList.remove("ready-to-draw")}updateSave(){this.save.hidden=!this.saved.length&&!this.record.length,this.save.textContent=this.saved.length?"Forget saved constellation":"Keep my constellation on this device"}collect(){if(this.disarm(),this.end=this.now,this.raw.length>=6&&this.travel>.137*wi()/innerHeight){const e=this.raw[0].t;this.record=ev(this.raw).map(t=>({...t,t:t.t-e})),this.heart=iv(this.record),this.updateSave()}}reset(){this.disarm(),this.origin=this.nib=Ze(0,0),this.speed=0,this.lastNote=-1,this.heart=!1,this.record=[],this.path=[],this.raw=[],this.stage=0,this.share=this.end=-1,this.available=this.offering=this.approached=!1,this.near=0,this.travel=0,this.raised=-1,this.idle=0,this.lookBack=0,this.updateSave()}begin(e){this.message=e,this.t=0,this.path=this.record.length?this.record:this.saved,this.replay.hidden=!this.path.length,this.quote.textContent=this.path.length?"Do you remember this?":e}get duration(){var e;return Math.min(4.8,Math.max(1.62,(((e=this.path.at(-1))==null?void 0:e.t)||0)*1.06))}step(e,t,n,r,s,a,o,c,l,u){this.now+=e,t!==this.mode&&t===Yt&&(this.show=0),(t!==0||!c||o)&&(this.idle=0),this.mode=t,this.still=n,this.arm=this.aim=null,this.weight=0,this.joy=0,this.play=!0,this.spark=0,t===Yt&&(this.show+=e);const h=innerWidth,f=innerHeight,p=si(),g=t===0&&s<.25;this.visible=g;const _=g&&l&&!n&&!o&&!document.hidden;if(_||(this.offering=this.approached=!1,this.near=0),this.available&&(!_||Math.abs(scrollY-this.drawingOffset)>4)&&this.collect(),!g&&this.end<0&&(this.origin=Ze(this.nib.x/f,this.nib.y/f),this.end=this.now),_&&r>6.94&&this.end<0){const E=this.stage;this.stage+=e,E<.62&&this.stage>=.62&&uo(.47,0,.044),E<2.72&&this.stage>=2.72&&uo(.56,3,.056)}this.available&&(this.stroke===null&&this.raised>=0&&this.now-this.raised>2.25||!this.raw.length&&this.now-this.share>8)&&this.collect();const m=this.stage,d=this.end<0?0:this.now-this.end;if(this.pool=k(.14,1.76,d),this.tail=1-k(1.27,2.24,d),this.lookBack=this.saved.length?k(1.18,2.65,r)*(1-k(3.03,3.77,r)):0,this.sparkTarget.hidden=!(_&&m>=3.95&&this.end<0),this.sparkTarget.classList.toggle("prompt",!this.sparkTarget.hidden&&m>4.32&&!this.raw.length),g&&!n){const E=1-k(.01,.24,s),y=a.x!==4&&_&&Math.abs(a.y)<.405;if(this.weight=E*k(0,.85,m)*this.tail,this.lookBack>0&&(this.aim=ds(this.keepsake()),this.lookBack>.79&&(this.arm=this.aim)),this.weight>0){this.play=!1;const A=k(3.02,3.95,m);this.starPos=Sn(Ze(h*(p?.49:.567),f*(p?.522:.455)),Ze(h*(p?.77:.716),f*(p?.35:.275)),A),this.extent=Math.min(wi()*(p?.34:.27),f*.24)*(1-.74*A)*(1+.12*Math.sin(Math.PI*k(2.72,3.23,m)));const R=Bn(Cs(hi,Fa(m)).at,this.starPos,this.extent),P=k(.24,.83,m),I=Ze(h*(p?.47:.407),f*(p?.354:.49)),S=Sn(I,R,P);S.y-=Math.sin(Math.PI*P)*this.extent*(p?.055:.35);const M=this.raw.at(-1),C=this.available&&M?Ze(M.x*f,M.y*f):y?Ze(h*.5+a.x*f,(.5-a.y)*f):M?Ze(M.x*f,M.y*f):Ze(h*.53,f*(p?.538:.49));this.anchor=Ze(h*(p?.5:.55),f*(p?.49:.445)+wi()*.011*Math.sin(2.08*m)),this.offering=m>=3.95&&this.share<0&&this.end<0&&_;const N=Math.max(54,wi()*.109),H=y?1-k(N*.24,N*1.86,Hr(C,this.anchor)):0;this.offering&&(this.near=this.approached&&y&&Hr(C,this.anchor)<N?this.near+e:0,this.near>=.35?this.take(C):m>17&&(this.origin=Ze(this.anchor.x/f,this.anchor.y/f),this.offering=!1,this.collect()));const q=this.share>=0?1:H*(.24+.76*k(0,.36,this.near));if(this.nib=Sn(S,Sn(this.anchor,C,q),A),this.nib.x+=Math.sin(Math.PI*A)*this.extent*.48,this.offering){const G=Math.sin(Math.PI*k(5.2,7.6,m))*(1-H);this.nib.x+=G*N*.43,this.nib.y-=G*N*.31}const Z=this.share<0?0:k(.08,.84,this.now-this.share);if(this.end>=0){const G=this.raw.at(-1)||this.origin;this.nib=Sn(Ze(G.x*f,G.y*f),this.receiver,this.pool)}this.aim=ds(this.nib),Z<.77&&this.end<0&&(this.arm=this.aim),this.offering&&y?this.aim=ds(Sn(this.nib,C,.67)):this.end>=0&&d<1.4&&(this.arm=this.aim),this.spark=k(.12,.57,m)*(1-this.pool)*E*(this.offering?.79+.21*Math.sin(m*4.3):1),this.available&&this.stroke===null&&M&&(this.spark*=.35),this.joy=.78*Math.sin(Math.PI*k(2.72,3.84,m))+k(.62,1.54,d)*(1-k(1.54,2.65,d))}else if(this.end>=0&&_&&(!y||c)){if(this.idle+=e,this.idle>2.3&&this.idle<8.4&&this.heartBeat===0){const A=this.idle-2.3;this.nib=Ze(h*.5+wi()*.238*Math.sin(A*1.32),f*.46+wi()*.186*Math.cos(A*2.64)),this.spark=.64*k(0,.49,A)*E*(1-k(5.2,6.1,A)),this.aim=ds(this.nib),Math.cos(A*1.32)>.14&&(this.arm=this.aim)}}else this.idle=0}if(t!==4)return;this.t+=e*u,this.userProgress=n?1:k(0,.3,this.t)*Math.max(0,Math.min(1,(this.t-2.14)/this.duration)),this.path.length&&this.userProgress===1&&this.quote.textContent!=="I do."&&(this.quote.textContent="I do.");const{tip:b}=this.recollection();!n&&this.t>.79&&this.t<(this.path.length?2.35+this.duration:2.08)&&(this.arm=ds(b),this.aim=this.arm)}keepsake(){return Ze(innerWidth*(si()?.689:.742),innerHeight*.244)}pose(e,t,n){const r=si(),s=this.weight,a=Math.sin(Math.PI*k(.01,.83,this.stage)),o=Math.sin(Math.PI*k(2.72,3.68,this.stage)),c=Fa(this.stage)*Math.PI*2,l=.021*Math.sin(c)-.025*a-.035*o,u=.021*Math.cos(c)-.021-.028*a+.014*o,h=ci(e,innerWidth/innerHeight*(r?-.061:-.151)+l*(r?.45:1),s),f=ci(t,(r?.218:.058)+u*(r?.52:1),s);return this.receiver=Ze(innerWidth*.5+h*innerHeight,(.5-f)*innerHeight),{cx:h,cy:f,r:ci(n,r?.067:.119,s)*(1+.108*this.joy)}}recollection(){const e=innerWidth,t=innerHeight,n=si(),r=Math.min(n?.69*e:.337*e,n?.192*t:.302*t),s=this.still?1:k(.82,2.02,this.t),a=k(1.93,2.43,this.t),o=Ze(e*(n?.5:.727),t*(n?.293:.48)),c=Sn(o,Ze(e*(n?.18:.576),t*(n?.202:.328)),a),l=r*ci(.68,.353,a),u=this.path.length&&this.t>=2.14?Bn(Cs(this.path,this.userProgress).at,o,r):Bn(Cs(hi,s).at,c,l);return{span:r,f:s,org:c,r:l,tip:u,pos:o}}offset(){const e=this.still?1:k(.15,1.16,this.t);return{x:si()?0:.055*e,y:(si()?.075:.145)*e}}gift(e,t,n){if(n<.6)return;const r=Ze(innerWidth*.5+t.x*innerHeight,(.5-t.y)*innerHeight),s=Ir("lastStar").getBoundingClientRect(),a=Ze(s.x+s.width*.5,s.y+s.height*.5),o=k(1.94,2.22,n),c=k(2.13,3.55,n);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=k(.64,1.21,n)*(1-c);const l=Sn(r,a,o);if($r(e,l,5+4*Math.sin(o*Math.PI),!1),En(e,l,28+49*o*(1-c)),o>.52)for(let u=0;u<54;u++){const h=u*2.4+c*.69,f=c**.69*(16+49*(.831*u%1)),p=Ze(l.x+f*Math.sin(h),l.y+f*Math.cos(h)-c*39);En(e,p,2+4*(.237*u%1),u%4===1)}e.restore()}draw(e,t,n=1){const r=innerWidth,s=innerHeight;if(e.save(),e.globalAlpha=1,this.visible){if(this.saved.length&&(e.globalAlpha=.48+.46*this.lookBack,ji(e,this.saved,1,this.keepsake(),wi()*.132,t,!1,1)),this.weight>0&&(e.globalAlpha=this.weight,ji(e,hi,Fa(this.stage),this.starPos,this.extent,t,!0,k(2.91,3.81,this.stage)*.83,this.pool,this.receiver),this.end<0&&tv(e,this.starPos,this.extent,this.stage,this.nib,this.receiver),this.pool<1&&ji(e,this.raw,1,Ze(0,0),s,t,!1,0,this.pool,this.receiver)),this.available&&this.raw.length){const a=this.raw.at(-1),o=this.now-this.share-a.t,c=this.speed*(1-k(.02,.23,o));e.save(),e.globalCompositeOperation="lighter";for(let l=this.raw.length-1;l>=Math.max(0,this.raw.length-96);l--){const u=this.raw[l],h=this.now-this.share-u.t;if(h>.82)break;const f=Bn(u,Ze(0,0),s);if(e.globalAlpha=.22*(1-h/.82),En(e,f,8+(1-c)*10),u.lift)break}this.stroke!==null&&(e.globalAlpha=.53,En(e,this.nib,33+29*(1-c))),e.restore()}if(this.spark>0){e.globalAlpha=this.spark,$r(e,this.nib,8+2*Math.sin(t*4),!1),En(e,this.nib,45,!1);for(let a=0;a<12;a++){const o=t*1.33+a*2.4,c=6+21*(.5+.5*Math.sin(a*3.6+t*2));En(e,Ze(this.nib.x+c*Math.cos(o),this.nib.y+c*Math.sin(o)),3+a%5)}}}if(this.mode===4){e.globalAlpha=n;const{span:a,f:o,org:c,r:l,tip:u,pos:h}=this.recollection();if(ji(e,hi,o,c,l,t,!0,k(2.04,2.51,this.t)),this.path.length){const f=this.still?1:k(this.duration+2.32,this.duration+3.45,this.t);e.globalAlpha=n,ji(e,this.path,this.userProgress,h,a,t,!1,f)}this.arm&&En(e,u,22)}if(this.mode===Yt){const a=this.still?12:this.show,o=this.record.length?this.record:this.saved,c=Math.min(s*.25,r*.34),l=si(),u=k(2.27,4.35,a);e.globalAlpha=n*u,ji(e,hi,1,Ze(r*(o.length?l?.78:.645:.5),s*(l?.245:.27)),c*.52,t,!0,1),o.length&&ji(e,o,1,Ze(r*(l?.243:.34),s*(l?.265:.305)),c,t,!1,1)}e.restore()}}const sv=Math.PI,sc=2*sv;function ac(i,e,t,n,r,s=1){const a=i.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,r),a.addColorStop(.24,r+"5a"),a.addColorStop(1,r+"00"),i.save(),i.globalAlpha*=s,i.fillStyle=a,i.fillRect(e-n,t-n,n*2,n*2),i.restore()}const oc=Array.from({length:630},(i,e)=>{const t=e*2.399963,n=(e+.5)/630,r=Math.sqrt(n);return{x:Math.cos(t)*r,y:Math.sin(t)*r,k:e*.1321%1,r}});function av(i,e,t,n,r,s=0,a=0,o=!1,c=0){i.save(),i.translate(e,t),i.rotate(.32*c),i.scale(1-.15*c,1-.21*c),ac(i,0,0,n*1.85,o?"#cf8034":"#367aaa",.49),i.fillStyle="#0315317a",i.beginPath();for(let l=0;l<=48;l++){const u=sc*l/48,h=n*(.86+.11*Math.cos(3*u+r)+.09*Math.cos(5*u+r*.83));i.lineTo(h*Math.cos(u),h*Math.sin(u))}i.fill(),i.globalCompositeOperation="lighter";for(const l of oc){const u=.16*Math.sin(r*1.46+4*l.y+2*l.x)+1,h=l.k>.74?(l.k-.74)*3.84:0,f=n*u*(l.x+.18*Math.sin(l.y*4+r))+h*s,p=n*u*(l.y+.13*Math.cos(l.x*5+r*.8))+h*a,g=.87+l.r*l.r*n*.036;i.fillStyle=l.r>.82?o?"#ffe4bb9a":"#c3ecffcd":o?"#fab7804d":"#7ccfff57",i.fillRect(f,p,g,g)}for(const l of[-1,1])ac(i,l*n*.19,0,n*.44,"#ffb05e",.68),i.fillStyle="#fff6d6",i.beginPath(),i.ellipse(l*n*.19-c*n*.12,c*n*.18,n*.044,n*.119,0,0,sc),i.fill();i.restore()}function ov(i,e,t,n,r,s,a){const o=innerWidth,c=innerHeight;if(i.save(),i.globalCompositeOperation="lighter",i.globalAlpha=a,t<.96){const l=o/2+r.x*c,u=c*(.5-r.y);if(u>.54*c&&s<2){for(let h=0;h<117;h++){const f=oc[h*5],p=s*.42+.41;i.fillStyle="rgba(79,237,255,"+Math.max(0,(1-s*.67)*.65)+")",i.fillRect(l+f.x*p*147,u+f.y*p*56+Math.sin(h+e*3)*4,1.5,1.1)}ac(i,l,u,64,"#2ddff4",.57*Math.exp(-s*2.4))}}if(t<=.19){i.restore();return}i.globalAlpha=a*k(.19,.91,t);for(let l=0;l<156;l++){const u=oc[l*3],h=.3+u.k,f=(u.x*.59+.5)*o+Math.sin(e*.5+l)*h*12,p=(1-(u.y+1+e*h*.032+n*.31)%1)*c,g=.6+h*h*(l%8===0?5:1.44);i.lineWidth=.8,i.strokeStyle="#8bdfff43",i.beginPath(),i.arc(f,p,g,0,sc),i.stroke(),i.strokeStyle="#ccffff83",i.beginPath(),i.arc(f,p,g*.75,3.7,5.2),i.stroke()}i.restore()}function lv(i){const e=new Lt,t=[],n=[];for(let a=0;a<6;a++)for(let o=0;o<=142;o++){const c=t.length/3;t.push(o/142,-1,a,o/142,1,a),o&&n.push(c-2,c-1,c,c,c-1,c+1)}e.setAttribute("position",new Ht(t,3)),e.setIndex(n);const r=new tn({uniforms:i,depthTest:!1,depthWrite:!1,side:bn,transparent:!0,blending:pi,vertexShader:`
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
   }`});r.forceSinglePass=!0;const s=new Ot(e,r);return s.frustumCulled=!1,s.renderOrder=.7,s}const cv=`
attribute vec4 letter;
uniform vec3 track[48];
vec3 sampleTrail(float f){
 float offset=clamp(f*47.,0.,46.999);
 int k=int(offset);
 return mix(track[k],track[k+1],fract(offset));
}
`,Gu=`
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
`,Yo=[["The Quire","Document workspace","I proposed a shared viewer and worked on its interface, PDF support and releases. The team brought documents, drawing and video calls into one workspace.","Move to fan the pages. Tap to turn a layer.","https://thequire.app/","The Quire"],["Fake Interior Pro v2","Window parallax","An Unreal Engine shader that gives a flat window the illusion of depth. This room is a browser study of the same effect.","Move across the glass. Tap to switch the lamp.","https://www.fab.com/sellers/ArkForge","ArkForge on Fab"],["EchoPath","Replay mechanic","In Unreal Engine, players can record their actions and solve a puzzle alongside a past version of themselves. Try it here with a trail of light.","Visit blue first, then meet your echo at gold.","https://www.fab.com/sellers/ArkForge","ArkForge on Fab"]],hv=2*Math.PI,ba=(i,e,t)=>i+(e-i)*(1-Math.exp(-t*6));function uv(i,e,t,n=1){const r=new ip(new Lt().setFromPoints(e),new Ru({color:t,transparent:!0,opacity:n}));return i.add(r),r}function Mt(i,e,t,n,r,s,a,o,c=!1){const l=c?new rr({color:o}):new Du({color:o,roughness:.68}),u=new Ot(new Qr(r,s,a),l);return u.position.set(e,t,n),i.add(u),u}function fv(){const i=document.createElement("canvas");i.width=i.height=96;const e=i.getContext("2d"),t=e.createRadialGradient(48,48,0,48,48,48);return t.addColorStop(0,"white"),t.addColorStop(.16,"#fff9"),t.addColorStop(.43,"#fff3"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new Cu(i)}function dv(i){return Array.from({length:5},(e,t)=>{const n=document.createElement("canvas");n.width=480,n.height=600;const r=n.getContext("2d"),s=r.createLinearGradient(0,0,480,600);s.addColorStop(0,"#709ed7ed"),s.addColorStop(.36,"#234777bc"),s.addColorStop(1,"#08162b9c"),r.fillStyle=s,r.fillRect(0,0,480,600),r.strokeStyle="#b8edff",r.lineWidth=5,r.strokeRect(2,2,476,596),r.fillStyle="#f4faff",r.font="21px monospace",r.fillText("0"+(t+1)+"    /    THE QUIRE",42,64),r.font="italic 66px Georgia",r.fillText(["Notes","Images","Markup","Studies","Layers"][t],40,148),r.lineWidth=1.7;for(let c=0;c<27;c++){r.beginPath();for(let l=0;l<400;l++){const u=l/400;r.lineTo(40+l,283+c*3.6+Math.sin(u*8+c*.048+t)*Math.sin(u*Math.PI)*106)}r.stroke()}r.fillStyle="#ddf3ffbf";for(let c=0;c<6;c++)r.fillRect(42,463+c*17,c===5?175:391,3);const a=new Cu(n);a.colorSpace=pn;const o=new Ot(new zi(1.27,1.59),new rr({map:a,side:bn,transparent:!0,depthWrite:!1}));return o.renderOrder=t,i.add(o),o})}function pv(i,e,t,n){const r=new fi;i.add(r),r.add(t);const s=[5401480,5996927,8943483][n];for(const u of[-.84,.84])Mt(r,u,0,-.76,.08,2.06,1.68,2701645);for(const u of[-1,1])Mt(r,0,u,-.76,1.68,.08,1.66,3746859);Mt(r,0,0,-1.58,1.65,2,.04,[2835280,2180153,4534600][n]);for(let u=0;u<12;u++)Mt(r,-.75+.137*u,-.959,-.77,.131,.009,1.55,u%3===0?5518374:4205355);if(n===1){for(let u=0;u<4;u++){const h=-.68+u*.213,f=.44+.36*Math.sin(u*32)**2;Mt(r,h,-.135,-1.19,.16,.14,.17,9589042),Mt(r,h,-.07+f*.5,-1.2,.012,f,.012,6792568);for(let p=0;p<6;p++){const g=Mt(r,h+.048*(p%2?1:-1),-.05+f*(.24+p*.13),-1.19,.123,.056,.086,p%2?7777381:3373139);g.rotation.z=p%2?.45:-.48}}Mt(r,-.37,-.224,-1.16,.91,.058,.5,9860436)}else if(n===2){Mt(r,-.29,.35,-1.48,.87,.76,.075,9197379),Mt(r,-.29,.35,-1.43,.8,.69,.033,1057601,!0);for(let f=0;f<36;f++)Mt(r,-.29+.34*Math.cos(f*75),.35+.3*Math.sin(f*48),-1.4,.011,.012,.01,15914900,!0);const u=new Ot(new eo(.142,32,24),new rr({color:13953023}));u.position.set(-.33,.374,-1.397),r.add(u);const h=u.clone();h.material=new rr({color:1057601}),h.position.set(-.273,.41,-1.35),r.add(h)}else for(let u=0;u<3;u++){Mt(r,-.43,.076+u*.29,-1.44,.67,.024,.22,6571822);for(let h=0;h<8;h++){const f=.1+.12*(Math.sin(h*612+u*365)+1)/2;Mt(r,-.719+h*.064,.09+u*.29+f*.5,-1.4,.055,f,.12,[9062706,3097669,8607299,9664600][(h+u)%4])}}Mt(r,.18,-.25,-1.08,1.2,.058,.59,9129249);for(const u of[-.32,.68])Mt(r,u,-.6,-.93,.047,.73,.047,3350040);Mt(r,.05,-.197,-.98,.31,.042,.24,9799801),Mt(r,-.04,-.53,-.55,.47,.058,.4,8012324);for(const u of[-.22,.14])for(const h of[-.7,-.4])Mt(r,u,-.73,h,.03,.47,.03,5322013);Mt(r,-.04,-.335,-.359,.454,.34,.033,4728344),Mt(r,.425,.535,-.9,.009,.91,.009,1183500);const a=new Ot(new Dc(.074,.18,.152,32),new Du({color:10246437}));a.position.set(.425,.12,-.9),r.add(a);const o=new lp([16756313,11730862,15108018][n],2.2,3);o.position.set(.425,.018,-.91),r.add(o);const c=new Ua(new Rs({map:e,color:[16757337,12844993,16755919][n],transparent:!0,depthWrite:!1,blending:pi}));c.position.set(.425,.02,-.72),c.scale.setScalar(.85),r.add(c);for(const u of[-.823,.823,0])Mt(r,u,0,.065,u===0?.021:.052,2.04,.065,s);for(const u of[-1,1,.46])Mt(r,0,u,.074,1.7,u===.46?.018:.056,.08,s);const l=Mt(r,0,.99,.117,1.65,.013,.006,12050431,!0);return(u,h,f,p)=>{r.rotation.y=.43*u+.18*Math.sin(p*.46),r.rotation.x=.31*h+.055,o.intensity=f?1.15+.037*Math.sin(p*2):.002,c.visible=f,l.visible=f,t.position.set((n===1?.23:-.459)+.097*u,(n===2?-.45:-.041)+.05*Math.sin(1.76*p)+(f?-.052:.026),n===2?-.28:-.818),t.scale.setScalar(f?.8:1.08),t.rotation.y=.48*u+.09*Math.sin(p),t.rotation.x=.19*h,t.children[0].rotation.y=p*.74}}function mv(){const i=new Float32Array(31500);for(let r=0;r<i.length;r+=3)i[r]=r*.618033989%1,i[r+1]=(r+77)*.69155843%1,i[r+2]=r*1.1278299%1;const e=new Lt;e.setAttribute("position",new en(i,3));const t={time:{value:0},portrait:{value:0},ratio:{value:1},fade:{value:1},shift:{value:0},focus:{value:-2}},n=new zs(e,new tn({uniforms:t,transparent:!0,blending:pi,depthTest:!1,depthWrite:!1,vertexShader:`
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
   void main(){vec2 d=gl_PointCoord*2.-1.;gl_FragColor=vec4(light,exp(-3.3*dot(d,d)));}`}));return n.frustumCulled=!1,n.renderOrder=-5,{stream:n,uniforms:t}}function gv(i,e){i.innerHTML=`<canvas aria-hidden="true"></canvas>
 <small class="studio">05 &nbsp; / &nbsp; Workshop</small>
 <div class="exhibits">${Yo.map(([D,B],J)=>`<button class="afg-btn" aria-expanded="false"><span>${D}</span><small>${B} &nbsp; ↗</small></button>`).join("")}</div>
 <div class="afg-details" data-open="false" hidden>
 <div class="painting" tabindex="0" role="application" aria-label="Interactive study. Use the arrows and Space."></div>
 <div class="legend"><small></small><h3></h3><p></p><a class="line" target="_blank" rel="noopener"></a></div>
 <button class="collapse">× &nbsp; Close</button><div class="keys"><button aria-label="Previous study">←</button><span></span><button aria-label="Next study">→</button></div>
 </div>`;const t=D=>i.querySelector(D),n=t("canvas"),r=t(".afg-details"),s=t(".exhibits"),a=t(".painting"),o=Array.from(i.querySelectorAll(".afg-btn")),c=matchMedia("(prefers-reduced-motion:reduce)");let l=-1,u=0,h=-1,f=0,p=0,g=0,_=0,m=0,d=!0,b=!1,E=!1,y=[],A=0,R=!1,P=!1,I=!1,S="draw";const M=new U(-.71,.28,0),C=new U(.71,-.28,0),N=t(".keys span");function H(D){N.textContent!==D&&(N.textContent=D)}function q(){I=!1,S="draw",E=!1,y=[],R=!0,he=W,A=0,P=!1,H("Carry the light through blue, then release.")}const Z=document.createElement("button");Z.className="retry",Z.textContent="Reset ↻";const G=document.createElement("button");G.className="line preview",G.textContent="View workspace +",G.onclick=()=>document.querySelector("#desk").showModal(),t(".legend").append(G),r.append(Z),Z.onclick=()=>{q(),a.focus({preventScroll:!0})};const se=Array.from({length:181},(D,B)=>{const J=hv*B/180;return new U(1.09*Math.cos(J),.58*Math.sin(2*J),.24*Math.sin(J))});let W=se,he=W,de=[];const Te=new Set;function qe(){const D=e();if(Te.clear(),de=[],W=se,D.length<2)return;const B=D.at(-1).t||1;W=D.map((J,ne)=>(ne&&J.lift&&Te.add(ne),de.push(J.t/B),new U(1.83*J.x,-1.83*J.y,0)))}let nt=0;const rt=document.createElement("button");rt.className="line rooms",t(".legend").append(rt);const $e=()=>{rt.textContent=["01  Study","02  Greenhouse","03  Night sky"][nt]+"  →"};$e(),rt.onclick=()=>{nt=(nt+1)%3,$e(),d=!0};function K(D){const B=l;if(h=-1,y=[],R=!0,rt.hidden=D!==1,G.hidden=D!==0,Z.hidden=D!==2||!w,l=D,r.hidden=D<0,r.dataset.open=String(D>=0),s.hidden=D>=0,o.forEach((je,Ve)=>je.setAttribute("aria-expanded",String(D===Ve))),f=p=0,E=!1,D<0){B>=0&&o[B].focus({preventScroll:!0});return}const J=Yo[D];t(".legend small").textContent=J[1],t(".legend h3").textContent=J[0],t(".legend p").textContent=J[2];const ne=t(".legend a");ne.href=J[4],ne.textContent=J[5]+" ↗",t(".keys span").textContent=w?J[3]:"WebGL 2 required",D===2&&w&&(qe(),q(),W!==se&&H("Your first light. Drag through blue to leave a new echo.")),a.focus({preventScroll:!0}),B>=0&&(u=.34)}o.forEach((D,B)=>{D.onclick=()=>K(B),D.onpointerenter=()=>h=B,D.onpointerleave=()=>h=-1,D.onfocus=()=>{D.matches(":focus-visible")&&(h=B)},D.onblur=()=>h=-1}),t(".collapse").onclick=D=>{K(-1),D.detail>0&&o.forEach(B=>B.blur())},t(".keys button:first-child").onclick=()=>K((l+2)%3),t(".keys button:last-child").onclick=()=>K((l+1)%3),i.addEventListener("keydown",D=>{D.key==="Escape"&&l>=0&&K(-1)});function ee(){l===0&&(m++,Fe.forEach((D,B)=>D.renderOrder=(B+m)%5)),l===1&&(d=!d)}function ve(){const D=Me.clone();(!y.length||y.at(-1).distanceTo(D)>.02)&&y.push(D),y.length>400&&y.shift()}function Ce(){y.length>2&&(he=y.slice(),A=0,P=!0,he.some(D=>D.distanceTo(M)<.28)?(S="follow",H("Stay on gold while your echo returns to blue.")):H("Pass through blue before letting go.")),R=!0,E=!1,y=[]}const Me=new U,He=new fp;function _t(){if(l!==2)return;const D=a.getBoundingClientRect(),B=n.getBoundingClientRect(),J=(D.x+(f+1)*D.width/2-B.x)/B.width*2-1,ne=1-(D.y+(p+1)*D.height/2-B.y)/B.height*2;He.setFromCamera(new Ie(J,ne),Ae),He.ray.intersectPlane(new Pi(new U(0,0,1),0),Me),ge[2].worldToLocal(Me),Me.clamp(new U(-1.34,-1.04,0),new U(1.34,1.04,0))}i.onpointermove=D=>{const B=(l>=0?a:i).getBoundingClientRect();f=Gn.clamp((D.clientX-B.left)*2/B.width-1,-1,1),p=Gn.clamp((D.clientY-B.top)*2/B.height-1,-1,1),l===2&&w&&(I=!1,_t()),E&&ve()},a.onpointerdown=D=>{w&&(!D.isPrimary||D.button!==0||(D.preventDefault(),a.setPointerCapture(D.pointerId),ee(),l===2&&(E=S==="draw",y=[],i.onpointermove(D),E&&ve())))},a.onpointerup=Ce,a.onpointercancel=Ce,a.onlostpointercapture=()=>{E&&Ce()},addEventListener("blur",()=>{E&&Ce()}),a.onkeydown=D=>{w&&((D.key===" "||D.key==="Enter")&&(D.preventDefault(),ee(),l===2&&Ce()),D.key.startsWith("Arrow")&&(D.preventDefault(),f=Gn.clamp(f+(D.key==="ArrowRight"?.18:D.key==="ArrowLeft"?-.18:0),-1,1),p=Gn.clamp(p+(D.key==="ArrowDown"?.18:D.key==="ArrowUp"?-.18:0),-1,1),l===2&&(I=!0,_t(),S==="draw"&&(E=!0,ve()))))};const w=n.getContext("webgl2",{alpha:!0,antialias:!0});if(!w){i.classList.add("static-lab");return}const et=new ku({canvas:n,context:w,alpha:!0,antialias:!0}),Ue=new Qa,Ae=new an(34,1,.1,64);Ae.position.z=8;const ge=Yo.map(()=>{const D=new fi;return Ue.add(D),D}),ct=new U,Ee=fv(),Fe=dv(ge[0]);Ue.add(new ap(12703999,7361875,1.42));const vt=new hp(10473215,1.12);vt.position.set(-3,4,1),Ue.add(vt);const lt=[M,C].map((D,B)=>{const J=new fi;ge[2].add(J),J.position.copy(D);const ne=B?16757836:6936319,je=new Ua(new Rs({map:Ee,color:ne,transparent:!0,blending:pi,depthWrite:!1}));je.scale.setScalar(.68),J.add(je);for(let Ve=0;Ve<4;Ve++){const ht=Mt(J,0,0,0,.012,Ve%2?.23:.392,.012,ne,!0);ht.rotation.z=Ve*Math.PI/4}return J}),T=uv(ge[2],he,9551598,.76),v=Array.from({length:3},(D,B)=>{const J=new fi;ge[2].add(J);const ne=new Float32Array(1600*3);for(let ht=0;ht<1600;ht++){const xt=ht*2.399,_n=ht/800-1,zt=Math.sqrt(1-_n*_n)*(.145+.031*Math.cos(ht*.324));ne.set([zt*Math.cos(xt),_n*.151,zt*Math.sin(xt)],ht*3)}const je=new Lt;je.setAttribute("position",new en(ne,3));const Ve=new zs(je,new ec({size:.021,color:B===0?10342399:15049574,transparent:!0,opacity:.85-B*.19,map:Ee,blending:pi,depthWrite:!1}));J.add(Ve);for(const ht of[-1,1]){const xt=new Ot(new eo(.013),new rr({color:16774341}));xt.position.set(ht*.041,.01,.177),xt.scale.y=2.45,J.add(xt)}return J}),z=new Ua(new Rs({map:Ee,color:16774341,transparent:!0,depthTest:!1}));z.scale.setScalar(.11),ge[2].add(z);const Y=v[0].clone(),Q=Y.children[0];Q.material=Q.material.clone(),Q.material.opacity=.38,Q.material.color.set(6722751);for(const D of Y.children.slice(1))D.scale.multiplyScalar(1.27);const j=[0,1,2].map(D=>{const B=new fi;return ge[1].add(B),{g:B,frame:pv(B,Ee,D===0?Y:Y.clone(),D)}}),le=new Lt,$=[];for(let D=0;D<1600;D++){const B=D*2.399,J=D*.19832%1,ne=.95+.67*J;$.push(ne*Math.cos(B),ne*Math.sin(B)*.85,Math.sin(D*634)*.62)}le.setAttribute("position",new Ht($,3));const ce=ge.map((D,B)=>{const J=new zs(le,new ec({size:.029,map:Ee,transparent:!0,depthWrite:!1,color:B===1?16767891:8965375,opacity:.35}));return D.add(J),J}),{stream:Se,uniforms:te}=mv();Ue.add(Se);const pe=ge.map((D,B)=>{const J=[4099029,15440720,7969018][B],ne=new Ua(new Rs({map:Ee,color:J,transparent:!0,blending:pi,depthWrite:!1}));return ne.scale.setScalar(5.8),ne.position.z=-.91,ne.renderOrder=-4,D.add(ne),ne});let Pe=0,xe=0,ue=0,Oe=0,L=0,ie=0,ae=0;function ye(D){if(!b||(ae=requestAnimationFrame(ye),D-Pe<6))return;const B=Math.min(.085,(D-Pe)*.001);Pe=D;const J=c.matches,ne=innerWidth<=760;J||(xe+=B);const je=document.body.classList.contains("economy")?1:1.6;(ue!==i.clientWidth||Oe!==i.clientHeight||ie!==je)&&(ie=je,ue=i.clientWidth,Oe=i.clientHeight,et.setPixelRatio(Math.min(ie,devicePixelRatio)),et.setSize(ue,Oe,!1),Ae.aspect=ue/Oe,Ae.updateProjectionMatrix());const Ve=J?1:1-Math.exp(-B*7);u+=(+(l>=0)-u)*Ve,g+=(f-g)*Ve,_+=(p-_)*Ve;const ht=16*Math.tan(17*Math.PI/180),xt=ht*ue/Oe,_n=Math.min(xt*(ne?.129:.099),ht*(ne?.083:.145)),zt=Math.min(xt*(ne?.32:.196),ht*(ne?.173:.248)),ln=J?0:Gn.clamp(i.getBoundingClientRect().top/Oe,-1,1)*(1-u),ki=J||l===2?0:1-u;te.time.value=xe,te.portrait.value=+ne,te.ratio.value=et.getPixelRatio(),te.fade.value=1-u,te.shift.value=ln,te.focus.value=(h<0?-5:h-1)*.303,Se.visible=u<.995,ge.forEach((We,re)=>{const Ge=l===re,st=Ge?u:0,Ut=ne?-.258*xt:(re-1)*.303*xt,Kt=ne?(.225-.248*re)*ht:.067*ht,or=Ge?_n+(zt-_n)*st:_n*(1-u)*(h===re?1.04:1);We.scale.setScalar(ba(We.scale.x,Math.max(1e-4,or),J?4:B)),We.position.x=Ut+(xt*(ne?0:.207)-Ut)*st,We.position.y=Kt+((ne?.202:.027)*ht-Kt)*st+Math.sin(xe*.94+re)*.032;const lr=l<0&&h===re,cr=ln*(1.12+.7*Math.cos(re*2.2));We.position.z=ba(We.position.z,ki*(lr?.41:0)-cr,J?4:B),l===2&&(We.position.z=0),We.rotation.y=ki*(g*.119+.04*Math.sin(.76*xe+re*1.4))+cr*.61,We.rotation.x=ki*_*.095-cr*.16,We.rotation.z=cr*.108,pe[re].material.opacity=ba(pe[re].material.opacity,lr?.52:l<0?.28:.15,J?4:B),We.visible=We.scale.x>.009,ce[re].rotation.set(.36,Math.sin(.24*xe+re)*.32,.08*xe)}),L=l!==0?0:J?2:Math.min(2,L+B),Fe.forEach((We,re)=>{const Ge=(re+m)%5-2,st=l===0?1-Gn.smoothstep(L,.15+re*.098,1.01+re*.107):0;We.rotation.x=-.91-_*.29+.48*st,We.rotation.z=.37+g*.47+.04*Ge+st*(re-2)*.59;const Ut=l<0&&h===0&&!J?.128:0;We.position.lerp(ct.set(Ge*(.067+g*.07+Ut)+st*1.42*Math.cos(re*2.4),Ge*(.263+.068*_)+st*1.16*Math.sin(re*2.4),Ge*.064-.31*st),Ve),We.rotation.y=ba(We.rotation.y,m*Math.PI*2+(re-2)*.033,J?4:B)}),j.forEach(({g:We,frame:re},Ge)=>{We.visible=nt===Ge,We.visible&&re(g,_,d,xe)}),A+=B*(J&&!P?0:.237),J&&A>=1&&(A=0,P=S==="follow");const Vt=y.length>1?y:he;if(y.length>1||R||!T.geometry.index){const We=[];for(let re=1;re<Vt.length;re++)(Vt!==W||!Te.has(re))&&We.push(re-1,re);T.geometry.dispose(),T.geometry=new Lt().setFromPoints(Vt),T.geometry.setIndex(We),R=!1}T.visible=!E||y.length>1,z.visible=l===2&&I&&S!=="solved",z.visible&&z.position.copy(Me),v.forEach((We,re)=>{if(We.visible=!E,E)return;const Ge=(A+1-re*.19)%1;if(Vt===W&&de.length){let Kt=0;for(;Kt+1<de.length&&de[Kt+1]<=Ge;)Kt++;const or=(de[Kt+1]??1)-de[Kt],lr=Te.has(Kt+1)||or<1e-4?0:(Ge-de[Kt])/or;We.position.lerpVectors(Vt[Kt],Vt[Kt+1]||Vt[Kt],lr),We.children[0].rotation.y=xe*1.17+re;return}const st=Math.max(0,Ge)*(Vt.length-1),Ut=Math.floor(st);We.position.lerpVectors(Vt[Ut],Vt[Ut+1]||Vt[Ut],st-Ut),We.children[0].rotation.y=xe*1.17+re});for(const We of lt)We.visible=l===2;if(l===2){const We=S==="follow"&&v[0].position.distanceTo(M)<.28,re=S==="follow"&&Me.distanceTo(C)<.28;We&&re&&(S="solved",H("Together. Both stars are alight.")),lt.forEach((Ge,st)=>{const Ut=S==="solved"||(st?re:We);Ge.scale.setScalar(Ut?1.48:.91+.079*Math.sin(xe*3.1+st))})}et.render(Ue,Ae)}new IntersectionObserver(([D])=>{b!==D.isIntersecting&&(b=D.isIntersecting,b?ae=requestAnimationFrame(ye):cancelAnimationFrame(ae))},{rootMargin:"120px 0px"}).observe(i)}const li=new Z_,jn=document.querySelector("#sky"),Ui=jn.getContext("webgl2",{antialias:!1,alpha:!1});Ui||document.body.classList.add("no-gl");const Dn=Ui&&new ku({canvas:jn,context:Ui}),qs=new Qa,jo=new Pc,De={};for(let i of"arrival recognition dolly warmth heart nap midnight joy curiosity journey wind orbit time aspect size spill gravity pulse returnLight reach impact sea dive phase age hit water mind awake blink".split(" "))De[i]={value:0};for(let i of["view","hand","pointer","center","look","res"])De[i]={value:new Ie};De.track={value:dn};const Nc=`uniform vec2 view; uniform float arrival,recognition,dolly,warmth,heart,nap,midnight,joy,curiosity,wind,journey,orbit,time,aspect,size,spill,gravity,pulse,returnLight,reach,impact,sea,dive,phase,age,hit,water,mind,awake,blink;
uniform vec2 hand,pointer,center,look,res;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
`;function Wu(i,e){let t=new Ot(new zi(2,2),new tn({uniforms:De,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Nc+i}));t.frustumCulled=!1,t.renderOrder=e,qs.add(t)}Wu(`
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
`,0);let Ko=34;function gn(){return Ko=Math.imul(1664525,Ko)+1013904223>>>0,Ko/4294967296}const ks=55e3,ts=new Lt,lc=new Float32Array(ks*3);for(let i=0;i<lc.length;i++)lc[i]=gn();ts.setAttribute("position",new en(lc,3));const _i=new zs(ts,new tn({uniforms:De,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:Nc+`
${cv}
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
${Gu}}
`,fragmentShader:`
varying vec3 tint;varying float opacity,feather;
void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;
float shine=exp(-16.*dot(q-vec2(.39,-.52),q-vec2(.39,-.52)));
vec3 orb=vec3(.006,.014,.024)+tint*(.18+.64*r+1.85*shine);
gl_FragColor=vec4(mix(orb,tint*(1.08-.41*r),feather),opacity*(1.-smoothstep(mix(.68,.11,feather),1.,r)));}`})),Xu=Q_(De);qs.add(Xu);const qu=lv(De);qs.add(qu);_i.renderOrder=1;_i.frustumCulled=!1;qs.add(_i);Wu(`void main(){
vec2 p=((gl_FragCoord.xy-.5*res)/res.y-center)/size-look*.26;
p.y-=p.x*(.09*sin(time*.75)+.06+.13*curiosity);
p.x=abs(p.x)-.176-.046*hit;
float bloom=exp(-length(p)*13.);
p.y+=joy*(.052*smoothstep(.0,.05,abs(p.x)));
p.y/=max(.025,blink*awake*(1.-nap*.94));
float d=length(p/vec2(.028+.024*nap+.012*joy,.084))/(1.+.22*curiosity);
float alpha=awake*(.61*bloom+1.-smoothstep(.68,1.24,d));
gl_FragColor=vec4(mix(vec3(1.,.62,.32),vec3(1.,.975,.87),1.-smoothstep(.8,1.6,d)),alpha);}
`,2);const fe=i=>document.querySelector(i),Xe=new rv,Ps=matchMedia("(prefers-reduced-motion:reduce)");function _v(i){try{return localStorage.getItem("av-"+i)}catch{return null}}function vv(i,e){try{localStorage.setItem("av-"+i,e)}catch{}}const Fc=!!_v("met");let sr=0,no=!1,Oa=0,jh=0;function Yu(){const i=sr>1?"You kept reaching back.":sr?"I remember when you reached out.":no?"You stopped to watch the water.":Fc?"You’ve been here before.":"This is where we met.";Xe.begin(i)}Yu();Mf(fe("#sound"));const mn=fe("#links");function io(i){i!==mn.open&&(i?(mn.hidden=!1,mn.showModal(),mn.scrollTop=0):(mn.close(),mn.hidden=!0),fe("#menu").setAttribute("aria-expanded",String(i)),fe("#menu b").textContent=i?"−":"+")}fe("#quickCV").onclick=()=>fe("#about a[download]").click();mn.oncancel=i=>{i.preventDefault(),io(!1)};fe("#menu").onclick=()=>io(!mn.open);mn.addEventListener("click",i=>{var t;const e=i.target;if(!e.closest("#quality")&&(e===mn||e.closest("a,button"))){const n=(t=e.closest("[data-study]"))==null?void 0:t.dataset.study;io(!1),e.closest("#indexFilm")&&(fe("#vzn").scrollIntoView({behavior:"instant"}),fe("#watchVzn").focus({preventScroll:!0}),fe("#watchVzn").click()),n!==void 0&&document.querySelectorAll(".afg-btn")[Number(n)].click()}});const Xr=fe("#desk"),xs=fe(".magnify");xs.onclick=i=>{const e=xs.getAttribute("aria-pressed")==="true",t=xs.getBoundingClientRect(),n=i.detail?(i.clientX-t.left)/t.width:.5,r=i.detail?(i.clientY-t.top)/t.height:.5;xs.setAttribute("aria-pressed",String(!e));const s=fe("#desk img");Xr.scrollTo(n*s.clientWidth-Xr.clientWidth/2,r*s.clientHeight-Xr.clientHeight/2)};Xr.onclose=()=>xs.setAttribute("aria-pressed","false");fe("#lab").onclick=()=>{fe("aside").hidden=!fe("aside").hidden};fe("#closeLab").onclick=()=>{fe("aside").hidden=!0};document.addEventListener("keydown",i=>{i.key==="Escape"&&(io(!1),fe("aside").hidden=!0)});const xv="vutaarkadii@gmail.com";fe("#copy").onclick=async()=>{var i,e;try{await navigator.clipboard.writeText(xv),fe("#copy").textContent="Copied"}catch{const t=new Range;t.selectNodeContents(fe("#contact h2 a")),(i=getSelection())==null||i.removeAllRanges(),(e=getSelection())==null||e.addRange(t),fe("#copy").textContent=document.execCommand("copy")?"Copied":"Press Ctrl+C"}setTimeout(()=>fe("#copy").textContent="Copy email",2300)};const cc={water:["Watershed","A hole near the bottom of a full barrel sends water much farther than the same hole near the surface. The important quantity is the height of water above the opening.","I use the changing water level to drive the jet. The escaping volume can enter another container or interact with fire. That links an effect you can see to a quantity the game can use."],asya:["One conversation","I originally planned separate steps for text, images and memory. Now a single model call produces both the reply and a decision about what to remember. A fallback handles outages.","Asya runs on Azure using Python, aiogram and SQLite. She supports Russian and English. The light in this scene replays a brief trail from first contact, if you left one. It stays on this device and sends nothing to the bot."],vzn:["Light the bridge","I connected AI agents to VZN through the Model Context Protocol (MCP). An agent can inspect the scene, place objects and see the result while the game runs.","In this recording, the agent placed 16 lights along the bridge. I added the prompt in the edit. A separate automated playtest checked that the player could cross.","I also use VZN to build Car Wash Crew, a co-op game for up to four players."],wash:["One shift","The ticket tells the crew what needs doing. One person can tackle the mud while another applies foam or handles the next order. Working alone means planning that same sequence yourself.","I’m developing the game solo in VZN. Earnings go into equipment and additional wash bays, giving the crew more ways to divide the work. The game supports online and LAN co-op."]};document.querySelectorAll("[data-note]").forEach(i=>i.onclick=()=>{const[e,...t]=cc[i.dataset.note];fe("#notes div").innerHTML="<h3>"+e+"</h3>"+t.map(n=>"<p>"+n+"</p>").join(""),i.dataset.note==="asya"&&yv(),fe("#notes").showModal()});function yv(){const i=[["My first demo is on Friday.","What would you like me to remember about it?","It’s a water simulation.","How did the water demo go on Friday?"],["I’m learning German.","Should we practise a little each day?","Let’s start with coffee.","Einen Kaffee, bitte. Remember our first lesson?"]],e=Xe.trail.length,t=e?"The trail of light you left is still here.":no?"I remember you stopping at the water.":sr?"You reached out first.":"You met in the dark.";i.push(["Who has been following me?",t,"Does it have a name?",e?"Lumen. It kept your light all this way.":"Lumen. It usually travels alone."]);const n=fe("#notes div");let r=0,s=0;function a(){const o=i[s];n.innerHTML='<small>Scripted example · Local only</small><h3>Asya</h3><div class="chat"></div>';const c=fe("#notes .chat");function l(u,h){const f=document.createElement("button");f.className="line",f.textContent=u,f.onclick=h,c.append(f)}r?(c.innerHTML="<p>"+o[0]+"</p><p>"+o[1]+"</p>",r===1?l(o[2],()=>{r=2,a()}):(c.innerHTML+="<p>"+o[2]+"</p><small>Another day</small><p>"+o[3]+"</p>",l("Start over ↻",()=>{r=0,a()}))):i.forEach((u,h)=>l(u[0],()=>{s=h,r=1,a()})),n.insertAdjacentHTML("beforeend","<details><summary>How I built it</summary><p>"+cc.asya[1]+"</p><p>"+cc.asya[2]+"</p></details>")}a()}Mv();function Mv(){document.querySelectorAll(".shot").forEach(i=>i.onclick=()=>{Bt.currentTime=Number(i.dataset.time),Bt.play().catch(()=>{})})}var tu;const ju=(tu=navigator.connection)==null?void 0:tu.saveData,Sv=Sf(ju),Ev=fe("#vzn video"),wn=Array.from(document.querySelectorAll("#reel video, #wash video")),Bt=wn[0],Ys=fe("#cinema"),bv=fe("#reel .frame"),Ku=fe("#pauseReel");function Oc(){Ku.textContent=Bt.paused?"Play ▷":"Pause Ⅱ"}Ku.onclick=()=>Bt.paused?Bt.play().catch(()=>{}):Bt.pause();Bt.addEventListener("play",Oc);Bt.addEventListener("pause",Oc);Oc();function Zu(i){Ys.showModal(),fe("#cinema div").append(Bt),Bt.controls=!0,Bt.currentTime=i,Bt.play().catch(()=>{})}fe("#watch").onclick=()=>Zu(0);fe("#barrel").onclick=()=>Zu(Number(fe("#barrelCue").dataset.time));Ys.onclose=()=>{bv.append(Bt),Bt.controls=!1,so()};fe("#credits").onclick=()=>{fe("#notes div").innerHTML='<h3>Sound</h3><p><a href="https://freesound.org/people/Luftrum/sounds/48412/">oceanwavescrushing.wav ↗</a> by Luftrum, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Edited by Porrumentzio for Blanket, excerpted, looped and mixed here.</p><p>Birds by kvgarlic, wind by felix.blume and stream by gluckose via <a href="https://github.com/rafaelmardojai/blanket/blob/master/SOUNDS_LICENSING.md">Blanket ↗</a>. Kawai piano from the <a href="https://github.com/sgossner/VCSL">Versilian Community Sample Library ↗</a>. CC0.</p>',fe("#notes").showModal()};fe("#drafts pre").textContent=Gu.trim().split(`
`).slice(2,12).join(`
`);const hc=new WeakSet;let $u=!1,uc=!1,fc=!1;function ro(i,e){e=e&&!document.hidden;const t=e?"yes":"no";i.dataset.active!==t&&(i.dataset.active=t,e?!Ps.matches&&!hc.has(i)&&i.play().catch(n=>{n.name!=="AbortError"&&i.dataset.active==="yes"&&(i.controls=!0)}):i.pause())}function so(){ro(Bt,Ys.open||$u&&fc)}wn.forEach(i=>{i.addEventListener("pause",()=>{i.dataset.active==="yes"&&!document.hidden&&hc.add(i)}),i.addEventListener("play",()=>hc.delete(i)),new IntersectionObserver(([e])=>{i===Bt?($u=e.intersectionRatio>=.22,so()):(uc=e.intersectionRatio>=.62,ro(i,uc))},{threshold:[0,.22,.62]}).observe(i)});function Ju(){so(),ro(wn[1],uc)}document.addEventListener("visibilitychange",Ju);let dc=Ps.matches;function Tv(){if(dc!==Ps.matches)if(dc=Ps.matches,Ps.matches){Ls=!1;for(const i of wn)(i!==Bt||!Ys.open)&&ro(i,!1)}else{for(const i of wn)i.paused&&(i.dataset.active="no");Ju()}}const Or=fe(".window"),ys=fe(".meniscus"),Kh=fe("#rinse"),Zh=fe("#rewash"),Zo=fe("#wash .copy"),wv=fe(".memory");let Qu=0;function Av(i,e,t,n){const r=n?1:k(t?-.78:-.94,-.076,i),s=n?0:k(-.98,-.2,e),a=n||document.activeElement===Kh||document.activeElement===Zh?1:k(-.39,-.12,i)*(1-k(-.94,-.59,e));for(const p of[Kh,Zh])p.style.opacity=String(a),p.style.pointerEvents=a>.3?"":"none";const o=r>0&&r<1,c=t?50:72-21*r,l=t?43:39+8*r,u=(.061*r+r**2*.91)*Math.hypot(innerWidth,Qu),h=t?0:i*innerHeight*(1-k(-.64,-.035,i))*.95;Or.style.translate=o?"0 "+h+"px":"",Or.style.scale=String(1+.09*s),Or.style.opacity=String(k(0,.12,r)*(1-.98*s)),Or.style.clipPath=o?"circle("+u+"px at "+c+"% "+l+"%)":"",Or.style.pointerEvents=r>.86?"":"none",ys.style.opacity=String(o?k(0,.21,r)*(1-k(.47,.73,r)):0),o&&(ys.style.setProperty("--mx",c+"%"),ys.style.setProperty("--my",l+"%"),ys.style.setProperty("--r",u+"px"));const f=n||Zo.contains(document.activeElement)?1:k(-.58,-.16,i);Zo.style.opacity=String(f),Zo.style.translate=f===1?"":"0 "+(1-f)*26+"px"}const Hn=fe("#foam"),St=Hn.getContext("2d");Hn.width=1050;Hn.height=780;for(let i=0;i<2350;i++){let e=gn()*1050,t=gn()*780,n=4+gn()*36;const r=St.createRadialGradient(e-n*.34,t-n*.46,0,e,t,n);r.addColorStop(0,"#fffdecb8"),r.addColorStop(.47,"#c6e7ee40"),r.addColorStop(.88,"#dae9ed16"),r.addColorStop(1,"#fffcdf99"),St.fillStyle=r,St.beginPath(),St.arc(e,t,n,0,7),St.fill()}St.globalCompositeOperation="destination-out";let Zn=0,Ms=850,Ba=285,Ft=0;const Un=[],pc=new Set;function ef(i,e,t){const n=St.createRadialGradient(i,e,0,i,e,t);n.addColorStop(0,"#000"),n.addColorStop(.65,"#000"),n.addColorStop(1,"#0000"),St.fillStyle=n,St.fillRect(i-t,e-t,t*2,t*2)}const Rv=Array.from({length:74},()=>({x:gn()*1050,y:gn()*780,r:2+gn()**3*17})),xi=document.createElement("canvas");xi.width=1050;xi.height=780;xi.style.pointerEvents="none";const jt=xi.getContext("2d");ys.after(xi);const Cv=St.getImageData(0,0,1050,780);function tf(){St.putImageData(Cv,0,0),Ms=850,Ba=285,Zn=0,Ft=0,Un.length=0,pc.clear(),xi.style.opacity="",Hn.style.opacity="",Hn.style.pointerEvents="",fe("#rewash").hidden=!0,fe("#rinse").textContent="Skip wash ↗"}fe("#rewash").onclick=()=>{tf(),wn[1].play().catch(()=>{})};function Pv(i){jt.clearRect(0,0,1050,780);for(const e of Rv){e.y=(e.y+i*e.r*e.r*.31)%780;const t=e.x+2*Math.sin(e.y*.033),n=jt.createRadialGradient(t-.4*e.r,e.y-.44*e.r,0,t,e.y,e.r);n.addColorStop(0,"#fff9"),n.addColorStop(.22,"#cceaff25"),n.addColorStop(.67,"#213c4e10"),n.addColorStop(.9,"#102a4c65"),n.addColorStop(1,"#fffbdd80"),jt.fillStyle=n,jt.beginPath(),jt.arc(t,e.y,e.r,0,7),jt.fill()}}function Lv(i,e){for(Ft+=i,Pv(i);Un.length>1&&Un[1].t<Ft-.32;)Un.shift();const t=Un[0]&&Ft-Un[0].t<1.38,n=t?1050-Un[0].x:(_c()?586:765)+135*Math.cos(3.4*Ft),r=t?Un[0].y:(_c()?266:177)+93*Math.sin(4.5*Ft)+Math.min(240,Ft*38);Ms+=(n-Ms)*(1-Math.exp(-i*7)),Ba+=(r-Ba)*(1-Math.exp(-i*7));const s=k(1.76,2.35,Ft)*(1-k(3.37,4.03,Ft)),a=k(3.93,4.38,Ft)*(1-k(4.82,5.47,Ft)),o=Ms+56*Math.cos(Ft*6)*(1-s),c=Ba+24;if(Ft>.48&&e>.5&&ef(o,c,116),Ft-i<2.52&&Ft>=2.52&&Zn<999){St.save(),St.globalCompositeOperation="source-over";for(let h=0;h<480;h++){const f=h*2.4,p=Math.sqrt(h*.731%1),g=o+82*p*Math.cos(f),_=c+62*p*Math.sin(f);Math.abs(Math.abs(g-o)-16)<7&&Math.abs(_-c)<17||(St.beginPath(),St.arc(g,_,1.2+3.6*p,0,Math.PI*2),St.fillStyle=p>.72?"#dcf5ff87":"#d0e6fa2d",St.fill())}St.restore()}if(t&&a>.45&&Zn<999){St.save(),St.globalCompositeOperation="source-over";for(let h=0;h<10;h++){const f=o-44+78*Math.sin(h*8.4),p=c+63+29*Math.cos(h*5.1),g=8+9*Math.sin(h*1.7)**2,_=St.createRadialGradient(f-3,p-4,1,f,p,g);_.addColorStop(0,"#fffadbbc"),_.addColorStop(.55,"#ade0ef3b"),_.addColorStop(.91,"#edfbff9d"),_.addColorStop(1,"#fff0"),St.fillStyle=_,St.fillRect(f-g,p-g,g*2,g*2)}St.restore()}const l=xi.clientWidth/Math.max(1,xi.clientHeight);jt.save(),jt.globalAlpha=e,jt.translate(o,c);const u=l*780/1050;if(jt.scale(1,u),a>0){jt.fillStyle="rgba(210,235,250,"+a*.44+")";for(let h=0;h<36;h++)jt.beginPath(),jt.arc(h*3-69,59+Math.cos(h*.31)*15,9+5*Math.sin(h*2),0,7),jt.fill()}av(jt,0,0,Math.min(69,54/u)*(1+.46*s),Ft,(Ms-o)*2,-58,!1,a),jt.restore()}function ao(){fe("#rewash").hidden=!1,xi.style.opacity="0",Hn.style.opacity="0",Hn.style.pointerEvents="none",fe("#rinse").textContent=wn[1].paused?"Play gameplay ▷":"Pause gameplay Ⅱ",Zn=999}Hn.style.transition="opacity 1.25s";function nf(i){if(Zn===999||ai!==Fr)return;const e=Hn.getBoundingClientRect(),t=(i.clientX-e.left)*1050/e.width,n=(i.clientY-e.top)*780/e.height;ef(t,n,120),Un.push({x:t,y:n,t:Ft}),Un.length>128&&Un.shift(),pc.add(Math.floor(t/83)+Math.floor(n/82)*16),Zn=pc.size,Zn>=27&&ao()}Hn.onpointermove=nf;Hn.onpointerdown=nf;fe("#rinse").onclick=()=>{Zn<999?ao():wn[1].paused?wn[1].play():wn[1].pause()};for(const i of["play","pause"])wn[1].addEventListener(i,()=>{Zn===999&&ao()});gv(fe("#more"),()=>Xe.trail);const Dv=fe("#intro p"),$h=De.view.value;ts.setAttribute("letter",Vu(ks));document.fonts.load("480 540px Bodoni").then(()=>ts.setAttribute("letter",Vu(ks)));Ui&&document.body.classList.add("cinema");const it=De.pointer.value,rn=De.hand.value;it.set(4,4);const Iv=Array.from(document.querySelectorAll("main > section"));let Mn=[],ai=-1,mc=0,gc=0,Vn=40,kt=0,Ln=0,Ur=0,Ai=0,$o=0,Kn=0,Ri=10,za=!1,Ls=!1,Ki=0,Jo=[0,0],Hs=0,oi=0,At=!1,Ss=!1;const Qo=Array.from(document.querySelectorAll("aside input")),_c=()=>innerWidth<=760;function rf(){Mn=Iv.map(i=>i.offsetTop),Qu=Or.offsetHeight}new ResizeObserver(rf).observe(fe("main"));function js(){rf(),document.body.classList.toggle("economy",Kn===1);const i=Math.min([1.5,1,2][Kn],devicePixelRatio,[1750,1024,2500][Kn]/Math.max(innerWidth,innerHeight));Dn&&(Dn.getPixelRatio()!==i||jn.width!==Math.floor(innerWidth*i)||jn.height!==Math.floor(innerHeight*i))&&(li.clearTrail(),Dn.setDrawingBufferSize(innerWidth,innerHeight,i)),De.res.value.set(jn.width,jn.height),De.aspect.value=innerWidth/innerHeight}onresize=js;js();document.fonts.ready.then(js);fe("#quality").onclick=()=>{Va=0,Kn=(Kn+1)%3,fe("#quality").textContent="Quality · "+["Auto","Low","High"][Kn],js()};let Ii=0,Ds=6,Es=0,el=0,Nr=0,Ta=0;const tl=new Ie,nl=new Ie,ka=new Ie,sf=new Ie;function af(i){const e=(i.clientX-innerWidth/2)/innerHeight,t=.5-i.clientY/innerHeight;if(it.x!==4&&(Hs=Math.min(1,Hs+Math.hypot(it.x-e,it.y-t)*1.45)),ai===0&&it.x!==4&&!Xe.giving){const n=De.center.value,r=Math.hypot(e-n.x,t-n.y),s=it.distanceTo(n)-r;Es=Math.max(0,Es*Math.exp(-Vn*15)+s),r<.24&&Es>(Vn<.14?.082:.155)&&Ii<.12&&!At&&(Es=0,ka.set(n.x-e,n.y-t).normalize(),Ii=Fc||sr>0?.48:1)}Ds=6,it.set(e,t),oi=0,Vn=0}addEventListener("pointermove",af);addEventListener("pointerdown",i=>{!i.isPrimary||i.button!==0||(af(i),i.target.closest("button,a,input,video,dialog,aside")||(At=!0))});addEventListener("pointercancel",()=>{At=!1,it.set(4,4)});addEventListener("pointerup",i=>{At=!1,i.pointerType==="touch"&&it.set(4,4)});document.body.onpointerleave=()=>{it.x!==4&&(sf.copy(it),Ds=0),it.set(4,4),At=!1};fe("#again").onclick=()=>{scrollTo({top:0,behavior:"instant"}),Xe.reset(),sr=0,no=!1,Oa=0,li.replay(),tf(),Ls=!0,za=!1,Ln=0,Ri=10,Ts=At=Ss=!1,Ci=Hs=Ii=Es=0,$i=4,it.set(4,4)};function ps(i){return i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)}const il=new Ie,Ct=new Ie,Xt=new Ie,Uv=fe("#veil"),Nv=fe("#contact>div"),vc=new vi(1,1,{depthBuffer:!1}),nr=new vi(1,1,{depthBuffer:!1}),of=new Qa,lf=new Qa;Object.assign(De,{field:{value:vc.texture},film:{value:nr.texture},mirror:{value:0},split:{value:0}});const cf=new zs(ts,new tn({uniforms:De,transparent:!0,depthWrite:!1,depthTest:!1,blending:pi,vertexShader:_i.material.vertexShader.replace(/gl_PointSize=[^;]+;/,"gl_PointSize=max(2.,res.y*size*.027);opacity*=1.-feather;"),fragmentShader:`varying float opacity;
 void main(){vec2 z=gl_PointCoord*2.-1.;float d=1.-dot(z,z);if(d<0.)discard;
 gl_FragColor=vec4(vec3(.017*d*d*opacity),1.);}`}));cf.frustumCulled=!1;of.add(cf);const hf=new Ot(new zi(2,2),new tn({uniforms:De,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Nc+`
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
 }`}));hf.frustumCulled=!1;lf.add(hf);let rl=!1;function Fv(){if(!Dn)return;const i=jn.width,e=jn.height;(nr.width!==i||nr.height!==e)&&(rl=!1,nr.setSize(i,e),vc.setSize(Math.ceil(i/3),Math.ceil(e/3))),Dn.setRenderTarget(nr),Dn.render(qs,jo),(_i.visible||!rl)&&(Dn.setRenderTarget(vc),_i.visible?Dn.render(of,jo):Dn.clear(),rl=!_i.visible),Dn.setRenderTarget(null),Dn.render(lf,jo)}const bs=fe("#motes"),Pt=bs.getContext("2d"),Ov=Array.from({length:340},()=>({x:gn(),y:gn(),z:gn(),vx:0,vy:0}));let Jh=!1;function Bv(i,e,t){if((bs.width!==innerWidth||bs.height!==innerHeight)&&(bs.width=innerWidth,bs.height=innerHeight),Pt.clearRect(0,0,innerWidth,innerHeight),Pt.globalAlpha=1,!e)return;const n=innerWidth/innerHeight,r=it.x/n+.5,s=.5-it.y;for(const a of Ov){const o=(r-a.x)*n,c=s-a.y,l=Math.hypot(o,c)+.002;let u=t?Math.exp(-l*(At?4:12)):0;const h=At?.53:oi>.44?.094:-.15,f=At?.45:.092;if(Jh&&!At&&l<.14&&(a.vx-=o/l*.42,a.vy-=c/l*.42),a.vx+=(u*(h*o-f*c)/l-a.vx*1.7)*i,a.vy+=(u*(h*c+f*o)/l-a.vy*1.7)*i,a.x=(1+a.x+i*(a.vx+.004*Math.sin(kt*.42+a.z*12)*a.z)/n)%1,a.y=(1+a.y+i*(a.vy+.006*a.z))%1,a.z>.975){const g=a.x*innerWidth+Math.sin(kt*.32+a.y*15)*48,_=a.y*innerHeight,m=8+12*Math.sin(a.z*233)**2,d=Pt.createRadialGradient(g,_,0,g,_,m);d.addColorStop(0,"#b9e4ff"),d.addColorStop(.28,"#8abbde78"),d.addColorStop(1,"#609dce00"),Pt.globalAlpha=.118*e,Pt.fillStyle=d,Pt.fillRect(g-m,_-m,m*2,m*2);continue}Pt.globalAlpha=e*.23*(.27+a.z)+u*.3*e,Pt.fillStyle=u>.18?"#ffe2bb":"#92c3da",Pt.beginPath(),Pt.arc(a.x*innerWidth,a.y*innerHeight,.34+.89*a.z+u*.7,0,Math.PI*2),Pt.fill()}Pt.globalAlpha=1,Jh=At}let ar=!1,sl=1;const Ha=fe("#reel"),zv=fe(".waterName"),al=fe(".bottom"),kv=fe("#reel .copy");let Br=!1,xc=!1,Za=location.hash==="#contact";fe("#contact").addEventListener("focusin",()=>{Za=!0});mn.addEventListener("click",i=>{Za=!!i.target.closest('a[href="#contact"]'),xc=!!i.target.closest('a[href="#reel"]')});Ha.addEventListener("focusin",()=>{Br=!0});const zn=fe("#freeze");zn.onpointerdown=i=>{i.isTrusted&&zn.setPointerCapture(i.pointerId),ar=!0};zn.onpointerup=zn.onpointercancel=zn.onlostpointercapture=zn.onblur=()=>{ar=!1};zn.onkeydown=i=>{(i.key===" "||i.key==="Enter")&&(i.preventDefault(),ar=!0)};zn.onkeyup=()=>{ar=!1};addEventListener("blur",()=>{ar=!1,At=!1});const Qh=new Date().getHours();De.midnight.value=Qh>=21||Qh<6?1:0;let Va=0,ol=0,$i=4,Ci=0,Ts=!1,qt=0,wa=!1;const Hv=fe("#drafts"),Vv=fe("header"),eu=fe("#lastStar");let Pn=0,ms=0,Aa=0,Ra=0;document.addEventListener("visibilitychange",()=>{if(document.hidden)Ra=performance.now(),At=ar=!1;else if(Ra){const i=performance.now();gc+=i-Ra,mc=i,Ra=0,li.clearTrail()}});function uf(){fe("#lastStar").classList.add("spark"),setTimeout(()=>fe("#lastStar").classList.remove("spark"),2400)}fe("#contact h2 a").addEventListener("click",uf);fe("#copy").addEventListener("click",uf);function ff(i){requestAnimationFrame(ff);let e=(i-mc)/1e3;if(e<.006)return;const t=Math.min(.1,e);if(mc=i,Sv.open||(Kn===0&&e<.24&&!document.hidden&&(Va=Math.max(0,Va+(e>.042?1:-.56))),Kn===0&&Va>=95&&(Kn=1,fe("#quality").textContent="Quality · Low",js()),document.hidden))return;Tv();const n=dc&&!Ls,r=it.x!==4&&Vn<.32,s=innerWidth/innerHeight,a=_c(),o=scrollY,c=o+innerHeight*.49;let l=0;for(;l<Mn.length-1&&c>=Mn[l+1];)l++;const u=ai<0,h=ai!==l,f=ai>=0&&Math.abs(l-ai)>1;f&&(li.clearTrail(),Ln=Ci=0,Ri=10,$i=4,Ts=Ss=!1,Aa=o/innerHeight),h&&l===3&&(Br=xc||Ha.contains(document.activeElement),xc=!1),l!==3&&(Br=!1),h&&(ai===Yt&&(Za=!1),Jo=[Ur,Ai],gc=i,ai=l,su(l),!n&&!ju&&(l===2&&(Bt.preload="auto"),l===Ks&&(wn[1].preload="auto")),l===Yt&&(qt=0,Pn=0,ms=0,wa=!1),l>0&&(za=!0));const p=o/innerHeight;Aa+=((n?0:p)-Aa)*(1-Math.exp(-t*4.1));const g=Math.min(Math.abs(o-Mn[l]),Math.abs(o-(Mn[l+1]??Mn[l])));Vv.style.setProperty("--shade",l<3?"0":k(.05,.24,g/innerHeight).toFixed(2));const _=re=>(o-Mn[re])/Math.max(1,Mn[re+1]-Mn[re]),m=_(2),d=o<Mn[1]?_(0):1+_(1),b=li.tick(Math.min(e,.13),Math.min(2.1,Math.max(0,d)),n,r,d>2.38||ai>2),E=n?l<2?0:2.1:li.value;E<1.95?ol=0:ol+=t;const y=n?14:(i-gc)/1e3,A=l===2||l===3,R=(re,Ge,st)=>Jo[re]+(Ge-Jo[re])*ps(y/st),P=Gn.clamp(_(3),0,1);n||f||l<3||l>4||u?Ki=P:Ki+=(P-Ki)*(1-Math.exp(-t*11));const I=!n&&(l===3||l===4),S=Math.min(P,Ki),M=k(a?.29:.36,.92,S),C=n?1:k(.64,.94,S);l===4&&h&&Yu(),Xe.step(t,l,n,b,E,it,!fe("aside").hidden||mn.open||Xr.open,oi>3.4,li.atHome,C);const N=l<=2,H=k(1.18,1.42,E)*(1-k(1.66,1.81,E));De.mirror.value=H,Ur=N?k(1.245,1.85,E):I?1-k(.08,.86,Ki):R(0,+A,1.13),Ai=N?k(1.657,1.85,E):I?1-M:R(1,+A,1.36),$o=n?+(l===4):k(.28,.99,Ki)*(1-k(.04,.78,_(4))),zv.style.opacity=String(!Ui||n?1:k(1.76,1.97,E)*(1-k(.105,.29,m))),Dv.style.opacity=String(Ui&&!n?k(.71,.9,E)*(1-k(1.12,1.3,E)):1),al.style.opacity=String(1-k(.01,.18,d)),al.style.pointerEvents=d>.18?"none":"";const q=l===0&&b<5.61&&o<10&&!n&&!!Ui;document.body.classList.toggle("quiet",q),q&&(al.style.opacity=""),document.body.classList.toggle("listening",q&&(r||Vn<1.6||fe("#sound").getAttribute("aria-pressed")==="true")),l!==2||Ai<.96||m>.12||Math.abs(o-jh)>3?(jh=o,Oa=0):!mn.open&&!Xr.open&&!Ys.open&&fe("aside").hidden&&(Oa+=t,Oa>=1.8&&(no=!0)),Uv.style.opacity=String($o);const Z=k(.095,.885,m),G=De.dive.value,se=Z-G,W=k(.21,.39,G)*(1-k(.66,.84,G)),he=1.35,de=2.6,Te=.71,qe=(1.55-.96*W)/(1+(he-1)*W+(de-1)*k(.67,.8,G)),nt=1.48-.57*W-.69*k(.68,.82,G),rt=se<0?nt:qe+k(1,1.22,m)*3,$e=n||!A||!Ui||Br&&l===3;De.dive.value=$e||Math.abs(se)<5e-4?Z:G+Math.sign(se)*Math.min(Math.abs(se)*(1-Math.exp(-t*13)),t*rt);const K=$e?1:k(Te,.98,De.dive.value);Br&&m>=.985&&(Br=!1),Ha.style.opacity=String(K),Ha.style.pointerEvents=K<.16?"none":"",kv.style.translate=K>0&&K<1?"0 "+(1-K)*18+"px":"";const ee=K>=.24;ee!==fc&&(fc=ee,so());const ve=o<Mn[ur]?_(is)-1:_(ur);Math.abs(ve)<1.2&&Hv.style.setProperty("--offset",String(n?0:ve)),De.spill.value=+I;const Ce=_(4)-1,Me=_(Ks)-1,He=_(Fr)-1;(Me>-1.16&&He<.22||h)&&Av(Me,He,a,n);const _t=n?0:k(-.996,a?-.842:-.68,Ce);if(l===4&&(_t>0||C<1))if(_t>=1||C<.8)Xe.arm=Xe.aim=null;else{const re=_t*(a?.49:.37)-(1-C)*.13;Xe.arm&&(Xe.arm.y+=re),Xe.aim&&Xe.aim!==Xe.arm&&(Xe.aim.y+=re)}const w=C*(1-_t);wv.style.opacity=String(w),l===Fr&&Zn<999&&(n||Me>.31||Ft>12?ao():Lv(t,k(-.48,-.25,Me)*(1-k(-.96,-.71,He))));const et=k(2.27,2.98,b),Ue=l===0&&!n?(1-k(5.43,6.43,b))*(1-k(.003,.164,E)):0,Ae=Ue*k(2.23,2.89,b)*(1-k(3.77,4.8,b));De.arrival.value=Ue,De.recognition.value=Ae;const ge=et*(1-k(3.44,3.98,b)),ct=l===2&&!n&&m<.12&&Ai>.96&&(ar||At);sl+=((ct?.035:1)-sl)*(1-Math.exp(-t*6.4)),zn.hidden=n||l!==2||E<1.88||m>.12;const Ee=ct?"Release to resume":"Hold to slow time";zn.textContent!==Ee&&(zn.textContent=Ee),n||(kt+=t*(1-.83*ge)*Number(Qo[1].value)*sl),oi+=t,Vn+=t,Ds+=t,Ii*=Math.exp(-t*3.5),Ri+=t,Hs*=Math.exp(-t*3);const Fe=it.x!==4&&!n,vt=l===0&&E<.01&&b>6.2&&!Xe.arm&&!Xe.weight&&!At&&!n&&Ds>1.44;if(Ta=vt?Ta+t:0,vt&&Ta>el){const re=it.x>0?-1:1;tl.set(re*(.19+gn()*.23)*Math.min(s,1.4),.13+gn()*.21),el=Ta+4.7+gn()*2.5,Nr=1.9}vt||(el=1.15,Nr=0),Nr=Math.max(0,Nr-t*(r?6:1));const lt=k(.06,.92,Nr)*(1-k(1.54,1.9,Nr))*(1-Xe.doze);nl.lerp(tl,1-Math.exp(-t*4.8));const T=l===0&&E<.1||l===Yt,v=T&&!za&&!n&&b>6.12&&Xe.weight<.08,z=l!==Yt||Vn<Pn&&it.y>-.06,Y=T&&z&&Fe&&(At||oi<5)&&b>5.75&&!n&&(!Xe.weight||Xe.play);Ts&&!At&&($i=0),Ts=l===0&&At&&Y&&!Xe.giving,Ci+=((Ts?1:0)-Ci)*(1-Math.exp(-t*4)),$i+=t;const Q=T&&l===0&&!n?Math.sin(Math.min(1,$i/1.95)*Math.PI):0;if(l===Yt&&!n){const re=Pn;Pn+=t,re<2.19&&Pn>=2.19&&_s(0),qt>8.42&&r&&(wa=!0,qt=0,ms=1.44,_s(.46)),ms=Math.max(0,ms-t),(!wa||oi>2.15)&&(qt+=t),oi>2.15&&(wa=!1)}const j=!fe("aside").hidden;let le=0,$=.048,ce=Math.min(.132,s*.2);[4,ur].includes(l)&&(le=a?0:s*.227,$=a?l===4?.276:.228:.07,ce*=a?.78:.9);const Se=li.pose(s,kt,it,Y&&l===0,t,n);De.wind.value=N&&!n?Se.flight:0,De.journey.value=E,De.orbit.value=Se.orbit;const te=k(.28,.435,De.dive.value)*(1-k(.67,.91,De.dive.value)),pe=N&&!n?Se.flight*k(.012,.19,Se.radius):0,Pe=n?0:l===0?k(3.4,4.54,b)-2*k(4.54,4.97,b)+k(4.97,6.21,b):0,xe=n?0:k(-.89,-.56,Me)*(1-k(-.56,-.17,Me)),ue=n?0:k(-.95,-.62,He)*(1-k(-.62,-.13,He)),Oe=l===Yt&&!n?k(6.31,7.15,qt)*(1-k(7.63,8.96,qt)):0,L=N?a?Se.cx*4:Se.cx*1.33:De.center.value.x*2/s,ie=pe+(A&&!n?te*.17:0)+xe*.235+ue*.21+Oe*.18;if(xf(A?De.dive.value*1.6-.8:L,ie,N&&!n?E:0,n?0:l===0?k(5.08,5.74,b)*(1-k(6.13,6.79,b)):A?te*.9:0,Pe,Math.max(Math.abs(Pe),ue,xe,Oe)),$h.lerp(Fe&&!n?Ct.copy(it).clampLength(0,.8):Ct.set(0,0),1-Math.exp(-3.3*t)),N&&!n&&(le=Se.cx,$=Se.cy,ce=Se.radius),N&&n&&l===1&&(ce=.001),l===0&&!n){const re=Ae*(1-k(3.33,3.99,b));if(le+=re*s*.024,$+=re*.017,ce*=1-.107*re+.041*Ue*k(3.87,4.36,b),Xe.familiar&&E<.12){const Ut=k(1.47,2.43,b)*(1-k(3.03,3.77,b));le+=(s*(a?.121:.175)-le)*Ut,$+=(.172-$)*Ut,ce+=.013*Ut}const Ge=Ii*k(5.3,5.8,b)*(1-k(.02,.21,E));le+=ka.x*.117*Ge,$+=ka.y*.117*Ge,ce*=1-.18*Ge,le+=nl.x*.27*lt,$+=nl.y*.24*lt,ce*=1-.104*lt;const st=Ci*.89;Fe&&(le+=(it.x-le)*st,$+=(it.y-$)*st),ce*=1-.47*Ci,le+=Q*Math.min(.39,s*.33)*Math.sin($i*3.56),$+=Q*.225*Math.cos($i*3.56),De.wind.value=Math.max(De.wind.value,Q*.92)}if(Xe.weight>0){const re=Xe.pose(le,$,ce);le=re.cx,$=re.cy,ce=re.r}if(l===0&&($-=Xe.doze*(.049+.008*Math.sin(kt*1.33)),ce*=1+.043*Xe.doze*Math.sin(kt*1.33)),I&&l===3&&P>0&&(le=a?0:s*.227,$=a?.276:.07,ce*=a?.78*.74:.9*.82),l===4){const re=Xe.offset();le+=re.x*C,$+=re.y*C,ce*=a?.74:.82;const Ge=n?0:k(-.98,-.5,Ce);if(a){const st=n?0:k(-1,-.77,Ce);le+=s*.466*st,$+=.063*st-.414*k(.34,1,Ge),ce*=1-.94*st}else le+=(.178*s-le)*Ge,$+=(.054-$)*Ge,ce*=1-.94*Ge}const ae=k(0,1.44,ms),ye=ae+.51*k(2.53,4.59,qt)+.49*k(6.43,9.04,qt),D=k(4.32,4.92,qt)*(1-k(5.84,6.56,qt));if(l>=ur&&(Nv.style.opacity=String(n||Za?1:k(.18,.84,ve))),l===Yt){eu.style.opacity=String(n?1:k(1.92,2.27,Pn));const re=Math.sin(ye*Math.PI);$=.106+ye*.218+.014*Math.sin(kt)+.105*re-.039*D,le=s*(.325*ye-.049*D-.156*re*ae),ce*=.82-.777*ye+.076*D,De.wind.value=n?0:Math.max(k(6.31,7.15,qt)*(1-k(7.63,8.96,qt)),Math.sin(ae*Math.PI))*.79,Y&&qt<1.96&&(le+=it.x*.17*(1-ae),$+=it.y*.12*(1-ae))}if(l===Ks&&(ce=0),l===Fr){const re=n?0:k(-.9,-.49,He);le=s*(a?.437:.24-.25*Math.sin(Math.PI*re)),$=a?.185-.472*re:.046+.248*Math.sin(re*2.5),ce*=.009+(a?.166:.27)*re,De.wind.value=(a?.24:.69)*Math.sin(re*Math.PI)}const B=l===is&&!!document.querySelector(".afg-details[data-open=true]");if(l===is){const re=document.querySelector("#more .afg-btn:is(:hover,:focus-visible)"),Ge=re?Array.prototype.indexOf.call(re.parentElement.children,re)-1:Math.sin(kt*.43);if(le=a?s*(.27-.036*Ge):Ge*s*.301,$=(a?.368:.324)+.032*Math.cos(kt*.82),a&&!n){const st=k(-.51,-.03,He);$+=(1-st)*(-.283-$),le+=(1-st)*(.434*s-le)}ce*=re?.296:.236,De.wind.value=n?0:Math.min(.63,Math.abs(De.center.value.x-le)*1.97),B&&(le=a?s*.02:-s*.35,$=a?.38:.255,ce*=document.querySelector("#more .rooms:not([hidden])")?0:a?.55:.86)}if(l===ur&&(le=a?0:s*.22,$=a?.244:.035,ce*=a?.79:.91),!n&&l===ur){const re=k(-.54,-.04,ve),Ge=k(.04,.64,ve),st=a?.248:.061;le+=s*((1-re)*.12-Ge*.133),$=st+.14*(1-re)+.106*Ge+.019*Math.sin(kt*.96),De.wind.value=.52*Math.sin(Math.PI*(re+Ge-Math.floor(re+Ge)))}const J=n?0:Gn.clamp(p-Aa,-.77,.77);$h.y+=J*t*.34;const ne=De.center.value,je=n||N||f?1:1-Math.exp(-t*(a&&l===4&&Ce>-.99?9:a&&l===is?7:3.2));Ct.set(le,$);const Ve=N&&!n&&!f&&E>.001&&E<1.17,ht=k(0,.09,E)*(1-k(.97,1.17,E)),xt=Ve?Math.min(1-ht*Math.exp(-t*12),t*2.35/Math.max(.001,ne.distanceTo(Ct))):je;if(ne.lerp(Ct,xt),I&&P>0&&P<1){const re=(Mn[4]-o)/innerHeight,Ge=a?Math.max(re,.6*(1-Ki)):Math.min(.33,re*.53);ne.y=$-Ge}vf(2*ne.x/s,l===0&&!n&&b>6.53&&b<10.5,De.dive.value);const _n=ce*(1-(n?0:.09*Hs));if(De.size.value+=(_n-De.size.value)*je,li.record(ne,De.size.value,t,n),De.wind.value>0&&(!N||E>.05)){const re=Math.hypot(ne.x-dn[8].x,ne.y-dn[8].y);De.wind.value*=k(.002,.032,re)}const zt=l===Yt&&Pn>.4&&Pn<2.35&&!n,ln=!!Xe.arm||(v||Y&&(l!==Yt||qt<2.5&&ae<.36)||zt)&&Ci<.27&&Q<.15;if(Xe.arm)Ct.copy(Xe.arm);else if(zt){const re=eu.getBoundingClientRect(),Ge=k(.38,1.87,Pn);Ct.set(ne.x*(1-Ge)-Math.sin(Ge*Math.PI)*Math.min(s*.19,.126),ne.y*(1-Ge)+(.5-(re.top+2)/innerHeight)*Ge)}else ln&&Y?Ct.copy(it):Ct.set(.165*Math.min(1,s),-.084);if(Ct.distanceTo(ne)>.71&&!At&&!zt&&!Xe.arm&&Ct.sub(ne).setLength(.71).add(ne),ln||Ct.copy(ne),Ln||rn.copy(ne),Xe.arm?rn.copy(Ct):rn.lerp(Ct,1-Math.exp(-t*(At?15:7))),Ln+=((ln?1:0)-Ln)*(1-Math.exp(-t*(ln?3.5:4))),!ln&&Ln<.01&&(Ln=0),v&&Ln>.94&&(rn.distanceTo(Ct)<.02||b>8.1)&&(il.copy(rn),Ri=0,za=!0,vv("met","1"),Y&&rn.distanceTo(it)<.035&&sr++,_s(rn.x*2/s)),!ln&&Ri<1.25&&T&&Ci<.25&&Q<.15&&(Ln=1,rn.copy(il)),Y&&rn.distanceTo(it)>.09&&(Ss=!0),Y&&Ss&&rn.distanceTo(it)<.023&&Ri>1.2&&Ln>.87&&(il.copy(rn),Ri=0,Ss=!1,sr++,_s(rn.x*2/s)),Xt.set((et-1)*1.64,.51*(1-et)),et===1&&Fe&&Xt.copy(it).sub(ne).multiplyScalar(2.2).clampLength(0,.88),Ae>.001){const re=Fe&&Vn<2.4?Ct.copy(it):Ct.set(0,-.04);Xt.lerp(re.sub(ne).multiplyScalar(2.42).clampLength(0,1.03),Ae)}v&&!Y&&Xt.set(.34,-.21),l===Yt&&(zt?Xt.copy(rn).sub(ne).multiplyScalar(4.5).clampLength(0,1.12):ae>.1?Xt.set(-.77,-.54):qt>2.35&&Xt.set(1.32-1.74*D,.62-1.04*D)),l===0&&b>8&&oi>4&&Xt.set(.55*Math.sin(kt*.63),.29*Math.cos(kt*.89)),l===is&&!B&&Xt.set(a?-.63:0,-.91),l===2&&y<1.27&&Xt.set(.13,-.94*k(.2,.7,y)),l===0&&lt>0&&Xt.lerp(Ct.copy(tl).multiplyScalar(3.4),Math.sqrt(lt)),l===0&&Ii>.05&&b>5.8&&!n&&Xt.lerp(Ct.copy(ka).negate(),Ii),Xe.aim&&Xt.copy(Xe.aim).sub(ne).multiplyScalar(2.7).clampLength(0,1.08),l===0&&Ds<1.44&&Xt.copy(sf).sub(ne).multiplyScalar(2.5).clampLength(0,1.07),n&&Xt.set(0,0),De.look.value.lerp(Xt,1-Math.exp(-t*10));const Vt=n?0:Math.max(.88*Ae*ps(1-Math.abs(b-3.33)*7.2),ps(1-Math.abs(kt%6.6-5.96)*6),l===Yt?ps(1-Math.abs(qt-5.38)*3.1):0),We={dolly:J,warmth:Xe.warmth,nap:Xe.doze,heart:Xe.heartBeat,joy:Xe.joy,curiosity:Xe.weight*.74+(l===0&&Fe&&oi<1?.25:0),time:kt,sea:Ur,water:Ai,mind:$o,reach:Ln,hit:0,impact:10,phase:N?(E-1.739)*6+Math.min(6,ol):10,age:n?10:Vn,pulse:Ri,gravity:j?+Qo[0].value:1,returnLight:l>=4||Fc?1:0,awake:(l===Fr?1-k(-.46,-.3,Me):1)*et*(1-ps((Ai-.43)/.25))*k(.006,.028,De.size.value),blink:1-.99*Math.max(Vt,l===0&&!n?k(.32,.89,Ii):0)};for(const re in We)De[re].value=We[re];Xu.visible=Ur>.005&&De.dive.value<.48,qu.visible=De.wind.value>.1&&Ai<.2,_i.visible=Ai<1&&De.size.value>.003&&(l!==Fr||He>-.9),ts.setDrawRange(0,E>.05&&E<1.9?ks:j?+Qo[2].value:Kn===1?33e3:ks),(l!==Ks||Ev.paused||_i.visible||h||nr.width!==jn.width||nr.height!==jn.height)&&Fv(),Bv(t,n?0:T?1:l===1?.5:l===4?.45:0,Fe&&T),A&&!n&&Ur>0&&K<1&&ov(Pt,kt,De.dive.value,De.dive.value,it,Vn,Ur*(1-K)),l===4?(Pt.save(),Pt.translate(0,innerHeight*((1-C)*.13-_t*(a?.49:.37))),w>0&&Xe.draw(Pt,kt,w),Pt.restore()):Xe.draw(Pt,kt),l===Yt&&!n&&Pn<3.57&&Xe.gift(Pt,rn,Pn),Ls&&b>8&&(Ls=!1)}requestAnimationFrame(ff);
