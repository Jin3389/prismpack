import{w as a}from"./optics-CUrS9JAq.js";import{t as s}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const l=`  const vec3 ivory=vec3(1.17,1.13,.994);
  const vec3 pearl=vec3(.658,.914,1.15);
  const vec3 tide=vec3(.056,.436,.69);
  const vec3 deep=vec3(.004,.066,.199);
  const vec3 pitch=vec3(.003,.004,.013);
  const float roof=.96;`,o=`  struct Breach{
    float opening;float power;float flash;
    float e;float focus;float spread;float curl;float surge;
  };
  Breach breach(Passage s){
    Breach b;
    float t=s.t,k=.91*s.seed;
    float e=s.event/s.pace;
    b.e=e;
    float first=dFall(2.45,3.71,t);
    float push=mix(.27+.23*s.high,1.,first);
    float beat=pulse3(e-.131,.36,1.17)*push;
    float flow=.5+.5*sin(t*1.73+k+.8*sin(.67*t+k));
    float tideIn=smoothstep(-.628,-.135,e);
    float rest=(.61+.128*flow+.068*s.high)*(.84+.16*s.full);
    float release=smoothstep(-.376,.066,e);
    float steady=mix(rest,.063+.128*tideIn,first*(1.-release));
    b.opening=steady+(.274+.089*s.high)*beat;
    b.flash=pulse3(e-.021,.144,.543)*push;
    b.curl=pulse3(e-.334,.513,1.57)*push;
    b.power=.082+.87*steady+.061*flow+.31*beat+b.flash*.47;
    b.surge=push*s.high;
    b.spread=.108+.048*s.full+.043*s.high;
    if(uB==7.)b.spread*=1.11;
    b.focus=.46+.16*s.full+.18*s.high+.21*b.flash;
    return b;
  }`,r=`  // Keep the gap in the ink, the shaft and the caustics on the card
  // centreline. Let the two banks curl independently around that axis.
  float rayAt(vec2 p){
    return p.x/(.98+max(.0,roof-p.y)*.49);
  }
  // Noise moves continuously. Propagation modulates the dye boundary,
  // never the absolute time of the water.
  vec3 aperture(float ray,Passage s,Breach b){
    float t=s.t,k=s.seed;
    vec4 swell=dTap(vec2(ray*16.+.19*t,k+.252*t));
    vec4 wave=dTap(vec2(ray*49.-.71*t+.59*swell.r,.267*t+.4*k));
    vec4 ripple=dTap(vec2(ray*143.+.53*wave.g+.25*t,k-.35*t));
    float x=ray+.028*(swell.x-.5)+.006*(wave.z-.5);
    float pupil=b.opening*b.spread;
    float edge=abs(x)-pupil;
    float gap=dFall(-.041,.035,edge);
    float bundle=.5*swell.g+.32*wave.r+.18*ripple.z;
    float stripes=.104+1.033*smoothstep(.305,.739,bundle)+.127*ripple.g;
    float heart=dLobe(x/(.017+.033*b.opening));
    return vec3((stripes+.38*heart)*gap,heart,edge);
  }`,i=`  // Two counter-rotating rolls stretch the edge of the rising black
  // dye into fine filaments. Their centres ride the pressure boundary.
  vec2 eddy(vec2 q,vec2 center,float spin,float radius){
    vec2 d=(q-center)/radius;
    float f=spin*exp2(-dot(d,d));
    float a=cos(f),b=sin(f);
    return center+radius*mat2(a,b,-b,a)*d;
  }`,c=`  vec3 dye(vec2 p,float ray,Passage s,Breach b){
    float t=s.t,k=s.seed;
    float side=2.*smoothstep(-.043,.043,ray)-1.;
    float v=roof-p.y;
    float lead=(uB==13.?.241:.162)*max(.0,v);
    float wrench=b.curl*(.47+.53*smoothstep(-.143+lead,.229+lead,b.e));
    float release=mix(1.,smoothstep(-.263+lead,.147+lead,b.e),dFall(1.37,2.16,s.t));
    float rim=b.opening*b.spread*(.41+.59*release);
    float l=.63*sin(v*15.7+t*.86+k)+.37*sin(v*38.-t*1.1+.63*k);
    rim*=.85+.16*l+.13*side*sin(k+.78*t+v*12.);
    // The closer tendrils slide at a different speed from the front.
    vec2 q=vec2(ray,v);
    vec4 g=dTap(q*vec2(8.7,11.2)+vec2(.082*t,k+.161*t));
    vec4 h=dTap(q*vec2(19.,17.5)+.89*g.zw+vec2(-.12*t,.213*t));
    q+=.047*(g.wy-.5)+.018*(h.xz-.5);
    // The opening accelerates first. The heavy eddies follow more
    // slowly, keeping the fine tendrils readable at 30 frames per second.
    float fill=mix(1.,smoothstep(-.433+lead,.311+lead,b.e),dFall(1.37,2.16,s.t));
    float edge=.018+b.spread*(.142+.448*fill+.21*wrench+.062*b.opening);
    float torque=1.63+.97*wrench+.16*l;
    vec2 r=q;
    if(v<.38){
      vec2 bank=vec2(edge+.012*sin(t+k),.091+.019*sin(t*.72+k)+.051*wrench);
      r=eddy(r,bank,torque,.069);
      r=eddy(r,vec2(-edge,.042+.018*cos(t*.93+k)+.028*wrench),-torque,.045);
      if(s.high>.0)r=eddy(r,bank+vec2(-.061,.03),-1.43,.031);
    }
    if(v>.44){
      vec2 lower=vec2(-edge+.018,.844+.024*sin(t*.91+k)-.05*wrench);
      r=eddy(r,lower,-torque,.091);
      r=eddy(r,vec2(edge-.043,.798+.035*sin(t*.78-k)+.093*wrench),.81*torque,.069);
      if(s.high>.0)r=eddy(r,lower+vec2(.074,-.023),1.27,.044);
    }
    vec2 uv=r*vec2(12.4,10.8)+vec2(.084*t,k+.152*t);
    vec4 a=dTap(uv);
    vec4 d=dTap(uv*2.04+1.29*a.wy+vec2(-.197*t,.068*t));
    vec4 m=dTap(uv*4.79+2.05*d.xz+.51*a.xy-vec2(.071*t,.213*t));
    vec4 n=dTap(uv*11.8+2.01*m.zy+2.17*d.yz+vec2(.21*t,.04*t));
    float swirl=(a.z-.5)*.72+(d.x-.5)*.41+(m.y-.5)*.219+(n.g-.5)*.104;
    float dist=abs(r.x)-rim+.148*swirl+.013*(h.g-.5);
    float skin=.034*(m.x-.48)+.011*(n.x-.54);
    float strand=dLobe((dist+skin)*81.);
    float veil=abs(ray)-rim+.061*(a.w-.48)+.04*(d.x-.5);
    float density=smoothstep(-.049,.032,dist);
    float bank=smoothstep(-.019,.009,dist+.011*(d.y-.32));
    float tendril=dLobe((dist+.013)*86.)*(.45+.55*n.z);
    float swirlEdge=dLobe((m.w-.44+.21*d.y)*9.8);
    float cover=mix(density,bank,.31)+.119*tendril+.14*strand;
    float silverEdge=dLobe((dist+.008)*36.)*(.093+.34*d.g+.34*swirlEdge);
    silverEdge+=dLobe((dist-.025+skin)*59.)*(.22+.54*swirlEdge)+.27*strand;
    silverEdge+=.21*swirlEdge*dLobe((dist-.043)*15.)*n.g;
    float cloud=(.48+.52*m.g)*(.28+.42*a.z+.3*d.x);
    return vec3(sat(cover),silverEdge,sat(cloud+.31*smoothstep(-.03,.027,veil)));
  }`,d=`  // The envelope of the folds in a refracting sheet. Both the ceiling
  // sheen and the compressed projection on the bed use this light field.
  vec3 caustic(vec2 uv,float t){
    vec4 a=dTap(uv+vec2(.22*t,.18*t));
    vec4 w=dTap(uv*1.72+vec2(-t*.18,t*.37)+.89*a.xw);
    vec4 m=dTap(uv*3.09+vec2(.253*t,-.236*t)+1.39*a.wy+.33*w.zx);
    vec2 q=uv+vec2(.86*a.y+.44*w.g,.87*a.z+.39*w.z)+.097*m.zw;
    vec2 v=vec2(q.x+.36*sin(2.16*q.y+.56*t),
                q.y-.38*sin(2.34*q.x-.46*t));
    vec2 f=sin(4.13*v+.47*w.yz+.28*m.xw);
    float d=min(abs(f.x),abs(f.y));
    float thin=dSoft(d*12.);
    float wide=dSoft(d*3.51);
    float junction=dSoft(length(f)*3.28);
    return vec3((thin+.46*wide)*(.32+.91*m.z),junction,.35*a.r+.39*w.r+.26*m.y);
  }`,n=`  vec3 ceiling(vec2 p,vec3 pupil,Passage s,Breach b,float ray){
    float y=roof-p.y;
    float x=p.x;
    vec2 uv=vec2(x*9.4+s.seed,(y+.018*x)*44.7);
    vec3 c=caustic(uv,s.t*.94);
    float f=y-.016*(c.z-.483)+.013*x;
    float sun=dSpot(vec2(ray*14.,f*28.));
    float high=dLobe(f*16.);
    vec4 fine=dTap(uv*vec2(6.21,3.18)+vec2(.19*s.t,c.z));
    float glint=dLobe((fine.x*.28+c.z*.72-.55)*14.);
    vec3 world=pearl*(.047+.134*c.z)*high;
    world+=ivory*(.064+.91*c.x+1.81*c.y)*dLobe(f*32.);
    world+=ivory*sun*(.78+1.86*b.flash)*(.52+glint);
    world+=tide*high*(.13+.47*c.x);
    float seam=dSoft(f*196.)*(.29+.71*glint);
    world+=ivory*seam*(.51+.68*sun);
    return world*(pupil.x*.58+.42*sun)*b.power*b.focus;
  }`,f=`  vec3 bed(vec2 p,vec3 pupil,Passage s,Breach b,float ray){
    float x=p.x,y=p.y;
    float d=max(.0,.22-y);
    vec2 uv=vec2(x,d*1.49)/(.413+3.4*d);
    vec3 f=caustic(uv*7.22+s.seed,.84*s.t);
    vec4 sand=dTap(uv*43.+s.seed);
    float footprint=dLobe((y-.104)*8.)*(.21+.79*smoothstep(.0,.113,y));
    float spec=dLobe((ray-.039*(f.z-.5))*16.);
    float beam=(.29+.61*pupil.x+.46*spec)*footprint;
    float light=beam*(.33+.86*f.z+.18*sand.z)*b.power;
    vec3 c=deep*(.18+.61*light)+tide*(.04+.3*f.z)*light;
    c+=mix(tide,pearl,.33+.43*spec)*(f.x*.52+f.y*.87)*light;
    c+=ivory*spec*(.082+.67*f.x+1.29*f.y)*light*(.26+.76*b.flash);
    if(s.high>.0){
      // Sweep the first concentrated band outward from the white shaft.
      // The light is seen only along folds that are already in the water.
      float wave=b.e-.109-abs(ray)*1.91-.31*d;
      float run=pulse3(wave,.124,.321)*b.surge;
      float trace=f.x*.59+f.y+.075;
      c+=pearl*trace*run*(.36+.64*pupil.x);
      c+=ivory*run*f.y*spec*.48;
    }
    return c*footprint*b.focus;
  }`,p=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    Breach b=breach(s);
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    if(uSeed>.5)p.x=-p.x;
    float x=p.x,y=p.y,t=s.t;
    float ray=rayAt(p);
    vec3 lens=aperture(ray,s,b);
    float depth=sat(roof-y);
    float clearWater=.17+.83*dFall(.11,.81,depth);
    float light=b.power*(.61+.39*clearWater)*b.focus;
    float stripe=lens.x;
    float causticRay=dLobe((ray+.024*sin(.92*t+s.seed)+.012)*49.);
    stripe*=.92+.28*causticRay;
    vec3 wall=dye(p,ray,s,b);
    float shadow=dFall(.0,.078,lens.z);
