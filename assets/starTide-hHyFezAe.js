import{w as a}from"./optics-Do5rthWM.js";import{t as o}from"./triadMotion-BQbb19Zr.js";import"./impulse-D0co8lya.js";const l=`  struct Tide {
    float t;float age;float pull;float flare;float echo;float turn;
    float flash;float size;float spin;float side;float key;float full;float high;
  };
  const vec3 cold=vec3(.092,.422,1.08);
  const vec3 whiteHot=vec3(1.24,.913,.667);
  const vec3 coal=vec3(1.12,.079,.037);
  vec2 rotateGas(vec2 p,float angle){
    vec2 a=vec2(cos(angle),sin(angle));
    return mat2(a.x,a.y,-a.y,a.x)*p;
  }
`,i=l+`  Tide infall(Passage s){
    Tide b;
    b.t=s.t;b.age=s.event;b.key=s.seed;
    b.full=s.full;b.high=s.high;b.side=uB==6.?.102:.0;
    float e=b.age;
    float power=s.weight;
    b.flash=power;
    b.pull=pulse3(e+.089,.67,.52)*power;
    b.flare=pulse3(e-.116,.213,.718)*power;
    b.echo=pulse3(e-.42,.36,1.06)*power;
    // Integrate the faster sweep at capture. A later orbit starts with
    // all of the previous orbit's angle, regardless of this frame's dt.
    float period=4.94+fract(3.81*uSeed);
    float orbit=max(.0,1.+floor((s.t-3.85)/period));
    float turn=smoothstep(-.59,.64,e);
    float extra=orbit<.5?turn:1.+(orbit-1.+turn)*(.187+.221*s.high);
    b.turn=.434*s.t+1.49*extra;
    b.spin=3.11*uSeed+b.turn;
    b.size=(.032+.011*s.full+.008*s.high)*(1.+.156*b.pull+.045*b.echo);
    return b;
  }`,s=`  // Stretch the same stream along the exposed edge. Curvature is largest
  // at the foot where the loose gas is first picked up. Light travels back
  // along the existing filaments, without reversing their flow.
  vec3 stream(vec2 p,Tide b,float depth){
    float y=p.y;
    float lift=smoothstep(.0,.96,y);
    float front=1.-depth;
    float bend=max(.0,1.-2.49*y);
    float path=.036+.048*depth+(.69-.51*depth)*bend*bend;
    path+=.227*smoothstep(.684,.911,y)*smoothstep(.18,.9,y)+.021*sin(5.96*y+.32*b.t+b.key+depth);
    float breadth=mix(.132-.043*depth,.039,lift)+.017*b.pull*(1.-lift);
    path+=.047*front*sin(17.4*y+2.16*b.key-.45*b.t)*(1.-lift);
    // A single parcel, drawn through the same streamlines as the diffuse
    // gas. Arrival time is concave in height so the parcel accelerates.
    float capture=0.,throat=0.;
    if(b.full<.5){
      float h=sat(y/.87);
      float arrival=-.681+h*(1.169-.348*h);
      capture=pulse3(b.age-arrival,.163,.386);
      throat=smoothstep(.634,.87,y);
      float bendIn=sat((y-.613)/.273);
      path=mix(path,.055+.356*bendIn*bendIn*bendIn,throat);
      breadth*=1.-.31*capture+.028*throat;
    }
    float x=(p.x-path)*uAspect/breadth;
    if(abs(x)>3.14||y>.954)return vec3(.0);
    float v=4.1*y+.36*x-.49*b.turn;
    vec4 mist=dTap(vec2(1.31*x+.18*b.t,v+b.key));
    float swirl=x+.44*(mist.g-.5)+.101*sin(12.*y+.67*b.t+depth*5.);
    float w=swirl+.137*sin(24.*y+2.13*mist.x+.34*b.t);
    vec4 n=dTap(vec2(w*5.47+depth*22.,v*1.4+1.21*mist.a));
    vec4 f=dTap(vec2(w*24.+.73*n.z+mist.b,v*3.9+1.62*n.g));
    vec4 grain=dTap(vec2(w*73.+f.g,v*8.31+.72*mist.r));
    float veil=dLobe(swirl*1.4);
    float ribbon=smoothstep(.27,.92,.42*n.g+.26*f.a+.21*mist.y+.11*grain.r);
    float streamers=(.21+.74*f.y+.43*grain.b)*ribbon;
    float rope=dLobe((w+.14-.29*n.y)*9.);
    float thread=dLobe((w-.46+.27*n.x)*23.);
    float glimmer=1.23*streamers+rope*(.27+.52*n.r)+.54*thread;
    float heat=smoothstep(.59,.88,y);
    float spill=pulse3(b.age-.19-.44*(1.-lift),.249,.85);
    float intensity=(.46+.34*b.full+.24*b.high);
    float edge=smoothstep(-.51,.146,w+.314*mist.r);
    float intake=pulse3(b.age+.13+.403*(1.-lift),.303,.364)*b.flash;
    float red=heat*(.25+.54*b.flare+.25*intake)+spill*(.21+.54*b.high)*b.flash*edge*edge;
    vec3 haze=mix(vec3(.018,.117,.47),vec3(.583,.044,.068),red);
    vec3 c=haze*(.168+.33*mist.r)*dLobe(x*.678);
    vec3 tint=mix(cold,coal,sat(1.12*red));
    c+=tint*glimmer*veil*(.39+.55*b.pull+.34*spill*b.high*b.flash);
    c+=mix(vec3(.43,.75,1.12),whiteHot,red)*veil*(rope+.39*thread)*streamers*(.24+.67*intake);
    c+=vec3(.14,.47,1.)*intake*veil*(.28+.49*streamers)*(.34+.93*f.y);
    float star=dDust(vec2(w*.137,y-.085*b.turn),44.,.9*b.t,.103);
    vec2 advection=vec2(swirl*.27,3.8*y-.41*b.turn);
    vec4 cloud=dTap(advection*vec2(12.,1.8)+mist.xy*.63);
    float flock=dDust(advection*vec2(1.,.268),87.,b.t,.094);
    c+=vec3(.44,.63,.94)*(.23+1.44*flock)*smoothstep(.39,.9,cloud.b)*dLobe(swirl*.84);
    float grains=dDust(vec2(x*.151,y-.043*b.turn),76.,b.t,.078);
    c+=mix(vec3(.672,.91,1.),whiteHot,red)*(star+.56*grains)*veil*(.46+1.9*ribbon);
    float rimFade=dFall(.794,.882,y);
    if(b.full<.5){
      float hot=smoothstep(.73,.965,throat);
      vec3 ion=mix(vec3(.19,.619,1.27),vec3(1.34,.267,.062),hot);
      float knot=dLobe((w-.11+.26*mist.z)*3.7);
      float filament=(.3+1.49*glimmer+.63*rope)*veil;
      c+=capture*(ion*filament+.32*knot*mix(vec3(.49,.856,1.38),whiteHot,hot));
      c+=cold*.17*capture*dLobe(swirl*.83);
      rimFade=dFall(.855,.883,y);
    }
    return c*intensity*(.65+.35*front)*rimFade*(.48+.52*smoothstep(.0,.115,y))*mix(1.,smoothstep(.13,.422,y),depth);
  }`,r=`  // Orbit coordinates are Cartesian, including where the two banks of
  // the disc meet. Advection is continuous across the angular seam.
  vec3 gas(vec2 q,float back,Tide b){
    float r=max(.01,length(q));
    if(r<.77||r>8.9)return vec3(.0);
    vec2 dir=q/r;
    float inv=1./(r+.21);
    float phase=b.spin+2.84*inv+1.79*log(r);
    vec2 a=rotateGas(dir,-phase);
    float radial=r+.69*b.turn;
    vec4 grit=dTap(a*2.73+vec2(.41,1.13)*radial+b.key);
    float lane=radial+.079*grit.w+.058*a.y;
    vec4 gas1=dTap(vec2(6.71*lane,3.62*a.x+1.02*grit.b+a.y));
    vec4 gas2=dTap(vec2(12.*lane+.76*gas1.r,7.79*a.y+1.6*grit.b));
    vec4 gas3=dTap(vec2(23.*lane+1.22*gas2.b,12.4*a.x+.89*gas1.g));
    float fibre=.31*gas1.a+.34*gas2.g+.16*gas3.r+.19*grit.g;
    float density=.154+.74*fibre*fibre+.84*smoothstep(.42,.87,fibre);
    float hot=1.-smoothstep(1.26,3.45+.45*b.flare,r+.47*grit.a+.42*a.x);
    float rim=dLobe((r-1.34)*5.4);
    float ignition=pulse3(b.age-.14-.084*(r-1.),.168,.63)*b.flash;
    float spin=.5+.5*a.x;
    float approaching=.79-.34*dir.x+.26*grit.a;
    float knot=spin*spin*spin*(.19+.85*b.high)*dLobe((r-1.71)*1.25);
    float flare=b.flare*(.45+.87*b.high+.21*b.full);
    float glow=hot*(.26+.61*flare+.14*b.echo+.122*b.pull+.17*b.full);
    vec3 c=mix(vec3(.069,.237,.687),coal,sat(hot+.21*grit.r));
    c*=.46+.29*b.full+.19*b.high+.31*b.pull;
    c+=coal*glow*(.78+.92*knot);
    c+=whiteHot*(.29*glow+.47*knot+.171*hot)*(.14+1.14*fibre*fibre);
    c+=whiteHot*(.83+1.19*flare)*rim*(.49+.74*grit.r);
    if(b.full<.5){
      // The incoming gas heats at the near rim. The specular response
      // leads the fading tail, without sending anything back down the sky.
      float ingest=pulse3(b.age-.235,.146,.348);
      float arc=dLobe((r-1.73)*.85)*smoothstep(.01,.89,-dir.x);
      c+=ingest*arc*(coal*1.18+whiteHot*(.128+.447*fibre));
    }
    float outer=dFall(2.33,5.58+1.82*b.high,r);
    float inner=smoothstep(.944,1.302,r+.044*grit.r);
    float contact=dLobe((r-1.59-.48*grit.y)*1.97);
    c+=whiteHot*contact*(.82*ignition+.32*b.flare)*(.4+.9*grit.z);
    c*=1.-.68*pulse3(b.age+.25,.52,.32)*b.flash;
    return c*density*approaching*outer*inner*(.91+.09*back);
  }`,n=`  vec3 horizon(vec3 sky,vec2 v,Tide b){
    vec2 p=v/b.size;
    float radius=max(.01,length(p));
    float x=p.x,y=p.y;
    float rad2=radius*radius;
    float opening=.148+.027*sin(.64*b.t+b.key)+.058*b.echo;
    // The distant face bends over the pole. The near face cuts the
    // shadow in front, leaving a narrow secondary image underneath.
    float bend=1.-.966/rad2;
    vec2 farSide=vec2(x,y*bend/opening);
    float shadow=smoothstep(.973,1.019,radius);
    float bank=smoothstep(-.024,.024,y);
    vec3 arc=gas(farSide,1.,b)*shadow*bank;
    vec3 nearSide=gas(vec2(x,y/opening),.0,b)*(1.-bank);
    float arcDist=(length(vec2(x, y*(1.+.074*sign(y))))-1.063);
    float glint=dLobe(arcDist*76.)+.216*dLobe(arcDist*21.);
    float doppler=clamp(.55-.39*x+.14*y,.09,1.);
    vec3 heat=vec3(.98,.198,.076)+whiteHot*(.081+1.02*b.flare);
    vec3 c=sky*shadow+arc+nearSide;
    float lensArc=abs(radius-1.-.14*dLobe(x*1.1));
    float ghost=dLobe(lensArc*13.)*(1.-bank)*doppler;
    c+=heat*ghost*(.18+.25*b.flare)*b.full;
    float aura=dSoft(2.74*(radius-1.23));
    float slope=dSoft(y*3.67)*dFall(3.,7.3,abs(x));
    float rim=glint*doppler*(.25+.74*b.full+.77*b.flare);
    c+=heat*(rim+.15*aura*doppler*shadow+.14*slope*smoothstep(.4,1.64,radius));
    vec2 spot=vec2(x+1.44,y+.121);
    float blast=b.flare*(.17+.28*b.full+.48*b.high);
    c+=heat*(.62*dSpot(spot*vec2(1.21,3.12))+.091*dSpot(spot*vec2(.43,.88)))*blast;
    c+=whiteHot*dLobe(spot.y*39.)*dLobe(spot.x*.367)*blast*.54;
    return c;
  }`,c=`  vec3 renderScene(vec2 uv){
    Passage s=readPassage();
    Tide b=infall(s);
    vec2 p=uv;
    if(uSeed>.5)p.x=1.-p.x;
    vec2 d=vec2((p.x-.50-b.side)*uAspect,p.y-.886);
    float dist=max(.001,length(d));
    float pull=b.size*b.size/max(.0001,dot(d,d));
    float twist=.136+.12*b.side+.038*sin(.36*b.t+b.key);
    if(uB==7.)twist=.032;
    if(uB==5.)twist=-.18;
    vec2 lens=d*(1.-min(.94,pull));
    vec2 plane=lens+vec2(.31,.56);
    vec4 dust=dTap(plane*4.83+b.key);
    vec4 cloud=dTap(plane*10.62+dust.xy*2.+b.key);
    float nebula=cloud.r*dust.b;
    float dark=uB==8.?1.-.84*b.pull:1.;
`,f=`    vec3 c=(vec3(.005,.007,.024)+vec3(.073,.159,.364)*nebula*nebula)*dark;
    c+=vec3(.62,.849,1.)*(dDust(plane,49.,b.t,.064)+.46*dDust(plane,91.,b.t,.053))*(.26+.5*b.full+.34*b.high);
    if(uB==4.)c*=1.-.57*b.flash*pulse3(b.age+.42,.39,.42);
    c+=stream(p,b,.0);
    if(b.high>.0)c+=stream(vec2(1.-p.x,p.y),b,1.)*.44;
`,b=`    if(dist<.51){
      vec2 q=rotateGas(d,-twist);
      vec3 field=horizon(c,q,b);
      c=mix(c,field,dFall(.396,.508,dist));
    }
    return c*(.66+.197*b.full+.133*b.high);
  }
`,d={waterOptics:a,triadMotion:o,infallState:i,incomingStream:s,orbitGas:r,lensedHorizon:n,contactPlane:c,innerGlow:f,gravitationalLensing:b};function h(t={}){const e={...d,...t};return`
  ${e.waterOptics}
  ${e.triadMotion}
${e.infallState}
${e.incomingStream}
${e.orbitGas}
${e.lensedHorizon}
${e.contactPlane}${e.innerGlow}${e.gravitationalLensing}`}const u=h();export{u as starTide};
