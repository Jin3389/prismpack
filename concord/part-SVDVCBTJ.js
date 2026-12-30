import{a as C,b as w,c as d,d as b,g as B}from"./part-LT3KCEND.js";import{m,r as g,x as y}from"./part-SXXYK5FG.js";import{a as p}from"./part-K4CUX6EG.js";function M(s){if(s.length!==256*256*4)throw Error("Expected one RGBA noise tile");let n=new Uint16Array(s.length);for(let t=0;t<s.length;t++){let a=t&1023,o=t-a;n[t]=20*s[t]+15*(s[o+(a+4&1023)]+s[o+(a-4&1023)])+6*(s[o+(a+8&1023)]+s[o+(a-8&1023)])+s[o+(a+12&1023)]+s[o+(a-12&1023)]}let e=s.length-1;for(let t=0;t<s.length;t++){let a=20*n[t]+15*(n[t+1024&e]+n[t-1024&e])+6*(n[t+2048&e]+n[t-2048&e])+n[t+3072&e]+n[t-3072&e];s[t]=Math.min(255,Math.max(0,128+(a/4096-127.5)*2.54))}return s}var k=/\[mono:([0-4]),(\d+),\d+,\d+\]$/,A=d.replace("float alpha=smoothstep(.0,.21,uReveal);","float alpha=1.;"),F=b+d.replace("renderScene(vUv)","throughSpark(vUv)"),S=class extends B{constructor(e,t,a,o){super(t,"mono",o);this.colour=e;this.scenes=a;p(this,"legacy");p(this,"recent",new Map);p(this,"warmed",new WeakSet);p(this,"velvet");p(this,"point",new g);p(this,"corners",Array.from({length:4},()=>new m));if(this.legacy=this.root.material,e===3){let i=this.legacy.uniforms;i.uOrigin={value:new m(.5,.53)},i.uEdges={value:Array.from({length:4},()=>new m)}}}get active(){return this}setPrint(e,t=!1){super.setPrint(e,t);let a=k.exec(e);if(t||!a||Number(a[1])!==this.colour||e.includes("[origin:")){this.root.material=this.legacy;return}let o=Number(a[2]),i=o<2?o:o<4?2:3,f=this.legacy.uniforms.uIgnition.value>0,u=i+(f?4:0),c=this.recent.get(u);if(c)this.recent.delete(u);else{let r=this.scenes[i],l=f?r.replace(/\buReveal\b/g,"uAge"):r,h=f?F:this.colour===2&&i===0?A:d;c=this.variant("Mono/"+this.colour+"/"+u,l),c.fragmentShader=w+l+h,(this.colour===3||this.colour===2&&i!==3)&&(this.velvet||(this.velvet=C(),M(this.velvet.image.data),this.velvet.needsUpdate=!0),c.uniforms={...c.uniforms,uNoise:{value:this.velvet}})}if(this.recent.set(u,c),this.root.material=c,this.recent.size>2){let r=this.recent.keys().next().value;this.recent.get(r).dispose(),this.recent.delete(r)}}warmPrint(e,t,a,o){if(this.root.visible)return;this.setPrint(e);let i=this.root.material;if(!(i===this.legacy||this.warmed.has(i)))try{t.compile(new y(this.root.geometry,i),a,o),this.warmed.add(i)}catch{}}trigger(e){if(super.trigger(e),this.colour===4&&this.root.material!==this.legacy){let t=this.root.children[0];t&&(t.visible=!1,t.geometry.instanceCount=0)}}align(e,t){let a=this.root.material;if(!this.root.visible||this.colour!==3||a===this.legacy)return;let o=a.uniforms;if(o.uB.value<4||o.uTier.value<3||o.uTier.value>3&&o.uAge.value>=4)return;let{group:i,dims:f}=t;e.updateMatrixWorld(),i.updateWorldMatrix(!0,!1);let u=this.point.set(0,0,0).applyMatrix4(i.matrixWorld).project(e),c=o.uOrigin.value;c.set(.5+.5*u.x,.5+.5*u.y);for(let r=0;r<4;r++){let l=this.point.set((r===0||r===3?-.5:.5)*f.width,(r<2?-.5:.5)*f.height,0).applyMatrix4(i.matrixWorld).project(e);this.corners[r].set(.5+.5*l.x-c.x,.5+.5*l.y-c.y)}for(let r=0;r<4;r++){let l=this.corners[r],h=this.corners[(r+1)%4];o.uEdges.value[r].set(h.y-l.y,l.x-h.x).divideScalar(Math.max(1e-6,l.cross(h)))}}dispose(){this.root.material=this.legacy;for(let e of this.recent.values())e.dispose();this.recent.clear(),this.velvet?.dispose(),super.dispose()}};var X=`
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
`;var R=`
  struct Cast {
    float t; float s; float full; float high;
    float source; float aim; float rise; float tail;
    float cycle; float rest; float first; float next; float lapse;
  };
  float envelope(float t,float attack,float decay){
    return smoothstep(-attack,.0,t)*dFall(.0,decay,t);
  }
`,T=`  Cast readCast(){
    Cast c;
    c.full=step(2.5,uTier);c.high=step(3.5,uTier);c.s=uSeed*32.31;
    float speed=.905+.155*fract(uSeed*8.72);
    c.t=uAge*speed*(uCut==2.?1.21:uCut==4.?1.12:1.);
    float seed=fract(5.11*uSeed);
    c.source=.167+.18*seed;
    float beat=.55,duration=.71;
    float x=c.source;
    float swing=.5+.5*sin(c.t*.86+c.s);
    c.rise=.0;
`,W=`    if(uB==.0){ // Instant, a fast local pinch
      beat=.39;duration=.49;
      x+=.105*smoothstep(.25,.69,c.t);
    }else if(uB==1.){ // Sorcery, a long lateral sweep
      beat=.91;duration=1.12;
      x=.09+.83*smoothstep(.22,1.89,c.t);
      x=mix(x,.13+.74*swing,smoothstep(2.,4.1,c.t));
    }else if(uB<=3.){ // Enchantment, a held layer or one attached to a flank
      beat=.82;duration=1.32;
      x=uB==3.?.119+.061*seed:.46+.148*sin(c.s+.54*c.t);
    }else{
      float open=smoothstep(.12,1.14,c.t);
      beat=.77;duration=.97;
      if(uB==4.){x=.49+.112*sin(c.s);beat=.64;}
      if(uB==5.){x=.63-.32*open;duration=1.22;}
      if(uB==6.){x+=.52*smoothstep(.57,1.27,c.t);beat=.86;}
      if(uB==7.){x=.17+.55*open;c.rise=.89;beat=.61;}
      if(uB==8.){x=.5;beat=1.03;}
      if(uB==9.){x=.09+.39*open;beat=.48;}
      if(uB==10.){x=.43;beat=1.02;c.rise=-1.;}
      if(uB==11.){x=.28+.45*smoothstep(.49,.87,c.t);duration=.52;}
      if(uB==12.){x=.63-.28*open;beat=.94;c.rise=-.44;}
      if(uB==13.){x=.26+.48*smoothstep(.6,1.,c.t);beat=.49;}
      if(uB==14.){x=.35;duration=1.42;c.rise=-.52;}
      if(uB==15.){x=.76;beat=.93;}
      if(uB==16.){x=.52+.24*cos(3.9*c.t);c.rise=.55;}
    }
`,G=`    if(uCut==1.)c.rise=1.;
    if(uCut==5.)x+=.132*smoothstep(.51,1.12,c.t);
    if(uCut==6.)x=mix(x,.19,.48);
    if(uCut==7.){x-=.176*smoothstep(beat,beat+.69,c.t);duration*=.74;}
    if(uCut==8.){x=mix(x,.144,.73);duration*=1.23;}
    if(uCut==9.)x+=.1*sin(2.3*c.t+c.s);
    if(uCut==10.)beat+=.16;
`,U=`    c.rest=smoothstep(1.86,3.14,c.t)*c.full;
    c.lapse=c.t-beat;
    c.first=envelope(c.lapse,uCut==4.?.12:beat*.92,duration);
    if(uCut==11.||uCut==3.||uB==11.||uB==13.){
      float echo=uCut==3.?.93:.5;
      c.first=max(c.first,.83*envelope(c.lapse-echo,.18,.62));
    }
    c.tail=envelope(c.lapse-(uCut==10.?.79:.57),.43,uCut==7.?.69:1.24)*c.full;
    float gap=3.69+1.32*seed+.44*uB*.1;
    float phase=mod(c.t-2.88,gap)-1.34;
    c.cycle=phase;
    float push=envelope(phase,.64,1.22);
    c.next=c.rest*(.22+.78*c.high)*push;
    c.aim=mix(x,.12+.76*swing,c.rest*(uB==3.||uCut==8.?.1:.64));
    c.aim=clamp(c.aim,.084,.916);
    return c;
  }
`;function E(s=W,n=G){return R+T+s+n+U}var D=E();export{S as a,X as b,D as c};