`,v=`    vec3 c=deep*(.11+.51*b.opening);
    c+=tide*(.13+.39*stripe)*light;
    c+=pearl*(.043+.16*lens.y)*light*stripe;
    float shaft=dLobe(ray*17.)*stripe;
    c+=ivory*stripe*stripe*clearWater*light*(.13+.28*b.flash);
    c+=ivory*shaft*light*(.09+.41*b.flash)*(.39+.61*clearWater);
    if(y>.677)c+=ceiling(p,lens,s,b,ray);
    if(y<.272)c+=bed(p,lens,s,b,ray)*dFall(.166,.26,y);
    vec3 dark=pitch+vec3(.043,.054,.11)*wall.z*wall.z;
    dark+=vec3(.042,.205,.362)*wall.y*shadow*light;
    c=mix(c,dark,wall.x);
    c+=pearl*(.39+.61*shadow)*wall.y*(.21+.26*b.flash)*(.20+light);
    float gleam=dLobe((wall.y-.57)*8.7)*wall.x*shadow;
    c+=ivory*gleam*wall.z*light*(.14+.22*b.flash);
`,h=`    if(s.full>.0){
      vec2 dust=vec2(x+.009*sin(y*21.+t),y+.025*t);
      c+=pearl*dDust(dust,52.,t,.074)*stripe*(1.-wall.x)*b.focus;
    }
    if(s.high>.0){
      // Keep a translucent penumbra on the moving front of the ink.
      float roll=dLobe((wall.x-.64)*4.8)*wall.y*shadow;
      c+=pearl*roll*(.074+.26*stripe)*(.56+.32*b.curl);
    }
    return c*(.63+.24*s.full+.13*s.high);
  }
`,u={waterOptics:a,triadMotion:s,waterTints:l,openingState:o,lightAperture:r,twistingEddy:i,pigmentRoll:c,focusFolds:d,illuminatedRoof:n,projectedBed:f,contactPlane:p,inkTransport:v,depthResponse:h};function y(t={}){const e={...u,...t};return`
  ${e.waterOptics}
  ${e.triadMotion}
${e.waterTints}
${e.openingState}
${e.lightAperture}
${e.twistingEddy}
${e.pigmentRoll}
${e.focusFolds}
${e.illuminatedRoof}
${e.projectedBed}
${e.contactPlane}${e.inkTransport}${e.depthResponse}`}const m=y();export{m as silverTide};
