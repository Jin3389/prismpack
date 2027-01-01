var v=Object.defineProperty;var g=(h,n,e)=>n in h?v(h,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):h[n]=e;var u=(h,n,e)=>g(h,typeof n!="symbol"?n+"":n,e);import{V as m,m as y,M as x}from"./three-BEmFrNu2.js";import{F as w}from"./field-jGeb2a8l.js";import{s as b}from"./spark-CUIfvYfU.js";import{o as d,c as M,b as F}from"./stage-ZeIMR09y.js";import{v as k}from"./velvetGrain-Drto3cGA.js";const S=/\[mono:([0-4]),(\d+),\d+,\d+\]$/,W=d.replace("float alpha=smoothstep(.0,.21,uReveal);","float alpha=1.;"),A=b+d.replace("renderScene(vUv)","throughSpark(vUv)");class C extends w{constructor(e,r,a,o){super(r,"mono",o);u(this,"legacy");u(this,"recent",new Map);u(this,"warmed",new WeakSet);u(this,"velvet");u(this,"point",new y);u(this,"corners",Array.from({length:4},()=>new m));if(this.colour=e,this.scenes=a,this.legacy=this.root.material,e===3){const s=this.legacy.uniforms;s.uOrigin={value:new m(.5,.53)},s.uEdges={value:Array.from({length:4},()=>new m)}}}get active(){return this}setPrint(e,r=!1){super.setPrint(e,r);const a=S.exec(e);if(r||!a||Number(a[1])!==this.colour||e.includes("[origin:")){this.root.material=this.legacy;return}const o=Number(a[2]),s=o<2?o:o<4?2:3,p=this.legacy.uniforms.uIgnition.value>0,c=s+(p?4:0);let i=this.recent.get(c);if(i)this.recent.delete(c);else{const t=this.scenes[s],l=p?t.replace(/\buReveal\b/g,"uAge"):t,f=p?A:this.colour===2&&s===0?W:d;i=this.variant("Mono/"+this.colour+"/"+c,l),i.fragmentShader=M+l+f,(this.colour===3||this.colour===2&&s!==3)&&(this.velvet||(this.velvet=F(),k(this.velvet.image.data),this.velvet.needsUpdate=!0),i.uniforms={...i.uniforms,uNoise:{value:this.velvet}})}if(this.recent.set(c,i),this.root.material=i,this.recent.size>2){const t=this.recent.keys().next().value;this.recent.get(t).dispose(),this.recent.delete(t)}}warmPrint(e,r,a,o){if(this.root.visible)return;this.setPrint(e);const s=this.root.material;if(!(s===this.legacy||this.warmed.has(s)))try{r.compile(new x(this.root.geometry,s),a,o),this.warmed.add(s)}catch{}}trigger(e){if(super.trigger(e),this.colour===4&&this.root.material!==this.legacy){const r=this.root.children[0];r&&(r.visible=!1,r.geometry.instanceCount=0)}}align(e,r){const a=this.root.material;if(!this.root.visible||this.colour!==3||a===this.legacy)return;const o=a.uniforms;if(o.uB.value<4||o.uTier.value<3||o.uTier.value>3&&o.uAge.value>=4)return;const{group:s,dims:p}=r;e.updateMatrixWorld(),s.updateWorldMatrix(!0,!1);const c=this.point.set(0,0,0).applyMatrix4(s.matrixWorld).project(e),i=o.uOrigin.value;i.set(.5+.5*c.x,.5+.5*c.y);for(let t=0;t<4;t++){const l=this.point.set((t===0||t===3?-.5:.5)*p.width,(t<2?-.5:.5)*p.height,0).applyMatrix4(s.matrixWorld).project(e);this.corners[t].set(.5+.5*l.x-i.x,.5+.5*l.y-i.y)}for(let t=0;t<4;t++){const l=this.corners[t],f=this.corners[(t+1)%4];o.uEdges.value[t].set(f.y-l.y,l.x-f.x).divideScalar(Math.max(1e-6,l.cross(f)))}}dispose(){this.root.material=this.legacy;for(const e of this.recent.values())e.dispose();this.recent.clear(),this.velvet?.dispose(),super.dispose()}}const E=`
float bell(float x){return exp2(-x*x);}
float falloff(float x, float w){return exp2(-abs(x)/w);}
vec4 sampleField(vec2 p){
  vec2 f=fract(p);
  return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.)-.5;
}
// Four independent channels of correlated density and orientation.
vec4 turbulence(vec2 p, float t){
  mat2 m=mat2(1.54,-1.39,1.39,1.54);
  vec4 a=sampleField(p+vec2(.053*t,.021*t));
  p=m*p+1.27*a.zw;
  vec4 b=sampleField(p-vec2(.037*t,.078*t));
  p=m*p+1.06*b.yz;
  vec4 c=sampleField(p+vec2(-.088*t,.047*t));
  vec4 d=sampleField(m*p+.67*c.yw);
  return .53*a+.29*b+.135*c+.067*d;
}
float advance(float x){
  float s=sat(x);
  return s*s*(6.-8.*s+3.*s*s);
}
// Compact pulses with continuous position and velocity at the cycle boundary.
// Only the local clock repeats. Flow, loading and long respiration stay continuous.
float stroke(float a,float onset,float apex,float release){
  return smoothstep(onset,apex,a)*(1.-smoothstep(apex,release,a));
}
`;export{C as M,E as f};
