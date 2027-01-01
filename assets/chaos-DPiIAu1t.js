import{d as e}from"./response-CJBImqjX.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";const r=e+`
  // Two incompatible views of a single continuous stellar current.
  // A slip starts within the field. The near sky shears and the distant
  // current becomes visible through the widening fault.
  const vec3 plum=vec3(.391,.135,.827);
  const vec3 amethyst=vec3(.793,.397,1.19);
  const vec3 iris=vec3(.234,.443,1.147);
  const vec3 frost=vec3(1.104,.967,1.26);
  const vec3 ruby=vec3(1.031,.014,.339);
  vec3 deepSky(vec2 p,float s,float t,float other){
    // Each sky is rigidly transported, including its stars. Turbulence
    // changes the nebula alone, preserving the pinpoints through slip.
    vec2 g=spin2(-.44+1.35*other)*p;
    float line=g.y-.196*sin(g.x*4.64+s*.092)-.104;
    vec2 v=vec2(g.x-.006*t,line);
    vec4 gas=billow(v*vec2(5.36,7.39)+s,t*.111);
    float density=.59*gas.w+.41*gas.b;
    float bank=line+.268*(gas.r-.5)+.078*(gas.z-.5);
    float halo=dSoft(5.8*bank);
    float veil=dLobe(13.6*bank)*smoothstep(.24,.68,density);
    vec3 cloud=mix(plum,iris,sat(gas.g*.88+.36*other));
    vec3 colour=mix(vec3(.021,.011,.061),vec3(.004,.009,.036),other);
    colour+=cloud*((.037+.56*halo)*density+.249*veil);
    colour+=mix(amethyst,iris,other)*.49*veil*gas.r;
    colour+=frost*dLobe(36.*bank)*veil*.28;
    float stars=dDust(p+vec2(.0,s),17.,.38*t,.042);
    float grains=dDust(p+vec2(s,.0),44.,.49*t,.064);
    colour+=mix(iris,frost,.39+.54*gas.g)*(stars*2.23+grains*.78)*(.61+.79*halo);
    return colour;
  }

  // Angular, uneven sections connect along their full length. The coarse
  // surface has three changes of slope. Keep fine noise local to the lip.
  float scarp(float y,float seed){
    float fold=.58*abs(y-.27)-.79*abs(y-.047)+.48*abs(y+.221);
    float ridge=.128+.24*y+fold-.164;
    vec4 s=dTap(vec2(10.3*y+seed,3.9*y));
    return ridge+.035*(s.b-.5)+.023*(s.a-.5);
  }
  vec3 margin(vec3 base,float d,float load,float wear,vec3 dye,float flare,float amplitude){
    float glass=dLobe(d*119.);
    float source=edgeLight(d,.0015+.00091*wear);
    float haze=dSoft(d*28.);
    float face=exp2(-54.*max(.0,d))*smoothstep(-.007,.001,d);
    float rim=(.21+.79*wear)*load;
    base*=1.-.58*face*load;
    base+=dye*(.21*haze+.24*glass+.24*face)*load*(.61+amplitude+flare);
    base+=mix(dye,frost,.51)*rim*(.43*glass+.77*source)*(1.+flare);
    return base;
  }

  vec3 renderScene(vec2 uv){
    pixel=fwidth(uv.y);
    Cast c=readCast();
    float t=c.t*(1.34-.34*c.full);
    float s=c.s;
    float hand=fract(s*2.81)>.5?1.:-1.;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 q=vec2(hand*p.x,p.y-.526);
    float y=q.y;
    float idle=.5+.5*sin(.94*t+2.7*y);
    float tremor=c.rest*(.67*sin(.913*t)+.33*sin(1.57*t-.6));
    float reach=abs(y-.346);
    float age=t-.31-.78*reach;
    float tear=smoothstep(.01,.57,age);
    float flare=envelope(age-.35,.231,.538);
    float stretch=tear*(.36+.35*c.full+.29*c.high);
    float recoil=envelope(age-.612,.341,.781);
    float rift=stretch*(.91+.21*recoil+.104*tremor);
    float second=c.high*smoothstep(.0,.58,t-.93-.43*abs(y+.29));
    float quake=envelope(t-1.33-.43*abs(y+.29),.259,.592)*c.high;
    float twist=(.077+.025*tremor)*second;
    vec2 z=spin2(twist)*q;
    float d=z.x-scarp(z.y,s);
    float xNorm=d/uAspect;
    vec4 scale=dTap(vec2(9.31*z.y+s,.21*t));
    float lip=dTap(vec2(38.12*z.y+s,.074*t+3.58*scale.z)).g;
    float chipped=.013*(lip-.5)+.007*(dTap(vec2(118.*z.y+s,scale.w)).a-.5);
    float opening=(.125+.053*sin(10.3*y+1.22)+.067*(scale.r-.5))*uAspect*rift;
    float left=d+opening+.013*rift+chipped;
    float right=-d+opening-.013*rift-.61*chipped;
    float aa=1.27*pixel;
    float gap=smoothstep(-aa,aa,min(left,right))*tear;
    float lateral=smoothstep(-aa,aa,d+chipped);
    float signSide=2.*lateral-1.;
    // In the outer world, the two banks slide in opposite directions.
    vec2 host=spin2(-signSide*.158*rift)*q;
    host-=vec2(.62*opening,.102*rift)*signSide;
    float fracture=y+.304-.43*q.x-.159*abs(q.x+.044);
    float crossSlip=smoothstep(-aa,aa,fracture);
    vec2 delta=second*vec2(.107,.014)*(crossSlip-.5);
    host+=delta;
    vec3 sky=deepSky(host,s,t,.0);
    float strain=dSoft(14.*d);
    sky+=plum*strain*(.21*flare+.15*rift);
    if(gap>.0){
      vec2 inside=spin2(.32+.19*second)*q*1.27+vec2(.082+.022*t,-.118*rift);
      vec3 depth=deepSky(inside,s+6.,t,1.);
      float h=abs(xNorm-.026*sin(8.6*y+.5*t));
      float abyss=dLobe(6.04*h);
      depth*=.36+.58*abyss;
      depth+=iris*(.12+.53*flare)*dLobe((left-.02)*32.)*(.18+.82*scale.x);
      depth+=ruby*.23*dLobe((right-.008)*46.)*(.22+.78*lip);
      sky=mix(sky,depth,gap);
    }
    float intensity=tear*(.31+.44*c.full+.25*c.high);
    float activity=idle*.26+recoil*.41;
    sky=margin(sky,-left,intensity,.31*lip+.69*scale.w,iris,flare,activity);
    sky=margin(sky,-right,intensity,.43*lip+.57*scale.x,mix(amethyst,ruby,.33),flare,activity);
    // A second, later slip interrupts the lower sky at an oblique angle.
    // The foreground rims pass in front of that break at the intersection.
    if(c.high>.5){
      float branch=fracture-.031*(scale.b-.5);
      float edge=abs(branch+.005*(lip-.5))-.009*second;
      float shade=smoothstep(.022,.18,abs(q.x+.14));
      float force=second*(1.-gap)*shade;
      sky=mix(sky,vec3(.008,.003,.024),dFall(-aa,aa,edge)*force);
      sky=margin(sky,edge,force,.21+.67*lip,amethyst,quake,.34*idle);
    }
    sky+=frost*dSpot(vec2(d*16.,(y-.351)*21.))*envelope(t-.62,.21,.341)*.63;
    return strike(sky,p,c,plum,.16,scale.r,.14*flare);
  }
`;export{r as chaos};
