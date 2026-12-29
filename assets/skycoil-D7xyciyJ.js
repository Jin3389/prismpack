import{p as a}from"./clock-DEk_NfTe.js";import"./particles-DPyuo4lO.js";import"./optics-Do5rthWM.js";import"./ink-CA2BgJmN.js";const l=`
  ${a}
`,s=`  const vec3 ink=vec3(.118,.046,.251);
  const vec3 cobalt=vec3(.127,.308,1.077);
  const vec3 jade=vec3(.105,1.063,.767);
  const vec3 sun=vec3(1.14,.756,.303);
  const vec3 blush=vec3(1.196,.221,.247);
  const vec3 pearl=vec3(1.179,1.167,.996);
  vec3 silkColor(float u){
    float a=.5+.5*sin(u);
    float b=.5+.5*cos(u);
    vec3 c=mix(ink,cobalt,smoothstep(.01,.68,a));
    c=mix(c,jade,smoothstep(.28,.88,b));
    c=mix(c,blush,smoothstep(.48,.935,1.-a)*(.43+.42*(1.-b)));
    return mix(c,sun,dLobe((a-.18)*6.76)*smoothstep(.5,.91,b));
  }
`,c=`  // Foam spirals in a tilted plane. Advection varies with radius, and
  // highlights move in the plane before escaping above the near lip.
  vec3 spring(vec2 p,Spell s){
    float t=s.t;
    float a=beat(s,.548,.493,1.035);
    float u=p.x*uAspect;
    float v=p.y-.186-.144*u;
    vec2 q=vec2(u,v*(3.1-.55*s.high));
    float r=length(q);
    float size=.098+.027*s.full+.026*s.high+.022*a;
    vec2 dir=q/max(.0001,r);
    float rho=r/size;
    float lift=.51+.28*s.full+.21*s.high;
    float phase=3.79*rho-.59*t-.862*smoothstep(.147,.924,t)+.27*sin(2.69*rho-.94*t);
    vec2 rot=vec2(cos(phase),sin(phase));
    vec2 wind=vec2(dot(dir,rot),dot(dir,vec2(-rot.y,rot.x)));
    vec4 curl=dTap(wind*2.48+1.37*rho+.24*t);
    float ring=rho+.144*(curl.x-.5)+.106*wind.y;
    vec4 fray=dTap(vec2(wind.y*5.71+.18*t,ring*18.)+1.21*curl.yz);
    float w=ring+.042*(fray.g-.5);
    vec4 n=dTap(vec2(wind.x*8.4,w*54.)+.74*fray.yz);
    vec4 f=dTap(vec2(wind.y*17.4,w*131.)+.68*n.yz);
    float thread=smoothstep(.412,.826,.31*fray.z+.41*n.g+.28*f.x);
    float wall=dLobe((w-.88)*4.19);
    float flare=dLobe((w-.71+.104*wind.x)*21.2);
    float weave=dLobe((wind.y-.352+.28*(curl.g-.5))*5.);
    float boost=beat(s,.268+.31*ring,.34,.82);
    vec3 col=silkColor(.82+wind.x*2.59+wind.y-.51*ring+.174*t);
    vec3 fire=mix(cobalt,col,.7);
    vec3 c=fire*(wall*(.226+.763*thread)+.154*dLobe((w-.727)*1.74));
    c+=mix(col,pearl,.66)*flare*(.23+thread)*(.51+.68*boost);
    c+=col*weave*(.17+1.27*thread)*dLobe((w-.92)*2.3);
    c+=pearl*wall*thread*thread*(.46+.65*boost);
    c*=smoothstep(.051,.43,rho);
    float inner=dLobe(rho*2.76);
    float fall=.581+.36*sin(7.43*rho-.673*t);
    float breath=beat(s,.945,.72,1.37);
    float shadow=dFall(-.071,.001,v);
    vec2 mist=vec2(11.*u-1.07*t,29.*r-.247*t);
    vec4 spray=inkCloud(mist+wind*.394);
    float foot=dLobe((rho-1.12+.117*(spray.g-.5))*2.84);
    c+=shadow*foot*mix(cobalt,col,.56)*(.16+.93*spray.r*spray.r)*(.46+breath);
    c+=col*dLobe((rho-.722)*3.84)*fall*.34;
    c+=jade*inner*fall*.26;
    c+=mix(cobalt,jade,.43+.31*a)*inner*(.36+a);
    c+=pearl*dLobe(rho*10.)*(.49+1.63*a);
    c+=cobalt*dLobe(v*19.)*(.063+.13*a);
    if(s.high>.5){
      float froth=motes(vec2(wind.x*6.71,w*13.),1.09,.64,t*3.2);
      c+=pearl*froth*(1.76*wall+.4)*dLobe((rho-1.)*1.49);
    }
    return c*lift*(.47+.51*boost+.19*s.high)*smoothstep(.024,.119,p.y)*dFall(.279,.36,p.y);
  }
`,r=`  // A ribbon pulled free of the vortex at each shoulder. Both time of
  // arrival and colour are measured along the unwrapped ascent.
  vec3 ascent(vec2 p,Spell s){
    float t=s.t,y=p.y,x=p.x;
    float left=x<.0?1.:0.;
    float d=abs(x);
    float u=sat((y-.158)/.723);
    float angle=.617+6.48*u+.61*sin(t*.93+2.81*u)+left*1.74;
    float offset=.446+.041*sin(angle);
    // The streams depart at the two shoulders of the same tilted spring.
    float radius=.098+.027*s.full+.026*s.high+.022*beat(s,.548,.493,1.035);
    float exitX=radius*(.698+.036*sin(1.37*t+left*3.1));
    float foot=.186+.144*(1.-2.*left)*exitX;
    float climb=max(.0,y-foot)*(.16*left+1.);
    float pos=mix(exitX/uAspect,offset,1.-dLobe(climb*16.5));
    pos-=mix(.125,.046,left)*dLobe((y-.85)*11.);
    float v=(d-pos)*uAspect;
    float phase=1.71*u-.49*t;
    vec4 n=dTap(vec2(v*21.,phase*4.6+.86*left));
    float stem=v+.017*(n.y-.5)+.006*sin(phase*7.74+left*5.);
    vec4 f=dTap(vec2(stem*126.,phase*12.)+1.48*n.gb);
    vec4 g=dTap(vec2(stem*359.,phase*22.)+1.81*f.xw);
    float silk=.38*f.z+.43*g.g+.19*n.r;
    float arrival=.488+.685*u+(1.-left)*.309;
    float light=beat(s,arrival,.193,.716);
    float bank=dLobe(stem*41.);
    float front=dLobe((stem+.017+.007*(f.y-.5))*142.);
    vec3 col=silkColor(2.51*phase+left*2.8);
    vec3 c=col*bank*(.24+.54*silk);
    c+=mix(col,pearl,.65)*smoothstep(.47,.849,silk)*bank;
    c+=front*mix(col,blush,.27)*(.22+.86*g.r);
    c+=mix(jade,pearl,left)*motes(vec2(stem*43.,phase*11.),2.21,.74,3.*t)*bank;
    float release=beat(s,arrival-.014,.119,.33);
    c+=mix(pearl,col,.26)*bank*release*dLobe((y-foot)*33.)*(.22+.62*silk);
    float reveal=smoothstep(arrival-.392,arrival+.124,t);
    return c*reveal*(.24*s.full+.158*s.high+1.062*light)*smoothstep(foot-.041,foot+.038,y)*dFall(.792,.904,y);
  }
`,i=`  // A staggered layer of scales wrapped over a cylindrical current.
  // Each convex face has a distinct lip, reflected sky and dark root.
  vec3 scales(vec2 q,float z,vec3 dye,Spell s,float light){
    float t=s.t;
    float a=q.y*(1.+.312*q.y*q.y);
    float lane=a*3.19;
    float row=floor(lane);
    float v=fract(lane)-.5;
    float stride=q.x+.5*mod(row,2.)+.27*a*a;
    float curve=.474-1.22*v*v;
    float u=fract(stride-curve);
    vec4 cell=texture2D(uNoise,(vec2(floor(stride-curve),row)+.5)/256.);
    float edge=1.-u;
    float facet=.94*edge-.177+v*v*.84;
    float transverse=dLobe(v*2.34);
    float crest=dLobe((edge-.107)*8.1);
    float rim=dLobe(min(edge,u)*13.);
    // A rolling caustic lights neighbouring scales in succession. The
    // noise shifts the lip of an individual scale, not its whole value.
    float roll=sin(.46*q.x+.92*q.y-t*2.74+.41*(cell.z-.5));
    float glint=.47+.28*cell.r+.24*roll;
    float face=(.31+.69*smoothstep(.0,.49,u))*(.253+.35*transverse+.32*glint);
    float refl=dLobe((q.y+.721*facet+.24*v-.24-.18*cell.y)*6.81);
    vec3 c=dye*(.153+.42*face*face)*(.24+.78*z);
    c+=mix(cobalt,dye,.714)*face*z*transverse*.349;
    c+=mix(dye,pearl,.31)*(.447*crest+.204*rim)*(.232+.77*glint);
    c+=pearl*(.18+.617*light)*refl*face*glint;
    float lip=crest*transverse*smoothstep(.43,.984,roll);
    c+=mix(dye,pearl,.76)*lip*(.14+.24*light)*z;
    return c;
  }
`,f=`  vec3 crest(vec2 p,Spell s){
    float x=p.x,y=p.y,t=s.t;
    float along=x+.5;
    float u=6.28*x-.685*t+.36+uSeed;
    float arc=.879+.037*sin(u)+.012*sin(2.1*u+.402*t)+.022*x;
    float slope=.2324*cos(u)+.1583*cos(2.1*u+.402*t)+.022;
    float d=(y-arc)*uAspect*inversesqrt(uAspect*uAspect+slope*slope);
    // A seeping summons lights successive rows. Its colour is carried
    // by the moving current, not by an independent screen overlay.
    float rise=1.064+(uB==5.?.637*along:.31);
    float call=beat(s,rise,.258,1.11);
    float echo=beat(s,rise+.306,.31,1.026);
    float drift=.053*t+.124*smoothstep(.984,2.401,t);
    float thickness=.015+.011*s.full+.009*s.high+.0065*call;
    thickness*=.874+.146*cos(u-.314);
    float h=d/thickness;
    float z=sqrt(max(.0,1.-h*h));
    float tangent=d*slope*inversesqrt(uAspect*uAspect+slope*slope);
    float lengthwise=x*uAspect-drift+.0037*sin(2.*u-.1)+.73*tangent;
    vec2 path=vec2(lengthwise*11.,d*32.);
    vec4 a=dTap(path+vec2(.0,.74));
    vec4 b=dTap(path*vec2(3.2,1.87)+a.yz*1.57);
    vec4 f=dTap(path*vec2(6.9,6.16)+b.yw*1.31);
    vec4 fine=dTap(path*vec2(18.,13.)+1.71*f.xw);
    vec3 col=silkColor(5.31*x-.611*t+2.314+.431*z);
    float ridge=h+.19*(b.z-.5)+.136*(a.x-.5);
    float edge=dLobe((abs(ridge)-.97)*7.4);
    float glow=dLobe(ridge*.58);
    float spark=smoothstep(.403,.848,.32*b.g+.37*f.r+.31*fine.x);
    vec3 c=col*glow*(.156+.301*spark);
    if(abs(h)<1.05){
      vec2 shell=vec2(lengthwise*46.,h+.024*(b.y-.5));
      vec3 enamel=scales(shell,z,col,s,call);
      c=mix(c,enamel,dFall(.853,1.048,abs(h)));
    }
    c+=mix(col,pearl,.63)*edge*(.158+.9*spark);
    float ribbon=dLobe((ridge+.83+.237*sin(2.5*u))*7.);
    c+=mix(jade,pearl,.39)*ribbon*(.167+.34*f.g);
    // Backlit hair and fine spines depart from the moving skin. Their
    // bases follow the back, their tips lag progressively downstream.
    float root=d-thickness;
    float base=x*uAspect-drift;
    float lift=25.*root;
    float filament=26.*base+2.13*lift-.248*lift*lift+.54*(a.y-.5);
    filament+=.25*sin(2.39*lift-2.16*t+16.*x);
    vec4 wind=dTap(vec2(filament,root*9.));
    float plume=.029+.018*s.high+.023*echo;
    float off=root/plume;
    float mask=smoothstep(-.48,.213,off)*dFall(.127,1.43,off+.29*(wind.g-.5));
    vec4 hair=dTap(vec2(4.9*filament+.634*wind.x,root*23.1));
    vec4 tips=dTap(vec2(13.2*filament+.774*hair.g,root*54.3));
    float comb=smoothstep(.359,.915,.44*hair.r+.23*wind.z+.22*tips.y+.11*f.b);
    vec3 tint=mix(col,blush,.21+.472*wind.r);
    c+=mask*(tint*(.121+1.03*comb)+pearl*comb*comb*.637);
    float front=beat(s,rise+.087*sin(4.14*x)+.114*h,.109,.229);
    float firelight=front*dLobe(h*.94);
    c+=mix(sun,pearl,front)*firelight*(.27+1.36*spark)*(.54+.46*s.full);
    c+=pearl*firelight*edge*.72;
    if(s.high>.5){
      float whisker=d+.069+.013*sin(13.2*x-.78*t)+.012*(a.g-.5);
      float rootLight=dLobe((whisker+.004*(b.b-.5))*164.);
      c+=mix(cobalt,sun,.76)*rootLight*(.31+.88*spark)*(.341+echo);
      float fire=motes(vec2(root*38.,filament*.47),1.81,.731,4.*t);
      c+=pearl*fire*dLobe(root*13.)*(.56+1.57*echo);
    }
    float reveal=smoothstep(rise-.419,rise+.058,t);
    return c*reveal*(.41*s.full+.26*s.high+.883*call+.279*echo)*smoothstep(.669,.797,y);
  }
`,n=`  vec3 renderScene(vec2 uv){
    Spell s=readSpell(5.39);
    vec2 p=vec2(uv.x-.5,uv.y);
    vec3 c=vec3(.009,.011,.046);
    if(uv.y<.36)c+=spring(p,s);
    if(abs(p.x)>.049&&uv.y>.123&&uv.y<.904)c+=ascent(p,s)*smoothstep(.049,.161,abs(p.x));
    if(uv.y>.669)c+=crest(p,s);
    vec2 q=vec2(p.x*uAspect,p.y);
    vec4 sky=inkCloud(q*vec2(8.7,12.3)+vec2(.065,-.117)*s.t);
    float margin=dFall(.034,.297,min(p.y,1.-p.y));
    c+=mix(ink,cobalt,sky.g*sky.g)*(.069+.193*margin)*sky.r;
    c+=mix(cobalt,pearl,sky.z)*dDust(q-vec2(.018,.045)*s.t,59.,s.t,.084)*(.29+.64*margin);
    return c;
  }
`,t={medium:l,iridescence:s,tiltedVortex:c,escapingJets:r,overlappingScales:i,coilingCrest:f,composeUpdraft:n};function p(o={}){return Object.keys(t).map(e=>o[e]??t[e]).join("")}const b=p();export{b as skycoil};
