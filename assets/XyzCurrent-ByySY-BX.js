var A=Object.defineProperty;var w=(a,e,t)=>e in a?A(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var u=(a,e,t)=>w(a,typeof e!="symbol"?e+"":e,t);import{aM as z}from"./three-CmCihHPk.js";import{m as T,a as L}from"./stage-DIzfYL39.js";import{w as S}from"./optics-CUrS9JAq.js";import{w as M,l as C}from"./particles-DPyuo4lO.js";const q=`
${S}
${M}
${C}
uniform vec3 uSpark;
uniform float uIgnition;
uniform vec4 uHead[4],uTail[4];
const vec3 brass=vec3(1.06,.456,.068);
const vec3 gold=vec3(1.04,.71,.236);
const vec3 sun=vec3(1.,.874,.636);
const vec3 pearl=vec3(1.,.966,.92);

vec2 roll(vec2 p,float a){
  float s=sin(a),c=cos(a);
  return mat2(c,s,-s,c)*p;
}
float pluck(float t,float rise,float tail){
  return smoothstep(-rise,0.,t)*dFall(0.,tail,t);
}
float lineAA(float d,float k){
  float stepSize=fwidth(d)*k;
  float s=inversesqrt(1.+.21*stepSize*stepSize);
  return s*dLobe(s*k*d);
}
vec3 nebula(vec2 p){
  vec3 a=dTap(p).xyz-.5;
  vec3 b=dTap(2.29*p+.96*a.yx).xyz-.5;
  return a+.49*b+.24*(dTap(5.3*p+.78*b.zx).xyz-.5);
}
float distTo(vec2 p,vec2 a,vec2 b){
  vec2 v=b-a;
  vec2 d=p-a;
  return length(d-v*sat(dot(d,v)/max(.00001,dot(v,v))));
}
// A material is still visible in the near half of the orbit. The core
// occludes the far half. The wake follows two samples of its past path.
vec3 material(vec2 p,vec4 head,vec4 tail,float cover,float hit,float idx){
  vec2 delta=p-head.xy;
  float depth=.5+.5*head.z;
  float scale=.76+.42*depth+.15*hit;
  float r=length(delta)/scale;
  float glow=dLobe(r*12.);
  float kernel=dFall(.012,.038,r)+.73*dLobe(r*41.);
  float d0=distTo(p,head.xy,tail.xy);
  float d1=distTo(p,tail.xy,tail.zw);
  float arc=dLobe(27.*min(d0,d1))*dLobe(r*4.62);
  float dust=dLobe(17.*min(d0,d1))*dLobe(r*3.7);
  float focus=dLobe((r-.038)*117.);
  vec2 uv=roll(delta,.18*sin(2.*uAge+idx));
  float flare=dSpot(uv*vec2(6.3,182.))+.62*dSpot(uv*vec2(166.,12.));
  float sparkle=.79+.21*sin(idx*12.5+uAge*2.);
  vec3 c=brass*(glow*.87+dust*.32)+gold*(arc*.7+focus*.68);
  c+=sun*kernel*1.4+pearl*(kernel*5.8+flare*sparkle*.82);
  c+=mix(uSpark,gold,.42)*dLobe(r*5.4)*.14;
  float lit=smoothstep(.0,.19,uCut-.045*idx)*(.59+.5*depth);
  float shadow=mix(cover,1.,smoothstep(-.22,.15,head.z));
  return c*lit*shadow;
}
// Far-side light bends over the shadow. The same streaks pass around the
// limb into the nearer face. Keep the shadow independent of the pulse.
vec3 horizon(vec2 p,float t,float f,float high,float hit,float feed){
  float age=uCut-1.14;
  float collapse=pluck(age+.12,.39,.19);
  float r=length(p);
  float radius=(.211+.052*f+.064*high+.006*uA)
    *(.66+.34*smoothstep(.01,.69,uCut))*(1.-.124*collapse+.075*feed);
  float gap=r-radius;
  float cover=smoothstep(-.003,.026,gap);
  vec2 axis=p/max(r,.001);
  float phase=t*.73+1.5*smoothstep(.14,1.61,uCut);
  float back=smoothstep(-.23,.13,p.y);
  float bend=radius*radius/max(.023,r);
  vec2 q=p-axis*bend*(.27+.78*back);
  float x=q.x;
  float y=q.y;
  float z=abs(x);
  float pitch=.109+.036*f+.026*high;
  float disk=length(vec2(x,y/pitch));
  float twist=disk*1.9+phase;
  vec2 stream=roll(vec2(x,y/pitch),twist);
  vec3 n=nebula(stream*3.28+vec2(.29*phase,.0));
  float span=(.067+.133*z)*(.88+.17*feed);
  float band=(y+.017*n.y+.008*n.z)/span;
  float streak=band+.092*n.x;
  vec2 coord=vec2(z*9.+.65*phase,streak*10.3);
  vec2 grainUv=coord+vec2(n.z*.55,n.x*.31);
  vec2 footprint=fwidth(grainUv);
  float clarity=inversesqrt(1.+.86*dot(footprint,footprint));
  vec3 grain=(dTap(grainUv).xyz-.5)*clarity;
  grain+=.47*(dTap(grainUv*1.98+grain.yx*.63).xyz-.5)*clarity*clarity;
  float width=dLobe(band*1.38);
  float ridge=lineAA(streak,12.);
  float thin=lineAA(streak-.31+.14*grain.x,28.);
  float mirror=lineAA(streak+.23+.12*grain.z,21.);
  float weight=.28+.52*sat(.46+.58*axis.x)+.25*n.z+.12*sin(2.4*x-phase);
  float edge=smoothstep(-.007,.054,gap);
  float front=dFall(-.11,.01,p.y);
  float lock=smoothstep(.12,.94,uCut);
  float attenuation=dLobe(z*.87)*(.38+.62*lock);
  vec3 c=mix(brass,uSpark,.38-.28*width)*dLobe(.51*band)*(.1+.24*n.x);
  c+=brass*width*(.41+.41*grain.y+.32*n.x);
  c+=gold*(ridge*(.65+.48*grain.z)+thin*(.36+.46*grain.x)+mirror*(.28+.4*grain.z));
  c+=sun*width*dLobe((grain.x-.24)*7.2)*(.24+.38*n.y);
  c*=attenuation*(.53+weight)*max(edge,front*.56*dFall(.07,.32,-gap));
  // Beaded, asymmetric photon caustic, broken on the near limb.
  vec2 rim=roll(axis,phase*.51);
  vec3 v=nebula(rim*3.2+vec2(.0,gap*18.));
  float arc=gap+.0057*v.x;
  float gleam=pow(max(.0,.46+.53*dot(axis,vec2(.86,.51))),3.);
  float angle=.27+.36*back+.38*gleam+.21*v.y;
  c+=mix(uSpark,brass,back)*dLobe(gap*10.)*(.23+.27*v.r)*cover;
  c+=gold*angle*(lineAA(arc,133.)+.33*lineAA(arc-.018+.005*v.z,109.));
  c+=sun*lineAA(arc-.006,70.)*gleam*(.62+.61*v.z);
  c+=uSpark*lineAA(arc+.012,96.)*(1.-back)*.3;
  float shock=1.-exp(-4.8*max(.0,age));
  float charge=.64+.16*f+.15*high+.52*uIgnition;
  c*=charge*(.84+.39*feed+.41*hit);
  c+=pearl*dSpot(p*vec2(1.43,64.))*hit*(.51+.56*high);
  c+=sun*hit*dSpot(p*vec2(5.8,14.))*(.61+.72*f);
  if(high>.5&&age>0.&&age<1.04){
    float frontR=r+.021*n.z-radius-shock*1.16;
    float fringe=pluck(age-.14,.14,.9);
    vec2 ray=axis*18.+p*1.9-axis*shock*1.37;
    float shards=pow(max(.01,dTap(ray).x),4.);
    c+=mix(uSpark,sun,.49)*fringe*edge*(dLobe(frontR*4.)*.54*shards+
      lineAA(frontR,47.)*(.14+.19*n.y))*abs(axis.x);
  }
  for(int i=0;i<4;i++){
    if(float(i)>=uB)break;
    c+=material(p,uHead[i],uTail[i],cover,hit,float(i));
  }
  return c;
}
// A much larger gravity well catches light at the screen margins. The
// advancing contact is measured along the wall, never by a screen wipe.
vec3 well(vec2 p,float t,float f,float high,float feed){
  float local=uCut-1.14;
  float x=p.x/uAspect;
  float right=smoothstep(-.18,.18,x);
  float y=p.y-.481;
  vec2 q=vec2(2.16*x,2.81*y+.19*x);
  float r=length(q);
  vec2 n=q/max(.01,r);
  float drop=.87-p.y;
  float phase=.38*t+.93*smoothstep(.38,1.96,uCut);
  float wave=pluck(local-.64*drop,.19,.76);
  float feel=sin(5.2*n.x+phase+1.8*n.y);
  float dr=.034*feel+.078*wave;
  vec2 space=roll(q,.56*phase+1.8*(r-1.));
  vec3 dust=nebula(space*5.24);
  float edge=r-1.-dr+.053*dust.z;
  float wake=dLobe((edge-.044)*6.7);
  float channel=dLobe((edge+.039)*15.2);
  vec2 uv=vec2(dot(n,vec2(.71,.66))*8.1+phase,22.*edge);
  vec3 sheet=nebula(uv+vec2(1.3*dust.y,dust.x*.87));
  float vein=edge+.028*sheet.x;
  float silk=dLobe((sheet.y-.22)*7.);
  float narrow=lineAA(vein,85.)+.45*lineAA(vein-.038-.022*sheet.y,124.);
  float energy=.34+.21*n.x+.21*feel+.37*dust.x;
  vec3 ink=mix(uSpark,brass,.14+.15*feel);
  vec3 c=ink*wake*(.22+.26*sheet.z+.18*silk);
  c+=mix(ink,sun,.41)*channel*(.19+.14*dust.y)*(.44+.57*silk);
  c+=mix(uSpark,gold,.72)*narrow*(.31+.21*sheet.z+.18*dust.z);
  c*=.48+.62*energy;
  float gain=.14+.35*f+.38*high+.63*wave+.31*feed;
  float gate=smoothstep(.03,.6,uCut-.23*drop);
  c*=gain*gate;
  if(f>.5){
    float dustBand=dLobe(edge*6.36);
    vec2 star=roll(q,phase*.67+.79*r);
    float fire=motes(star*vec2(21.,16.),1.5,.46,t);
    c+=mix(sun,uSpark,.34)*dustBand*fire*(.56+.54*high+.43*wave);
    float caustic=edge-.15+.06*dust.x+.03*sheet.z;
    float curl=dLobe(caustic*13.);
    c+=mix(ink,sun,.35)*curl*(.26+.24*silk+.26*sheet.x)*(.24+.37*high+wave);
    // A lit compression travels down both margins from the near face
    // of the disc, then lands at the bottom caustic, all on one clock.
    float arrival=local-.64*drop;
    float stroke=pluck(arrival,.085,.26)*high;
    float sheetEdge=vein+.043-.011*sheet.z;
    float focus=lineAA(sheetEdge,88.)+.33*dLobe(sheetEdge*19.);
    c+=mix(gold,sun,.42)*stroke*focus*(.68+.56*sheet.z+.39*dust.z);
    float seam=caustic-.014*sheet.y;
    c+=brass*high*lineAA(seam,137.)*(.13+.17*feel+.18*dust.x+.29*wave);
  }
  // A displaced image sweeps below the card on arrival. The compressed
  // near edge brightens first. No second central portal.
  float pos=x+.18-.11*sin(phase);
  float height=p.y-.164+.092*x-.093*pos*pos;
  float arc=height+.009*dust.y;
  float outer=arc+.025+.012*feel+.015*sheet.z;
  float flare=pluck(local-.44,.34,.64);
  float radiance=dLobe(pos*2.55);
  float breakUp=.59+.42*sheet.y+.22*feel;
  vec3 light=mix(brass,sun,.25+.31*right);
  c+=light*(dLobe(arc*56.)*.35+lineAA(arc,289.)*.66)*radiance*breakUp*gain;
  c+=uSpark*dLobe(outer*21.)*radiance*breakUp*(.22+.54*high+.29*feed);
  c+=sun*high*flare*radiance*(dLobe(arc*93.)+.62*lineAA(outer,174.));
  c+=gold*high*flare*dSpot(vec2(pos*9.,arc*64.));
  return c*dFall(.825,.929,p.y)*smoothstep(.01,.087,p.y);
}
vec3 renderScene(vec2 uv){
  float f=step(2.5,uTier),high=step(3.5,uTier);
  float t=uAge;
  float local=uCut-1.14;
  float hit=pluck(local,.115,.41);
  float feed=smoothstep(.0,.45,local)*(.18+.72*dLobe(2.25*sin(.94*local-.41)));
  float closeUp=smoothstep(.47,.56,uAspect);
  vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
  float sky=smoothstep(.51,.89,p.y);
  vec2 g=p-vec2(.0,.52);
  vec2 field=roll(g,.067*t+.34*length(g)+.29*smoothstep(.12,1.57,uCut));
  vec3 fog=nebula(6.2*field+vec2(.047*t,.0));
  vec3 c=vec3(.007,.005,.016)+uSpark*(.017+.039*sky)*(.68+fog.z);
  c+=mix(brass,uSpark,.48+.57*fog.y)*dLobe(5.6*(fog.x-.44))*(.047+.083*high);
  c+=mix(sun,uSpark,.4)*sunPollen(field*44.,t)*(.38+.24*f+.19*high);
  vec2 bed=vec2(p.x,p.y+.038*closeUp);
  float margin=max(dFall(.26,.39,p.y),smoothstep(.126,.315,abs(uv.x-.5)));
  if(margin>0.)c+=well(bed,t,f,high,feed)*margin;
  // The short portrait layout leaves only ~8% above the card. Move and
  // scale the entire tilted system, keeping the shadow circular.
  vec2 top=vec2(p.x,p.y-1.+mix(.115,.042,closeUp));
  if(top.y>-.211){
    float size=clamp(uAspect*(.30+.038*f+.032*high),.136,.179)*(1.-.572*closeUp);
    float slope=-.116-.024*sin(.72*t)-.032*feed;
    vec2 q=roll(top,slope)/size;
    float occult=dFall(.15,.32,length(q))*.92;
    c*=1.-occult*smoothstep(.0,.6,uCut);
    c+=horizon(q,t,f,high,hit,feed)*smoothstep(-.21,-.131,top.y);
  }
  return c;
}
`,x={LIGHT:[.18,.37,.94],DARK:[.44,.122,.79],FIRE:[.92,.155,.038],EARTH:[.74,.31,.072],WIND:[.09,.64,.48],WATER:[.044,.49,.89]},R=a=>Math.max(0,Math.min(1,a)),m=a=>{const e=R(a);return e*e*(3-2*e)},y=(a,e)=>.69+.34*a/Math.max(1,e-1),I=a=>a===2?.89:1.14;function g(a,e,t,h,o){const r=y(t,h),c=.045+.075*t,l=m((e-c)/(r-c)),n=2*Math.PI*t/h+.073*Math.sin(4.7*t),s=.205+.021*o,p=(.67+.021*o)*e+1.18*m((e-.28)/1.29),i=n-.69+p+.14*Math.sin(.92*e+1.87*t),f=Math.sin(i),d=.79+.065*Math.cos(2.2*t)+.032*Math.sin(.78*e+n)+(1-l)*(.72+.06*Math.sin(5*t)),v=s*(.48+.52*l),k=-d*f*v+(.076-.048*l)*Math.sin(1.46*e+1.7*t);return a.set(d*Math.cos(i),k,f,l)}const b=()=>Array.from({length:4},()=>new z);class N{constructor(){u(this,"u",{...T(),uHead:{value:b()},uTail:{value:b()}});u(this,"root",L(q,this.u,"Xyz / overlay"));u(this,"tier",1)}setPrint(e){const t=/\[overlay:([1-9]|1[0-3]),([234]),(LIGHT|DARK|EARTH|FIRE|WATER|WIND)\]$/.exec(e);this.u.uA.value=t?Number(t[1]):0,this.u.uB.value=t?Number(t[2]):0,this.u.uSpark.value.fromArray(t?x[t[3]]:x.LIGHT)}trigger(e){this.clear(),this.tier=e,this.u.uTier.value=e}update({age:e,visHalfH:t,visHalfW:h}){if(this.tier===1)return;if(this.tier===2&&e>=2.3){this.clear();return}const o=this.u,r=o.uB.value,c=o.uA.value,l=e*1.14/I(this.tier);o.uAge.value=o.uReveal.value=e,o.uCut.value=l,o.uAspect.value=h/Math.max(.001,t);let n=0;for(let s=0;s<r;s++){const p=o.uHead.value[s],i=o.uTail.value[s];g(p,l,s,r,c),g(i,l-.095,s,r,c);const f=i.x,d=i.y;g(i,l-.22,s,r,c),i.set(f,d,i.x,i.y);const v=l-y(s,r);n+=m((v+.08)/.16)}o.uIgnition.value=n/Math.max(1,r),this.root.visible=!0}clear(){this.tier=1,this.root.visible=!1,this.u.uAge.value=this.u.uReveal.value=this.u.uCut.value=this.u.uIgnition.value=0}dispose(){this.clear(),this.root.geometry.dispose(),this.root.material.dispose(),this.u.uNoise.value.dispose()}}export{N as XyzCurrent,I as collapseTime,g as materialPosition,y as seatTime};
