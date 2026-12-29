import{w as a}from"./optics-Do5rthWM.js";import{t as o}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const s=`  const vec3 daylight=vec3(1.19,1.052,.739);
  const vec3 straw=vec3(1.15,.719,.197);
  const vec3 ruby=vec3(1.16,.106,.041);
  const vec3 lime=vec3(.629,.938,.133);`,l=`  struct Gale{
    float t;float pace;float e;float power;float full;float high;float key;float time;
    float shine;float wind;float centre;float start;
    vec2 sun;
  };
  Gale meadow(Passage s){
    Gale g;
    g.t=s.t;g.pace=s.pace;g.e=s.event;g.full=s.full;g.high=s.high;g.key=s.seed;
    g.time=s.event/s.pace;
    g.power=s.weight;
    g.start=uB==12.?.39:uB==7.?.51:.086;
    g.centre=uB==2.?.24:uB==6.?.73:.59;
    g.sun=vec2(g.centre*uAspect,.887+.015*sin(s.seed));
    g.shine=pulse3(g.e+.116,.59,1.18)*g.power;
    g.wind=pulse3(g.e-.214,.56,1.23)*g.power;
    return g;
  }
  float frontTime(float x,Gale g){
    float span=uB==2.?.76:uB==12.?.34:.46;
    return span*abs(x-g.start)-.17;
  }`,i=`  // Each depth encounters the front a little later. The prevailing
  // breeze has two wavelengths so neighbouring stems travel together.
  float bow(float x,float depth,Gale g){
    float e=g.e-frontTime(x,g)-.211*depth;
    float swell=sin(8.1*x-2.27*g.t+depth+g.key);
    float breeze=sin(14.*x-1.59*g.t+depth*2.8+.51*swell);
    float gust=pulse3(e,.313,.39)-.439*pulse3(e-.41,.201,.51)+.14*pulse3(e-.812,.26,.47);
    float dir=uB==7.?mix(-1.,1.,smoothstep(.21,.79,x)):1.;
    return .14*swell+.089*breeze+dir*gust*g.power;
  }`,n=`  vec3 morning(vec2 p,Gale g){
    vec2 d=p-g.sun;
    float r=length(d);
    vec2 sky=vec2(p.x-.028*g.t,(p.y-.78)*1.97);
    vec4 w=dTap(sky*4.46+g.key);
    vec4 q=dTap(sky*9.+1.18*w.xz+g.key);
    vec4 n=dTap(sky*17.+q.xy+.54*w.zx);
    vec4 fine=dTap(sky*44.+1.4*n.rb);
    float bank=.514*w.y+.271*q.x+.148*n.z+.067*fine.b;
    float height=p.y-.77;
    float hole=.097+.09*g.shine+.014*g.high;
    float density=bank+.35*height-.46*dSpot(d/hole);
    float cover=smoothstep(.393,.57,density);
    vec3 base=mix(vec3(.64,.461,.258),vec3(.021,.149,.319),smoothstep(.694,.983,p.y));
    vec3 shade=mix(vec3(.709,.55,.352),vec3(.031,.084,.121),smoothstep(.32,.69,bank));
    float soft=dSoft(r*13.);
    float veil=(.23+.44*g.full+.23*g.high)*(.49+.74*g.shine);
    vec3 skyCol=mix(base,shade,cover);
    skyCol+=vec3(.012,.059,.123)*dFall(.39,.56,density);
    skyCol+=daylight*(.15+.66*soft)*dLobe((density-.438)*21.);
    skyCol*=.47+.56*veil;
    skyCol+=vec3(1.,.696,.39)*soft*(.47+.46*veil);
    skyCol+=daylight*dSpot(d*24.)*(.34+.91*g.shine);
    skyCol+=vec3(1.,1.22,1.13)*dFall(.018,.021,r)*1.09;
    skyCol+=daylight*dLobe(d.y*258.)*dSoft(d.x*13.)*.48*g.shine;
    skyCol*=smoothstep(.243,.852,p.y)*.76+.249;
    return skyCol;
  }`,f=`  // Project a fan of slits from the actual light source. Positive y is up.
  vec3 shafts(vec2 p,Gale g){
    vec2 d=p-g.sun;
    float height=max(.0,-d.y);
    float a=d.x/max(.02,length(d));
    float gate=smoothstep(.0,.091,height);
    vec4 w=dTap(vec2(a*6.11+.36*g.t,g.key+.13*g.t));
    vec4 n=dTap(vec2(a*26.1+.92*w.x+.29*g.t,1.18*w.z+.134*g.t));
    float ray=smoothstep(.23,.84,.51*w.x+.36*n.z+.13*n.g);
    float density=.22+.41*g.full+.29*g.high;
    float beam=ray*gate*dLobe((a+.156)*2.11);
    float strip=dLobe((a+.24+.069*sin(g.key+.68*g.t))*9.23);
    float shaft=(.48*beam+.35*gate*strip)*density*(.47+.91*g.shine);
    return daylight*shaft*(.44+.52*p.y);
  }`,r=`  // Distant slopes dissolve into the air. Finer tufts bow in local space
  // to keep their roots attached while the moving band of light crosses.
  vec3 hill(vec2 p,vec3 sky,Gale g){
    float y=p.y;
    vec4 a=dTap(vec2(p.x*4.27,g.key));
    float rim=.251+.057*a.b+.025*a.g+.005*a.a;
    float level=rim-y;
    vec3 deep=mix(vec3(.083,.164,.111),vec3(.192,.273,.132),a.g);
    vec3 c=mix(sky,deep+vec3(.421,.322,.136)*dLobe(level*21.),smoothstep(-.026,.019,level));
    float slope=.217+.038*sin(5.27*p.x+g.key)+.033*a.x;
    float nearMix=smoothstep(-.047,.095,slope-y);
    float b=bow(p.x,.0,g);
    vec2 grass=vec2(p.x-.019*b,p.y);
    vec4 blades=dTap(grass*vec2(71.,92.));
    vec4 field=dTap(grass*vec2(21.,20.)+blades.xy);
    float tips=smoothstep(.245,.9,blades.x*.41+field.y*.59);
    float sun=.24+.76*smoothstep(-.13,1.,b);
    vec3 leaves=mix(vec3(.013,.133,.052),vec3(.55,.724,.103),tips);
    leaves+=straw*sun*(.14+.56*tips);
    c=mix(c,leaves*(.44+.56*sun),nearMix);
    return c;
  }`,c=`  void tuft(inout vec3 c,vec2 p,Gale g,float depth,float seed){
    float spacing=max(.0002,fwidth(p.x));
    float root=.149-.208*depth;
    float len=.074+.116*depth;
    float u=(p.y-root)/len;
    if(u<-.25||u>1.22)return;
    float wave=bow(p.x/uAspect,depth,g);
    float stride=.0056+.011*depth;
    float dx=.022*wave*u*u;
    float ix=(p.x-dx+seed)/stride;
    // Estimate cell coverage before the varying per-blade branches. Keep
    // the fine, backlit tips visible as they cross a physical pixel.
    float pixel=.52*spacing/stride;
    float cell=floor(ix);
    float light=.36+.29*wave+.208*g.shine;
    for(int j=-2;j<=2;j++){
      float id=cell+float(j);
      vec4 a=texture2D(uNoise,(vec2(id,floor(seed*173.))+.5)/256.);
      float f=(u+.193*a.w)/(.68+.47*a.y-.113*abs(wave));
      if(f<.0||f>1.)continue;
      float curve=(a.x-.5)*3.12*f*f+(a.b-.5)*3.13*f*(1.-f);
      float x=ix-id-.5-.47*(a.z-.5)-curve;
      float w=(.261+.199*a.a)*(1.-.827*f*f)*(.91+.238*sin(5.72*f+17.4*a.z));
      float width=max(.082,w);
      float footprint=max(.25*width,pixel);
      float coverage=dFall(.94*width-footprint,.94*width+footprint,abs(x));
      if(coverage<=.0)continue;
      float n=x/width;
      float edge=coverage*min(1.,width/footprint);
      float turn=sin(a.x*6.28+f*4.6+a.g);
      float sun=sat(light+.46*turn+.29*(a.y-.74));
      float rim=dLobe((n+.721)*4.3);
      float flank=smoothstep(-.074,.11,n-.18*turn);
      vec3 leaf=mix(vec3(.009,.07,.031),vec3(.271,.518,.034),sat(sun*.52+.69*f-.241*a.z));
      leaf+=lime*(.26*flank+.25*rim+.12*dSoft(n*9.))*(.12+.79*sun);
      leaf+=straw*(.52*rim+.101*flank+.23*f)*(g.shine+.47)*sun*sun;
      leaf*=.36+.66*smoothstep(.014,.926,f);
      c=mix(c,leaf,edge*dFall(.911,1.,f)*smoothstep(.0,.21,f));
    }
  }`,d=`  // Stems are quadratic arcs. Rotate the last internode and its plume
  // together, then comb the fibres back toward the sunlit tip.
  vec2 axis(float k){return vec2(sin(k),cos(k));}
  vec2 stemTip(vec2 root,float len,float yaw,float lean){
    return root+len*(.41*axis(yaw)+.59*axis(lean));
  }
  void plume(inout vec3 c,vec2 p,vec2 at,float a,float len,float key,float glow,float mass){
    vec2 q=(p-at)/len;
    vec2 dir=axis(a);
    float t=dot(q,dir);
    if(t<-.14||t>1.34)return;
    float bend=.24*sin(key+1.27)*t*t;
    float x=dot(q,vec2(dir.y,-dir.x))-bend;
    if(abs(x)>.36)return;
    float side=sign(x);
    float v=abs(x);
    float spine=t-(1.14+.27*sin(key)+.22*side)*v-.41*v*v;
    vec4 row=dTap(vec2(key+side*15.1,spine*28.));
    vec4 tip=dTap(vec2(key+side*5.42+t*2.7,(spine+.017*row.r)*59.));
    float f=sat(spine);
    float width=(.057+.057*mass)*sqrt(max(.001,f*(1.-f)))*2.*(.59+.31*row.y+.35*tip.g);
    float h=v/max(.006,width);
    float body=dFall(.45,1.21,h)*smoothstep(-.018,.146,spine)*dFall(.88,1.01,spine);
    float awns=dFall(.62,2.08,h)*smoothstep(.0,.21,spine)*dFall(.74,1.08,spine);
    float tooth=smoothstep(.25,.91,.61*tip.x+.39*row.b);
    float fibre=awns*tooth*(.52+.68*tip.g);
    float rib=dSoft(53.*x)*dFall(.65,1.,t)*smoothstep(-.07,.0,t);
    vec3 silk=mix(vec3(.29,.014,.018),ruby,sat(.56*t+.36*row.r+.31*tip.y+.15*side));
    silk+=vec3(1.12,.36,.037)*(.34*tooth+.46*dLobe((h-.876)*5.))*glow;
    float veil=dSpot(vec2(4.7*x,1.72*(t-.57)));
    c=mix(c,silk*(.39+.437*glow),sat(body*.83+rib*.41+.51*fibre));
    c+=mix(ruby,daylight,sat(.137+.44*t+.23*side))*fibre*(.27+.74*glow);
    c+=ruby*veil*.191*glow;
  }`,g=`  // Keep the detachment point on the stem, including replays and seeks.
  vec2 seedBase(Gale g,vec4 a,float x,out float yaw,out float angle,out float len,out float b){
    b=bow(x,.77,g);
    yaw=(a.y-.5)*.59+.124*b;
    angle=yaw+.56*b+.22*sin(a.b*17.3+.96*g.t);
    len=.128+.083*a.y;
    return stemTip(vec2(x*uAspect,-.023),len,yaw,angle);
  }
  float rootX(float idx,vec4 a){return (idx-.5+.57*(a.z-.5))/8.;}`,h=`  void reed(inout vec3 c,vec2 p,Gale g,float idx){
    vec4 a=texture2D(uNoise,vec2(idx+.5,59.5)/256.);
    float x=rootX(idx,a);
    float yaw,angle,len,b;
    vec2 head=seedBase(g,a,x,yaw,angle,len,b);
    vec2 root=vec2(x*uAspect,-.023);
    float k=a.b*17.3;
    float h=(p.y-root.y)/max(.019,head.y-root.y);
    float light=.33+.67*g.shine+.24*g.high+.31*b;
    if(h>.0&&h<1.01){
      vec2 mid=root+.48*len*axis(yaw);
      float dx=p.x-mix(mix(root.x,mid.x,h),mix(mid.x,head.x,h),h);
      float stem=dFall(.00042,.00164,abs(dx));
      vec3 tint=mix(vec3(.068,.167,.033),lime,.39+.32*h+.19*b);
      c=mix(c,tint*(.55+.36*light)+straw*.22*light,stem);
    }
    float lengthHead=.043+.047*a.a;
    plume(c,p,head,angle,lengthHead,k,light,a.g);
  }`,p=`  // Analytic flight from the stalk at release. Only evaluate a stalk
  // in its current vertical band. A few later awns cross the first group.
  vec3 drifting(vec3 c,vec2 p,Gale g){
    // Finish the previous flight across the clock's pre-roll. A recast
    // uses its own age, so a paused/replayed card has the same wind.
    // Only the first wave uses the print-specific lead time. Continue
    // through the quiet pre-roll without inheriting a reset event.
    bool first=g.t<5.19;
    float beat=uB==1.?.435:uB==3.?.62:uB==4.?.88:uB==7.?.925:uB==6.?.82:uB==5.?.98:uB==8.?.69:uB==9.?.91:.76;
    float clock=first?g.t-beat:mod(g.t-5.19,4.94+fract(3.81*uSeed));
    if(clock<.10)return c;
    for(int i=0;i<16;i++){
      if(i==3&&g.full<.5)break;
      if(i==7&&g.high<.5)break;
      float id=float(i);
      float idx=i==0?2.:i==1?5.:i==2?7.:i==3?3.:i==4?6.:i==5?2.:i==6?7.:1.+mod(id*5.,8.);
      vec4 seed=texture2D(uNoise,vec2(id+.5,87.5)/256.);
      vec4 a=texture2D(uNoise,vec2(idx+.5,59.5)/256.);
      float x=rootX(idx,a);
      float delay=(frontTime(x,g)+.336+.42*seed.g*seed.g)/g.pace;
      float age=clock-delay;
      if(age<.0||age>3.28)continue;
      float k=6.28*seed.w+g.key+.31*(g.t-clock);
      // The first push is shared. The heavy grains settle back; only
      // the lighter awns find the rising air beyond the stalks.
      float light=smoothstep(.15,.71,seed.y+.36*seed.z-.15);
      float lift=1.-exp(-1.86*age);
      float drift=age*(1.+.13*sin(k));
      float current=.085+.123*seed.r;
      float rise=current*lift+(.161+.147*seed.z)*light*age;
      rise+=.294*light*smoothstep(.26,1.65+1.01*seed.r,drift);
      rise-=(.086-.068*light)*age*age;
      rise+=.048*lift*sin(k+3.25*drift)-.216*smoothstep(2.23,3.48,age);
      float height=p.y-rise;
      if(height<.012||height>.342)continue;
      Gale release=g;
      release.t=g.t-age;
      release.e=delay*g.pace;
      if(first)release.power=.63+.19*g.full+.18*g.high;
      else release.power=(.33+.35*g.high)*(.92+.08*sin(release.t*.93+g.key));
      float yaw,angle,len,b;
      vec2 start=seedBase(release,a,x,yaw,angle,len,b);
      start+=(.043+.047*a.a)*axis(angle)*(.52+.39*seed.z);
      float turn=k+drift*(1.13+.77*seed.z);
      vec2 delta=vec2(p.x,height)-start;
      float crosswind=.039*sin(turn)+.019*sin(k*3.7+2.17*age);
      delta.x-=lift*(.033*b+crosswind)+.027*age*(.52+sin(k*.69));
      if(abs(delta.y)>.07||abs(delta.x)>.07)continue;
      float rad=.011+.033*seed.r;
      float flutter=.33*sin(3.8*drift+2.4*k);
      vec2 dir=axis(angle+.67*sin(turn)+.37*turn+flutter*lift);
      vec2 q=vec2(dot(delta,vec2(dir.y,-dir.x)),dot(delta,dir))/rad;
      float v=q.y+.46;
      float w=q.x-(.19+.19*seed.y)*v*v;
      float shine=.5+.5*cos(turn*1.51);
      float width=.065+.104*shine;
      float shape=dSpot(vec2(w/width,(v-.323)*3.1));
      float filament=dSoft((w-.064*v)*54.)*smoothstep(.13,.43,v)*dFall(.77,1.39,v);
      float fine=dLobe((abs(w)-.197*v)*22.)*dLobe((v-.79)*2.85);
      float gate=smoothstep(.0,.154,age)*dFall(2.64,3.28,age)*(.13+.87*release.power);
      if(first)gate*=dFall(4.84,5.19,g.t);
      float fluff=dSpot(vec2(w*4.1,3.24*(v-.56)));
      float core=sat(shape+.76*fluff+.38*fine+.37*filament);
      c=mix(c,vec3(.13,.014,.01),core*gate);
      c+=(ruby*(shape*.93+.12*dSpot(q*1.31)+fluff*.29)+straw*(.33*fine+filament+.59*shape*shine))*gate;
    }
    return c;
  }`,v=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    Gale g=meadow(s);
    if(uSeed>.5)uv.x=1.-uv.x;
    vec2 p=vec2(uv.x*uAspect,uv.y);
    vec3 c=p.y<.224?vec3(.0):morning(p,g);
    vec3 ray=shafts(p,g);
