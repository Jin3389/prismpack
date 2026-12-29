var s=Object.defineProperty;var r=(t,e,a)=>e in t?s(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var o=(t,e,a)=>r(t,typeof e!="symbol"?e+"":e,a);import{m as i,a as c}from"./stage-DZKCGp9i.js";import{w as f}from"./optics-CUrS9JAq.js";import{l as n}from"./particles-DPyuo4lO.js";import"./three-BGhJ2h_g.js";const d=`
${f}
${n}
const vec3 copper=vec3(1.08,.39,.048);
const vec3 azure=vec3(.025,.56,1.11);
const vec3 iris=vec3(.505,.235,1.005);
const vec3 opal=vec3(.925,.754,1.1);
const vec3 plume=vec3(.205,.039,.48);

vec2 swivel(vec2 p,float phi){
  float c=cos(phi),s=sin(phi);
  return mat2(c,s,-s,c)*p;
}
float beat(float t,float rise,float last){
  return smoothstep(-rise,.0,t)*dFall(.0,last,t);
}
// Time integral of a release with an exponential tail. The fast vortex
// subsides without rewinding the filaments that have already entered it.
float clockAt(float t){
  float x=max(t-.32,.0);
  return .34*t+1.39*(1.-(1.+4.9*x)*exp(-4.9*x));
}
float answer(float local){
  return beat(local,.18,1.04)+smoothstep(.9,2.,local)*
    (.22+.52*dLobe(sin(local*.87-.59)*2.33));
}
vec3 dye(vec2 q){
  vec3 a=dTap(q).rgb-.5;
  vec3 b=dTap(q*2.36+a.xy*.84).rgb-.5;
  return a+.46*b+.21*(dTap(q*5.04+b.zy).rgb-.5);
}
// Convolve sub-pixel highlights with the pixel footprint on small displays.
float strandProfile(float v,float sharpness){
  float pixel=fwidth(v)*sharpness;
  float w=inversesqrt(1.+.24*pixel*pixel);
  return w*dLobe(v*sharpness*w);
}
vec3 chamber(vec2 p,float t,float f,float h){
  float age=t-mix(.54,.71,f);
  float burst=beat(age,.14,.52);
  float feed=answer(age);
  float merge=smoothstep(-.125,.055,age);
  float phase=clockAt(t);
  float wick=.013+.012*f+.012*h;
  vec2 v=p*vec2(1.,1.63);
  v.y+=.013*sin(9.5*v.x-.48*t);
  float r=length(v);
  vec2 n=v/max(.002,r);
  float swirl=1.09*(1.+.41*f+.15*h)*log(1.+r*19.);
  vec2 a=swivel(n,swirl-(1.50+.39*f+.115*h)-.24*sin(.96*phase)-.81/(1.+12.*r));
  // Material coordinates travel along the streamline. The wrapped texture
  // takes a Cartesian projection so there is no angle seam on the left arm.
  vec2 flow=swivel(v,1.2*phase+1.6*log(1.+r*10.));
  vec3 cloud=dye(12.*flow+vec2(3.2*phase,-.53*phase));
  float gate=smoothstep(.12,.68,t+r*2.);
  float spread=wick*(.76+.32*feed+.14*burst);
  float join=merge*dFall(spread*.37,spread*1.68,r);
  float dist=a.y*r+.020*cloud.x+.038*r*sin(16.*r+1.3*t);
  float width=.009+.009*f+.008*h+.051*r;
  float j=dist/width;
  float lobe=exp2(-j*j*.81);
  vec2 coord=vec2((r+.063*phase)*43.,j*1.65+.51*cloud.z);
  vec4 streak=dTap(coord);
  vec2 web=dTap(coord*vec2(1.46,3.15)+streak.zy*1.6).xy;
  float cut=j+(.8*streak.x+.44*web.y-.53);
  float veins=strandProfile(cut+.3,6.)+.67*strandProfile(cut-.55,8.);
  float yarn=strandProfile(j+.12+cloud.z*.35+.58*(web.x-.5),15.);
  float aura=dLobe(j*.37);
  float last=.16+.047*f+.048*h;
  float edge=dFall(.056,last+.067,r);
  float advancing=smoothstep(.0,.115,age*.49+r+.057);
  float lit=gate*advancing*(.76+.28*feed)*edge;
  vec3 raw=mix(copper,azure,smoothstep(-.32,.32,a.x));
  vec3 color=mix(raw,iris,join);
  vec3 gas=mix(raw,opal,.21+.42*streak.y);
  vec3 c=(.118+.16*cloud.y)*aura*color;
  c+=color*lobe*(.18+.74*streak.r+.26*web.x);
  c+=mix(gas,opal,join)*lobe*(1.26*veins+.91*yarn);
  c+=color*(.04+.78*streak.z)*dLobe((abs(j)-1.58+.66*cloud.y)*4.1);
  float lace=j+1.06+.43*streak.y+.22*cloud.y;
  c+=gas*strandProfile(lace,11.)*(.24+web.x);
  c+=raw*aura*(.28+.46*cloud.y)*dLobe((abs(j)-2.4+streak.w)*2.);
  float fleck=strandProfile(j+.16+.48*cloud.y+.51*(streak.x-.5),17.);
  c+=mix(gas,opal,.54)*(h+.43*f)*fleck*(.36+.73*web.y);
  c*=lit;
  // A turbulent boundary expands out of the mixing point once, only in
  // the upper tiers. No hard circle and no constant-radius orbit.
  float front=.049+.25*(1.-exp(-3.12*max(.0,age)));
  float vel=front-r+.029*cloud.y;
  float curtain=dLobe(vel*27.)*beat(age-.18,.19,.74);
  c+=f*curtain*(.17+.97*h)*mix(plume,opal,.17+.45*web.x)
      *(.3+abs(a.y))*(.51+cloud.x*.41);
  float radius=wick*(.81+.31*burst+.15*feed);
  float s=r/radius;
  float shear=s+.23*cloud.z+.092*web.y;
  float rose=dLobe((shear-.84)*3.66);
  float heart=dLobe(1.27*shear);
  c+=merge*(.38+.26*f+.18*h+.39*feed)*
    (iris*(.54*dLobe(.36*s)+rose*(.38+web.x))
    +opal*(.51*rose*abs(a.x)+heart*(.82+burst)));
  c+=merge*vec3(1.,.92,1.)*dSpot(v*vec2(2.4,3.9)/radius)*(1.6+2.0*burst+.9*feed);
  c+=merge*opal*dSpot(v*vec2(7.,203.))*burst*(.28+.64*h);
  return c;
}

vec3 runoff(vec2 p,float age,float f,float h){
  float side=smoothstep(-.063,.063,p.x)*2.-1.;
  float d=.874-p.y;
  float t=age-.71-.88*d-.13*smoothstep(.0,.125,d);
  float phase=clockAt(age-.51*d);
  float power=answer(t);
  float wake=smoothstep(-.13,.15,t);
  float span=.5*uAspect;
  float fl=.80+.063*sin(11.*d+side*.73-.66*phase);
  float x=abs(p.x)-span*fl;
  // Light from the collision turns down along the outer envelope.
  float turn=1.-smoothstep(.0,.17,d);
  x=mix(x,(length(vec2(p.x,(d-.17)*.9))-.17)*1.1,turn);
  float along=d+turn*abs(p.x)*.55;
  vec2 z=vec2(x*14.,(along-.16*phase)*6.8);
  vec3 eddy=dye(z+vec2(.64*side,3.6*side));
  float y=x+(.027-.02*turn)*eddy.y+.006*sin(21.*d-.74*age);
  float strand=dLobe((y+.007*eddy.z)*81.);
  float width=dLobe(y*22.);
  float charge=(.48+.49*eddy.x)*width+.26*strand;
  float roll=smoothstep(-.036,.031,d)*dFall(.52+.15*h,.76+.04*h,d);
  vec3 ink=mix(iris,vec3(.71,.22,.97),.44+.38*side);
  vec3 c=ink*charge+opal*.51*dLobe((y+.013+.012*eddy.x)*258.)*width;
  c+=mix(ink,opal,.61)*width*sunPollen(z*vec2(1.81,3.8),age)*1.13;
  // A travelling compression follows the initial impact. Later pulses
  // separate in the two banks but never reverse the transport.
  float transit=age-.71-1.12*along;
  float travel=dLobe((transit-.12)*7.);
  float relay=dLobe(3.4*sin(.87*transit-.57+.13*side))*smoothstep(.6,2.,transit);
  float glint=dLobe((y-.013+.018*eddy.z)*122.);
  c+=h*(travel+.52*relay)*(.10+.9*width+glint)*mix(iris,opal,.54+eddy.z*.59);
  return c*roll*wake*f*(.29+.24*h+(.31+.66*h)*power);
}

vec3 pool(vec2 p,float t,float h){
  float time=t-1.08;
  float local=time-.45;
  float tick=clockAt(time);
  float hit=beat(local-.08,.22,.78);
  vec2 x=vec2(p.x,(p.y-.111)*2.5);
  float r=length(x),a=.017*sin(13.*p.x-.7*t);
  x.y+=a;
  vec2 bent=swivel(x,1.96*log(1.+15.*r)+.69*tick);
  vec3 g=dye(bent*14.+vec2(.75,-.65)*tick);
  float ang=abs(bent.y+.014*g.x);
  float wet=r+.017*g.x+.012*g.z;
  float reach=smoothstep(-.095,.105,local+1.01*r);
  float front=.039+.29*(1.-exp(-2.7*max(.0,local)));
  float basin=dLobe((wet-.12)*8.7);
  float film=dLobe((wet-.11-.024*g.y)*32.);
  float crest=dLobe((wet-front)*38.)*hit;
  float drape=dLobe(ang*24.);
  float ridges=.64+.42*sin(171.*wet+g.y*4.8-3.1*tick);
  float wave=answer(local-.9*r);
  vec3 c=iris*(.12*basin+film*.19+(.26+.44*h)*crest);
  c+=mix(iris,opal,.4)*drape*(.39+.65*g.z)*dLobe(r*4.19);
  c+=opal*(.42+.95*h)*ridges*basin*(film+.54*drape)*(.41+g.y);
  c+=iris*dLobe(ang*11.)*.19*dLobe(r*8.);
  float tail=ang+.016*g.z+.019*g.y;
  c+=mix(iris,opal,.22)*dLobe(tail*119.)*(.6+.9*g.y)*dLobe(r*5.4);
  c+=(iris+.55*opal)*dLobe(25.*r)*(.36+.71*hit);
  // Only T4 closes the circuit. The T3 wake dies in a reflected wash.
  float plait=wet+.018*g.y;
  float woven=strandProfile(plait-front+.016*g.z,215.);
  c+=hit*(.3+.85*g.z)*woven*opal;
  c+=mix(iris,opal,.69)*dLobe((tail+.009*g.x)*242.)*(.16+.77*g.x)*basin;
  c*=h*reach*(.41+.22*h+.48*wave+.24*hit);
  c+=iris*(.39-.34*h)*dSpot(x*vec2(5.,8.))*(.54+.34*wave+.13*sin(t*.91))*reach;
  c+=iris*(1.-h)*reach*(.31+.37*wave)*basin*dLobe((x.y-.031*g.x)*6.)*(.72+g.z);
  return c*smoothstep(.0,.086,p.y);
}
vec3 renderScene(vec2 uv){
  float t=uAge;
  float f=step(2.5,uTier),h=step(3.5,uTier);
  vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
  float sky=smoothstep(.42,.93,p.y);
  float u=.20*t;
  vec3 fog=dTap(p*vec2(4.,3.)+vec2(.32,-.19)*u).rgb;
  vec3 c=vec3(.014,.009,.054)+plume*(.051+fog.y*.12);
  c+=mix(vec3(.078,.025,.004),vec3(.002,.034,.101),uv.x)*sky*(.4+fog.z);
  c+=vec3(.54,.52,1.)*sunPollen(p*41.+vec2(.52,-.48)*u,t)*(.16+.11*f+.16*h);
  if(p.y>.63)c+=chamber(p-vec2(.0,.874),t,f,h)*smoothstep(.63,.73,p.y);
  if(f>.5)c+=runoff(p,t,f,h);
  if(p.y<.31&&f>.5)c+=pool(p,t,h)*dFall(.215,.31,p.y);
  c+=iris*(1.-f)*beat(t-.89,.4,1.18)*.22*dSpot(vec2(p.x*6.,(p.y-.145)*10.));
  return c;
}
`;class b{constructor(){o(this,"u",i());o(this,"root",c(d,this.u,"Fusion / coalescence"));o(this,"running",!1)}trigger(e){this.clear(),this.u.uTier.value=e,this.running=e>1}update({age:e,visHalfH:a,visHalfW:l}){if(this.running){if(this.u.uTier.value===2&&e>=2.3){this.clear();return}this.u.uAge.value=this.u.uReveal.value=e,this.u.uAspect.value=l/Math.max(.001,a),this.root.visible=!0}}clear(){this.running=!1,this.root.visible=!1,this.u.uAge.value=this.u.uReveal.value=0}dispose(){this.clear(),this.root.geometry.dispose(),this.root.material.dispose(),this.u.uNoise.value.dispose()}}export{b as FusionCurrent};
