import * as T from 'three'

// Thin translucent membranes follow the same spine as the loose particles.
export function wake(uniforms:Record<string,T.IUniform>) {
 const strips=new T.BufferGeometry()
 const coords:number[]=[],triangles:number[]=[]
 for(let lane=0;lane<6;lane++){
  for(let i=0;i<=142;i++){
   const index=coords.length/3
   coords.push(i/142,-1,lane,i/142,1,lane)
   if(i)triangles.push(index-2,index-1,index,index,index-1,index+1)
  }
 }
 strips.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 strips.setIndex(triangles)
 const skin=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,side:T.DoubleSide,
  transparent:true,blending:T.AdditiveBlending,
  vertexShader:`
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
   }`,
  fragmentShader:`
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
   }`})
 skin.forceSinglePass=true
 const ribbon=new T.Mesh(strips,skin)
 ribbon.frustumCulled=false
 ribbon.renderOrder=.7
 return ribbon
}
