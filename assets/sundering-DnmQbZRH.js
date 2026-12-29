import{p as o}from"./clock-DEk_NfTe.js";import"./particles-DPyuo4lO.js";import"./optics-Do5rthWM.js";import"./ink-CA2BgJmN.js";const l=`
  ${o}
`,s=`  const vec3 flare=vec3(1.26,.74,.342);
  const vec3 hot=vec3(1.3,1.096,.917);
  const vec3 plum=vec3(.341,.072,.527);
  const vec3 rose=vec3(.813,.106,.217);
  const vec3 frost=vec3(.153,.467,1.07);
  const vec3 viridian=vec3(.233,.768,.652);
`,r=`  struct Nova{
    float t;float radius;float pull;float pop;float flash;float growth;
  };
  Nova pressure(Spell s){
    Nova b;
    b.t=s.t;
    b.pull=uB==9.?beat(s,.764,.57,.141):.0;
    b.pop=beat(s,.963,.21,.992);
    b.flash=beat(s,.871,.066,.298);
    b.growth=.932+.056*sin(2.04*b.t)+.039*sin(3.43*b.t+uSeed);
    float size=.043+.017*s.full+.0095*s.high;
    b.radius=size*max(.15,b.growth-.622*b.pull-.381*b.pop+.17*b.flash);
    return b;
  }
`,i=`  vec3 plasma(vec2 dir,float t){
    float a=dir.x*dir.x-dir.y*dir.y;
    float b=2.*dir.x*dir.y;
    float x=a*dir.x-b*dir.y,y=b*dir.x+a*dir.y;
    float zone=sin(t*.51)*x+cos(t*.51)*y;
    vec3 cool=mix(frost,viridian,smoothstep(-.37,.83,dir.x));
    vec3 warm=mix(rose,flare,smoothstep(-.37,.61,dir.y));
    return mix(cool,warm,smoothstep(-.51,.38,zone));
  }
`,c=`  // Foreshortening through a curved skin. Cool caustics gather on the
  // far side, with a white-hot rupture under the nearest thin spots.
  vec3 vessel(vec2 p,vec2 dir,float r,Spell s,Nova b){
    float t=b.t,ratio=r/b.radius;
    float nz=sqrt(max(.0,1.-ratio*ratio));
    vec2 q=p/max(.007,b.radius);
    vec2 uv=q+vec2(.26,-.48)*nz;
    float angle=.47*t+.61*nz+.038*sin(6.17*nz-.711*t);
    uv=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*uv;
    vec4 a=dTap(uv*2.17+vec2(.348*t,-.62*t));
    vec4 n=dTap(uv*5.7+1.48*a.xy+vec2(.221*t,-1.19*t));
    vec4 f=dTap(uv*14.+n.zw*1.35+vec2(.0,-1.61*t));
    float gas=.56*a.y+.29*n.z+.15*f.x;
    float seam=ratio-1.+(.069+.243*b.pop)*(gas-.5);
    seam+=.052*(n.r-.5);
    float rim=dLobe(37.*seam);
    float haze=dLobe(5.7*seam);
    float corona=dLobe(seam*2.32);
    vec2 chord=dir+.39*(a.zw-.5)+.18*(n.xy-.5);
    vec3 fire=plasma(chord*inversesqrt(max(.0001,dot(chord,chord))),t);
    vec3 skin=mix(fire,hot,.08+.28*f.z);
    vec3 col=fire*(.221*corona+.58*haze+.213*rim)*(.31+gas);
    vec3 heart=mix(plum,rose,a.r)*(.19+.35*n.r);
    float ridge=gas+.092*seam+.036*f.y;
    float fault=dLobe((ridge-.673)*36.);
    float inner=dFall(-.19,.0,seam);
    float speck=dLobe((f.y-.71)*9.)*smoothstep(.38,.91,n.r);
    col+=inner*(heart+skin*(.061+.59*fault+.42*speck)*(.36+.67*gas));
    // Refraction off the furthest part of the shell resolves as short arcs.
    float line=dLobe((seam+.146-.16*(a.b-.5))*38.);
    col+=fire*line*(.12+1.53*n.z*n.z);
    col+=mix(skin,hot,.67)*rim*(.17+1.26*gas*n.y+.71*b.pull);
    col+=skin*haze*smoothstep(.438,.781,gas)*.64;
    float refr=dSpot((uv-vec2(-.52,.47))*vec2(5.19,9.6));
    col+=hot*refr*(.34+.9*a.g);
    float plasmaCore=dLobe(ratio*1.92);
    float filaments=dLobe((gas+.11*f.g-.527)*19.);
    float flame=.67*f.r+.34*n.g;
    col+=mix(fire,hot,.34)*haze*filaments*(.37+flame);
    col+=mix(fire,hot,.47)*inner*filaments*flame*flame*.69;
    float seed=(.49+.67*b.pull+.69*b.pop)*plasmaCore;
    col+=flare*seed*(.33+.85*gas);
    col+=hot*seed*(.33+dLobe(ratio*4.43));
    return col*(1.-.67*b.pop)*dFall(1.65,2.6,ratio);
  }
`,f=`  // Refracted paths tighten as the star draws in dust. A broken front
  // runs out through the cloud; hot material trails its leading edge.
  vec3 ejecta(vec2 p,vec2 dir,float r,Spell s,Nova b){
    float t=b.t;
    vec4 gust=dTap(dir*2.07+.126*t);
    vec4 grain=dTap(dir*13.1+.68*gust.zw);
    float bias=.107*(gust.x-.5)+.063*(grain.g-.5);
    float time=.838+.881*r+.163*r*r;
    float arrival=time+(bias-.034)*r;
    float wave=beat(s,arrival,.061,.219);
    float roll=beat(s,arrival+.111,.167,.482);
    float tail=beat(s,arrival+.27,.33,1.10);
    float range=mix(dFall(.19,.441,r),1.,s.full);
    float outflow=range*(.51+.49*s.full);
    // Displace each layer only as the pressure front passes through it.
    // Distant dust hardly moves. The lighter, nearer specks ride the gas.
    float release=smoothstep(arrival-.086,arrival+.691,t);
    float flow=.148*release;
    float contraction=.047*b.pull*dFall(.012,.297,r);
    vec2 uv=p*(1.+contraction*4.-(flow+.023*roll*outflow)/(r+.261));
    uv+=vec2(.008*t,-.011*t);
    vec4 fold=inkCloud(uv*vec2(7.,9.)+.35*dir+.43);
    uv+=.046*(fold.xz-.5);
    vec2 shear=mat2(.82,.57,-.57,.82)*uv;
    vec4 cloud=inkCloud(shear*vec2(12.5,14.97)+dir*.091+vec2(1.8,.8));
    vec4 ash=dTap(uv*vec2(49.,58.)+2.56*cloud.xz);
    vec4 f=dTap(shear*104.+2.14*ash.gb+cloud.xw*2.51);
    vec4 silk=dTap(shear*259.+1.68*f.xy+1.47*ash.xy);
    float gas=.496*cloud.x+.296*ash.z+.142*f.r+.066*silk.r;
    float veil=.26+.74*fold.b;
    float hem=dLobe((gas-.514)*18.3)*(.3+.93*silk.b+.36*f.r);
    float curl=veil*(.18+.89*smoothstep(.43,.738,gas)+.34*hem);
    float density=smoothstep(.268,.784,gas);
    vec3 nebula=mix(vec3(.055,.086,.237),vec3(.231,.047,.088),smoothstep(-.51,.415,dir.x+.37*cloud.y));
    vec3 c=nebula*(.146+.584*density*density)*(.31+.69*s.full);
    // The diagonal cuts have variable lengths and widths. No polar seam.
    vec4 fil=dTap(dir*52.+vec2(.12*t)+.64*grain.gb+.81*(cloud.rg-.5));
    float spine=smoothstep(.348,.904,.29*grain.g+.21*gust.z+.5*fil.x);
    float jet=spine*spine*(.24+.46*cloud.z+.22*f.g)*.56;
    vec3 dye=plasma(dir,t*.36);
    float cavity=1.-.87*roll*outflow;
    c*=cavity;
    vec3 gasLight=mix(rose,flare,.53*cloud.w+.43*ash.b);
    vec3 plume=mix(gasLight,dye,smoothstep(.34,.84,.59*grain.r+.41*cloud.g));
    plume=mix(plume,vec3(.481,.37,.698),.18+.36*fold.y);
    float hotArc=curl*(.37+.75*fold.z);
    float fractured=beat(s,arrival+.062+.123*(gas-.52),.056,.156);
    c+=outflow*plume*(wave*(.054+.39*jet)+hotArc*(1.07*fractured+.46*tail));
    c+=outflow*hot*hotArc*wave*(.31+.78*spine)*hem;
    c+=outflow*(dye+.36*hot)*jet*(.27*tail+.38*wave+.25*roll)*curl;
    // A darker turbulent stratum remains suspended after the explosion.
    float band=p.y+.741+.38*p.x+.153*(fold.z-.5);
    float residue=dLobe(band*6.6)*s.full*smoothstep(arrival-.019,arrival+.498,t);
    float lift=.63+.29*sin(1.61*t+6.41*p.x+2.2*gust.w);
    vec3 dustColor=mix(vec3(.079,.251,.741),vec3(1.16,.488,.166),smoothstep(.28,.76,fold.r+.11*cloud.b));
    float dustWall=dLobe((band+.041)*18.);
    c+=residue*dustWall*dustColor*(.23+.68*hotArc)*(.43+lift*.47);
    c+=residue*dustColor*(.21+.36*lift+.147*s.high)*hotArc*lift;
    float cinder=hem*hem*hem;
    float ember=smoothstep(.48,.82,ash.y*.61+f.z*.39);
    c+=residue*hot*cinder*(.044+.23*ember*lift);
    // The incandescent skin curls out of the less dense interior.
    float splash=beat(s,arrival+.048+.079*(fold.x-.5),.039,.071);
    c+=outflow*mix(hot,dye,.39)*splash*curl*(.37+.71*hem);
    // Roll is a light pulse. Multiplying positions by it made the entire
    // dust field spring back after every pulse. Integrate the first impulse
    // around a stable arrival time; only illumination follows the rough front.
    float travel=smoothstep(time-.114,time+.723,t);
    vec2 particles=p*(1.-.158*travel)+.004*vec2(-t,.7*t);
    float spume=motes(particles*26.,1.+1.3*roll,.673,t*1.51);
    c+=outflow*hot*(.21+tail+.49*wave)*spume;
    if(s.high>.5){
      float second=beat(s,arrival+.31,.207,.55);
      // The shock ablates the cold bank. Blue knots left in its shadow
      // stay luminous and flicker as the dust crosses them.
      float ridge=band+.037+.063*(gas-.5)+.018*(silk.z-.5);
      float blast=second+.63*residue;
      float ion=dLobe(ridge*33.)*(.29+hem+.74*ash.x);
      vec3 afterglow=mix(viridian,frost,fold.g);
      c+=afterglow*ion*blast*(.4+lift);
      c+=mix(rose,hot,density)*blast*dLobe((ridge-.038)*23.)*(.31+.52*lift)*curl;
      float flareDust=motes(particles*15.7+.21,1.36,.598,t*2.);
      c+=mix(viridian,hot,ash.g)*flareDust*(.52+second*1.22+residue);
      float swept=dLobe((gas-.559)*18.)*(.17+.83*ash.g);
      c+=plume*second*(.38+1.021*jet)*swept;
      c+=dye*residue*spine*spine*.294;
    }
    // Recessed specks and the faster foreground ejecta travel at
    // different depths. Curvature of the front changes their speed.
    float sparks=dDust(particles,61.,t,.063)+.621*dDust(p*(.86-.019*travel)+.33,127.,t*.78,.089);
    c+=mix(vec3(.76,.771,1.),hot,cloud.r)*sparks*(.41+s.full*.43+2.39*wave*outflow);
    float fire=dLobe(r*5.);
    c+=plume*fire*(.056+.49*b.pull)*density;
    return c;
  }
`,d=`  // A rolling prominence rises off the magnetic surface. The light
  // breaks up as it leaves the sphere, re-heating the dust in two lobes.
  vec3 prominence(vec2 p,Nova b,Spell s,float side){
    float t=s.t;
    vec2 z=vec2(p.x*side,p.y*side);
    float jet=beat(s,1.084,.227,1.18);
    float high=.52+.19*sin(2.07*t+side)+.61*jet;
    float d=z.x;
    float arc=(d-.093+.008*side)*13.4;
    float height=.036+.031*high-.052*arc*arc+.012*sin(23.*d+1.64*t+side);
    float v=z.y-height;
    vec2 trail=vec2(d*27.-1.87*t,v*39.);
    vec4 n=dTap(trail+side);
    vec4 f=dTap(2.68*trail+1.94*n.xy);
    vec4 m=dTap(trail*7.3+f.wz+n.xy);
    float braid=v+.034*(n.y-.5)+.016*(f.r-.5)+.006*(m.w-.5);
    float fire=dLobe(braid*103.)*(.33+.88*m.x*f.g);
    float veil=dLobe(braid*38.);
    float mask=smoothstep(.024,.074,d)*dFall(.123,.186,d);
    vec3 tint=mix(frost,flare,smoothstep(-.071,.071,p.x));
    float lift=smoothstep(.008,.051,b.radius);
    return mix(tint,hot,.28*fire)*mask*high*(fire+.43*veil*n.g)*lift;
  }
`,n=`  vec3 renderScene(vec2 uv){
    Spell s=readSpell(5.68);
    Nova b=pressure(s);
    float t=b.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y-.885);
    float r=length(p);
    vec2 dir=p/max(.0001,r);
    vec3 c=vec3(.008,.006,.017);
    if(abs(uv.x-.5)<.249&&uv.y>.39&&uv.y<.67)return c;
    float reveal=1.-dFall(.252,.375,abs(uv.x-.5))*smoothstep(.31,.384,uv.y)*dFall(.676,.737,uv.y);
    c+=ejecta(p,dir,r,s,b)*reveal;
    if(r<.279){
      vec3 membrane=vessel(p,dir,r,s,b);
      float core=dLobe(r*10.);
      c*=1.-.81*dFall(.72,.998,r/b.radius);
      c+=membrane;
      if(s.high>.5){
        float wing=(.987+2.18*b.pop)*dLobe(r*6.64);
        c+=wing*(prominence(p,b,s,1.)+prominence(p,b,s,-1.));
      }
      float halo=dLobe(r*6.43)*(.13+.27*s.full+.39*b.pull);
      c+=mix(plum,flare,.276)*halo*.78*dFall(.19,.277,r);
      float light=(b.flash+.263*b.pop+.213*b.pull)*(.532+.319*s.full+.149*s.high);
      c+=flare*light*(.35+.86*core)*dLobe(r*8.73);
      c+=hot*(.46+2.8*light)*dLobe(r*64.);
      vec2 axis=vec2(p.x,p.y+.083*p.x);
      c+=hot*.67*dLobe(axis.y*251.)*dLobe(axis.x*8.)*(.23+light);
    }
    return c;
  }
`,t={medium:l,radiance:s,compression:r,plasma:i,pressureSkin:c,shockDust:f,prominence:d,composeRupture:n};function h(a={}){return Object.keys(t).map(e=>a[e]??t[e]).join("")}const b=h();export{b as sundering};
