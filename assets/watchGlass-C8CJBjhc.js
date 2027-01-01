const e=`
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
`,o=`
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
`;export{e as r,o as w};
