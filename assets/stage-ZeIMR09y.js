import{l as n,$ as i,L as l,aM as s,m as v,d as c,M as f,P as m}from"./three-BEmFrNu2.js";function p(){const t=new Uint8Array(262144);let e=2084777950;for(let r=0;r<t.length;r++)e^=e<<13,e^=e>>>17,e^=e<<5,t[r]=e>>>24;const a=new n(t,256,256);return a.wrapS=a.wrapT=i,a.minFilter=a.magFilter=l,a.generateMipmaps=!1,a.needsUpdate=!0,a}const d=`
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
  gl_Position=vec4(position.xy*2.,centre.z/max(.001,centre.w),1.);
}`,h=`
precision highp float;
uniform sampler2D uNoise;
uniform float uHandoff,uReveal,uCut,uPrevious,uAspect,uAge,uTier,uSeed,uA,uB;
uniform vec4 uCard;
varying vec2 vUv;
float sat(float x){return clamp(x,0.,1.);}
float hash21(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float noise2(vec2 p){
  vec2 f=fract(p);
  return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.).x;
}
`,x=`
void main(){
  vec3 c=max(renderScene(vUv),vec3(0.));
  float m=max(c.r,max(c.g,c.b));
  float h=max(0.,m-.76);
  c*=1.-h*h/((.24+h)*max(.001,m));
  float alpha=smoothstep(.0,.21,uReveal);
  if(uTier<2.5) alpha*=1.-smoothstep(1.75,2.30,uReveal);
  c+=(hash21(gl_FragCoord.xy)-.5)/255.;
  gl_FragColor=vec4(c,alpha*uHandoff);
}`;function w(){return{uHandoff:{value:1},uIgnition:{value:0},uSpark:{value:new v},uReveal:{value:0},uHabit:{value:0},uCut:{value:0},uPrevious:{value:0},uTier:{value:1},uAge:{value:0},uAspect:{value:.48},uCard:{value:new s(.15,.25,.85,.78)},uSeed:{value:0},uA:{value:0},uB:{value:0},uNoise:{value:p()}}}function y(t,e,a="Motion",r=x){const u=new c({name:a,uniforms:e,vertexShader:d,fragmentShader:h+t+r,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1}),o=new f(new m(1,1),u);return o.position.z=-.91,o.frustumCulled=!1,o.visible=!1,o.renderOrder=-2,o}export{y as a,p as b,h as c,w as m,x as o,d as v};
