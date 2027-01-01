var v=Object.defineProperty;var m=(t,e,l)=>e in t?v(t,e,{enumerable:!0,configurable:!0,writable:!0,value:l}):t[e]=l;var i=(t,e,l)=>m(t,typeof e!="symbol"?e+"":e,l);import{aM as x}from"./three-BEmFrNu2.js";import{m as b,a as y}from"./stage-ZeIMR09y.js";import{w,r as k}from"./watchGlass-C8CJBjhc.js";import{w as L}from"./optics-Do5rthWM.js";import{i as T}from"./ink-CA2BgJmN.js";import{w as q,l as F,g as z}from"./particles-DPyuo4lO.js";import{l as A}from"./impulse-D0co8lya.js";const j=`
vec2 chainCoords(vec2 p,float height,float reach){
  const float rad=.115;
  float straight=reach-rad;
  float x=abs(p.x)-straight;
  bool upper=p.y>.5*height;
  float y=(upper?height-p.y:p.y)-rad;
  float halfTurn=rad*1.5707963;
  float s,d;
  if(x<0. && y<0.){
    s=straight+x;d=-y-rad;
  }else if(y>=0.){
    s=straight+halfTurn+y;d=x-rad;
  }else{
    s=straight+rad*atan(max(.0,x),max(.00001,-y));
    d=length(vec2(x,y))-rad;
  }
  float total=2.*(straight+halfTurn-rad)+height;
  return vec2(upper?total-s:s,d);
}
// One capsule bent into a closed loop. The direction of the tangent
// drives the travelling softboxes and recessed stripe on the forged edge.
vec4 shackle(vec2 p,float cell,float odd,float roll,float fire,float px,float high){
  float twist=roll+.19*sin(4.61*cell);
  float tilt=.87+.1*cos(twist);
  float wire=.0071+.0039*high;
  float radius=.0155+.005*high;
  float cap=clamp(p.x,-.025,.025);
  vec2 u=vec2(p.x-cap,p.y/tilt);
  float r=length(u);
  vec2 dir=u/max(.0001,r);
  float dist=(r-radius)/max(1.,length(dir/vec2(1.,tilt)));
  vec2 slope=normalize(vec2(dir.x,dir.y/tilt)+vec2(.00001));
  // An edge-on ring has two visible rails. Rounding their ends in
  // screen space bounds every projected highlight inside its own pitch.
  if(abs(odd)>.5){
    float end=.025+.91*radius;
    float yaw=.36+.14*sin(twist);
    float lift=radius*yaw*(1.-smoothstep(.024,end,abs(p.x)));
    vec2 d=vec2(p.x-clamp(p.x,-end,end),p.y-odd*lift);
    dist=length(d);
    slope=d/max(.0001,dist);
    wire*=.89;
  }
  float shape=dFall(wire-px,wire+px,abs(dist));
  float b=clamp(dist/wire,-1.,1.);
  float crown=sqrt(max(.0,1.-b*b));
  float top=slope.y*.89+slope.x*.41;
  vec4 metal=dTap(vec2(p.x*177.+cell*23.,b*1.94));
  float normal=b*top+.36*crown+.14*sin(twist)+.064*(metal.y-.5);
  float key=dLobe((normal-.512)*5.4)+.23*dLobe((normal+.41)*6.9);
  float sheen=dLobe((normal-.53)*17.)+.7*dLobe((normal+.61)*24.);
  float groove=dLobe((b+.17)*7.);
  float endLight=.29+.75*abs(slope.x);
  vec3 steel=mix(vec3(.023,.015,.047),vec3(.148,.09,.175),crown);
  steel+=mix(vec3(.45,.28,.53),silver,.47)*(.68*key+.95*sheen)*(.31+endLight*.68);
  steel+=gold*dLobe((normal+.84)*7.)*.53;
  steel*=.81+.21*metal.g-.38*groove;
  steel+=mix(ruby,rose,.33)*fire*(.04+.29*key+.43*groove);
  return vec4(steel,shape);
}
// A captive light strains against the lid. The same pulse reaches the
// flanks and then the lowest link. One struggle fits the short reveal.
float captivePull(float a){
  float phase=mod(a+.52,3.67)-1.26;
  return smoothstep(.27,.5,a)*(pulse3(phase,.21,.39)+.41*pulse3(phase-.39,.12,.33));
}
vec3 bind(vec3 air,vec2 p,float height,float a,float t,float tension,float high,float full,float hold,float px){
  float h=sat(p.y/height),side=smoothstep(-.080,.08,p.x)*2.-1.;
  // A transverse disturbance arrives at the bottom after travelling
  // the length of each flank, and damps after contact.
  float pull=hold*captivePull(a-.37*(1.-h));
  // The lower links sag first after a catch. The load comes off the
  // upper links last. Ease their travel before hiding the remaining ends.
  float spent=(1.-hold)*smoothstep(.56+.32*h,1.23+.41*h,a);
  float slack=1.-tension+.57*spent;
  if(spent>.999)return air;
  float hinge=sin(3.14159*h);
  float wag=sin(6.3*h+1.58*t+.8*side)+.54*sin(11.1*h+2.15*t+side);
  float recoil=pulse3(a-.20-.29*(1.-h),.17,.52);
  float reach=.443+.017*step(.56,uAspect)+.018*slack+.017*(.59+slack)*hinge*wag;
  reach-=hinge*(.029*pull+.012*spent);
  reach+=.019*recoil*hinge*sin(17.*h+12.6*a);
  vec2 bend=p;
  float drop=dLobe(3.91*p.x);
  bend.y+=(drop*(.112+.060*slack+.004*sin(t*2.3))-.107-.011*recoil)*dFall(.06,.51,p.y);
  bend.y+=.060*spent*(1.-h)-.019*pull*drop;
  bend.y+=.024*dLobe((height-p.y)*8.)*sin(8.*abs(p.x)+.97*t);
  bend.x+=side*(.021*sin(7.16*h+.92)*hinge+.012*dLobe((h-.73)*6.1));
  vec2 path=chainCoords(bend,height,reach);
  float total=height+2.*(reach-.04936);
  float travel=sat((total-.302-path.x)/max(.01,total-.302));
  float passed=a-.036-.46*travel;
  float strain=hold*captivePull(a-.49*travel);
  float charge=pulse3(passed,.085,.317)+.39*strain;
  float reveal=smoothstep(-.26,.09,passed);
  float tighten=smoothstep(-.14,.037,passed);
  float mask=dFall(total-.33,total-.216,path.x);
  float wake=pulse3(passed-.24,.17,.82);
  float sustain=.49+.31*sin(2.61*t-5.63*travel+side*.54)+.17*sin(5.1*t+path.x*14.);
  float life=(.16+.12*high+.18*hold)*sustain+.58*strain;
  float d=path.y;
  if(mask<=0. || d<-.111 || d>.264)return air;
  vec2 uv=vec2(path.x*5.36+1.47*t+side*1.7*smoothstep(.13,.32,path.x),d*13.7);
  vec4 cloud=inkCloud(uv);
  vec4 eddy=dTap(uv*vec2(3.14,2.68)+cloud.wz*2.2);
  float swirl=(cloud.w-.5)*.137+.034*(eddy.y-.5);
  float hot=(.43+.29*high)*charge+.12*wake+.83*life*reveal;
  vec3 mist=wine*dLobe((d+swirl)*7.8)*(.21+1.22*cloud.x)*(.11+hot);
  mist+=ruby*hot*dLobe((d+.68*swirl)*13.)*(.09+.45*eddy.z);
  mist+=violet*dLobe((d-.044+.67*swirl)*17.)*(.24+.62*cloud.y)*(.08+hot);
  float slip=sin(11.*path.x+2.77*t+side)*.019;
  float shock=d+.048+.43*swirl+slip;
  mist+=rose*dLobe(shock*111.)*charge*(.32+.75*high)*(.14+eddy.y);
  mist+=ruby*dLobe(shock*39.)*(.38*charge+.23*wake);
  if(high>.5){
    float spark=motes(vec2(path.x*17.+5.35*t,d*18.+side*2.),1.52,.42,t);
    mist+=mix(gold,rose,.42)*spark*(.72*charge+.34*wake+.52*life);
    float tendon=d-.041+.43*swirl+.022*sin(16.*path.x+2.82*t-side);
    mist+=(rose*dLobe(tendon*112.)+ruby*dLobe(tendon*31.))*(.84*charge+.29*wake+.21*life)*(.21+eddy.z);
  }
  // A brief gold glint runs over the frame, revealing moving links
  // through a narrow sheet of much cooler violet vapour.
  float line=passed-.041;
  mist+=mix(silver,gold,.53)*dLobe(line*26.)*dLobe(13.*d)*(.19+.48*high);
  if(high>.5){
    // Curling wisps trail the pulse without scrolling the actual metal.
    float u=path.x*8.91+2.27*t;
    float dist=d+.056+(.026+.015*side)*sin(u)+.47*swirl;
    float sheet=dLobe(33.*dist)*(.25+.41*cloud.b)+.61*dLobe(97.*dist)*eddy.b;
    mist+=(violet+rose*.46)*sheet*(.9*wake+.69*life+.54*charge);
  }
  float feather=(1.-spent)*mask*dFall(.176,.264,d)*smoothstep(-.111,-.061,d);
  mist*=.62+.31*cloud.z-.16*charge;
  vec3 c=air+mist*feather;
  if(full<.5||abs(d)>.065)return c;
  // Parallel front and edge-on links share a centre pitch. Where their
  // projected surfaces overlap, the near lip occludes the adjoining ring.
  float pitch=.063+.007*high;
  float s=path.x-(1.-tighten)*.08+.032*pull*hinge;
  float cell=floor(.5*s/pitch+.5)*2.;
  float x=s-cell*pitch;
  float roll=.24*sin(1.63*t-5.*travel)+.64*pull+path.x*7.49+side*.24;
  float flash=dLobe((sin(2.47*t-4.68*travel)-1.)*6.);
  float light=(.65+.31*high)*charge+.22*wake+.42*life+.20*flash*high;
  vec4 faceLink=shackle(vec2(x,d),cell,.0,roll,light,px,high);
  float adj=sign(x);
  vec4 thin=shackle(vec2(x-adj*pitch,d),cell+adj,1.,roll,light,px,high);
  vec4 rear=shackle(vec2(x-adj*pitch,d),cell+adj,-1.,roll,light,px,high);
  vec3 under=mix(c,rear.rgb*.61,rear.a);
  vec3 face=mix(under,faceLink.rgb,faceLink.a);
  vec3 metal=mix(face,thin.rgb,thin.a);
  float gain=.04+(.816+.139*high)*smoothstep(-.16,.021,passed);
  vec3 result=mix(c,metal,feather*gain);
  result+=mix(gold,rose,.22)*charge*feather*dLobe(d*69.)*(.14+.18*high);
  float sheenSpark=max(faceLink.a,thin.a)*smoothstep(.38,.87,metal.r);
  result+=mix(gold,silver,.34)*flash*high*reveal*feather*
      (.17*sheenSpark+.07*dLobe(24.*d));
  return result;
}
`,P=`
${L}
${T}
${q}
${F}
${z}
${A}
uniform vec4 uTrap;
const vec3 wine=vec3(.209,.008,.132);
const vec3 violet=vec3(.26,.061,.56);
const vec3 ruby=vec3(.84,.019,.156);
const vec3 rose=vec3(1.08,.39,.61);
const vec3 gold=vec3(1.19,.77,.21);
const vec3 silver=vec3(.89,.92,1.06);
${w}
${j}
${k}

// Normal and continuous share the same incident, with the two
// tails meet at the same point on the shutter. Never replay the incident.
vec3 trespass(vec2 p,float a,float t,float high,float hold){
  float fall=min(.0,a);
  float crush=pulse3(a-.041,.053,.098);
  float caught=hold*smoothstep(.016,.22,a);
  float breath=.65+.24*sin(t*3.17)+.11*sin(t*5.5);
  vec2 point=vec2(.62*fall,-.393*fall-.19*fall*fall);
  point.y+=-.014-.042*crush+.014*caught;
  float strain=hold*captivePull(a);
  float sidestep=sin(a*4.07+.57);
  point+=strain*vec2(.025*sidestep,.014);
  vec2 q=p-point;
  float size=.013+.005*high+.011*crush+.008*caught*breath+.010*strain;
  float dead=dFall(.022,.238,a);
  q*=1.+(1.-hold)*.94*smoothstep(.035,.21,a);
  float dist=length(q);
  float core=dLobe(dist/size);
  float orb=dFall(.81,1.06,dist/size);
  float tail=dLobe(dist/(size*3.2));
  float contact=pulse3(a-.041,.072,.163);
  vec3 c=gold*(.52*tail+.73*core)+silver*orb;
  c+=glint(q,size*1.03)*silver*(.72+.47*high);
  c*=max(dead,hold);
  float trace=p.y+.014+p.x*.634+.494*p.x*p.x;
  float dx=p.x-.62*fall;
  float before=dFall(.0,.114,a)*dFall(-.008,.018,dx)*dFall(.025,.211,-dx);
  c+=before*(gold*dLobe(trace*105.)*.73+silver*dLobe(trace*372.)*.81+rose*dLobe(trace*23.)*.23);
  float shock=pulse3(a-.18*abs(p.x),.088,.192);
  c+=rose*.56*shock*dLobe((p.y+.019-.18*p.x*p.x)*69.)*dFall(.18,.52,abs(p.x));
  c+=mix(gold,silver,.41)*glint(p+vec2(.0,.042),.068)*contact;
  c+=gold*dLobe((dist-.034)*271.)*caught*breath;
  c+=silver*dSpot((q+vec2(.003,-.005))*vec2(112.,131.))*.91*max(dead,hold);
  return c;
}

// Impact at the actual meeting point, followed by a pressure front that
// only travels outward. The deep layer keeps drifting in the same direction.
vec3 latch(vec2 p,float a,float t,float high,float keep,float hold){
  float x=abs(p.x);
  float h=a-.496;
  float hit=pulse3(h,.093,.48);
  float reach=sat(h/.62);
  float front=.52*reach*(1.87-.87*reach);
  float sheet=dLobe((x-front)*12.)*smoothstep(-.025,.074,h)*dFall(.2,.62,h);
  vec4 n=inkCloud(vec2(14.*x-2.61*t,22.*p.y+.72*t));
  vec4 grain=dTap(vec2(53.*p.x-2.2*t,66.*p.y)+1.7*n.zx);
  float v=p.y-.58*x*x-.073*(n.z-.5)-.029*(grain.y-.5);
  float wake=dLobe(v*19.)*(.11+.89*n.g);
  float release=.5+.25*sin(2.1*t-14.*x)+.24*sin(2.93*t-18.*x);
  float heat=keep*(.081+.24*release)*(.49+.51*high+.28*hold);
  vec3 c=wine*(hit+.92*sheet+heat)*dLobe(7.*v);
  c+=ruby*wake*(hit+sheet+heat);
  c+=rose*dLobe((v+.018)*102.)*sheet*(.32+.66*high)*(.33+grain.y);
  c+=glint(p,.039+.031*high)*mix(gold,silver,.62)*hit*(.76+.63*high);
  c+=silver*dSpot(p*vec2(24.,42.))*hit*(.54+.89*high);
  if(high>.5 && h>0. && h<1.07){
    for(int i=0;i<11;i++){
      float k=float(i);
      float j=fract(.71*k+.143);
      float r=fract(7.94*j+.93*k);
      float life=h-.041*j;
      float vel=.22+.47*r;
      float drift=(j-.5)*1.61;
      vec2 q=p-vec2(drift,vel-.97*life)*life;
      vec2 aim=normalize(vec2(drift,vel-1.94*life)+.00001);
      float u=dot(q,aim);
      float spark=dSpot(vec2(dot(q,vec2(-aim.y,aim.x))*380.,u*(96.+57.*j)));
      c+=mix(rose,gold,r)*spark*smoothstep(.0,.047,life)*dFall(.17,.61,life);
    }
  }
  return c;
}

vec3 renderScene(vec2 uv){
  float a=uTrap.x,open=uTrap.y,tension=uTrap.z,t=uTrap.w;
  float high=step(3.5,uTier),full=step(2.5,uTier);
  float hold=step(.5,uA)*step(uA,1.5),counter=step(1.5,uA);
  float tight=step(.56,uAspect);
  float px=fwidth(uv.x);
  float aspect=max(.24,uAspect);
  float base=mix(.204,.172,tight);
  float top=mix(.895,.945,tight);
  float height=(top-base)/aspect;
  vec2 p=vec2(uv.x-.5,(uv.y-base)/aspect);
  vec2 q=vec2(p.x,(p.y-height)/(1.-.36*tight));
  float distanceToEdge=abs(p.x);
  float flash=pulse3(a-.144,.175,.65);
  float keep=smoothstep(.29,.81,a)*full;
  float strain=hold*captivePull(a);
  float spent=(1.-hold)*(1.-counter)*smoothstep(.42,1.29,a);
  // Three distinct rests. Only the captive keeps the aperture wide.
  open*=1.-spent*.39-.25*strain-.38*counter*pulse3(a-.53,.14,.46);
  float recoil=counter*pulse3(a-.48,.26,.42);
  vec4 fog=inkCloud(vec2(3.93*p.x,2.93*p.y+.42*t));
  float curl=.039*sin(6.7*p.y-1.27*t);
  float halo=dLobe((distanceToEdge-.41+curl)*6.3);
  float floorLight=dSpot(p*vec2(3.8,7.36));
  float crownLight=dSpot(q*vec2(2.85,6.8));
  vec3 c=vec3(.018,.005,.038)+violet*fog.r*fog.y*(.14+.38*halo);
  c+=wine*(halo*.49+crownLight+floorLight*.42)*(.23+fog.w)*(.34+.74*open)*(1.-.42*spent);
  c+=ruby*crownLight*(.08+.31*flash);
  c+=rose*sunPollen(p*19.+vec2(.21*t,-.37*t),t)*(.21+.37*full)*(.24+halo);
  // No second impact at the foot of a counter. Only a short wash of
  // reflected light, strongest on the side the returning beam exits.
  if(counter>.5){
    float heightRatio=sat(1.-p.y/height);
    float sweep=pulse3(a-.44-.57*heightRatio,.15,.47);
    float edgeFlow=dLobe((p.x-.45+.09*heightRatio)*8.3);
    c+=(rose*.32+gold*.23)*sweep*edgeFlow*(.22+.78*fog.z)*dFall(.45,1.,heightRatio);
    c+=ruby*.24*recoil*crownLight;
  }else if(distanceToEdge>.248 || p.y<.334 || q.y>-.196){
    c=bind(c,p,height,a,t,tension,high,full,hold,px);
  }
  if(q.y>-.394){
    vec3 prev=c;
    vec2 aim=q;
    aim.x-=.015*strain*sin(a*4.07+.57)*dLobe(5.*q.x);
    if(counter>.5){
      float compress=pulse3(a-.068,.11,.184);
      float kick=pulse3(a-.282,.063,.147);
      aim.x+=(.045*compress-.026*kick)*dLobe(q.x*4.8);
      aim.y*=1.+.33*compress-.11*kick;
    }
    c=watch(c,aim,a,t,open,high,full,hold,counter,px);
    if(counter>.5)c+=repulseBeam(q,a,high,full);
    else c+=trespass(q,a,t,high,hold);
    c=mix(prev,c,smoothstep(-.394,-.238,q.y));
  }
  if(counter<.5 && abs(p.y)<.41){
    if(full>.5)c+=latch(p,a,t,high,keep*hold,hold)*dFall(.28,.41,abs(p.y))*(.52+.19*hold);
    // Lower seam catches up with the eye, including the short T2 pass.
    float pull=hold*captivePull(a-.49);
    c+=gold*.41*pull*dSpot(vec2(6.1*p.x,40.*(p.y-.019*pull)));
  }
  return c;
}
`;function S(t){const e=/(?:^|·)\s*(通常|永续|反击)陷阱\s*(?:·\s*[^·]*)?$/.exec(t)?.[1];return e==="反击"?2:e==="永续"?1:0}const o=t=>{const e=Math.min(1,Math.max(0,t));return e*e*(3-2*e)},$=t=>t===2?.47:.64;function C(t,e,l,s){const a=(e-$(l))*(l===2?1.24:1),c=l===4,h=s===1,n=s===2,d=o((a+.019)/(n?.133:.205)),p=o((a-.24)/.84),r=R(e),f=(c?.8:.68)+(h?.095:0)+.071*r,u=d*(1-p*(1-f)),g=o((a-.03)/.31)*(1-o((a-.46)/.85)*(h?.06:.24-.085*r));return t.set(a,u,g,.72*e+.28*o((a+.13)/.81))}const R=t=>.65*Math.sin(1.81*t)+.35*Math.sin(3.14*t+.53);class U{constructor(){i(this,"u",{...b(),uTrap:{value:new x}});i(this,"root",y(P,this.u,"Trap / watch in the dark"));i(this,"tier",1)}setPrint(e){this.u.uA.value=S(e)}trigger(e){this.clear(),this.u.uTier.value=this.tier=e}update({age:e,visHalfW:l,visHalfH:s}){if(this.tier===1)return;if(this.tier===2&&e>=2.3){this.clear();return}const a=this.u;a.uAge.value=a.uReveal.value=e,a.uAspect.value=l/Math.max(1e-4,s),C(a.uTrap.value,e,this.tier,a.uA.value),this.root.visible=!0}clear(){this.root.visible=!1,this.tier=1,this.u.uAge.value=this.u.uReveal.value=0,this.u.uTrap.value.set(0,0,0,0)}dispose(){this.clear(),this.root.material.dispose(),this.root.geometry.dispose(),this.u.uNoise.value.dispose()}}export{U as TrapCurrent,$ as contactTime,S as trapResponse,C as trapState};
