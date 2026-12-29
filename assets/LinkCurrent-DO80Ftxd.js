var d=Object.defineProperty;var u=(t,e,a)=>e in t?d(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var r=(t,e,a)=>u(t,typeof e!="symbol"?e+"":e,a);import{aM as p}from"./three-BGhJ2h_g.js";import{m as v,a as m}from"./stage-DZKCGp9i.js";import{w as g}from"./optics-CUrS9JAq.js";import{l as b,w as x}from"./particles-DPyuo4lO.js";const y=`
${g}
${b}
${x}
uniform vec4 uCircuit;
uniform vec3 uSpark;
uniform float uPorts[8];
const vec3 sapphire=vec3(.041,.263,.94);
const vec3 ice=vec3(.21,.83,1.14);
const vec3 metal=vec3(.65,.83,1.04);
const vec3 glint=vec3(.89,.974,1.);
const vec3 ruby=vec3(1.25,.036,.023);
const vec3 ember=vec3(1.32,.28,.061);
const vec3 hot=vec3(1.32,.86,.52);

float arcDist(float s){return abs(fract(.125*s+.5)*8.-4.);}
float farEdge(float s,float scale){return dLobe(arcDist(s)*scale);}
float beam(float d,float k){
  float w=k*fwidth(d);
  float aa=inversesqrt(1.+.22*w*w);
  return aa*dLobe(k*d*aa);
}
vec3 vapour(vec2 p){
  vec3 a=dTap(p).xyz-.5;
  vec3 b=dTap(p*2.11+.76*a.xy).xyz-.5;
  return a+.47*b+.215*(dTap(4.57*p+.83*b.zx).xyz-.5);
}
// Polynomial angular map. All lookups along the path are periodic, even
// across twelve o'clock. No polar texture seam or hard radial sectors.
float station(vec2 q){
  vec2 u=abs(q);
  float f=min(u.x,u.y)/max(.001,max(u.x,u.y));
  float a=f*(1.261-.261*f*f);
  if(u.x>u.y)a=2.-a;
  if(q.y<0.)a=4.-a;
  return q.x<0.?8.-a:a;
}
vec3 contact(float x,float y,float charge,float strike,float flow,
             float large,float tier3,float tier4,float phase,vec3 haze){
  // A hot inclusion inside a polished bevel. The crest lifts through the
  // surface at latch. Its refracted halo travels with the outgoing plume.
  float lift=.003*flow+.004*strike+.002*sin(phase+.8)*tier3;
  vec2 p=vec2(x,y-lift)/large;
  float s=sqrt(x*x+.000009)/large;
  float a=p.y+.83*s-.033;
  float b=p.y+.24*s+.015;
  float edge=max(a,-b);
  float inner=1.-smoothstep(-.0013,.0013,edge);
  float wing=dLobe(a*93.);
  float back=dLobe(b*223.);
  float strut=a+.009+.023*s+.002*haze.x;
  float crown=dLobe(strut*376.);
  float side=smoothstep(-.0018,.0018,p.x);
  float focus=dLobe((p.x+.024*p.y)*207.);
  float facet=.55+.35*sin(92.*p.y+.45*phase)+.27*haze.y;
  vec3 plane=mix(vec3(.13,.004,.02),ruby,facet*(.19+.62*side));
  plane+=ruby*(.46*wing+.29*back)+ember*(.77*crown+.45*focus);
  float spark=dLobe(233.*(p.y-.026+.64*s));
  float bevel=dLobe(edge*559.);
  float lens=dLobe((edge-.006)*351.);
  vec3 c=plane*inner+hot*spark*inner*.47+glint*bevel*(.19+.36*facet);
  c+=metal*lens*(.26+.54*side)*(.66+.37*haze.z);
  float valley=smoothstep(-.001,.001,s*.52+p.y+.002);
  float bright=dLobe((p.y+.52*s+.002)*385.);
  float depth=1.-.64*(1.-side)*valley-.35*side*(1.-valley);
  c*=mix(1.,depth,inner);
  c+=hot*focus*inner*(.25+.31*valley);
  c+=ember*bright*inner*(.49+.33*haze.x);
  c+=hot*crown*(.37+.41*facet)*inner;
  c+=ruby*(.146*dSpot(p*vec2(14.,24.))+.073*dLobe(edge*53.));
  float ignite=.105+.6*flow+(.57+.49*tier4)*strike;
  float pierce=p.y-.033;
  vec2 ray=vec2(p.x,pierce);
  vec3 fracture=vapour(vec2(p.x*124.,p.y*13.-phase*1.25)+.69*haze.xy);
  float tail=smoothstep(-.027,.021,pierce)*dFall(.038,.19+.14*tier4,pierce);
  float spread=.002+.16*max(0.,pierce);
  float tilt=p.x+.037*pierce*haze.y;
  float jet=tilt/spread;
  float streak=dLobe(jet*1.61)+.38*dLobe((jet+.52*fracture.x)*.78);
  float crest=dLobe((abs(jet)-1.55+.63*fracture.x)*6.);
  float sheath=dLobe(jet*.49)*(.46+.75*fracture.y);
  vec3 exhaust=tail*(ember*streak*.54+hot*crest*.57+ruby*sheath);
  float outer=dLobe((s-.24*pierce+.033*pierce*haze.x)*336.);
  exhaust+=mix(ember,hot,.53)*tail*outer*(.74+.82*fracture.z);
  exhaust+=hot*dSpot(ray*vec2(341.,8.5))*.63;
  exhaust+=ruby*dSpot(ray*vec2(39.,9.))*.29;
  exhaust+=hot*(dSpot(ray*vec2(6.99,433.))*.34+dSpot(ray*vec2(79.,70.))*.85);
  float heat=smoothstep(-.022,.008,pierce);
  c+=exhaust*ignite*(.37+.63*heat);
  c+=hot*dSpot(ray*vec2(202.,4.31))*heat*(.5+1.9*strike);
  c+=glint*(.47+.69*ignite)*dSpot(ray*vec2(201.,174.));
  c+=hot*dSpot(ray*vec2(211.,26.))*.24;
  return c*charge*dFall(.113,.18,abs(x))*dFall(.16,.41,abs(y));
}

float veilEdge(float d,float travel,vec3 n,float t){
  float r=d-.049-.03*travel-.021*n.z;
  float fold=r+.011*sin(21.*r+t+2.*n.y);
  float lip=beam(fold,313.)+.41*beam(fold-.005+.004*n.y,385.);
  float haze=dLobe(35.*r)*(.19+.12*n.x);
  return (lip+haze)*(.45+.32*travel+.46*n.y);
}
vec3 renderScene(vec2 uv){
  float t=uAge;
  float full=step(2.5,uTier);
  float high=step(3.5,uTier);
  float front=uCircuit.x,hit=uCircuit.y,stream=uCircuit.z,age=uCircuit.w;
  vec2 p=vec2(uv.x-.5,(uv.y-.523)/uAspect);
  // Printed left/right arrows lie on the art midline. Match the two
  // neutral camera distances in AtelierStage, feathering out before the
  // corners so the upper and lower contacts keep the same framing.
  float lift=uAspect<.56?.0365:.055;
  p.y-=(lift/uAspect)*dFall(.10,.238,abs(uv.y-.523-lift));
  vec2 ext=vec2(.444,.36/uAspect);
  vec2 q=p/ext;
  vec2 q2=q*q;
  float mag=sqrt(sqrt(max(.000001,dot(q2,q2))));
  vec2 path=q/max(.001,mag);
  vec2 n=path*path*path/ext;
  float dist=(mag-1.)/max(1.,length(n));
  float s=station(q);
  float snap=floor(s+.5);
  float offset=s-snap;
  float index=mod(snap,8.);
  float port=uPorts[int(index)];
  float turn=uA+stream;
  float clock=.66*t+.56*smoothstep(-1.05,.27,age);
  float target=arcDist(s-uA);
  float arrival=front-target;
  float contactTime=front-arcDist(index-uA);
  float ready=smoothstep(-.22,.026,arrival);
  float wake=smoothstep(-.23,.0,contactTime);
  float excite=smoothstep(-1.29,-.77,age);
  float follow=smoothstep(.14,.95,age);
  float twin=farEdge(s-turn,2.44)+.65*farEdge(s+turn*.78+1.32,2.81);
  float pulse=follow*(.5+.5*high)*twin;
  float heat=follow*(farEdge(index-turn,2.1)+.61*farEdge(index+turn*.78+1.32,2.67));
  float tip=dLobe(arrival*6.4)*dFall(-.021,.18,age);
  float flash=dLobe(contactTime*5.3)*dFall(-.021,.24,age);
  float ground=.12+.31*full+.2*high;
  float within=1.-smoothstep(.1,.29,dist);
  float density=smoothstep(-.43,-.06,dist)*within;
  vec2 drift=vec2(t*.097,-.061*t);
  vec3 cloud=vapour(p*6.21+drift+path*.84);
  vec3 c=vec3(.004,.009,.026)+mix(sapphire,uSpark,.28)*(.035+.088*density)*(.65+.85*cloud.x);
  c+=metal*sunPollen(p*30.-drift,t)*(.24+.36*full)*density;
  // Most of the interior is masked by the print. Tails are already dark
  // before the early out, including while the foil is tilted.
  vec3 base=c;
  if(dist<-.41)return base;
  float open=smoothstep(-1.23,-.24,age);
  float engage=excite*(.12+ready*.88);
  float recoil=hit*(.006+.012*high);
  float driftY=.004*sin(path.x*3.6+path.y*4.2+clock)*full;
  float vertical=smoothstep(.2,.82,abs(path.y));
  float d=dist+(.034*vertical+.012)*(1.-open)-driftY-recoil*(.22+.78*vertical)+.004*cloud.z;
  vec2 track=path*7.51+vec2(.58*clock,-.35*clock);
  vec3 m=vapour(track+vec2(d*9.5,d*12.));
  float phi=.78539816*(s-.57*stream);
  float travel=sin(phi*3.+.82*sin(phi*2.));
  vec3 micro=vapour(track*3.8+vec2(11.*d+clock,22.*d)+m.zy);
  float w=d+.003*m.z+.0014*m.x+.0011*micro.y;
  float angle=.5+.5*travel;
  float braid=w+.021*travel+.009*m.r;
  float left=w-.026-.013*m.y;
  float lower=w+.051+.026*travel+.012*m.z;
  float fillet=w-.0055-.004*m.x;
  float smoothEdge=beam(w,292.)+.46*beam(fillet,399.);
  float caustic=beam(braid,268.)+.51*beam(braid-.004-.006*m.z,391.);
  float foot=beam(lower,165.)+.42*beam(lower+.007+.003*m.y,235.);
  float bevel=dLobe(w*147.);
  float frost=dLobe(left*106.);
  float reach=dLobe(d*15.);
  float scattering=.63+.43*m.z+.27*angle;
  float metalLight=.19+.47*angle+.24*m.x;
  float gloss=pow(sat(.5+.51*travel+.17*m.z),6.);
  vec3 tint=mix(sapphire,uSpark,.36);
  // Polished blue edge, narrow white reflection and a dark occluded gap.
  float occlude=smoothstep(-.017,-.003,w)*dFall(.006,.011,w);
  float view=.47+.36*sin(3.*phi+1.9*m.x)+.31*micro.x;
  float split=smoothstep(-.006,.002,braid);
  float grazing=dLobe((w-.011+.006*micro.y)*373.);
  float speck=dLobe((micro.x-.14)*6.);
  float polished=.48*speck+.36*gloss+.47*view;
  vec3 b=tint*(.116*reach+.23*bevel+.15*frost)*scattering;
  b+=ice*(.12*bevel+.16*frost)*metalLight;
  b+=metal*(.56*beam(left,454.)+.33*grazing)*polished;
  b+=mix(tint,ice,.66)*.53*smoothEdge*polished;
  b*=1.-.59*split*(1.-occlude);
  b+=glint*(.45*caustic+.32*smoothEdge)*view*view;
  b+=sapphire*dLobe(braid*63.)*scattering*.25;
  float surge=tip+hit*.62+.67*pulse;
  c+=b*(.25*excite+engage*(.61+.37*full+.28*high)+.85*surge);
  c+=glint*(1.32*tip+.48*pulse)*dLobe(d*56.);
  c+=ice*(.35+.23*hit)*dLobe(d*42.)*surge;
  // The channel fans into a spray of uneven, depth-separated fibres.
  float shear=d+.038*travel+.028*m.z+.009*micro.z;
  vec2 groove=vec2(5.8*path.x+5.7*path.y-.68*clock,132.*shear);
  vec3 fil=vapour(groove+.64*micro.xy);
  float river=dLobe(shear*18.3);
  float veins=pow(sat(.44+.92*fil.x),3.);
  float strands=.35+.42*micro.z+.31*fil.z;
  float mist=dLobe(shear*7.9)*(.58+.62*m.x);
  float stripe=river*veins*(.47+.55*angle);
  vec3 cove=mix(tint,ice,veins);
  vec3 cut=cove*(.68*stripe+.095*mist)*(.62+.56*strands);
  cut+=glint*stripe*strands*(.47+.34*high);
  cut+=ice*beam(shear+.011*fil.x,194.)*(.32+.53*strands)*veins;
  c+=cut*(engage+.56*surge+.3*excite);
  if(full>.5){
    // Light splits in the second layer. The trailing focus stays attached
    // to the advancing current and remains alive after the initial discharge.
    float spread=1.-exp(-4.35*max(.0,age));
    float y=d-.036-.019*high+.022*travel+.019*m.y-.06*spread*high;
    float veil=dLobe(y*16.);
    vec3 gas=vapour(path*vec2(12.,13.)+vec2(y*9.+clock,y*24.-clock)+m.xy);
    float strand=y+.029*gas.x;
    float silk=dLobe(strand*34.)+.49*dLobe((strand+.018+.024*gas.y)*58.);
    float lights=dLobe((gas.y-.18)*8.);
    float slice=dLobe(lower*26.);
    float mask=.28+.55*angle+.42*m.z;
    vec3 body=(.22*veil+.43*silk)*tint*(.55+.17*lights+.31*gas.z);
    body+=uSpark*(.25*slice+.48*foot)*mask;
    body+=metal*foot*(.22+.47*gloss);
    float swept=high*hit*beam(strand,122.);
    body+=ice*(.32*lights*silk+.25*beam(strand,91.))*mask+glint*.5*swept;
    c+=body*(ground*excite+surge+.16);
    vec2 grit=vec2(p.x*26.+clock,p.y*21.-clock);
    c+=mix(metal,uSpark,.46)*motes(grit,1.85,.48,t)*reach*(.47+.61*high+surge);
  }
  // The gate refracts its surroundings into the depth of the aperture.
  float lens=1./max(.46,1.+dist*1.43);
  vec2 depth=p*lens;
  vec3 rays=vapour(depth*11.3+clock*.32*path);
  float shine=pow(sat(.52+.88*rays.y),4.);
  float spokes=pow(sat(.53+.58*cloud.z),3.);
  float outward=smoothstep(-.35,-.03,dist);
  c+=tint*(.15+.53*high+.45*hit)*density*shine*spokes*(.26+engage);
  c+=ice*hit*high*outward*shine*dLobe((dist-.069)*11.)*.59;
  // A traveling gap in the cladding exposes the current underneath.
  // The exposed copper carves a direction into the colder outer layers.
  float facet=d+.014+.006*travel;
  float grooveCut=smoothstep(-.009,-.001,facet)*dFall(.006,.008,facet);
  float contactGlow=dLobe((arrival-.13)*3.6)*dFall(-.05,.18,age);
  float lit=.19+.53*angle+.27*micro.z;
  float axis=d-.005-.021*sin(phi*2.+.6*m.y);
  float spectral=beam(axis,421.)+.46*beam(axis-.006,524.);
  float local=arcDist(s-turn);
  float wakeUp=follow*high*dLobe(local*3.1);
  float fracture=veilEdge(d,travel,m,clock);
  c*=1.-(.25+.27*angle+.18*micro.y)*grooveCut;
  c*=.415+.15*full+.22*angle+.11*gloss;
  c+=glint*spectral*(.22*ready+.43*surge)*lit;
  c+=ice*beam(facet+.008,571.)*lit*(.26*ready+.39*surge);
  c+=tint*fracture*(.41+.35*high)*engage;
  c+=mix(ice,glint,.66)*(.71*tip+.34*hit+.58*pulse)*fracture;
  float molten=dLobe((facet+.003)*218.);
  c+=ember*molten*(.95*contactGlow+.62*wakeUp+.07*hit);
  c+=hot*dLobe(31.*d)*(contactGlow+.38*pulse)*(.44+.35*gloss);
  // A T4 latch releases the refracted image outwards. Its echoes run
  // along the normals of the same aperture rather than a circular wipe.
  if(high>.5){
    float tau=max(.0,age);
    float kick=1.-exp(-4.81*tau);
    float transit=dist-.011-.285*kick+.021*m.y;
    vec2 raysUV=path*31.+n*.77-kick*path*1.33;
    vec3 fan=vapour(raysUV);
    float ribs=pow(sat(.47+.9*fan.x),4.);
    float wave=smoothstep(-.065,.05,age)*dFall(.15,.87,age);
    float rush=dLobe(transit*11.);
    float echo=beam(transit-.013*fan.z,127.)+.48*beam(transit+.023,165.);
    c+=wave*(ice*rush*(.19+.92*ribs)+metal*echo*(.27+.32*fan.z));
    float sheath=dLobe((d-.068)*6.)*smoothstep(-.07,.068,d);
    c+=mix(uSpark,glint,.51)*sheath*ribs*(.15+.59*hit+.49*pulse);
    c+=glint*tip*beam(d-.01,131.)*.77;
  }
  float veinEdge=beam(w,206.);
  if(port>.5){
    // Each contact has its own rigid, locally flat face. Diagonals keep a
    // true 45 degree bevel even on the curved part of the aperture.
    float corner=mod(index,2.);
    float side=1.-step(.5,abs(mod(index,4.)-2.));
    float theta=index*.785398163;
    vec2 normal=vec2(sin(theta),cos(theta));
    vec2 origin=ext*normal*mix(1.,1.1892071,corner);
    vec2 delta=p-origin;
    float x=dot(delta,vec2(normal.y,-normal.x));
    float seat=dot(delta,normal)+(.035-.03*side)*(1.-open)-(.011-.009*side)*hit;
    float localY=seat*(1.+.48*side);
    float edgeFade=dFall(.33,.485,abs(offset));
    float gain=.9+.12*full+.08*high;
    float size=.91+.19*full+.17*high;
    float flow=.61*flash+(.51+.53*high)*heat;
    float core=port*dLobe(x*11.)*reach*edgeFade;
    float burn=port*wake*core;
    c*=1.-.91*burn;
    float flashAge=max(.0,age);
    float wing=abs(x)-.087-.28*(1.-exp(-flashAge*3.));
    float vent=(hit+.56*heat+.72*flash)*wake;
    float current=vent*edgeFade*dLobe(wing*19.);
    c+=mix(ember,hot,.32)*current*(.52*dLobe(d*32.)+.84*veinEdge);
    c+=ruby*edgeFade*dLobe(x*8.)*.38*dLobe(braid*51.)*vent;
    c+=contact(x,localY,wake*excite*edgeFade,hit,flow,size,full,high,
      .87*t+index*2.36,rays)*gain;
    c+=ruby*burn*(.18+.25*flow+.16*hit)*dLobe(braid*74.);
  }
  return mix(base,c,smoothstep(-.405,-.275,dist));
}
`,c={LIGHT:[.39,.85,1],DARK:[.53,.27,.99],FIRE:[1,.3,.092],EARTH:[1,.6,.16],WATER:[.064,.64,.99],WIND:[.073,.93,.7]},s=t=>{const e=Math.max(0,Math.min(1,t));return e*e*(3-2*e)},w=t=>t===2?.93:1.26;function k(t,e,a){const l=e*1.26/w(a),o=l-1.26,i=Math.max(0,Math.min(1,(l-.09)/1.13)),f=4*(i*(.75+.25*i)),n=s((o+.094)/.094)*(1-s(o/.52)),h=1.04*e+1.62*s((l-.21)/1.85)+.15*Math.sin(1.38*e);return t.set(f,n,h,o)}class F{constructor(){r(this,"u",{...v(),uCircuit:{value:new p},uPorts:{value:new Float32Array(8)}});r(this,"root",m(y,this.u,"Link / conduction"));r(this,"tier",1)}setPrint(e){const a=/\[sockets:([0-7]{1,8}),(LIGHT|DARK|WIND|EARTH|FIRE|WATER)\]$/.exec(e),l=a?.[1]??"",o=this.u.uPorts.value;o.fill(0);for(const i of l)o[Number(i)]=1;this.u.uA.value=Number(l[0]??0),this.u.uSpark.value.fromArray(a?c[a[2]]:c.LIGHT)}trigger(e){this.clear(),this.tier=e,this.u.uTier.value=e}update({visHalfW:e,visHalfH:a,age:l}){if(this.tier===1)return;if(this.tier===2&&l>=2.3){this.clear();return}const o=this.u;o.uAge.value=o.uReveal.value=l,o.uAspect.value=e/Math.max(1e-4,a),k(o.uCircuit.value,l,this.tier),this.root.visible=!0}clear(){this.tier=1,this.u.uCircuit.value.set(0,0,0,-1.26),this.u.uAge.value=this.u.uReveal.value=0,this.root.visible=!1}dispose(){this.clear(),this.root.geometry.dispose(),this.root.material.dispose(),this.u.uNoise.value.dispose()}}export{F as LinkCurrent,k as linkState,w as lockTime};
