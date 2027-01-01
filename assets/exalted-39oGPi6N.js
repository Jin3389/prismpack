import{w as o}from"./optics-Do5rthWM.js";import{t as e}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const f=o+e+`
  const vec3 ivory=vec3(1.16,1.025,.701);
  const vec3 ice=vec3(.394,.87,1.04);
  const vec3 gilt=vec3(1.32,.637,.147);
  struct Vault{
    float t;float k;float open;float focus;float fire;float full;float high;
    float age;float amp;float chorus;float axis;
  };
  Vault vault(){
    Passage s=readPassage();
    Vault v;
    float t=s.t*(s.full>.0?1.:1.42);
    float period=6.64+.62*uSeed;
    float e=mod(t,period)*(s.full>.0?.72:.95);
    float first=1.-step(period,t);
    float amp=.46+.54*first;
    v.k=s.seed;v.t=t;v.age=e;v.amp=amp;v.full=s.full;v.high=s.high;
    v.axis=.018*sin(2.5*s.seed);
    float wing=pulse3(e-1.45,1.17,2.68);
    v.open=.64*smoothstep(.25,1.38,t)+.36*amp*wing;
    v.focus=amp*pulse3(e-1.02,.74,.45);
    v.fire=amp*pulse3(e-1.29,.19,.89);
    v.chorus=amp*pulse3(e-.82,.88,.55);
    return v;
  }
  // Two ranges at different distances. The sunward edge is warm, the
  // underside cool. A reverse drift of the nearer range exposes dark gaps.
  vec3 cloudRange(vec3 bg,vec2 p,Vault v,float nearBank,float roof){
    float y=mix(p.y,1.-p.y,roof);
    float x=p.x;
    float a=abs(x);
    float d=a/uAspect;
    float arch=pow(.026+d,1.73);
    float slot=dLobe(x*7.3);
    float ledge=mix(.124,.078,roof)+(.22+.43*roof)*arch+.028*smoothstep(.087,.23,d);
    ledge+=.034*sin(10.*x+v.k+2.15*roof)+.026*sin(19.*x-v.k+.7*nearBank);
    ledge-=.108*nearBank+(.042+.036*roof)*slot*v.open;
    ledge-=v.open*(.076+.031*nearBank)*(1.-slot);
    ledge+=.018*nearBank*sin(25.*x+3.43*roof+v.k);
    ledge+=.019*sin(.41*v.t+.83*v.k+6.5*x);
    float rate=.026+.034*nearBank;
    vec2 q=vec2(x-.035*v.open*sin(9.*x),y*.92+.07*x)*mix(8.1,5.44,nearBank);
    q+=vec2((1.-2.3*nearBank)*v.t*rate,-.057*v.t)+v.k+12.7*roof+3.*nearBank;
    mat2 rot=mat2(1.61,1.24,-1.24,1.61);
    vec4 w=dTap(q)-.5;
    q=rot*q+.57*w.zw;
    vec4 n=dTap(q+.045*v.t)-.5;
    q=rot*q+.82*n.xy;
    vec4 f=dTap(q+.31*w.xy)-.5;
    q=rot*q+.88*f.xz;
    vec4 b=dTap(q)-.5;
    vec4 z=dTap(rot*q+1.08*b.xy)-.5;
    float fume=.5*w.g+.271*n.z+.134*f.r+.065*b.y+.03*z.w;
    float roll=.44*abs(n.w)+.31*abs(f.z)+.16*abs(b.x)+.09*abs(z.y);
    float relief=.254*fume-.109*(roll-.246)+.005*z.g;
    float level=ledge-y+relief;
    float body=smoothstep(-.019,.012,level)*dFall(.39,.52,y);
    float seam=dLobe((level-.004)*88.);
    float glow=dLobe((level+.006)*18.6);
    float sun=dLobe((x-.035)*4.4);
    float light=(.29+.54*sun+.23*v.fire+.14*v.focus)*(.52+.48*v.open);
    float billow=sat(.43+.48*w.r+.54*n.g+.35*f.y+.28*b.w+.17*z.x-.77*roll);
    vec3 shade=mix(vec3(.009,.043,.105),vec3(.052,.245,.282),.29+.61*billow);
    vec3 vellum=mix(vec3(.16,.44,.492),vec3(.582,.783,.615),billow);
    vec3 cloud=mix(shade,vellum,sat(.15*light+.76*glow+.21*billow));
    cloud+=ivory*light*(.29+.79*billow)*(.46*seam+.58*glow);
    cloud+=gilt*light*.32*seam*sun;
    cloud*=1.-nearBank*.48;
    return mix(bg,cloud,body*(.76+.23*nearBank));
  }
  // Elevation is monotonic on both banks. Light spreads along the
  // filaments from the cloud bank to a single high point, in depth order.
  vec3 approach(vec2 p,Vault v,float summit){
    float x=p.x-v.axis;
    float l=abs(x)/(.57*uAspect);
    float dy=summit-p.y;
    vec3 c=vec3(.0);
    if(v.chorus<.001||dy<-.046||dy>.52)return c;
    float count=2.+v.full+2.*v.high;
    for(int i=0;i<5;i++){
      float j=float(i);
      if(j>=count)break;
      float f=j/(count-1.);
      float seed=fract(v.k*.79+j*.37+step(.0,x)*.47);
      float drop=.052+.327*f;
      float bend=.53+.22*f;
      float reach=drop*l*(1.+bend*(l-1.));
      float slope=drop*(1.+bend*(2.*l-1.))/(.57*uAspect);
      float dist=abs(dy-reach)*inversesqrt(1.+slope*slope);
      float start=.075+.21*(1.-f)+.034*seed;
      float end=.935+.094*(1.-f)+.014*seed;
      float u=sat((v.age-start)/(end-start));
      float h=1.-u;
      float head=h*(1.+.46*u);
      float travel=l-head;
      float tail=smoothstep(-.018,.049,travel)*dFall(.055,.50,travel);
      float light=dLobe(travel*27.)*dFall(.926,1.,u);
      float width=.00112+.00056*(1.-f);
      float core=dLobe(dist/width);
      float soft=dLobe(dist*137.);
      float fade=smoothstep(.0,.22,u)*dFall(end-.025,end+.17,v.age);
      float merge=smoothstep(.009,.15,l);
      c+=mix(ivory,ice,.2+.78*f)*fade*merge*((.69*core+.14*soft)*tail+(.9*core+.56*soft)*light);
    }
    return c*v.chorus;
  }
  vec3 renderScene(vec2 uv){
    Vault v=vault();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float x=p.x-v.axis;
    float y=p.y;
    float daylight=.46+.54*v.open;
    float above=dLobe((y-.884)*4.2);
    float below=dLobe((y-.142)*6.42);
    vec3 c=mix(vec3(.009,.029,.081),vec3(.019,.198,.239),above+.62*below);
    float a=x/(.23+1.-y);
    vec4 w=dTap(vec2(7.34*a,v.k+.105*v.t));
    vec4 n=dTap(vec2(29.*a+.85*w.b,v.k-.19*v.t));
    float mist=.63*w.b+.37*n.w;
    float fan=dLobe(a*1.43)*mist*mist;
    c+=mix(ice,ivory,above)*(.17*above+.093*below+fan*(.37+.39*v.focus))*daylight;
    c+=ivory*dSpot(vec2(8.*x,12.*(y-.884)))*(.031+.095*v.open);
    c*=.61+.33*v.open;
    float theta=atan(y-.881,x+.00001);
    vec4 plume=dTap(vec2(14.*cos(theta),v.k+sin(theta)*15.+v.t*.19));
    float shafts=pow(plume.g*.64+plume.b*.36,2.);
    c+=ice*shafts*above*(.061+.18*v.open);
    if(y<.52)c=cloudRange(c,p,v,.0,.0);
    if(y>.48)c=cloudRange(c,p,v,.0,1.);
    float top=.863+.014*sin(v.k);
    float foot=.122+.01*cos(v.k);
    c+=approach(p,v,top);
    float drop=(v.age-1.017)*3.57;
    float lit=smoothstep(.978,1.26,v.t*(v.full>.0?.72:.95)-.31*(1.-y));
    float throwBeam=smoothstep(-.095,.14,drop+y-top)*v.fire;
    float chosen=(.128+.091*v.full+.17*v.high)*lit*(.84+.13*sin(v.t*1.49+v.k))+.41*throwBeam;
    float nearTop=dLobe((y-top)*11.);
    float nearFoot=dLobe((y-foot)*18.);
    float beam=.014+.011*nearTop+.014*nearFoot;
    float wing=x/(.117+abs(y-top));
    vec4 streak=dTap(vec2(76.*x+3.*wing,.176*v.t+v.k));
    float silk=.58+.39*streak.w+.14*streak.b;
    c+=ivory*(.24*dLobe(x*10.)+.71*dLobe(x/beam))*silk*chosen;
    c+=(ivory+.35*ice)*chosen*dLobe(x/(.003+.003*v.high+.005*v.fire));
    float landing=smoothstep(-.065,.109,drop+foot-top);
    float impact=pulse3(drop+foot-top,.125,.63)*v.amp;
    float points=.77*nearTop+.43*nearFoot*landing;
    c+=mix(ice,ivory,.69)*impact*nearFoot*(.24*dLobe(x*11.)+.42*dLobe((y-foot)*88.));
    c+=gilt*dLobe(x*16.)*points*(.012+.58*v.focus+.22*chosen);
    c+=ivory*dLobe(x*29.)*(.01+.61*v.focus+.51*chosen)*points;
    c+=ivory*dSoft(x*12.5)*(dLobe((y-top)*445.)+.75*landing*dLobe((y-foot)*516.))*(.016+.73*v.focus+.53*v.fire);
    if(v.full>.0){
      if(y<.52)c=cloudRange(c,p,v,1.,.0);
      if(y>.48)c=cloudRange(c,p,v,1.,1.);
    }
    float col=chosen*dLobe(x*29.);
    float strike=dLobe((drop+y-top)*9.)*dLobe(x*36.)*v.fire;
    c+=ivory*.63*strike;
    c+=ice*.48*col*(.26+.74*silk);
    return c*(.68+.22*v.full+.1*v.high);
  }
`;export{f as exalted};
