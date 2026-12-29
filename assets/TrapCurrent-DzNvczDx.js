var u=Object.defineProperty;var b=(t,e,o)=>e in t?u(t,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[e]=o;var s=(t,e,o)=>b(t,typeof e!="symbol"?e+"":e,o);import{aM as m}from"./three-BGhJ2h_g.js";import{m as x,a as y}from"./stage-DZKCGp9i.js";import{w}from"./optics-Do5rthWM.js";import{i as k}from"./ink-CA2BgJmN.js";import{w as L,l as T,g as z}from"./particles-DPyuo4lO.js";import{l as F}from"./impulse-D0co8lya.js";const q=`
vec3 repulseBeam(vec2 p,float a,float high,float full){
  if(a>.98||p.x<-.32)return vec3(0.);
  vec3 ice=vec3(.083,.52,1.1);
  vec3 blue=vec3(.038,.144,.68);
  vec3 ember=vec3(1.05,.112,.022);
  vec2 launch=mix(vec2(.403,-.058),vec2(.322,-.045),step(.56,uAspect));
  vec2 point=p+vec2(.0,.014);
  float len=length(launch);
  vec2 dir=launch/len;
  vec2 uv=vec2(dot(point,dir),dot(point,vec2(-dir.y,dir.x)));
  float x=uv.x, y=uv.y;
  float crush=pulse3(a-.068,.11,.184);
  float fire=pulse3(a-.289,.078,.265);
  float gain=.56+.24*full+.20*high;
  float r=sat(1.+a/.416);
  float attack=len*(1.-r*(.55+.45*r))-.047*crush;
  float u=sat((a-.219)/.274);
  float back=len*u*(1.61-.61*u);
  float charge=smoothstep(-.612,-.399,a);
  float strike=smoothstep(-.42,-.27,a)*dFall(.18,.29,a);
  float impact=pulse3(a-.503,.034,.273);
  vec4 ed=dTap(vec2(24.*x+8.*a,61.*y-1.3*a));
  vec4 grain=dTap(vec2(68.*x-13.*a,142.*y)+2.8*ed.xy);
  float reach=dFall(len-.031,len+.038,x);
  float shock=smoothstep(.196,.265,a)*dFall(.49,.735,a);
  // A foreign blue jet remains connected to its source while the iris
  // caves in. The reflected front actually shortens the opposing jet.
  float front=x-back+min(.17,7.6*y*y);
  float cutoff=max(attack,back-min(.17,7.6*y*y));
  float jet=charge*reach*smoothstep(-.022,.015,x-cutoff)*dFall(.478,.535,a);
  float v=y+(.024*(ed.b-.5)+.009*(grain.r-.5))*smoothstep(.0,.21,x-attack);
  float scale=1./(.64+.17*full+.24*high+.2*crush);
  float skin=.018+.009*high+.016*(ed.x-.5);
  vec3 beam=blue*dLobe(v*12.)*(.42+.61*ed.a)+ice*dLobe(v*44.*scale)*(.81+.58*ed.r);
  beam+=silver*dLobe(v*139.)*(.59+.9*grain.z)+ice*dLobe((abs(v)-skin)*180.)*grain.y;
  vec2 head=vec2(x-attack,y);
  vec2 hit=vec2(x-back,y);
  vec2 source=vec2(x-len,y);
  float alive=charge*dFall(.484,.57,a);
  float core=length(source);
  float radial=core-.034-.009*(ed.w-.5);
  vec3 c=beam*jet*gain;
  c+=alive*(blue*dLobe(core*8.)+ice*(.81*dLobe(radial*176.)+1.34*dLobe(core*31.))
           +silver*(glint(source,.044)*1.21+dLobe(core*64.)));
  c+=strike*(ice*dSpot(head*vec2(19.,23.))+.95*silver*dSpot(head*vec2(56.,83.)));
  float f=x+.047*crush-7.6*y*y;
  c+=crush*(ice*dLobe(f*118.)+silver*dLobe(f*236.))*dLobe(y*12.);
  c+=crush*(blue+ice*.54)*dSpot(head*vec2(22.,9.));
  // Hot core, torn wake, then impact on the original blue source.
  float w=y+.023*(ed.g-.5)+.007*(grain.a-.5);
  float fading=dFall(.02,.42,-hit.x);
  float trail=shock*dFall(-.017,.012,front)*smoothstep(-.032,.018,x);
  float flare=(1.+1.48*max(.0,-hit.x))*(1.51-.26*high-.25*full);
  c+=trail*gain*(ember*dLobe(w*16.)*(.46+.58*ed.g)+gold*dLobe(w*39.*flare)*(.53+.72*grain.x)
        +silver*dLobe(y*185.*flare)*1.58+ember*dLobe((abs(w)-skin*1.34)*86.)*grain.g)*(1.+.41*high)*(.51+.49*fading);
  c+=glint(point,.084)*fire*mix(rose,gold,.64)+ember*dSpot(point*vec2(9.,13.))*fire;
  c+=shock*(gold*dSpot(hit*vec2(15.,25.))*1.57+silver*glint(hit,.046+.03*high));
  c+=impact*(ember*dLobe(core*7.)+silver*glint(source,.067+.042*high)+gold*dLobe(core*21.));
  float life=max(.0,a-.49);
  float hole=core-life*(1.04-.89*life)+.026*(ed.x-.5)+.012*(grain.b-.5);
  c+=impact*(gold+rose*.43)*dLobe(hole*89.)*(.31+.83*grain.y)*full;
  if(a>.49&&core<.38){
    for(int i=0;i<10;i++){
      float k=float(i);
      float theta=k*2.4+.34;
      vec2 aim=vec2(cos(theta),sin(theta));
      float vel=.44+.69*fract(.61*k+.37);
      vec2 z=source-aim*(life*vel/(1.+2.71*life));
      z.y+=life*life*.43;
      float shard=dLobe(dot(z,aim)*64.)*dLobe(dot(z,vec2(-aim.y,aim.x))*282.);
      c+=mix(ice,gold,fract(.73*k))*shard*gain*dFall(.086,.39,life)*smoothstep(.0,.039,life);
    }
  }
  return c*smoothstep(-.32,-.18,p.x)*dFall(.82,.98,a);
}
`,A=`
vec3 watch(vec3 air,vec2 p,float a,float t,float open,float high,float full,float hold,float counter,float px){
  float blink=pulse3(a-.146,.139,.57);
  float seal=pulse3(a,.11,.22);
  float span=.255+.077*full+.041*high;
  float x=p.x/span;
  float mask=dFall(.72,1.16,abs(x));
  float shelf=.037*x*x-.014;
  float sag=-.044*seal*dLobe(4.*x);
  float lift=(.081+.031*full+.022*high)*open;
  float y=p.y-shelf-sag;
  float width=lift*max(.0,1.-x*x)*(1.+.085*sin(3.8*x*x));
  float top=y-width*1.14;
  float low=-y-width*.76;
  float edge=max(top,low);
  float inner=dFall(-px,px,edge);
  float side=2.*smoothstep(-.01,.01,top-low)-1.;
  vec2 pos=vec2(x,edge);
  vec4 grain=dTap(pos*vec2(22.,143.));
  vec4 fold=inkCloud(pos*vec2(4.74,22.9)+.37*grain.xy+side);
  float ridge=edge+.011*(fold.g-.5)+.0019*(grain.x-.5);
  float bevel=dLobe((ridge-.012)*122.);
  float glintAt=abs(x)-.34-.39*sin(1.13*t+.94*side);
  float sheen=.13+.94*dLobe(glintAt*3.6)+.49*dLobe((glintAt-.43)*17.);
  float blade=dLobe((ridge-.003)*345.);
  float hot=pulse3(a-.171*abs(x),.115,.53);
  vec3 hull=vec3(.038,.008,.043)*(.54+fold.z)+violet*bevel*(.17+.18*sheen);
  hull+=wine*(.2+.43*fold.x)*dLobe(31.*ridge);
  hull+=ruby*(.43+.37*hot)*dLobe(ridge*103.)*(.26+.67*sheen);
  hull+=silver*blade*(.17+1.1*sheen)*(.61+.41*hot+.23*grain.x);
  float foldLine=dLobe((ridge-.026-.028*abs(x))*197.);
  hull+=mix(violet,rose,.54)*(.06+.37*sheen)*foldLine*(.33+.72*fold.z);
  vec3 c=mix(air,hull,mask*dFall(.011,.082,edge));
  // Radiant striations and the contact shadow of the two jaws.
  float scale=.079+.034*full+.021*high;
  float shift=.019*sin(1.36*t)+.011*sin(2.59*t);
  vec2 gaze=vec2(shift*(1.-.88*hold)*smoothstep(.41,1.11,a),.005*sin(1.76*t)*open);
  vec2 q=(p-gaze)/scale;
  float r=length(q);
  vec2 dir=q/max(.014,r);
  float pulse=.5+.30*sin(2.46*t)+.2*sin(4.31*t);
  float dilation=.129+.097*pulse+.267*blink+.21*hold;
  float pupil=length(q/vec2(dilation,.646+.163*hold))+.16*abs(q.y);
  float rim=dLobe((r-.96)*21.);
  // Vary depth as well as angle so the coloured fibres interleave and
  // shorten at the edge of the glass rather than radiating as flat spokes.
  dir+=vec2(-dir.y,dir.x)*(.038*sin(11.*r+2.3*dir.y)+.013*sin(21.*r-3.6*dir.x));
  vec4 mass=dTap(dir*7.2+q*2.31);
  vec4 streak=dTap(dir*14.4+q*3.96+.61*mass.wz);
  vec4 strands=dTap(dir*(15.+3.*high)+q*6.53+streak.xy*.88);
  float vein=.34*streak.r+.38*strands.y+.28*mass.z;
  float hotCore=dLobe((pupil-1.)*2.11);
  float fringe=vein+.11*(streak.b-.5);
  float speed=.5+.5*sin(3.91*t-6.65*r+1.8*dir.x);
  float wave=speed*smoothstep(.48,.83,strands.w);
  float band=dLobe((r-.383-.186*fringe)*4.1);
  float spray=smoothstep(.39,.72,fringe)*band;
  float lit=.62+.23*pulse+.46*blink;
  float lensEdge=dFall(.71,1.02,r);
  float window=dLobe((q.y+.43)*1.78);
  vec3 iris=vec3(.03,.012,.049)+wine*(.11+.43*vein);
  iris+=mix(ruby,gold,.25)*(.11+.41*fringe)*band;
  iris+=mix(rose,gold,.88)*(.52*spray+.27*wave)*lit;
  iris+=vec3(1.,.38,.069)*hotCore*(.44+.62*vein);
  iris+=gold*dLobe((pupil-1.12)*9.)*(.42+.48*strands.r);
  iris*=(.34+.85*window)*(.22+.89*lensEdge);
  iris+=mix(violet,ruby,.58)*rim*(.29+.42*streak.z);
  iris+=mix(violet,rose,.56)*dLobe((r-.755)*7.8)*(.14+.32*vein);
  iris+=gold*dLobe((r-.81)*17.)*(.21+.52*wave)*window;
  vec3 recess=vec3(.029,.003,.036)+wine*(.21+.83*fold.y)*(.18+.53*hot);
  recess+=ruby*dLobe(71.*edge)*(.23+.27*fold.x)+violet*sheen*.19;
  vec3 orb=mix(recess,iris,dFall(.98,1.04,r));
  orb=mix(vec3(.009,.002,.017),orb,smoothstep(.89,1.03,pupil));
  orb*=.5+.5*dFall(-.061,.0,edge);
  // Curved reflections travel on the glass rather than with the pupil.
  vec2 lens=(p-gaze*.28)/scale;
  float arc=length(lens-vec2(.17,-.13));
  float sky=smoothstep(-.06,.56,lens.y)*dLobe(1.71*(lens.x+.36));
  float sheenArc=arc+.047*sin(1.9*t+3.6*lens.x);
  orb+=mix(violet,silver,.56)*sky*(.32*dLobe((sheenArc-.74)*8.)+.72*dLobe((sheenArc-.86)*42.));
  orb+=mix(rose,gold,.34)*dLobe((length(lens+vec2(.13,-.12))-.89)*28.)*dSpot((lens-vec2(.46,-.6))*2.98)*.89;
  orb+=mix(silver,violet,.36)*sky*(.17*dLobe((arc-.85)*7.)+.17*dLobe((arc-.92)*48.));
  orb+=silver*(1.39*dSpot((lens-vec2(-.29,.365))*vec2(11.,16.))
               +.41*dSpot((lens-vec2(-.54,.30))*23.));
  orb+=mix(violet,silver,.39)*dLobe((lens.y-.17+.38*lens.x*lens.x)*6.3)*dLobe(lens.x*1.42)*.28;
  orb+=silver*dLobe((lens.y+.62-.46*lens.x*lens.x)*27.)*dSpot((lens-vec2(.37,-.56))*4.65)*.58;
  orb+=rose*(.23+.3*hot)*dLobe(124.*edge);
  c=mix(c,orb,inner*mask*smoothstep(.0,.048,open));
  c+=ruby*dLobe(29.*edge)*mask*(.08+.22*hot);
    float rimLight=dLobe(31.*edge)*(.32+.38*sheen)*mask;
  c+=ruby*rimLight*(.22+.23*high);
  if(high>.5){
    vec2 flow=vec2(abs(x)*5.43-2.1*t,p.y*17.+smoothstep(-.18,.18,x));
    vec4 w=inkCloud(flow);
    vec4 f=dTap(flow*3.7+w.xz);
    float strand=ridge-.048-.061*(w.z-.5)-.012*(f.y-.5);
    float wisp=dLobe(86.*strand)+.35*dLobe(27.*strand);
    c+=mix(violet,rose,.53)*wisp*mask*(.32+w.w)*(.18*open+.76*hot);
  }
  c+=rose*glint(vec2(abs(p.x)-span*.92,y-.009),.021)*(.31+.81*blink);
  return c;
}
`,S=`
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
vec3 bind(vec3 air,vec2 p,float height,float a,float t,float tension,float high,float full,float hold,float px){
  float h=sat(p.y/height),side=smoothstep(-.080,.08,p.x)*2.-1.;
  // A transverse disturbance arrives at the bottom after travelling
  // the length of each flank, and damps after contact.
  float slack=1.-tension;
  float hinge=sin(3.14159*h);
  float wag=sin(6.3*h+1.58*t+.8*side)+.54*sin(11.1*h+2.15*t+side);
  float recoil=pulse3(a-.20-.29*(1.-h),.17,.52);
  float reach=.443+.017*step(.56,uAspect)+.018*slack+.017*(.59+slack)*hinge*wag;
  reach+=.019*recoil*hinge*sin(17.*h+12.6*a);
  vec2 bend=p;
  float drop=dLobe(3.91*p.x);
  bend.y+=(drop*(.112+.060*slack+.004*sin(t*2.3))-.107-.011*recoil)*dFall(.06,.51,p.y);
  bend.y+=.024*dLobe((height-p.y)*8.)*sin(8.*abs(p.x)+.97*t);
  bend.x+=side*(.021*sin(7.16*h+.92)*hinge+.012*dLobe((h-.73)*6.1));
  vec2 path=chainCoords(bend,height,reach);
  float total=height+2.*(reach-.04936);
  float travel=sat((total-.302-path.x)/max(.01,total-.302));
  float passed=a-.036-.46*travel;
  float charge=pulse3(passed,.085,.317);
  float reveal=smoothstep(-.26,.09,passed);
  float tighten=smoothstep(-.14,.037,passed);
  float mask=dFall(total-.33,total-.216,path.x);
  float wake=pulse3(passed-.24,.17,.82);
  float sustain=.49+.31*sin(2.61*t-5.63*travel+side*.54)+.17*sin(5.1*t+path.x*14.);
  float life=(.22+.2*high+.24*hold)*sustain;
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
  float feather=mask*dFall(.176,.264,d)*smoothstep(-.111,-.061,d);
  mist*=.62+.31*cloud.z-.16*charge;
  vec3 c=air+mist*feather;
  if(full<.5||abs(d)>.065)return c;
  // Parallel front and edge-on links share a centre pitch. Where their
  // projected surfaces overlap, the near lip occludes the adjoining ring.
  float pitch=.063+.007*high;
  float s=path.x-(1.-tighten)*.08;
  float cell=floor(.5*s/pitch+.5)*2.;
  float x=s-cell*pitch;
  float roll=1.21*t+path.x*7.49+side*.24;
  float flash=dLobe((sin(2.47*t-4.68*travel)-1.)*6.);
  float light=(.65+.31*high)*charge+.22*wake+.42*life+.51*flash*high;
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
      (.28*sheenSpark+.13*dLobe(24.*d));
  return result;
}
`,j=`
${w}
${k}
${L}
${T}
${z}
${F}
uniform vec4 uTrap;
const vec3 wine=vec3(.209,.008,.132);
const vec3 violet=vec3(.26,.061,.56);
const vec3 ruby=vec3(.84,.019,.156);
const vec3 rose=vec3(1.08,.39,.61);
const vec3 gold=vec3(1.19,.77,.21);
const vec3 silver=vec3(.89,.92,1.06);
${A}
${S}
${q}

// Normal and continuous share the same incident, with the two
// tails meet at the same point on the shutter. Never replay the incident.
vec3 trespass(vec2 p,float a,float t,float high,float hold){
  float fall=min(.0,a);
  float crush=pulse3(a-.041,.053,.098);
  float caught=hold*smoothstep(.016,.22,a);
  float breath=.65+.24*sin(t*3.17)+.11*sin(t*5.5);
  vec2 point=vec2(.62*fall,-.393*fall-.19*fall*fall);
  point.y+=-.014-.042*crush+.014*caught;
  vec2 q=p-point;
  float dist=length(q);
  float size=.013+.005*high+.011*crush+.008*caught*breath;
  float dead=dFall(.01,.167,a);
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
  vec4 fog=inkCloud(vec2(3.93*p.x,2.93*p.y+.42*t));
  float curl=.039*sin(6.7*p.y-1.27*t);
  float halo=dLobe((distanceToEdge-.41+curl)*6.3);
  float floorLight=dSpot(p*vec2(3.8,7.36));
  float crownLight=dSpot(q*vec2(2.85,6.8));
  vec3 c=vec3(.018,.005,.038)+violet*fog.r*fog.y*(.14+.38*halo);
  c+=wine*(halo*.49+crownLight+floorLight*.42)*(.23+fog.w)*(.34+.74*open);
  c+=ruby*crownLight*(.08+.31*flash);
  c+=rose*sunPollen(p*19.+vec2(.21*t,-.37*t),t)*(.21+.37*full)*(.24+halo);
  if(distanceToEdge>.248 || p.y<.334 || q.y>-.196)
    c=bind(c,p,height,a,t,tension,high,full,hold,px);
  if(q.y>-.394){
    vec3 prev=c;
    vec2 aim=q;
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
  if(full>.5&&abs(p.y)<.41)
    c+=latch(p,a,t,high,keep,hold)*dFall(.28,.41,abs(p.y));
  return c;
}
`;function C(t){const e=/(?:^|·)\s*(通常|永续|反击)陷阱\s*(?:·\s*[^·]*)?$/.exec(t)?.[1];return e==="反击"?2:e==="永续"?1:0}const l=t=>{const e=Math.min(1,Math.max(0,t));return e*e*(3-2*e)},$=t=>t===2?.47:.64;function M(t,e,o,i){const a=(e-$(o))*(o===2?1.24:1),h=o===4,r=i===1,d=i===2,n=l((a+.019)/(d?.133:.205)),f=l((a-.24)/.84),c=E(e),p=(h?.8:.68)+(r?.095:0)+.071*c,v=n*(1-f*(1-p)),g=l((a-.03)/.31)*(1-l((a-.46)/.85)*(r?.06:.24-.085*c));return t.set(a,v,g,.72*e+.28*l((a+.13)/.81))}const E=t=>.65*Math.sin(1.81*t)+.35*Math.sin(3.14*t+.53);class H{constructor(){s(this,"u",{...x(),uTrap:{value:new m}});s(this,"root",y(j,this.u,"Trap / watch in the dark"));s(this,"tier",1)}setPrint(e){this.u.uA.value=C(e)}trigger(e){this.clear(),this.u.uTier.value=this.tier=e}update({age:e,visHalfW:o,visHalfH:i}){if(this.tier===1)return;if(this.tier===2&&e>=2.3){this.clear();return}const a=this.u;a.uAge.value=a.uReveal.value=e,a.uAspect.value=o/Math.max(1e-4,i),M(a.uTrap.value,e,this.tier,a.uA.value),this.root.visible=!0}clear(){this.root.visible=!1,this.tier=1,this.u.uAge.value=this.u.uReveal.value=0,this.u.uTrap.value.set(0,0,0,0)}dispose(){this.clear(),this.root.material.dispose(),this.root.geometry.dispose(),this.u.uNoise.value.dispose()}}export{H as TrapCurrent,$ as contactTime,C as trapResponse,M as trapState};