`,u=`    if(p.y<.419){
      c=hill(uv,c,g);
      tuft(c,p,g,.11,.69);
      tuft(c,p,g,.278,.71);
      tuft(c,p,g,.491,1.29);
      if(g.full>.0)tuft(c,p,g,.644,.93);
      tuft(c,p,g,.77,1.87);
      for(int j=1;j<=8;j++){
        if(g.full<.5&&j!=2&&j!=5&&j!=7)continue;
        if(g.high<.5&&(j==1||j==4||j==8))continue;
        reed(c,p,g,float(j));
      }
      tuft(c,p,g,.984,.17);
      c*=.51+.49*smoothstep(.0,.172,p.y);
    }
    c+=ray;
    vec2 flow=p-vec2(.023,.048)*g.t;
    flow.x+=.014*sin(.78*g.t+8.*p.y+g.key);
    float pollen=dDust(flow,29.,g.t,.101);
`,y=`    if(g.high>.0)pollen+=.61*dDust(flow*1.56+vec2(.0,.043*g.t),38.,g.t,.076);
    c+=daylight*pollen*(.12+.23*g.full+.37*g.wind);
    c=drifting(c,p,g);
    return c*(.64+.239*g.full+.121*g.high);
  }
`,x={waterOptics:a,triadMotion:o,meadowTints:s,windFront:l,grassBend:i,sunOpening:n,slantedRays:f,distantSlope:r,grassTuft:c,awnTip:d,reedAnchor:g,bendingReed:h,driftingAwn:p,contactPlane:v,groundBend:u,windRelease:y};function w(t={}){const e={...x,...t};return`
  ${e.waterOptics}
  ${e.triadMotion}
${e.meadowTints}
${e.windFront}
${e.grassBend}
${e.sunOpening}
${e.slantedRays}
${e.distantSlope}
${e.grassTuft}
${e.awnTip}
${e.reedAnchor}
${e.bendingReed}
${e.driftingAwn}
${e.contactPlane}${e.groundBend}${e.windRelease}`}const T=w();export{T as sunGrass};
