import{a as Y,b as Q,e as Z,f as J,h as ee,k as te}from"./part-V2FNM7ZV.js";import{a as le,c as ce,e as pe}from"./part-SCYUG3Q7.js";import"./part-TVCHPZH5.js";import{a as re,b as ae,c as oe,d as ie,e as se,i as ne}from"./part-NOIIWWGO.js";import{A as j,E as X,T as b,a as A,b as E,d as q,e as V,l as P,o as W,r as K,v as g,x as f,y as p}from"./part-SXXYK5FG.js";import{a as c}from"./part-K4CUX6EG.js";function fe(){let r=new Uint8Array(262144),e=2084777950;for(let a=0;a<r.length;a++)e^=e<<13,e^=e>>>17,e^=e<<5,r[a]=e>>>24;let t=new X(r,256,256);return t.wrapS=t.wrapT=q,t.minFilter=t.magFilter=V,t.generateMipmaps=!1,t.needsUpdate=!0,t}var _=`
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
  gl_Position=vec4(position.xy*2.,centre.z/max(.001,centre.w),1.);
}`,L=`
precision highp float;
uniform sampler2D uNoise;
uniform float uHandoff,uReveal,uCut,uPrevious,uAspect,uAge,uTier,uSeed,uA,uB;
uniform vec4 uCard;
varying vec2 vUv;
float sat(float x){return clamp(x,0.,1.);}
float hash21(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float noise2(vec2 p){
  vec2 f=fract(p);
  return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.).x;
}
`,R=`
void main(){
  vec3 c=max(renderScene(vUv),vec3(0.));
  float m=max(c.r,max(c.g,c.b));
  float h=max(0.,m-.76);
  c*=1.-h*h/((.24+h)*max(.001,m));
  float alpha=smoothstep(.0,.21,uReveal);
  if(uTier<2.5) alpha*=1.-smoothstep(1.75,2.30,uReveal);
  c+=(hash21(gl_FragCoord.xy)-.5)/255.;
  gl_FragColor=vec4(c,alpha*uHandoff);
}`;function de(){return{uHandoff:{value:1},uIgnition:{value:0},uSpark:{value:new K},uReveal:{value:0},uHabit:{value:0},uCut:{value:0},uPrevious:{value:0},uTier:{value:1},uAge:{value:0},uAspect:{value:.48},uCard:{value:new W(.15,.25,.85,.78)},uSeed:{value:0},uA:{value:0},uB:{value:0},uNoise:{value:fe()}}}function ue(r,e,t="Motion",a=R){let s=new p({name:t,uniforms:e,vertexShader:_,fragmentShader:L+r+a,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1}),l=new f(new j(1,1),s);return l.position.z=-.91,l.frustumCulled=!1,l.visible=!1,l.renderOrder=-2,l}var me=`float pwSoft(float x){return exp2(-x*x);}
float pwDisc(vec2 p){return exp2(-dot(p,p));}
vec4 pwNoise(vec2 p){
 vec2 f=fract(p);
 return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.);
}`,he=`// Fixed points in the moving plane. Light falls off over the head and
// extends back along the ray, with individual lengths and scattering lobes.
float pwStars(vec2 p,vec2 dir,float slide,float zoom,float cut){
 vec4 v=texture2D(uNoise,(floor(p)+.5)/256.);
 vec2 q=fract(p)-.5-.53*(v.zy-.5);
 float along=dot(q,dir);
 float across=dot(q,vec2(dir.y,-dir.x));
 float r=(.015+.054*v.x*v.x)*zoom;
 float tail=along/(r+.007+.16*slide*(.31+v.z));
 float ray=pwSoft(across/r)*pwSoft(tail);
 return smoothstep(cut,.998,v.w)*(.74+.25*sin(uReveal*(1.13+v.x)+v.y*39.))
  *(ray+.125*pwDisc(.32*q/r))*(1.-smoothstep(.264,.47,abs(along)));
}`,ge=`vec3 throughSpark(vec2 uv){
 vec2 q=uv;
 vec3 emitted=vec3(0.);
 float transmission=1.;
 if(uIgnition>.5&&(uReveal<2.22+max(.0,uAspect-.58)||abs(uv.x-.5)>.16)){
   float full=step(2.5,uTier),high=step(3.5,uTier);
   float t=uReveal,key=uSeed*57.13;
   float age=(t-pwStart())*pwRate();
   vec2 d=vec2((uv.x-.5)*uAspect,uv.y-pwOrigin());
   float radius=length(d);
   vec2 shift=vec2(0.);
   vec3 white=vec3(1.12,1.07,.949);
   vec3 ice=vec3(.28,.51,.99);
   vec3 gold=vec3(1.14,.59,.172);
   vec3 tint=mix(uSpark,white,.266);
   float residual=full*smoothstep(.91,1.72,age);
   vec2 dir=d/max(radius,.0001);
   float axis=d.x-pwAxis(d.y);
   vec2 p=vec2(axis,d.y);
   vec4 cloud=pwNoise(vec2(13.,11.)*p+vec2(.152*t+key,-.241*t));
   vec4 shear=pwNoise(p*vec2(31.,29.)+cloud.yz*1.91+vec2(-.38*t,key));
   vec4 crystal=pwNoise(p*vec2(96.,117.)+shear.wx*1.94+vec2(.691*t,.84*t));
   float ripple=.59*(cloud.x-.5)+.29*(shear.g-.5)+.12*(crystal.g-.5);
   float side=axis/sqrt(.000061+axis*axis);
   float grit=(.22+.78*cloud.z)*(.49+.82*crystal.w);
   vec3 prism=mix(ice,gold,smoothstep(.14,.87,shear.z+.19*side));
   vec3 fringe=mix(prism,uSpark,.52);
   if(age<1.73+max(.0,uAspect-.58)){
     float lead=age-pwDelay(d);
     float charge=smoothstep(.0,pwStart(),t);
     float impact=pwSoft(age*9.33);
     float flight=smoothstep(-.064,.219,age);
     float escape=smoothstep(.31,1.39,age);
     // The high pass folds out first. The fold then travels down to the
     // lower verge. It never reverses when the ignition dissipates.
     float scar=lead+ripple*(.193-.098*(1.-full))*smoothstep(.002,.084,radius);
     float mouth=smoothstep(-.018,.053,scar);
     float edge=pwSoft(12.7*scar);
     float veil=pwSoft(6.41*scar);
     float trail=pwSoft((scar-.054)*20.4);
     float iris=smoothstep(-.087,.056,age);
     float stepIn=flight*(1.-escape)*(.24+.46*full+.30*high);
     // Distant pinpoints approach the camera in perspective. The two
     // scales retain their individual positions and velocities.
     float drift=.042*t+.331*flight+.47*smoothstep(.03,1.16,age);
     float warp=1.-.35*flight;
     vec2 at=d*warp*exp2(-drift*.48);
     float scatter=pwStars(at*49.+key,dir,stepIn,1.,.53)
                 +.54*pwStars(at*89.+4.73+key,dir,stepIn,1.23,.37);
     float veilLight=.21+.41*charge+.66*impact;
     float surf=abs(axis+.083*ripple);
     float nerve=pwSoft(16.*surf)*pwSoft(d.y*3.1);
     float filament=pwSoft((surf-.01)*98.);
     vec3 beyond=vec3(.006,.008,.033)+vec3(.053,.046,.128)*cloud.r*shear.z;
     beyond+=fringe*nerve*(.087+.56*filament)*grit*veilLight;
     beyond+=mix(ice,white,.36)*scatter*(.23+.89*high+.48*impact);
     // Matter aligns in the shear before the planes part. The light is
     // confined to the two folded lips. Fine caustics follow the same relief.
     float bundle=scar+(.012+.017*high)*(shear.z-.51)+.012*(crystal.r-.51);
     float seam=pwSoft(bundle*128.);
     float caustic=pwSoft((bundle-.009-.024*shear.g)*131.);
     float filament2=pwSoft((bundle+.015+.044*cloud.z)*84.);
     float torn=.29+.62*shear.b+.16*crystal.a+.28*cloud.w;
     float swelling=iris*(.41+.32*full+.29*high);
     float light=swelling*torn;
     vec3 lip=fringe*(.42*veil+.56*edge+.46*trail*crystal.b);
     lip+=mix(white,tint,.43)*seam*(.86+.63*crystal.b);
     lip+=mix(tint,prism,.61)*(caustic*.64+filament2*.52)*full;
     lip+=tint*edge*shear.x*crystal.r*high;
     float stage=1.-mouth;
     emitted=beyond*stage+lip*light;
     transmission=mouth*(1.-.47*trail);
     // Short focal collapse then a single crossing. Perspective stretches
     // the luminous residue towards the flanks instead of a circular wipe.
     float source=charge*(1.-smoothstep(.005,.206,age));
     float pin=pwDisc(d*vec2(202.,236.));
     float glint=pwDisc(d*vec2(12.,453.))+.48*pwDisc(p*vec2(489.,18.));
     float spill=pwDisc(d*vec2(17.,23.));
     emitted+=white*(pin*3.48+.58*glint)*(source+.54*impact);
     emitted+=mix(tint,white,.34)*spill*(.34*source+.91*impact);
     if(high>.5){
       vec2 ray=dir+.071*(shear.rg-.5);
       vec4 streak=pwNoise(ray*27.+key-.39*t);
       float shard=pow(max(.001,streak.b),5.)*(.51+.44*streak.r);
       float rays=smoothstep(-.128,.03,age)*pwSoft((age-radius*.88)*5.8)*pwSoft(radius*3.34);
       emitted+=mix(tint,prism,.47)*shard*rays*1.43;
       emitted+=white*scatter*pwSoft((lead-.139)*4.86)*1.69;
     }
     vec2 normal=vec2(side,-.29*side+.29*dir.y);
     shift=normal*(.017+.012*high)*trail+dir*.036*impact*pwSoft(radius*6.);
   }
   // One irregular, refracting remnant at opposite outer flanks, never
   // an outline around the card. A travelling glint catches it in repose.
   if(residual>.0){
     float turn=cos(key)<.0?-1.:1.;
     float x=d.x*turn/uAspect,y=uv.y;
     float shearSide=2.*smoothstep(.26,.82,y)-1.;
     float bank=x*shearSide;
     float local=y+.17*sin(x*4.9+.39*t+key);
     float run=.5+.5*cos(5.7*local-1.49*t+key);
     float caust=.453+.026*sin(13.*y+key+.59*t)+.084*ripple-bank;
     float broken=.28+.72*shear.w;
     float trim=smoothstep(.16,.35,bank)*residual*(.18+.29*high);
     float fold=pwSoft(caust*14.)*trim*(.16+run);
     float witness=fold*broken*pwSoft((caust+.021*(crystal.b-.5))*69.);
     float sparks=pwStars((uv+vec2(.014,-.022)*t)*vec2(14.,38.)+key,dir,.16,1.41,.59);
     emitted+=mix(fringe,tint,.65)*fold*grit*.51+prism*witness;
     emitted+=white*sparks*(.11+.47*high)*residual*smoothstep(.24,.47,bank);
     shift+=vec2(turn*shearSide*.015,.006)*fold;
     transmission*=1.-.34*fold;
   }
   q=clamp(uv-shift/vec2(uAspect,1.),vec2(.0001),vec2(.9999));
 }
 return renderScene(q)*transmission+emitted;
}`;var be=`float pwOrigin(){return clamp(uCard.w+.104,.846,.899);}
float pwStart(){return uTier<2.5?.229:uTier<3.5?.365:.471;}
float pwRate(){return uTier<2.5?1.39:uTier<3.5?1.12:1.;}`,ve=`float pwAxis(float y){
  float side=cos(11.*uSeed)<0.?-1.:1.;
  return side*(.203*y+.036*sin(y*9.2))*.25/max(.25,uAspect)
   +.021*(sin(y*13.+uSeed*11.)-sin(uSeed*11.));
}
float pwDelay(vec2 d){
  float across=abs(d.x-pwAxis(d.y));
  return .417*abs(d.y)+across*(1.46+.59*abs(d.y))+.22*across*across;
}`,ye=`float enteredPlane(vec2 clip){
  if(uIgnition<.5)return 1.;
  vec2 d=vec2(clip.x*uAspect*.5,clip.y*.5+.5-pwOrigin());
  float age=(uReveal-pwStart())*pwRate()-pwDelay(d);
  return smoothstep(.045,.189,age);
}`;var B=`
${be}
${ve}
`,v=`
uniform float uIgnition,uReveal;
uniform vec4 uCard;
${B}
${ye}
`;var xe=`
uniform vec3 uSpark;
uniform float uIgnition;
${B}
${me}
${he}
${ge}
`;var Te=`  vec4 laminaRand(float id){
    vec4 r=fract((id+17.18*uSeed)*vec4(.11138,.1089,.15961,.13679));
    r+=dot(r,r.ywxz+19.23);
    return fract((r.xxyz+r.zyww)*r.wyzx);
  }
  vec2 leafTurn(float angle,vec2 p){
    float c=cos(angle),s=sin(angle);
    return vec2(c*p.x-s*p.y,s*p.x+c*p.y);
  }`,we=`  vec2 unfoldSeed(float id,float a,float v,vec4 r,float full,float high){
    float t=rgTime();
    float groupId=floor(id/3.);
    float part=id-3.*groupId;
    float nut=1.-step(.5,part);
    float shell=1.-nut;
    float hand=part<1.5?-1.:1.;
    float origin=rgSlot(groupId);
    float dt=rgTimeOfFlight(t,groupId);
    float flight=max(.0,dt);
    float repeatFlight=step(.1,t-rgSpark(origin)-dt);
    float terminal=mix(.93,1.24+.39*r.x+.18*r.w,full);
    float rise=rgRise(flight,terminal);
    float heat=rgBell((dt-.08)*4.1);
    float base=rgLog(origin)-.005+.013*sin(groupId*11.+uSeed*16.);
    float ceiling=.315+.52*full+.023*high+.089*r.y;
    float x=origin,y=base;
    float handOff=smoothstep(.024,.325,flight);
    float cant=.7*sin(17.*groupId+3.41*uSeed)*(1.-handOff);
    float weight=1.;
    float open=.0,tilt=.0,angle=.0;
    float slip=.0;
    if(nut>.5){
      float side=origin<.5?-1.:1.;
      if(full<.5){
        // One fruit has only a short updraft. Let it bank broadside over
        // the dark gap above the coals before the table comes back.
        float climb=rgRise(flight,.72);
        float bankLite=smoothstep(.12,.66,flight);
        float drift=max(.0,flight-.52);
        x=origin+side*.107*climb-side*.24*drift*drift;
        y=mix(base,.19+.009*r.y,climb)-.106*drift*drift;
        angle=1.57+side*1.34*bankLite-.19*side*sin(6.1*drift);
        tilt=mix(.94,-.46,bankLite)+.31*sin(5.7*drift);
        open=.96*bankLite;
        slip=.11*bankLite;
      }else{
        float edge=.5+side*(.441+.029*r.z);
        float carry=flight-terminal;
        float after=max(.0,carry);
        float slipstream=sin(3.51*flight+8.*r.w);
        x=mix(origin,edge,smoothstep(.0,.38+.105*full,flight));
        x+=.023*slipstream*handOff;
        float sail=rgRise(max(.0,carry+.18+.31*r.w),1.38+.89*r.z);
        x-=side*(.37+.47*r.y)*sail;
        float roll=sin((3.27+1.51*r.z)*after+r.x*6.28);
        float buoyancy=high*.033*roll+.021*sin(after*2.8+4.*r.w);
        y=mix(base,ceiling,rise)+sail*buoyancy-.053*after*after*(.76+.49*r.z);
        y+=.031*handOff*(1.-rise);
        float turn=smoothstep(-.44,.183,carry+.139*r.y);
        // Start tangent to the updraft. Turn through a single quarter arc
        // towards the centre, then let each wing bank at its own rate.
        float bank=.34*side*roll+.79*sin((1.83+.74*r.w)*after+r.y*5.);
        float hover=1.57+side*1.57+bank;
        tilt=mix(.781+.24*slipstream,.67*roll+.51*cos(2.37*after+r.y*5.2),turn);
        angle=mix(1.57+.62*slipstream*handOff,hover,turn);
        open=turn*(.57+.17*full+.26*high);
        weight=1.-smoothstep(1.41,2.44,carry);
        slip=.17*roll*turn;
      }
    }else{
      y+=flight*(.214+.235*r.x-(.614+.48*r.y)*flight);
      x+=hand*flight*(.11+.37*r.z)+flight*.046;
      angle=1.57+hand*(.26+.29*r.w+flight*(2.15+r.x*4.1));
      tilt=.34+.74*sin(flight*5.7+r.z*3.);
      weight=1.-smoothstep(.39,.86,flight);
    }
    weight*=mix(1.,smoothstep(-.47,-.15,dt),repeatFlight);
    // The two halves rotate away at the moment the seed lifts.
    float almond=sqrt(max(.0,1.-(a*2.-1.)*(a*2.-1.)));
    float core=sqrt(max(.0,1.-(a*8.2-1.)*(a*8.2-1.)));
    float sail=sin(3.14159*a)*(.29+.38*r.y+(.89-.56*r.y)*a);
    float breadth=mix(.0072*almond,.0078*core+.0186*sail*(.56+.48*r.w),open);
    float span=mix(.012+.017*r.z,.043+.065*r.x,open);
    float farWing=smoothstep(.25,.93,r.y);
    span*=.73+.27*farWing;
    breadth*=.68+.32*farWing;
    float fold=tilt+(.21+.43*r.y)*a+.26*open*v;
    float bend=almond*(.0019+.027*open*(r.w-.5))+a*a*slip*.081;
    float offset=breadth*v*cos(fold)+bend+.005*shell*hand*almond;
    offset+=open*(a*a*.017*(r.y-.46)+.004*sin(7.4*a+3.*r.w));
    float spread=full*smoothstep(.609,.791,y);
    if(full<.5&&nut>.5){
      spread=smoothstep(.12,.65,flight);
      span=mix(span,.079+.024*r.x,spread);
      breadth*=1.24;
    }
    float plane=.68+.42*r.w;
    // Spread the banks in depth only after the shell is well below the arc.
    y+=full*spread*open*(.041*(r.w-.5)+.016*(r.x-.5));
    weight*=1.-spread*open*.32*(1.-r.w);
    // A hard fruit remains at the leading edge as the much thinner blade banks.
    // Only the blade folds edge-on. Keep the nut round even on the narrow side.
    float neck=smoothstep(.11,.34,a);
    float body=core*.00855*(.71+.32*farWing)*v*plane;
    float tipBias=.76+.48*r.x+.46*(a-.55)*(r.z-.5);
    float vane=breadth*v*cos(fold)*tipBias*plane;
    float arc=(a-.15)*(a-.15)*(.038*(r.w-.5)+slip*.104);
    float twist=.0055*sin(5.47*a+7.*r.z+.67*tilt)+.005*r.x*a;
    float edge=body+vane*neck+arc+twist;
    offset=mix(offset,edge,spread*open);
    span*=1.+full*spread*open*(plane-.975+.105*r.z);
    vec2 delta=leafTurn(angle+cant,vec2(span*(a-.135),offset));
    float ray=rgIncident(vec2(x*uAspect,y)+delta);
    float sun=rgShaft(ray,rgBreeze(t));
    vSky=vec3(spread,sun,sin(fold+.57*angle));
    float glow=(.089+.79*heat+.93*nut*handOff*(1.-open))*(1.-.34*repeatFlight);
    vSheet=vec4(a,v,r.x,r.z);
    vTurn=vec4(open,glow,weight,cos(fold));
    vKind=vec4(nut,shell,r.y,r.w);
    return vec2(((x-.5)*uAspect+delta.x)*rgHand(),y-.5+delta.y);
  }`,ke=`  vec2 peelGold(float id,float a,float v,vec4 r,float full,float high){
    float t=wbTime();
    float x=.083+.831*r.x;
    float bank=step(.436,r.z);
    float side=r.w>.51?1.:-1.;
    float beat=wbBeat(x);
    float age=t-beat+.29-.36*r.y;
    float launch=age;
    float rest=step(2.66,t);
    float branch=.0;
    if(rest>.5){
      float period=3.88+1.43*r.w;
      launch=mod(t-2.66+period*r.z,period)-.2;
      branch=smoothstep(2.66,3.07,t);
    }
    float dt=max(.0,launch);
    float stretch=smoothstep(-.06,.238,launch);
    float price=wbCut(x,t,bank);
    float base=wbContour(x,t,bank)+side*price;
    float radius=.012+.046*r.w;
    float sweep=1.-exp(-2.96*dt);
    float turn=side*(dt*(3.16+4.21*r.z)+.26*r.x);
    float bend=1.23*sin(3.*a+turn+4.*r.z);
    float spin=turn+bend+.67*a;
    float tip=sin(a*3.141593);
    float pulse=wbPeak((launch-.163)*4.62);
    float depth=cos(spin+.29*v);
    float peel=(.57+.2*full+.23*high)*(1.-rest*.31);
    float width=(.0026+.0066*r.z)*tip*(.55+.33*stretch+.25*sin(7.2*a+2.1*r.z));
    vec2 flake=vec2((a-.5)*radius,(v*width*depth+.005*tip*sin(spin))*side);
    float flip=turn*.37+.41*side*r.z*sin(dt*4.);
    vec2 offset=leafTurn(flip,flake)*peel;
    float drift=(r.y-.47)*.236*sweep+.026*sin(6.*dt+r.w*19.)*stretch;
    float height=base-side*price*sweep+.042*sin(4.31*dt+r.x*7.)*sweep;
    // A flake thrown from the lower lip rises towards the missing
    // strip. At the upper edge the corresponding flakes settle in place.
    height-=dt*dt*mix(.024,.154,bank)*peel;
    float courier=bank*high*step(.53,r.y);
    float transit=smoothstep(.02,1.12,dt);
    float target=wbContour(x,t,.0);
    height=mix(height,mix(base,1.048-target,transit),courier);
    float flank=x<.5?.046:.954;
    drift=mix(drift,(flank-x)*sin(3.14159*transit)+.013*sin(turn),courier);
    float weight=smoothstep(-.209,.032,launch)*(1.-smoothstep(.418+.49*courier,1.29,dt));
    weight*=mix(1.-smoothstep(2.39,2.66,t),branch*smoothstep(.33,.95,r.w),rest);
    vSheet=vec4(a,v,r.x,r.z);
    vTurn=vec4(stretch,pulse,weight,depth);
    vKind=vec4(bank,side,r.y,r.w);
    return vec2(((x-.5)*uAspect+drift*uAspect+offset.x)*wbHand(),
                mix(height,1.048-height,bank)-.5+offset.y);
  }`,Re=`  float flare(float x){return exp2(-x*x);}
  void main(){
    float a=vSheet.x,v=vSheet.y,q=vSheet.z,r=vSheet.w;
    float open=vTurn.x,heat=vTurn.y;
    float facing=vTurn.w;
    float shine=flare((facing-.356+.227*v)*7.4);
    float rim=smoothstep(.57,.92,abs(v));
    vec4 flake=texture2D(uNoise,vec2(a*17.+r*65.,v*3.29+q*87.)/256.);
    vec4 slice=texture2D(uNoise,vec2(a*39.+r*103.,v*6.+q*7.)/256.);
    float light=.24+.42*abs(facing)+.33*flake.z;
    vec3 color;
    float opacity=1.;
    if(uA==1.){
      vec3 gold=mix(vec3(.31,.115,.017),vec3(1.,.72,.184),light);
      color=gold*(.58+.31*heat+.42*rim+.47*slice.z);
      color+=vec3(1.,.934,.754)*(shine+.74*rim+.14*heat)*(.39+.72*flake.x);
      opacity=.69+.27*flake.w;
    }else{
      float nut=vKind.x;
      float membrane=open*smoothstep(.14,.27,a);
      float radius=abs(v+.46-.22*sin(a*3.51));
      float mid=flare(radius*15.);
      float veins=fract(a*(5.7+3.1*r)-.47*v-.148*v*v+.04*flake.x);
      float rib=flare((veins-.5)*8.3)*smoothstep(.17,.35,a);
      vec3 hull=vec3(.147,.052,.014)*(.42+.62*light+.41*flake.g);
      hull+=vec3(1.,.318,.036)*heat*(.23+.29*rim+.29*light+.21*slice.x);
      hull+=vec3(1.,.851,.354)*nut*(.23+.61*heat)*(.38+.38*light+.35*shine);
      vec3 green=mix(vec3(.117,.47,.103),vec3(.943,.891,.216),vKind.z);
      vec3 skin=green*(.43+.64*light+.27*slice.x);
      skin+=vec3(.932,1.,.624)*(.35*mid+.177*rib+.187*rim+.37*shine);
      color=mix(hull,skin,membrane);
      opacity=mix(.97,.39+.34*light+.29*mid+.17*rib+.12*rim,membrane);
      if(vSky.x>.0){
        // Riblets fan out from the seed instead of crossing a regular grid.
        float tilt=vSky.z;
        float beam=vSky.y;
        float edgeLight=flare((v+.805-.141*a)*10.);
        float stem=flare((v+.54-.19*sin(3.74*a))*(7.7+4.*a));
        float path=(v+.63)/(a+.37)+.135*v*v+.08*slice.y;
        float strand=fract((4.22+2.69*r)*path+.49*q-.55*sqrt(max(.001,a+.02)));
        float stria=flare((strand-.48)*9.3)*smoothstep(.28,.64,a);
        float border=smoothstep(.68,.99,abs(v));
        float window=flare((a-.53+.18*tilt)*3.3);
        float depthMix=.38+.62*smoothstep(.18,.9,vKind.z);
        float scatter=.37+.34*abs(facing)+.41*beam;
        float flick=flare((tilt-.21+.49*v+.16*a)*4.6);
        vec3 olive=mix(vec3(.105,.499,.117),vec3(.863,.678,.173),.107+.786*vKind.z);
        vec3 ivory=vec3(1.,.956,.609);
        vec3 copper=vec3(.942,.416,.047);
        vec3 gradient=mix(copper,olive,smoothstep(.13,.59,a))*(.38+.67*scatter);
        vec3 skinLight=gradient*(.45+.41*slice.z+.28*flake.x+.17*window);
        skinLight+=ivory*(.29*stem+.123*stria+.43*edgeLight+.29*flick+.24*border)*(.52+.67*scatter);
        skinLight+=vec3(.52,.77,.31)*(.17+.21*flick)*window;
        // The forward-facing rim of the fruit glows until the charcoal core cools.
        float end=flare((a-.126)*10.1);
        float glint=flare((v+.39+.26*tilt)*3.6)*end;
        float smoothNut=(.51+.49*end)*(1.-.68*v*v);
        float translucency=(.41+.37*heat+.28*beam)*(.68+.41*depthMix);
        vec3 fruit=vec3(.093,.036,.013)+copper*(.36+.68*flake.x)*translucency*smoothNut;
        fruit+=ivory*glint*(.13+.33*beam+.16*heat);
        fruit+=vec3(1.,.526,.076)*(.64*edgeLight+.5*border+.21*heat);
        float blade=smoothstep(.121,.273,a);
        vec3 lit=mix(fruit,skinLight,blade);
        float veil=.34+.25*depthMix+.24*stem+.19*border+.19*flick+.1*stria;
        color=mix(color,lit,vSky.x*smoothstep(.14,.67,open));
        opacity=mix(opacity,mix(.99,veil,blade),vSky.x*smoothstep(.14,.67,open));
      }
    }
    float visible=smoothstep(.08,.31,uAge);
    if(uTier<2.5)visible*=1.-smoothstep(1.64,2.29,uAge);
    color/=1.+max(.0,max(color.r,max(color.g,color.b))-.91)*.71;
    gl_FragColor=vec4(color,vTurn.z*min(1.,opacity)*visible*(1.-smoothstep(.81,1.,abs(v))));
  }`;var Se=`  float rgTime(){return uAge*(uB==1.?1.104:uB==4.?.943:1.);}
  float rgHand(){return uSeed>.65?-1.:1.;}
  float rgBell(float x){return exp2(-x*x);}
  // Shared source direction for the air and the seed blade. In both passes
  // coordinates are in viewport heights, before horizontal mirroring.
  float rgBreeze(float t){
    return sin(.93*t+17.*uSeed)+.38*sin(1.62*t-17.*uSeed);
  }
  float rgIncident(vec2 p){
    return (p.x-.088*uAspect)/max(.082,1.135-p.y);
  }
  float rgShaft(float ray,float breeze){
    return rgBell((ray-.82-.043*breeze)*2.27);
  }`,Ce=`  float rgLog(float x){
    return .113+.071*x+.022*sin(x*6.64+uSeed*9.)+.008*sin(18.17*x+uSeed*11.);
  }
  float rgSpark(float x){
    if(uTier<2.5)return .45+.23*x;
    float delay=(uB==8.?abs(x-.5)*1.5:x);
    return .437+.722*delay+.062*sin(x*5.+uSeed*8.);
  }`,Ae=`  float rgInterval(){return 5.36+.48*uSeed;}
  float rgSlot(float id){
    // Interleave the near and far seeds rather than sorting along the slope.
    return .106+.785*fract(.185+id*.618034+.033*sin(17.*id+uSeed*18.));
  }
  float rgTimeOfFlight(float t,float id){
    float start=rgSpark(rgSlot(id));
    float first=t-start;
    if(id>mix(.5,4.5,step(3.5,uTier))||uTier<2.5)return first;
    float again=t-5.74-.89*id-.21*sin(11.*id+8.*uSeed);
    float stepTime=rgInterval();
    return again<-.48?first:mod(again+.48,stepTime)-.48;
  }
  float rgRise(float dt,float top){
    float k=clamp(dt/top,.0,1.);
    return k*k*(3.-2.*k);
  }`,Ee=`  vec3 rgGlow(float y){
    float w=clamp(y,.0,1.);
    float q=w*w;
    return vec3(.927,.149,.017)*w+vec3(1.,.58,.064)*q+vec3(.946,.969,.612)*q*q;
  }`,Pe=`  vec3 rgFire(vec3 night,vec2 p,float t,float full,float high){
    float x=p.x,y=p.y;
    float stem=rgLog(x);
    float h=y-stem;
    float first=t-rgSpark(x);
    float local=dLobe((x-rgSlot(0.))*6.4);
    float landing=mix(local,1.,full);
    float wave=dLobe((first-.067)*4.87);
    float thrust=dLobe((first-.326)*3.41);
    float dying=dLobe((first-.697)*2.26);
    float coal=smoothstep(1.6,3.16,t);
    float pulse=.0;
    if(full>.5&&t>4.89){
      float rest=rgTimeOfFlight(t,.0);
      pulse=local*dLobe(rest*3.29);
      if(high>.5){
        for(int i=1;i<=4;i++){
          float slot=float(i);
          pulse+=dLobe((x-rgSlot(slot))*6.42)*dLobe(rgTimeOfFlight(t,slot)*3.1);
        }
      }
    }
    float warmth=(wave+.67*thrust+.28*dying)*landing+pulse*.53;
    float wake=.11+.1*sin(x*17.+.8*t)+.06*sin(x*11.-1.41*t);
    float live=(.19+coal*wake+.98*warmth)*(.52+.25*full+.23*high);
    float clock=.63*t+.94*(1.-exp(-1.37*t));
    // Curling sheets of hot air lift away from stationary black bark.
    vec2 hot=vec2(x*uAspect,h);
    vec2 loft=hot*vec2(11.6,5.77)+vec2(uSeed*7.,-clock);
    vec4 plume=dTap(loft);
    vec4 roll=dTap(2.29*loft+1.59*plume.yz-vec2(.21*t,.36*t));
    vec4 fold=dTap(4.74*loft+1.37*roll.rg+.97*plume.xy);
    vec4 spin=dTap(10.82*loft+1.87*fold.zx);
    float fuel=.38*plume.y+.31*roll.g+.179*fold.r+.131*spin.w;
    float shoulder=.033+.14*warmth+.025*high;
    float flame=smoothstep(.16,.694,fuel-.36*max(.0,h)/shoulder);
    float tongue=dLobe((fuel-.397-.28*max(.0,h)/shoulder)*13.);
    float power=live*flame*(.71+.62*plume.z+.17*spin.y);
    float curl=live*tongue*(.31+.43*roll.w+.36*fold.x);
    vec3 heat=rgGlow(power+.51*curl+.07*spin.y*live);
    heat+=vec3(.82,.103,.013)*live*dLobe(h*7.)*(.37+.47*plume.g);
    vec3 c=night+heat*dFall(.055,.36,h);
    // A dry layer of cracked pod scales. Inner seams glow in advance
    // of the opening wave. The hulls themselves are in the mesh pass.
    if(h<.062){
      vec2 wood=vec2(x*uAspect,h)*vec2(21.,47.)+uSeed;
      vec4 burl=dTap(wood);
      vec4 bark=dTap(wood*2.42+1.15*burl.wx);
      vec4 dust=dTap(wood*6.78+1.46*bark.yz);
      float z=h+.038*(burl.g-.5)+.016*(bark.x-.5)+.007*(dust.z-.5);
      float edge=dLobe(z*117.);
      float pattern=burl.x*.49+.294*bark.w+.216*dust.y;
      float fissure=dLobe((pattern-.5)*34.)*(.2+.86*bark.g);
      vec3 bed=vec3(.027,.013,.009)+vec3(.197,.076,.011)*pattern*(.44+.76*dust.w);
      bed+=rgGlow(live*(.11+.21*burl.x+.66*fissure)*dLobe(z*11.7));
      c=mix(bed,c,smoothstep(-.008,.006,z));
      c+=rgGlow(edge*live*(.44+.56*bark.y));
    }
    return c;
  }`,_e=`  // Out-of-focus highlights are projected through the same canopy gaps as the
  // shafts. Each one moves with the layer that casts it, not with the embers.
  float rgBokeh(vec2 q,float focus){
    vec2 f=fract(q);
    vec4 r=texture2D(uNoise,(floor(q)+.5)/256.);
    vec2 d=f-.5-(r.yz-.5)*.48;
    float radius=.052+.141*r.y;
    float z=dot(d,d)/(radius*radius);
    return smoothstep(.34,.86,r.x)*dFall(.54*focus,2.16-.87*focus,z)*(.34+.66*r.w);
  }`,Le=`  vec3 rgGlade(vec2 p,float t,float high,float day,vec4 air){
    float x=p.x/uAspect,y=p.y;
    float s=17.*uSeed;
    float wake=dLobe((t-2.42)*2.08)*high;
    float breeze=rgBreeze(t);
    float whorl=sin(.68*t+7.31*x+s);
    float gust=.42*smoothstep(1.37,2.85,t)*high;
    vec2 leafShift=vec2(.009*breeze+.016*gust,.004*whorl);
    // A warm clearing breaks up the silhouette of the distant crown. The
    // darkest overhang is close, with tighter dry edges catching the light.
    vec2 q=p+leafShift+vec2(s*.139,.0);
    vec4 branch=dTap(q*vec2(10.,12.));
    vec4 mass=dTap(q*vec2(23.,31.)+1.34*branch.yz);
    vec4 sprays=dTap(q*vec2(61.,78.)+.94*mass.xz+.31*branch.wy);
    vec4 bud=dTap(q*vec2(147.,192.)+.82*sprays.yz);
    float density=.28*branch.w+.28*mass.x+.26*sprays.y+.18*bud.x;
    float ray=rgIncident(p);
    float eye=dSpot(vec2((ray-.69)*2.43,(1.006-y)*12.37));
    float wind=.029*breeze+.08*gust;
    vec4 mask=dTap(vec2(ray*6.2+wind,s*.893+.047*breeze));
    vec4 split=dTap(vec2(ray*21.76+wind*2.2,.31*mask.y+.052*whorl));
    float raking=rgShaft(ray,breeze);
    float cracks=.28*mask.w+.39*mask.r+.33*split.x;
    float slit=smoothstep(.38,.83,cracks);
    float sunshafts=(.063+.56*slit+.24*mask.g*mask.g)*raking;
    float thin=dLobe((ray-.44+.013*whorl)*12.)+.44*dLobe((ray-.987-.02*breeze)*22.);
    float light=sunshafts+.49*thin;
    float daylight=.23+.38*day+.39*wake;
    float gap=smoothstep(.42,.66,density+.36*eye-.098*(1.-eye));
    float dist=density+.15*eye+.063*air.z;
    float fringe=smoothstep(.33,.57,dist)*dFall(.57,.81,dist);
    float glow=eye*(.21+.79*gap);
    // Preserve thin breaks in the sunlit canopy without flashing subpixel edges.
    float rimWidth=29.*fwidth(dist);
    float aa=inversesqrt(1.+.22*rimWidth*rimWidth);
    float rim=aa*dLobe((dist-.543)*(29.*aa));
    vec3 deep=vec3(.003,.036,.035);
    vec3 c=deep+vec3(.015,.09,.069)*(.21+.74*mass.y+.49*sprays.z)*(.31+.69*gap);
    c+=vec3(.018,.143,.055)*fringe*(.18+.68*mass.w+.36*bud.z)*(.22+daylight*.86);
    c+=vec3(.11,.226,.069)*rim*(.18+.82*mass.y)*(.64*eye+.28*light)*daylight;
    c+=vec3(.089,.265,.076)*gap*(.13+.21*air.x+.43*eye)*daylight;
    c+=vec3(1.12,.837,.383)*glow*(.165+.47*mask.y)*daylight;
    c+=vec3(1.,.83,.511)*dLobe((ray-.694)*4.23)*dLobe((y-1.001)*25.)*gap*daylight;
    // The gaps face the incident light. A separate set of defocused highlights
    // extends behind the seeds and stays attached to the distant branches.
    float dew=rgBokeh(q*42.+.38*branch.yz,.69);
    float circles=rgBokeh(q*21.4+.21*mass.wy,.27);
    c+=vec3(1.,.962,.418)*(dew*(.44+.7*gap)+.38*circles)*daylight*(.23+.47*light+.41*eye);
    float fall=dFall(.014,.201,1.-y);
    vec2 over=p-1.64*leafShift+vec2(s*.35,.0);
    vec4 nearLeaf=dTap(over*vec2(14.2,19.7));
    vec4 edge=dTap(over*vec2(49.,64.)+.997*nearLeaf.xy);
    float shadow=.49*nearLeaf.w+.26*edge.z+.25*sprays.x+.39*fall-.35*eye+.18*abs(x-.5);
    float veil=smoothstep(.743,1.026,shadow);
    vec3 nearC=vec3(.007,.051,.025)*(.34+.77*edge.w)
      +vec3(.092,.24,.038)*dLobe((shadow-.86)*16.)*(.4+light)*daylight;
    c=mix(c,nearC,veil*(.91-.26*eye));
    float haze=(.31+.63*air.w+.18*mass.y)*(.65+.35*fall);
    c+=vec3(.886,.818,.449)*light*haze*daylight*(.91+.3*wake)*(1.-.62*veil);
    return c*(.68+.32*fall);
  }`,ze=`  vec3 samaraScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float x=.5+(uv.x-.5)*rgHand(),y=uv.y,t=rgTime();
    vec2 p=vec2(x*uAspect,y);
    float day=smoothstep(.67,2.44,t)*full;
    float sun=dLobe((t-2.45)*2.02)*high;
    float shaft=(p.x-.28*uAspect)/max(.166,1.208-y);
    vec4 air=dTap(p*vec2(5.,7.)+vec2(.073*t,9.3*uSeed-.085*t));
    float canopy=smoothstep(.31,.962,y);
    vec3 c=mix(vec3(.048,.009,.018),vec3(.006,.057,.049),smoothstep(.2,.63,y));
    float spill=.0;
    if(y<.61||full<.5){
      vec4 crown=dTap(p*vec2(14.,17.)+.84*air.yz+vec2(.111*t,uSeed*41.));
      vec4 nearAir=dTap(p*vec2(34.,38.)+.91*crown.xw-.124*t);
      float pores=smoothstep(.283,.79,crown.z*.53+.29*nearAir.g+.18*air.x);
      float leaks=dTap(vec2(shaft*7.68+.12*t,air.w*.82+uSeed*21.)).b;
      float split=dTap(vec2(shaft*18.63+.151*t,air.y+.12*t)).w;
      float lobe=dLobe((shaft+.11)*1.49);
      float beam=lobe*(.21+.61*leaks*leaks+.28*split*split);
      c+=vec3(.049,.194,.084)*(air.x*.58+pores*.72)*canopy*(.42+.83*day);
      c+=vec3(.133,.375,.084)*pores*pores*canopy*(.17+.63*day);
      c+=vec3(.91,.827,.29)*beam*canopy*(.09+.26*day+.49*sun)*(.41+.59*air.w);
      spill=beam*(.085+.5*pores);
    }
    if(y>.5&&full>.5){
      float edge=smoothstep(.5,.61,y);
      c=mix(c,rgGlade(p,t,high,day,air),edge);
      spill*=1.-edge;
    }
    // The hot column never pulls back. It loses light as seeds break out.
    float rise=.147*t+.99*smoothstep(.35,2.51,t);
    float swirl=.077*sin(8.*y-1.71*t+uSeed*12.);
    vec2 up=vec2(p.x+swirl,y-rise);
    vec4 convection=dTap(up*vec2(17.,4.)+1.05*air.xy);
    float margin=dLobe((min(x,1.-x)-.047)*6.23);
    float front=dLobe((y-.154-.478*(t-.67))*5.8);
    float lift=dLobe((t-2.17)*2.54)*high*canopy;
    c+=vec3(1.,.705,.132)*lift*(.035+.39*margin)*(.17+convection.z*convection.z);
    c+=vec3(.876,.942,.373)*lift*spill;
    c+=vec3(.862,.238,.026)*margin*front*convection.y*convection.y*(.19+.26*full+.54*high);
    if(y<.56)c=mix(c,rgFire(c,vec2(x,y),t,full,high),dFall(.414,.56,y));
    // The plume is a heat wave, not the path of each fleck. Use separate
    // integrated displacements for the two masses. Neither reverses at rest.
    float draught=.207*smoothstep(.51,2.71,t);
    vec2 fineAsh=vec2(p.x+.029*sin(7.*y-1.09*t+uSeed*12.),y-.109*t-draught);
    vec2 embers=vec2(p.x+.044*sin(5.*y-.88*t+uSeed*9.)+.012*t,y-.084*t-.63*draught);
    float coal=dDust(fineAsh,38.,t,.091);
    float spark=dDust(embers,17.,t,.07);
    float pollen=dDust(p-vec2(.038*t,.017*sin(t)),27.,t,.123);
    float green=dDust(p-vec2(.016*t,.017*t),10.,t,.117);
    c+=vec3(1.,.516,.117)*(.68*coal+spark)*(.3+.97*front+.51*margin)*(.34+.66*full);
    c+=vec3(.849,.997,.511)*canopy*(pollen*.69+green*.42)*(.15+.52*day+.41*sun);
    return c*(.36+.64*smoothstep(.0,.132,y))*(.53+.25*full+.22*high);
  }`;var z=`
${Se}
${Ce}
${Ae}
`,Fe=`
${Ee}
${Pe}
${_e}
${Le}
${ze}
`;var F=`
${re}
${ae}
`,He=`
${oe}
${ie}
`;var yt=`
  uniform float uAge,uTier,uAspect,uSeed,uA,uB;
  ${v}
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
  ${z}
  ${F}
${Te}
${we}
${ke}
  void main(){
    float a=position.x,v=position.y;
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float id=float(gl_InstanceID);
    vec4 r=laminaRand(id+1.);
    vec2 q;
    vSky=vec3(.0);
    if(uA==1.)q=peelGold(id,a,v,r,full,high);
    else q=unfoldSeed(id,a,v,r,full,high);
    vec4 center=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(q*vec2(2./uAspect,2.),center.z/max(.001,center.w),1.);
    vTurn.z*=enteredPlane(gl_Position.xy);
  }
`,xt=`
  precision highp float;
  uniform float uA,uTier,uAge;
  uniform sampler2D uNoise;
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
${Re}
`;function Ue(r){let e=new b,t=[],a=[];for(let n=0;n<=18;n++)t.push(n/18,-1,0,n/18,1,0),n<18&&a.push(2*n,2*n+1,2*n+2,2*n+2,2*n+1,2*n+3);e.setIndex(a),e.setAttribute("position",new g(t,3)),e.instanceCount=0;let s=new p({name:"ManaLaminae",uniforms:r,vertexShader:yt,fragmentShader:xt,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:A});s.forceSinglePass=!0;let l=new f(e,s);return l.position.z=.008,l.frustumCulled=!1,l.renderOrder=-1,l.visible=!1,l}var Me=`  vec4 sprayRandom(float i){
    vec4 r=fract((i+uSeed*53.)*vec4(.1031,.13271,.11369,.1098));
    r+=dot(r,r.wzxy+15.24);
    return fract((r.yxxz+r.xzzw)*r.wzyx);
  }`,Be=`  vec3 throughGill(float t,float b,vec4 rand,float lane){
    vec4 pump=ugPump(t,b);
    float travel=pump.z*(.573+.205*rand.z)+rand.x;
    float d=fract(travel);
    float throat=ugInlet(b);
    float a=d*1.22-.11;
    // Keep a tracer in view at the intake, accelerate in the throat, fan out.
    float q=a-throat;
    float x=a+.143*q/sqrt(q*q+.014);
    float y=ugHeight(x,t,b,lane,pump)+.0039*sin(rand.x*54.+t*3.)*abs(q);
    float side=ugHand()*(1.-2.*b);
    float expose=1.-smoothstep(.07,.162,abs(y-.875));
    if(b>.5){y=1.043-y;expose*=smoothstep(.43,1.24,t);}
    return vec3((x-.5)*side*uAspect,y-.5,expose);
  }`;var Ie=`  float ugTime(){return uAge*(uB==1.?1.13:uB==9.?.92:1.);}
  float ugHand(){return uSeed>.59||uB==7.?-1.:1.;}
  float ugPulse(float z){return exp2(-z*z);}
  float ugInlet(float b){return .49+.053*sin(17.*uSeed+2.3*b)+.055*b;}
  float ugPhase(float t,float b){
    float lag=(uB==11.?2.2:2.84)*b;
    return 2.11*(t-3.15)-lag+.22*sin(1.07*t+uSeed*6.4);
  }`,De=`  // xy = expansion and discharge, z = integrated travel, w = incident water.
  vec4 ugPump(float t,float b){
    float full=step(2.5,uTier),power=step(3.5,uTier);
    float a=t-.34*b;
    float first=ugPulse(3.36*(a-.67));
    float catchment=power*ugPulse(3.1*(a-1.49));
    float push=power*ugPulse(3.67*(a-1.97));
    float rest=smoothstep(2.01,2.9,a);
    float phase=ugPhase(t,b);
    float open=.5+.5*cos(phase);
    float jet=.5+.5*sin(phase);
    float draw=first*(.57+.43*full)+catchment;
    draw+=rest*full*(.08+.23*open+.69*power*open*open);
    float send=push+.49*ugPulse((a-.99)*4.)+rest*full*(.12+.21*jet+.72*power*jet*jet*jet);
    // Integral of a pressure-driven speed. Its minimum derivative stays
    // positive even at the long pause between strokes.
    float distance=(.146+.069*full)*t+.38*smoothstep(.13,1.19,a);
    float free=max(.0,a-2.26);
    distance+=power*(.65*smoothstep(1.31,2.33,a)+.194*free*free/(free+.125));
    distance-=rest*(.015+.078*power)*cos(phase);
    return vec4(draw,send,distance,first);
  }`,Ge=`  float ugStream(float x,float t,float b){
    float v=x-ugInlet(b);
    return .886+.009*sin(5.8*uSeed)+.024*v+.038*b*v+.010*sin(6.7*v+.88*t+2.*b)
      +.024*sin(9.2*v-1.87*t+uSeed*8.)*smoothstep(.03,.47,v);
  }
  float ugSpread(float v,vec4 pump){
    float mouth=1.-smoothstep(-.411,-.025,v);
    float outflow=smoothstep(.034,.57,v);
    return .008+.021*pump.x+mouth*(.128-.056*pump.x)+outflow*(.091-.049*pump.y);
  }
  float ugHeight(float x,float t,float b,float lane,vec4 pump){
    float v=x-ugInlet(b);
    float fanned=smoothstep(.003,.25,v);
    float ribbon=sin(11.*v-2.34*t+5.*lane+3.4*b);
    return ugStream(x,t,b)+ugSpread(v,pump)*lane+.013*fanned*ribbon;
  }`,Oe=`  // Accumulate optical depth and local refraction before sampling the current.
  // The same stream is continuous outside and behind the transparent margin.
  void ugFilm(inout vec3 lit,inout vec3 medium,inout vec2 refractUV,
              vec2 p,float side,float layer,float t,float bank,vec4 state){
    float seed=6.283*uSeed+1.43*layer+3.6*bank+side;
    float throat=ugInlet(bank);
    float anchor=throat+.263-.24*layer+.049*side+.064*bank*side;
    float span=.689+.038*side+.032*sin(seed)-.189*layer-.051*bank*side;
    float arc=(anchor-p.x)/span;
    if(arc<=.0||arc>=1.)return;
    float bend=arc*(2.-arc);
    float delayed=.093+.318*layer+.417*arc+.089*side;
    vec2 previous=mix(state.xy,state.zw,delayed);
    float wet=smoothstep(.03,.57,t-.14*arc-.055*layer-.18*bank);
    float pressure=previous.x*(1.-.31*layer);
    float wake=previous.y;
    float und=sin(7.8*arc-1.81*t+seed);
    float tilt=sin(5.4*arc+seed-.82*t);
    // The foot remains broad and rolls into the surrounding water.
    // Only the unsupported fold lifts. Pressure rounds its free edge.
    float cup=4.*arc*(1.-arc);
    float lever=bend*(1.-.58*smoothstep(.67,1.,arc));
    float flex=(.042*pressure-.005*wake+.006*und)*lever;
    float rim=.005+.025*layer+.112*(1.-bend)+.057*arc*arc*arc;
    rim+=flex+.014*tilt*cup+.026*(1.-wet)+.008*side*(arc-.3);
    float d=side*p.y-rim;
    if(d<-.03||d>.159)return;
    float mask=smoothstep(.0,.21,arc)*dFall(.72,1.,arc)*wet;
    float width=(.064+.047*cup+.02*pressure-.018*layer)*(.61+.39*wet);
    float v=d/width;
    vec2 local=vec2(arc*4.9+seed,v*2.81+.21*tilt);
    vec4 pool=dTap(local+vec2(.093*t,.064*t));
    vec4 cell=dTap(local*2.96+1.81*pool.xw+vec2(.17*t,seed));
    vec4 grain=dTap(local*6.8+1.36*cell.yz+.56*pool.zw);
    float fold=.61*(pool.g-.5)+.29*(cell.w-.5)+.1*(grain.x-.5);
    float seam=d+.014*fold;
    float inside=smoothstep(-.0018,.0027,seam);
    float fall=dFall(.26,1.04,v);
    float belly=sqrt(max(.0,1.-(1.-2.*v)*(1.-2.*v)));
    float body=inside*fall*mask;
    float incidence=.49+.31*tilt+.16*und+.35*pressure;
    float band=seam*(55.-14.*pressure);
    float normal=dLobe(band)*(.52+.26*incidence)+.21*belly+.24*fold;
    float facing=normal+.19*pool.b+.13*cell.x+.044*grain.y;
    float convergence=dLobe((facing-.706)*14.);
    float glint=dLobe((facing-.901)*27.)*smoothstep(.32,.74,cell.b+.22*tilt);
    float web=dLobe((cell.r+.115*grain.z+.16*pool.x-.677)*18.);
    float focus=body*(.5+.52*pressure+.16*wake);
    float rimLight=dLobe(seam*465.);
    float lip=dLobe((seam-.007)*99.);
    // Bend transmitted streaks into the curved surface; leave the
    // uncompressed water in the channel and particle trajectories alone.
    float lens=body*(.82*normal+.27*fold);
    refractUV+=lens*vec2(.043*(cell.y-.48)+.026*und,-side*(.034+.014*pressure));
    vec3 jade=mix(vec3(.014,.59,.43),vec3(.39,.94,.37),.17+.58*pool.z);
    if(side<.0)jade=mix(vec3(.02,.43,.65),vec3(.076,.91,.68),.14+.61*pool.z);
    vec3 edge=mix(vec3(.42,1.,.94),vec3(.921,1.,.65),.34+.32*tilt);
    float dense=body*(.52+.49*belly+.29*lip);
    vec3 absorb=vec3(.54,.27,.43)*dense;
    medium*=1.-absorb;
    lit*=1.-absorb;
    float gap=1.-.71*dLobe((seam-.016)*83.);
    float soft=dLobe((seam-.013-.018*pool.x)*31.);
    float daylight=smoothstep(.16,.86,pool.z+.32*cell.y-.14*tilt);
    float splash=dLobe((pool.x+.146*cell.y+.064*grain.g-.67)*21.);
    lit+=jade*body*gap*(.11+.17*belly+.105*pool.x+.076*und+.043*pressure);
    lit+=jade*body*soft*daylight*(.026+.28*splash);
    lit+=edge*body*(.059+.41*web)*splash*daylight;
    lit+=jade*focus*(.21*web+.17*convergence+.092*lip);
    lit+=edge*focus*(1.13*glint+.11*convergence+.049*grain.x);
    float reflecting=.21+1.31*smoothstep(.32,.95,cell.y+.19*tilt+.15*und);
    float crest=dLobe((seam-.0031-.002*cell.y)*523.);
    float speck=dLobe((grain.w-.67)*10.)*smoothstep(.63,.87,grain.x);
    lit+=edge*mask*crest*(.27+.87*daylight)*(.28+.39*wake);
    lit+=vec3(.69,1.,.98)*body*speck*(.15+.56*daylight);
    lit+=edge*mask*rimLight*reflecting*(.62+.61*pressure);
    lit+=jade*mask*dLobe(seam*72.)*(.049+.107*reflecting);
  }`,$e=`  vec3 ugChannel(vec3 col,vec2 p,float bank,float t,float full,float high){
    vec4 pump=ugPump(t,bank);
    float u=p.x-ugInlet(bank);
    float across=p.y-ugStream(p.x,t,bank);
    float narrow=ugSpread(u,pump);
    vec4 delayed=ugPump(t-.331,bank);
    vec4 state=vec4(pump.xy,delayed.xy);
    vec2 q=vec2(p.x,across);
    vec3 lit=vec3(0.),medium=vec3(1.);
    vec2 bend=vec2(0.);
    if(full>.5)ugFilm(lit,medium,bend,q,-1.,1.,t,bank,state);
    if(high>.5)ugFilm(lit,medium,bend,q,1.,1.,t,bank,state);
    ugFilm(lit,medium,bend,q,-1.,0.,t,bank,state);
    if(full>.5)ugFilm(lit,medium,bend,q,1.,0.,t,bank,state);
    float lens=(across+bend.y)/(.012+narrow);
    float flare=dLobe((u-.03)*3.12)*pump.x;
    // Keep a little memory in the water. Discharge travels downstream
    // from the aperture instead of lighting the entire channel at once.
    float downstream=max(.0,u);
    float jet=mix(pump.y,delayed.y,smoothstep(.0,.41,downstream));
    float pressure=jet*smoothstep(-.19,.26,u);
    float tide=.19+.55*pump.w+.51*pressure+.34*flare;
    vec2 phase=vec2((u+bend.x-pump.z)*4.3,lens*4.1);
    vec4 water=dTap(phase+vec2(uSeed*14.,bank*3.));
    vec4 fluid=dTap(phase*vec2(1.85,3.81)+water.xy*1.33);
    float part=dLobe((water.z+.17*fluid.r-.53)*10.2);
    float groove=sin(6.5*lens+water.r*5.+.62*fluid.g);
    float ridge=dLobe((groove-.11)*4.);
    vec3 ray=vec3(.106,.79,.98),pale=vec3(.73,1.,.921);
    float flow=dLobe(lens*(.936-.19*pressure))*(.25+water.y*.35+part*.4+.21*ridge);
    float sweep=u-.22;
    float wake=dLobe(sweep*5.1)*smoothstep(.025,.239,u)*jet;
    float intake=smoothstep(.0,.36,pump.x-delayed.x)*dLobe((u+.242)*5.4)*high;
    col+=vec3(.12,.87,.73)*intake*flow*(.69+.68*part);
    float spray=dLobe((abs(lens)-.48-.19*water.z)*4.1);
    col+=ray*(.11*flare*spray+1.2*spray*wake*(.18+.39*ridge));
    col+=pale*wake*flow*(.47+.76*part);
    col+=ray*tide*flow*(.61+.39*full);
    col+=pale*tide*ridge*part*dLobe(lens)*(.14+.59*pressure);
    col+=vec3(.22,.88,.67)*dLobe(u*7.)*dLobe(across*24.)*(.08+.19*flare+.28*pressure);
    return col*medium+lit;
  }`,Ne=`  vec3 gillScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=ugTime(),x=.5+(uv.x-.5)*ugHand(),y=uv.y;
    vec2 p=vec2(x*uAspect,y);
    vec4 sea=dTap(p*vec2(5.2,6.)+vec2(.123*t,uSeed*11.));
    vec4 veil=dTap(p*vec2(15.,11.)+sea.xy*1.35+vec2(-.14*t,.071*t));
    vec4 detail=dTap(p*vec2(39.,25.)+veil.yz*.91-vec2(.19*t,0.));
    float s=(p.x-.37*uAspect)/max(.13,1.2-y);
    float rays=dTap(vec2(7.*s+.15*t,sea.z+.089*t)).w;
    float stem=dTap(vec2(19.*s+.23*t,veil.z)).g;
    float light=dLobe(s*1.76)*(.07+.61*rays*rays+.29*stem*stem);
    vec3 deep=vec3(.003,.029,.078)+vec3(.008,.154,.224)*(.11+.68*sea.y+.23*veil.x);
    vec3 c=deep+vec3(.124,.68,.81)*(.078+.31*light)*(.25+.89*y*y);
    float windows=dLobe((sea.w+.206*veil.r+.073*detail.x-.617)*15.);
    c+=vec3(.031,.47,.444)*windows*(.17+.75*light)*(.12+.19*high);
    float motes=dDust(p-vec2(.015,.022)*t,21.,.93*t,.089);
    float spores=dDust(p+vec2(.016,-.011)*t,51.,t,.069);
    c+=vec3(.44,.887,.93)*(.61*motes+.31*spores)*(.37+.45*full+.31*high);
    if(y>.65)c=mix(c,ugChannel(c,vec2(x,y),0.,t,full,high),smoothstep(.65,.76,y));
    if(high>.5&&y<.35){
      vec2 lower=vec2(1.-x,1.-y+.046);
      vec3 through=ugChannel(c,lower,1.,t,full,high);
      c=mix(c,through,.87*dFall(.254,.35,y)*smoothstep(.42,1.2,t));
    }
    float shade=.48+.33*full+.19*high;
    return c*shade*(.39+.61*smoothstep(.0,.108,y));
  }`;var I=`
${Ie}
${De}
${Ge}
`,qe=`
${Oe}
${$e}
${Ne}
`;var Ve=`  float coalTime(){return uAge*(uB==1.?1.11:uB==4.?.933:1.);}
  float coalHand(){return uSeed>.54?-1.:1.;}
  float brPulse(float v){return exp2(-v*v);}
  float brSeat(float branch){return .172+.047*sin(13.*uSeed)+branch*.105;}
  float brColumn(float y,float t,float branch){
    float wave=uSeed*8.71+branch*3.81;
    float into=smoothstep(.112,.355,y);
    float open=smoothstep(.736+.047*branch,1.03+.018*branch,y);
    float reach=(uB==7.?.652:.483)-.219*branch+.109*sin(2.27*t+wave)+.064*sin(y*24.-2.7*t+wave);
    float tilt=.016*sin(y*23.-t*2.21+wave)+.023*cos(y*12.-t*1.6+wave)+.031*sin(36.*y-t*3.+wave)*smoothstep(.70,.86,y);
    return mix(brSeat(branch),.047,into)+tilt*(.1+.79*into)+open*reach;
  }`,We=`  // x = ignition time relative to the front, y = start height,
  // z = local fuel, w = time since the foot caught fire.
  vec4 brEvent(float t,float branch){
    float full=step(2.5,uTier);
    float tail=step(3.07,t);
    float span=4.96+.58*uSeed;
    float loop=mod(max(.0,t-3.07),span);
    float start=.258+full*(.682-.064*branch);
    float tip=mix(start,.291+full*(.59-.034*branch),tail);
    float launch=mix(.89,1.02+branch*1.86,tail);
    float a=mix(t,loop,tail)-launch;
    float duration=.51+full*(.43+.137*branch);
    return vec4(a,tip,mix(1.,.55,tail),a-duration);
  }`,Ke=`  vec3 cinder(float t,vec4 r,float i){
    float high=step(3.5,uTier),full=step(2.5,uTier);
    float branch=high*step(.52,r.x);
    float late=step(3.07,t);
    float launch=1.44+.41*full+.137*branch;
    float initial=mix(.04,launch,step(.21,r.y));
    float dt=t-initial-.237*r.z;
    float age=dt;
    if(late>.5){
      age=mod(t-3.07,4.96+.58*uSeed)-launch-.17-1.86*branch-.31*r.z;
    }
    float heat=1.-.34*late;
    float rise=max(.0,age);
    float lift=rise*(.24+.59*r.w)*(.48+.52*high)*heat/(1.+rise*1.11);
    float y=.121+lift;
    float offset=(r.y-.47)*.16+.11*sin(6.*rise+r.z*5.)*rise+(r.z-.53)*rise*.54;
    float x=mix(brSeat(branch),brColumn(y,t,branch),.74*smoothstep(.0,.214,lift))+offset;
    float glow=smoothstep(.0,.07,age)*(1.-smoothstep(.29,.90,age));
    glow*=.64+.34*r.x+.17*sin(t*11.+r.z*72.);
    if(r.y<.23&&full>.5){
      // A few specks of hot soot stay in the outgoing gas even while
      // the flame front travels towards them from above.
      float drift=fract(r.w+t*(.139+.057*r.z));
      y=.131+drift*.906;
      x=brColumn(y,t,branch)+.16*(r.z-.53)+.029*sin(t*3.+r.x*16.);
      glow=smoothstep(.0,.12,drift)*(1.-smoothstep(.739,1.,drift))*(.27+.18*r.w+.11*sin(4.2*t+19.*r.x));
    }
    return vec3((x-.5)*uAspect*coalHand()*(1.-2.*branch),y-.5,glow*(r.y<.23&&full>.5?1.:heat));
  }`,je=`  // Slow, broad rolls of gas at the top. Counter-rotating ridges in a
  // continuously ascending domain keep the unlit plume visible.
  vec3 brPlume(vec3 sky,vec2 p,float b,float t,float full,float high){
    float y=p.y,seed=7.*uSeed+3.62*b;
    float route=brColumn(y,t,b);
    float offset=(p.x-route)*uAspect;
    float summit=smoothstep(.721,.958,y);
    float blade=.043+.023*full+.029*summit-.013*b;
    if(abs(offset)>.246||y<.067||(full<.5&&y>.427))return sky;
    float vent=t*1.12+.36*(1.-exp(-1.48*t));
    vec2 st=vec2((p.x*uAspect-.25*offset)*10.+seed,9.34*y-vent);
    float u=sin(6.34*y-1.6*t+seed);
    vec4 cloud=dTap(st+vec2(-.24*vent,.11*seed));
    vec2 warp=vec2(cloud.w-.5,cloud.x-.5);
    vec4 puff=dTap(st*1.93+1.92*warp+vec2(seed,-.53*vent));
    vec2 eddy=vec2(puff.w-.5,.5-puff.z);
    vec2 vortex=st+.43*warp+.31*eddy;
    vec4 roll=dTap(2.71*vortex+.67*warp+vec2(seed,-.21*vent));
    vec4 turn=dTap(4.51*vortex+1.41*roll.yw+vec2(.113*t,seed));
    vec4 curl=dTap(8.62*vortex+1.54*turn.xy+roll.yz);
    vec4 wisp=dTap(vortex*vec2(16.,16.3)+1.27*curl.rg+turn.w);
    float density=.28*cloud.w+.34*puff.g+.22*roll.y+.088*turn.x+.052*curl.g+.02*wisp.z;
    float outer=offset/blade+2.92*(density-.5)+.48*(puff.w-.5)+.27*u;
    float bed=dLobe(outer*1.08);
    float thick=.32*cloud.y+.26*puff.r+.22*roll.w+.127*turn.w+.052*curl.y+.021*wisp.r;
    float drift=thick-.162*outer*outer+.12*(density-.52);
    float dark=smoothstep(.132,.48,drift);
    float depth=smoothstep(.29,.607,drift);
    float body=bed*(.16+.84*dark);
    vec4 event=brEvent(t,b);
    float time=event.x;
    float life=event.z;
    float height=event.y;
    float span=event.x-event.w;
    float a=sat((height-y)/(height-.123));
    float at=time-span*(1.16*a-.16*a*a);
    float progress=at+.125*(turn.z-.5)+.055*(curl.r-.5)+.258*(density-.5);
    float wet=dFall(height-.003,height+.095,y);
    float match=dLobe((time-.018)*8.8)*dLobe((y-height)*19.);
    float ign=smoothstep(-.083,.018,progress)*dFall(.046,.407,progress)*wet;
    float front=ign*life;
    float hot=dLobe((progress-.051)*8.)*life*wet;
    float initial=smoothstep(.0,.16,t)*dFall(.236,.684,t);
    float release=smoothstep(-.091,.055,event.w)*dFall(.13,.83,event.w);
    float flame=initial*.88+release*life;
    float feed=dLobe((y-.123)*5.37);
    float plume=smoothstep(.11,.205,y)*dFall(.39,.63,y);
    float heightMask=dFall(.243+full*.55,.427+full*.62,y);
    float open=smoothstep(.0,.69,t)*(.75+.14*full+.11*high);
    float shadow=smoothstep(.139,.42,t)*dFall(.48,.813,t);
    float slip=.49+.26*full+.25*high;
    float smoke=smoothstep(.067,.15,y)*heightMask;
    smoke*=dFall(.193,.26,abs(offset));
    float light=.19+.48*roll.w+.29*turn.w+.14*curl.y;
    float scattering=dLobe((drift-.341)*11.16)*(.28+.72*light);
    float shimmer=dLobe((density-.47)*18.)*.56+.44*curl.w;
    float occlude=body*(.135+.26*shadow+.117*depth);
    float billow=.46*roll.z+.27*turn.z+.18*curl.x+.09*wisp.w;
    float silk=dLobe((billow-.561)*15.)*(.38+.57*curl.w);
    vec3 soot=vec3(.031,.025,.043)+vec3(.201,.162,.211)*(1.-depth)*light;
    soot+=vec3(.168,.139,.205)*(.52*silk+.81*billow*billow)*(.62+.46*light);
    soot+=vec3(.182,.036,.017)*billow*bed*exp2(-abs(y-.148)*5.);
    float silver=dLobe((drift-.261)*32.)*light;
    float cover=smoothstep(.057,.34,drift);
    soot+=vec3(.254,.242,.33)*scattering*(.13+.18*shimmer);
    soot+=vec3(.322,.269,.19)*silver*(.09+.29*wisp.r);
    vec3 mixAir=mix(sky,soot,cover*open);
    mixAir*=1.-occlude*(.4+.47*shadow);
    float after=smoothstep(.0,.27,progress)*dFall(.19,.67,progress)*wet*life;
    float fire=front+flame*feed;
    float sheet=dLobe((drift-.367)*19.)*(.49+.51*curl.y);
    float licks=bed*(.54*roll.z+.49*turn.y+.14*curl.x+.16*wisp.z);
    float vein=bed*smoothstep(.21,.49,drift)*(.21+.47*light+.52*shimmer);
    float hotspot=body*(match*life+hot);
    float core=fire*(vein*.76+sheet*1.35+.54*licks)+.71*hotspot;
    float edge=dLobe((drift-.396)*62.);
    float ridge=dLobe((drift-.497)*36.);
    float ragged=clamp(.37+.91*roll.g+.46*curl.r-.37*cloud.y,0.,1.51);
    float heat=core*ragged+fire*(.53*edge+.27*ridge);
    // Small translucent internal gaps break up large hot lobes.
    float wrinkles=.22+.98*smoothstep(.335,.8,billow)+.29*silk;
    float orange=heat*(.31+.21*wrinkles)+.19*hotspot;
    float hair=sheet*(.29+.52*silk)+.48*edge+.32*ridge;
    float flash=fire*hair*(.36+.46*thick);
    vec3 flameHue=brFlame(orange*wrinkles+.56*flash);
    flameHue+=vec3(.96,.306,.035)*flash*(.32+.68*light);
    flameHue+=vec3(.57,.076,.007)*heat*(.22+.22*turn.g);
    flameHue+=vec3(.32,.027,.005)*dLobe(outer*.74)*fire;
    flameHue+=vec3(1.,.413,.089)*hotspot*(.24+1.14*edge);
    flameHue+=vec3(.91,.048,.013)*bed*(.167*fire+.18*match*life+.061*after);
    flameHue+=brFlame((.71*flame*plume+.52*after)*licks*sheet);
    mixAir+=flameHue*slip;
    mixAir+=vec3(.96,.22,.091)*bed*match*life*(.27+.84*sheet);
    mixAir+=vec3(.37,.098,.039)*scattering*cover*(.18+.36*flame+.26*feed+.21*high);
    float flare=brPulse(7.86*(event.w-.27))*life*high;
    mixAir+=vec3(.26,.073,.039)*scattering*flare;
    return mix(sky,mixAir,smoke);
  }`,Xe=`  vec3 brHearth(vec3 c,vec2 p,float t,float full,float high){
    float x=p.x,y=p.y;
    vec2 grain=vec2(x*uAspect,y)*vec2(15.,32.)+uSeed*18.;
    vec4 rock=dTap(grain);
    vec4 chips=dTap(grain*2.72+rock.yz*1.36);
    vec4 pits=dTap(grain*8.19+chips.rg*1.57);
    vec4 ash=dTap(grain*17.77+pits.zx*1.6);
    float profile=dTap(vec2(grain.x*.73,18.+uSeed*7.)).g;
    float strata=dTap(vec2(grain.x*3.4,1.+profile*.77)).r;
    float slope=.133+.059*(profile-.5)+.029*(strata-.5)+.006*(pits.r-.46);
    float fracture=y-slope;
    float above=smoothstep(-.005,.004,fracture);
    float channel=.59*rock.z+.251*chips.w+.097*pits.w+.062*ash.z-.5;
    float seam=dLobe(channel*26.);
    float lip=dLobe((fracture+.003)*101.);
    float seat=brSeat(0.);
    float dist=abs(x-seat);
    float opposite=abs(1.-x-brSeat(1.));
    float first=dLobe(dist*4.53),other=high*dLobe(opposite*5.89);
    float tA=brEvent(t,0.).w,tB=brEvent(t,1.).w;
    float lit=brEvent(t,0.).z;
    float hit=first*dLobe((tA-.056)*4.9)+other*dLobe((tB-.07)*5.8);
    float rest=.56+.29*sin(7.*x+2.81*t)+.15*sin(17.*x-1.3*t);
    float breathe=.21*rest*smoothstep(2.44,3.09,t);
    float warm=first+other;
    float power=lit*hit*1.09+(.29+.33*dFall(.18,.57,t)+breathe)*warm;
    float dark=1.-.86*smoothstep(.14,.51,t)*dFall(.85,1.58,t);
    float kindle=power*dark;
    float tail=fracture*(1.-.32*high);
    vec3 halo=vec3(.82,.049,.013)*power*dLobe(tail*16.)*(.47+.5*chips.y);
    c+=halo*(.13+kindle);
    vec3 coal=vec3(.009,.006,.012)+vec3(.147,.068,.06)*(.43*rock.y+.54*pits.w)*(.4+.49*ash.y);
    float heat=(seam*(.31+.69*chips.x)+lip*.82+.21*dLobe(channel*11.))*kindle;
    coal+=brFlame(heat)+vec3(.91,.098,.012)*lip*(.08+.75*power);
    coal+=vec3(.35,.08,.029)*kindle*dLobe(tail*16.)*(.18+.66*chips.z);
    vec3 ridge=mix(coal,c,above);
    float split=brPulse((tA-.42)*3.74)*high*lit;
    float spread=brPulse((x-.17-.927*tA)*5.96)*split;
    ridge+=vec3(1.08,.28,.067)*spread*(.54+1.42*seam)*dLobe(tail*14.);
    ridge+=brFlame((.7+.53*ash.g)*lip*kindle);
    return mix(c,ridge,dFall(.26,.34,y));
  }`,Ye=`  vec3 coalScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=coalTime(),x=.5+(uv.x-.5)*coalHand(),y=uv.y;
    vec2 p=vec2(x,y);
    vec2 air=vec2(x*uAspect,y);
    vec4 soot=dTap(air*vec2(4.1,6.5)+vec2(4.*uSeed,-.109*t));
    vec4 fog=dTap(air*vec2(8.2,17.)+soot.xw*1.5-vec2(.0,.31*t));
    float weight=.49+.34*full+.17*high;
    float summit=dLobe((y-.89)*6.4);
    vec3 c=vec3(.013,.006,.022)+vec3(.113,.047,.06)*(.28+.69*soot.y+.23*fog.x);
    c+=vec3(.143,.071,.092)*(.64+.4*fog.r)*summit*full;
    float ash=dDust(air-vec2(.004,.034)*t,24.,t,.084);
    float far=dDust(air-vec2(.012,.062)*t,46.,t,.082);
    c+=vec3(.812,.61,.424)*(.32*ash+.22*far)*weight;
    c=brPlume(c,p,.0,t,full,high);
    if(high>.5)c=brPlume(c,vec2(1.-x,y),1.,t,full,high);
    if(y<.34)c=brHearth(c,p,t,full,high);
    return c*(.41+.59*weight)*(.37+.63*smoothstep(.0,.113,y));
  }`;var D=`
${Ve}
${We}
${Ke}
`,Qe=`
${ne}${je}
${Xe}
${Ye}
`;var Ze=`
  ${se}
  ${I}
  ${qe}
  ${D}
  ${Qe}
  ${F}
  ${He}
  ${z}
  ${Fe}
  vec3 renderScene(vec2 uv){
    if(uA==1.)return titheScene(uv);
    if(uA==9.)return samaraScene(uv);
    if(uA==6.)return gillScene(uv);
    return coalScene(uv);
  }
`,Tt=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA;
  ${v}
  varying vec2 spot;
  varying vec3 radiance;
  ${I}
  ${D}
${Me}
${Be}
  void main(){
    float i=float(gl_InstanceID);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    vec4 r=sprayRandom(i+1.);
    vec2 loc,prev;
    float size,lifetime;
    vec3 color;
    if(uA==6.){
      float t=ugTime();
      float bank=high*step(88.,i);
      float lane=(r.y-.5)*1.74;
      vec3 now=throughGill(t,bank,r,lane);
      vec3 before=throughGill(t-.014,bank,r,lane);
      vec4 pump=ugPump(t,bank);
      loc=now.xy;prev=before.xy;
      size=.00071+.00141*r.w*r.w;
      color=mix(vec3(.33,.86,1.),vec3(.79,1.,.46),r.z*r.z);
      lifetime=now.z*(.41+.68*r.w+.21*pump.y+.31*pump.x);
    }else{
      float t=coalTime();
      vec3 now=cinder(t,r,i);
      vec3 before=cinder(t-.014,r,i);
      loc=now.xy;prev=before.xy;
      color=mix(vec3(1.14,.169,.014),vec3(1.41,.898,.27),r.w*r.w);
      size=.00072+.00156*r.w*r.w;
      lifetime=now.z;
    }
    vec2 dir=loc-prev;
    float d=length(dir);
    vec2 along=d>.000001?dir/d:vec2(0.,1.);
    float lengthPx=size+min(.006,d*.62);
    spot=position.xy*2.;
    vec2 here=loc+along*lengthPx*(spot.y-1.)*1.86+vec2(-along.y,along.x)*size*spot.x*2.23;
    float fade=smoothstep(.07,.33,uAge);
    if(uTier<2.5)fade*=1.-smoothstep(1.72,2.29,uAge);
    radiance=color*lifetime*fade*(.46+.29*full+.25*high);
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(here*vec2(2./uAspect,2.),centre.z/max(.001,centre.w),1.);
    radiance*=enteredPlane(gl_Position.xy);
  }
`,wt=`
  precision highp float;
  varying vec2 spot;
  varying vec3 radiance;
  void main(){
    float f=dot(spot,spot);
    float core=exp2(-11.*f)+.24*exp2(-4.*f);
    gl_FragColor=vec4(radiance,core*(.78+.22*spot.y));
  }
`;function Je(r){let e=new b;e.setAttribute("position",new g([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),e.setIndex([0,1,2,2,1,3]),e.instanceCount=0;let t=new p({name:"ManaSuspension",vertexShader:Tt,fragmentShader:wt,uniforms:r,blending:E,depthWrite:!1,depthTest:!0,transparent:!0,toneMapped:!1}),a=new f(e,t);return a.position.z=.008,a.frustumCulled=!1,a.renderOrder=-1,a.visible=!1,a}var et=`  vec4 wgHash(float id){
    vec4 n=fract((id+uSeed*17.3)*vec4(.1071,.1173,.0927,.1389));
    n+=dot(n,n.wzyx+21.42);
    return fract((n.yxwy+n.xzzw)*n.zyxx);
  }`,tt=`  void main(){
    float id=float(gl_InstanceID);
    float row=floor(id/12.);
    float idx=id-row*12.;
    float wood=1.-step(.5,idx);
    float a=position.x,v=position.y;
    vec4 r=wgHash(id+2.),line=wgHash(167.+row);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float t=wgTime();
    float hand=1.-2.*mod(row,2.);
    float depth=step(3.5,row);
    float lower=step(5.5,row)*(1.-step(7.5,row));
    float near=step(7.5,row);
    float origin=hand>.0?-.09:1.09;
    float span=.456+.143*line.y-.225*depth-.087*near;
    if(row<.5)span=.535+.074*line.x;
    if(row==1.)span=.48+.122*line.x;
    if(lower>.5)span=.37+.132*line.x-.092*mod(row,2.);
    float mount=(idx-.47+.51*(r.x-.5))/10.7;
    float k=mix(.18+.82*mount,a,wood);
    float x=origin+k*hand*span;
    float base=.867+.088*line.r-.074*near;
    float end=.866+.027*(line.z-.5)-.026*depth;
    if(row==2.||row==3.){base=.993-.033*line.z;end=1.039-.029*line.r;}
    if(lower>.5){base=.083+.056*line.z;end=.144+.069*line.y-.064*mod(row,2.);}
    float late=.046*depth+.038*line.g+.066*near+.215*lower;
    vec4 lamp=wgContact(t);
    vec4 pressure=wgContact(t-late);
    float transmit=wgBell((x-pressure.x)*2.63);
    float rebound=pressure.w;
    float load=wgWeight(x,pressure);
    float bend=k*(.58+.42*k);
    float displacement=(-.05*load+.037*rebound*transmit)*bend;
    float arch=(.011+.013*line.b)*(mod(row,3.)<1.?1.:-1.);
    float y=mix(base,end,k)+arch*sin(3.14159*k)+.006*sin(6.28*k)*k;
    if(lower>.5)displacement=.021*bend*(rebound-load);
    y+=displacement;
    float turn=mod(idx,2.)*2.-1.;
    float slope=(end-base+3.14159*arch*cos(3.14159*k))/(span*uAspect);
    float press=mix(load,.48*load+rebound*.32,lower);
    float attitude=.205+.92*r.z+.143*sin(idx*2.31);
    float hang=.105*sin(2.53*idx+line.w*5.9)-.28*near;
    float air=sin(1.38*t+line.z*5.7-1.31*k)+.43*sin(2.19*t+r.w*2.8);
    float breeze=.061*air*(.42+.58*lower)*smoothstep(1.64,2.91,t);
    float angle=slope+turn*attitude+hang-.61*press+.31*rebound*transmit+breeze;
    float len=(.034+.042*r.y)*(.92+.18*depth+.39*near);
    float ratio=.128+.133*r.w;
    float width=sin(3.14159*a);
    float silhouette=pow(max(.0001,width),.68+.37*r.y);
    silhouette*=1.+(.57-a)*(.24+.58*r.x)+v*.078*sin(6.28*a+11.*r.x);
    float curl=(r.z-.47)*.33*width+.027*sin(6.28*a+r.z*4.)*width;
    float twist=(.89+.18*sin(4.42*a+r.w*11.))+v*.11*cos(a*3.+r.w);
    float lateral=ratio*v*silhouette*twist+curl;
    vec2 blade=len*vec2(a*cos(angle)-lateral*sin(angle),a*sin(angle)+lateral*cos(angle));
    vec2 stem=vec2(.0,v*(.00348-.00222*k)*(.84+.53*line.w));
    vec2 p=vec2(x*uAspect,y)+mix(blade*vec2(hand,1.),stem,wood);
    // Leave irregular apertures rather than closing a wreath around the card.
    if(wood<.5 && ((depth>.5&&r.x<.30)||(near>.5&&mod(idx,3.)==1.))){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec2 ray=p-vec2(lamp.x*uAspect,lamp.y);
    float incident=wgBell(length(ray)*9.2);
    float gap=wgBell(ray.x*6.);
    float flash=lamp.w*gap*(.35+.65*high)+.41*lamp.z*incident;
    if(lower>.5){
      incident=gap*(.24+.43*wgBell((t-1.73)*3.01))+.067;
      flash=rebound*(.37+.45*gap);
    }
    float orientation=.46+.36*cos(2.4*angle+1.7*r.y+3.7*press)+.15*turn;
    float pass=clamp(orientation+.42*flash+.32*incident,.02,1.);
    vBlade=vec4(a,v,wood,r.w);
    vLight=vec4(incident,flash,pass,gap);
    vAir=vec3(.27+.66*r.x,near,lower);
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4((2.*p.x/uAspect-1.)*wgSide(),2.*p.y-1.,centre.z/max(.001,centre.w),1.);
    vPassage=enteredPlane(gl_Position.xy);
  }`,rt=`  void main(){
    float a=vBlade.x,v=vBlade.y,wood=vBlade.z,r=vBlade.w;
    float near=vAir.y,low=vAir.z;
    float light=vLight.x,flare=vLight.y,pass=vLight.z;
    float shade=.27+.59*pass;
    vec2 uv=vec2(13.*a,2.6*v)+83.3*r;
    vec4 fibre=texture2D(uNoise,uv/256.);
    vec4 cells=texture2D(uNoise,(2.73*uv+1.7*fibre.xy)/256.);
    float contour=abs(v)+.035*(fibre.w-.5);
    float rim=smoothstep(.73,.97,contour);
    // Integrate the midrib over the pixel as a blade turns edge-on.
    // Measure side veins before wrapping the phase or staggering the halves.
    float dv=19.*fwidth(v);
    float energy=inversesqrt(1.+.096*dv*dv);
    float centre=energy*exp2(-pow(abs(v)*19.*energy,2.));
    float ribs=(a-.21*abs(v)-.043*v*v+.008*fibre.y)*(6.5+4.*r);
    float width=fwidth(ribs);
    float distanceToRib=abs(fract(ribs+.5*step(.0,v))-.5);
    float aa=max(.063,min(.42,.51*width));
    float web=1.-smoothstep(.077-aa,.077+aa,distanceToRib);
    // The original smooth stripe covers .014 + .14 of each period.
    web=mix(web,.154,smoothstep(.15,.68,width));
    float vein=centre+.36*web*(1.-.64*abs(v));
    float facet=.23+.71*smoothstep(-.13,.31,v)+.12*cos(a*5.8+r*13.);
    float flesh=.64+.14*fibre.z+.094*cells.x+.27*facet;
    vec3 sap=vec3(.029,.192,.052)+vec3(.098,.21,.022)*vAir.x;
    vec3 pale=vec3(.94,.92,.17),straw=vec3(1.,.811,.34);
    float thin=pass*(.53+.47*facet);
    vec3 c=mix(vec3(.006,.052,.026),sap,shade)*flesh*(.77+.32*thin);
    c+=pale*thin*thin*(.17+.33*light+.41*flare)*flesh;
    c+=vec3(.64,.93,.25)*(vein*.39+rim*.37)*(.32+.6*thin)*(.34+light+.62*flare);
    c+=straw*exp2(-35.*abs(v+.19-.32*sin(a*2.91+r*4.)))*(.038+.142*light)*pass;
    c+=straw*(.19*light+.35*flare)*(.3+.7*pass)*(.71+.33*cells.y);
    c*=1.-near*.51;
    c*=1.-.28*low;
    c=mix(c,mix(vec3(.068,.077,.016),vec3(.91,.689,.145),shade*(.23+.91*light+.39*flare))*(.59+.42*facet),wood);
    c+=straw*(.071+.13*rim)*vLight.w*flare;
    float peak=max(max(c.r,c.g),c.b);
    c/=1.+max(.0,peak-.84)*.88;
    float opacity=smoothstep(.03,.37,uAge);
    if(uTier<2.5)opacity*=1.-smoothstep(1.68,2.29,uAge);
    float feather=1.-smoothstep(.74-.18*near+.14*wood,1.,contour);
    gl_FragColor=vec4(c,opacity*feather*vPassage);
  }`;var kt=`
  uniform float uAge,uTier,uSeed,uAspect,uB;
  ${v}
  varying vec4 vBlade;
  varying vec4 vLight;
  varying vec3 vAir;
  varying float vPassage;
  ${le}
${et}
${tt}
`,Rt=`
  precision highp float;
  uniform float uAge,uTier;
  uniform sampler2D uNoise;
  varying vec4 vBlade;
  varying vec4 vLight;
  varying vec3 vAir;
  varying float vPassage;
${rt}
`;function at(r){let e=new b,t=[],a=[];for(let n=0;n<=16;n++)t.push(n/16,-1,0,n/16,1,0),n<16&&a.push(2*n,2*n+1,2*n+2,2*n+2,2*n+1,2*n+3);e.setIndex(a),e.setAttribute("position",new g(t,3)),e.instanceCount=120;let s=new p({name:"ManaBoughs",uniforms:r,vertexShader:kt,fragmentShader:Rt,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:A});s.forceSinglePass=!0;let l=new f(e,s);return l.frustumCulled=!1,l.position.z=.008,l.renderOrder=-1,l.visible=!1,l}var ot=`  vec4 sampleDrop(float id){
    vec4 r=fract((id+13.*uSeed)*vec4(.1031,.13787,.0998,.11369));
    r+=dot(r,r.ywxz+19.19);
    return fract((r.xxyz+r.yzzw)*r.zywx);
  }`,it=`  vec2 molten(float t,vec4 rnd,float high,float spare,float ember){
    float part=t+ember*(.2-rnd.y*.28);
    float beat=.88;
    float start=.235+.285*rnd.x;
    float dt=max(0.,part-start);
    float speed=.24+.64*rnd.y;
    float mass=.46+.51*rnd.x;
    float x=.108+.014*rnd.x+dt*speed;
    float startY=.737+.087*rnd.z;
    float up=.47+.31*rnd.w;
    float y=startY+(up-mass*dt)*dt;
    float free=max(0.,part-beat);
    float run=free*free/(free+.085);
    // Free droplets continue falling. The rest land in the same hot fold,
    // then leave with different speeds according to mass and distance.
    float catchAt=beat+(1.-high)*(.25*rnd.z-.14);
    float grip=smoothstep(catchAt,catchAt+.18+.07*rnd.x,part)*(1.-spare);
    x+=grip*run*(.61+.61*rnd.z-.34*rnd.x);
    float ridge=forgeCrest(x,forgeTime());
    float lane=ridge+(.013+.061*rnd.w)*(1.-.52*run)-.123*run*run+.012*sin(22.*x+rnd.y*19.);
    return vec2(x,mix(y,lane,grip));
  }`,st=`  vec2 crumble(float phase,vec4 r,float side){
    float k=clamp(phase,0.,1.);
    float start=mix(.068+.238*r.x,.284+.139*r.x,side);
    float x=mix(start,.027+.044*r.y,smoothstep(.0,.39,k));
    x+=.017*sin(k*9.+r.z*5.)+.011*cos(k*18.+r.x*4.);
    float end=leafRoot(phase)+.041*(r.x-.42);
    x=mix(x,end,smoothstep(.875,1.,k));
    x=mix(x,1.-x,side);
    float y=mix(.922+.039*r.z-.032*r.x-.064*side,.109,k*(.29+.71*k));
    return vec2(x,y);
  }`;var St=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA,uCut;
  ${v}
  varying vec2 vLocal;
  varying vec4 vMatter;
  varying float vHeat;
  ${ce}
  ${pe}
${ot}
${it}
${st}
  void main(){
    float id=float(gl_InstanceID);
    vec4 r=sampleDrop(id+1.);
    float full=step(2.5,uTier),high=step(3.5,uTier);
    vec2 pos,prior;
    float size,fade,tilt,stretch,hand,thin;
    float spark=1.-step(5.,uA);
    if(spark>.5){
      float a=forgeTime();
      float second=step(1.89,a);
      float duration=2.77+r.z*.92;
      float time=mix(a,mod(a-1.89+r.w*2.61,duration),second);
      float loose=step(.82,r.z);
      float spare=max(loose,second*step(.54,r.y));
      pos=molten(time,r,high,spare,second);
      prior=molten(time-.014,r,high,spare,second);
      hand=forgeSign();
      float launch=.235+.285*r.x-second*(.2-r.y*.28);
      float end=mix(1.18+.36*r.w,1.41+.42*r.z,high);
      fade=smoothstep(launch,launch+.095,time)*(1.-smoothstep(end-.27,end,time));
      fade*=mix(1.,.29+.54*forgeCatch(a),second)*mix(1.,smoothstep(1.89,2.55,a),second);
      float count=(10.+23.*full+48.*high)*(1.-second*.49);
      fade*=1.-step(count,id);
      size=.00112+.00358*r.w*r.w+.00104*high*r.y;
      stretch=.39+.41*high;
      tilt=0.;
      thin=.91;
      vHeat=.48+.23*r.x+.55*(1.-spare)*fg((time-.96)*4.);
    }else{
      float t=leafTime();
      float late=step(2.25,t);
      float cycle=3.43+1.57*r.w;
      if(id<.5)r=vec4(.42,.93,.53,.66);
      float start=.39+.29*r.z;
      float when=leafLanding()+step(.5,id)*(.52*r.x+.13*r.w);
      float phase=mix((t-start)/(when-start),mod(t-2.25+r.y*3.44,cycle)/(2.24+.62*r.y),late);
      float side=step(.77,r.z)*high;
      pos=crumble(phase,r,side);
      prior=crumble(phase-.007,r,side);
      hand=leafSign();
      fade=smoothstep(.0,.084,phase)*(1.-smoothstep(.969,1.,phase));
      fade*=mix(1.,.59*smoothstep(2.25,2.89,t),late);
      fade*=1.-step((5.+10.*full+23.*high)*(1.-.49*late),id);
      size=.00151+.00485*r.y*r.y+.00054*high;
      stretch=.04;
      tilt=phase*(4.+4.5*r.w)+r.x*8.;
      thin=.21+.79*abs(sin(tilt+.3));
      vHeat=.21+.64*r.z+.62*smoothstep(.84,.981,phase);
    }
    if(fade<.001){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    vec2 delta=(pos-prior)*vec2(uAspect*hand,1.);
    float speed=length(delta);
    vec2 aim=delta/max(speed,.000001);
    if(spark<.5)aim=vec2(cos(tilt),sin(tilt));
    float tail=min(.026,speed*stretch);
    vec2 wh=vec2(size*3.9+tail,size*3.9*thin);
    vec2 offset=position.xy*wh*2.;
    vLocal=offset/vec2(size,size*thin);
    vec2 world=vec2((pos.x-.5)*uAspect*hand,pos.y-.5);
    world+=aim*(offset.x-tail*.84)+vec2(-aim.y,aim.x)*offset.y;
    vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
    gl_Position=vec4(world*vec2(2./uAspect,2.),centre.z/max(.001,centre.w),1.);
    fade*=enteredPlane(gl_Position.xy);
    vMatter=vec4(fade,tail/size,spark,r.x);
  }
`,Ct=`
  precision highp float;
  varying vec2 vLocal;
  varying vec4 vMatter;
  varying float vHeat;
  uniform float uTier,uAge;
  void main(){
    vec2 q=vLocal;
    float len=vMatter.y;
    q.x-=len*.84;
    float drag=clamp(-q.x/max(.3,len*1.67),0.,1.);
    vec2 tip=q;
    tip.x+=drag*len*1.67;
    float k=dot(tip,tip);
    float env=vMatter.x*smoothstep(.0,.21,uAge);
    if(uTier<2.5)env*=1.-smoothstep(1.75,2.30,uAge);
    vec3 c;
    if(vMatter.z>.5){
      float f=exp2(-k*1.6)*(1.-drag);
      float glow=exp2(-k*.31)*(.25-.17*drag);
      c=vec3(1.,.19,.018)*(glow+f*.89)+vec3(1.,.78,.39)*f*f*vHeat;
      c+=vec3(1.,.98,.82)*exp2(-k*8.)*.74*vHeat;
    }else{
      float nick=.85+.22*sin(q.y*5.+vMatter.w*27.);
      float piece=1.-smoothstep(.59,1.33,abs(q.y)+abs(q.x+.22*q.y)*nick*.81);
      c=mix(vec3(.92,.42,.07),vec3(.79,1.,.32),smoothstep(.82,1.21,vHeat));
      c*=vHeat*(piece+.19*exp2(-k*.32))*(.69+.28*q.y);
    }
    gl_FragColor=vec4(c,env);
  }
`;function nt(r){let e=new b;e.setIndex([0,1,2,2,1,3]),e.setAttribute("position",new g([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),e.instanceCount=81;let t=new p({name:"ManaScatter",uniforms:r,vertexShader:St,fragmentShader:Ct,transparent:!0,blending:E,depthWrite:!1,depthTest:!0,toneMapped:!1}),a=new f(e,t);return a.frustumCulled=!1,a.position.z=.008,a.renderOrder=-1,a.visible=!1,a}var Et={"sakura-clow":["sakura","tomoyo","syaoran","touya","kaho","kerberos"],"sakura-cards":["yukito","nakuru","spinel-sun","eriol","clow","sakura"]},Pt=Object.entries(Et).flatMap(([r,e])=>{let t=r==="sakura-cards";return e.map((a,s)=>({setId:r,id:(t?"sakura":"clow")+"-character-"+a,serial:(t?"SAKU-":"CLOW-")+((t?55:54)+s)}))}),Da=new Set(Pt.map(r=>r.id));var lt={id:"pokemon",shortName:"\u5B9D\u53EF\u68A6",accentColor:"#60a5fa",defaultAspectRatio:.716,defaultCornerRadiusRatio:.053,setPrefix:"pokemon-",audioStyle:"tcg",backdropTheme:0,totemKind:"pokeball",totemScaleMul:1.12,landingGlbUrl:"./assets/models/pokeball.glb",bgmUrl:"./assets/bgm/pokemon.mp3",packBannerPrefix:"POK\xC9MON TCG",packMidTone:"#1B3568",packCrimpTone:"#22407A",setPackToneOverrides:{"pokemon-neo1":{midTone:"#10244A",crimpTone:"#19366B"},"pokemon-xy7":{midTone:"#0C3028",crimpTone:"#144A3E"},"pokemon-sm12":{midTone:"#2E1C52",crimpTone:"#442A78"},"pokemon-swsh7":{midTone:"#0F343A",crimpTone:"#164951"},"pokemon-sv3pt5":{midTone:"#3A2449",crimpTone:"#4E3161"},"pokemon-sv8pt5":{midTone:"#241645",crimpTone:"#382269"},"pokemon-cel25":{midTone:"#11254E",crimpTone:"#19346B"}},enterLabel:"\u8FDB\u5165\u5B9D\u53EF\u68A6\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u7CBE\u7075\u7403 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},H={pokemon:lt,sakura:{id:"sakura",shortName:"\u5E93\u6D1B",accentColor:"#e8bf72",defaultAspectRatio:.453,defaultCornerRadiusRatio:.036,setPrefix:"sakura-",audioStyle:"clow",backdropTheme:1,setBackdropOverrides:{"sakura-cards":2},totemKind:"clow_book",totemScaleMul:.9,landingGlbUrl:null,bgmUrl:"./assets/bgm/sakura.mp3",packBannerPrefix:"CARDCAPTOR SAKURA",packMidTone:"#581224",packCrimpTone:"#74182D",setPackToneOverrides:{"sakura-cards":{midTone:"#70204A",crimpTone:"#8B2B5C"}},enterLabel:"\u8F7B\u542F\u5C01\u5370\u4E4B\u4E66",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u5C01\u5370\u4E4B\u4E66 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u542F\u5C01"},yugioh:{id:"yugioh",shortName:"\u6E38\u620F\u738B",accentColor:"#d9ae43",defaultAspectRatio:.686,defaultCornerRadiusRatio:.022,setPrefix:"yugioh-",audioStyle:"yugioh",backdropTheme:3,totemKind:"millennium_puzzle",totemScaleMul:1.06,landingGlbUrl:"./assets/models/millennium_puzzle.glb",bgmUrl:"./assets/bgm/yugioh.mp3",packBannerPrefix:"YU-GI-OH! OCG",packMidTone:"#2D214C",packCrimpTone:"#3B2B63",setPackToneOverrides:{"yugioh-dm25":{midTone:"#1F1733",crimpTone:"#2E224B"},"yugioh-crv":{midTone:"#1B253A",crimpTone:"#2B3A59"},"yugioh-tdgs":{midTone:"#0F2F42",crimpTone:"#16445E"},"yugioh-prio":{midTone:"#171A4A",crimpTone:"#252B6E"},"yugioh-flod":{midTone:"#3B1120",crimpTone:"#591A30"},"yugioh-pote":{midTone:"#4A141D",crimpTone:"#631B27"},"yugioh-ra01":{midTone:"#261742",crimpTone:"#3B2463"}},enterLabel:"\u8FDB\u5165\u51B3\u6597\u602A\u517D\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u5343\u5E74\u79EF\u6728 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},digimon:{id:"digimon",shortName:"\u6570\u7801",accentColor:"#38bdf8",defaultAspectRatio:.716,defaultCornerRadiusRatio:.048,setPrefix:"digimon-",audioStyle:"digimon",backdropTheme:4,totemKind:"digivice",totemScaleMul:1.1,landingGlbUrl:"./assets/models/digivice.glb",bgmUrl:"./assets/bgm/digimon.mp3",packBannerPrefix:"DIGIMON CARD GAME",packMidTone:"#12396A",packCrimpTone:"#184A84",setPackToneOverrides:{"digimon-bt05":{midTone:"#1A254D",crimpTone:"#25356B"},"digimon-bt08":{midTone:"#152B4D",crimpTone:"#1F3F70"},"digimon-bt09":{midTone:"#3B1626",crimpTone:"#542037"},"digimon-bt13":{midTone:"#251E4A",crimpTone:"#342B66"},"digimon-bt14":{midTone:"#3D2212",crimpTone:"#59321B"},"digimon-ex02":{midTone:"#4D1422",crimpTone:"#691C2F"},"digimon-ex06":{midTone:"#2B1342",crimpTone:"#3F1C61"}},enterLabel:"\u8FDB\u5165\u6570\u7801\u5B9D\u8D1D\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u795E\u5723\u8BA1\u5212 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},mtg:{id:"mtg",shortName:"\u4E07\u667A\u724C",accentColor:"#c89d5c",defaultAspectRatio:.716,defaultCornerRadiusRatio:.056,setPrefix:"mtg-",audioStyle:"mtg",backdropTheme:5,totemKind:"mtg_grimoire",totemScaleMul:1.06,landingGlbUrl:"./assets/models/mtg_grimoire.glb",bgmUrl:"./assets/bgm/mtg.mp3",packBannerPrefix:"MAGIC: THE GATHERING",packMidTone:"#332042",packCrimpTone:"#412952",setPackToneOverrides:{"mtg-isd":{midTone:"#331738",crimpTone:"#4B2252"},"mtg-neo":{midTone:"#133042",crimpTone:"#1C465E"},"mtg-ltr":{midTone:"#3D2510",crimpTone:"#573517"},"mtg-mh3":{midTone:"#281E4A",crimpTone:"#3B2C6B"},"mtg-blb":{midTone:"#1D3B28",crimpTone:"#2A573B"},"mtg-tdm":{midTone:"#402130",crimpTone:"#5E3046"},"mtg-fin":{midTone:"#112E38",crimpTone:"#194352"}},enterLabel:"\u8FDB\u5165\u4E07\u667A\u724C\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u79D8\u6CD5\u5178\u7C4D \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},sgs:{id:"sgs",shortName:"\u4E09\u56FD\u6740",accentColor:"#92d7b3",setPrefix:"sgs-",defaultAspectRatio:.707,defaultCornerRadiusRatio:.045,audioStyle:"mtg",backdropTheme:1,totemKind:"imperial_seal",totemScaleMul:1.08,landingGlbUrl:"./assets/artifacts/seal.glb",bgmUrl:null,packBannerPrefix:"\u4E09\u56FD\u6740",packMidTone:"#16362F",packCrimpTone:"#235145",enterLabel:"\u8FDB\u5165\u4E09\u56FD\u6740\u9986",soulArtifactLabel:"\u4F20\u56FD\u7389\u73BA \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},lorcana:{id:"lorcana",shortName:"\u6D1B\u5361\u7EB3",accentColor:"#e2b8ff",setPrefix:"lorcana-",defaultAspectRatio:.717,defaultCornerRadiusRatio:.052,audioStyle:"clow",backdropTheme:5,totemKind:"quill",totemScaleMul:1.13,landingGlbUrl:"./assets/artifacts/quill.glb",bgmUrl:null,packBannerPrefix:"LORCANA",packMidTone:"#282444",packCrimpTone:"#4a3468",enterLabel:"\u8FDB\u5165\u6D1B\u5361\u7EB3\u9986",soulArtifactLabel:"\u58A8\u6C34\u4E0E\u7FBD\u7B14 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"},riftbound:{id:"riftbound",shortName:"\u7B26\u6587\u6218\u573A",accentColor:"#2dd4bf",defaultAspectRatio:.716,defaultCornerRadiusRatio:.045,setPrefix:"riftbound-",audioStyle:"riftbound",backdropTheme:6,totemKind:"hextech_core",totemScaleMul:1.04,landingGlbUrl:"./assets/models/riftbound_hextech_core.glb",bgmUrl:"./assets/bgm/riftbound.mp3",packBannerPrefix:"RIFTBOUND \xB7 LOL",packMidTone:"#0D3338",packCrimpTone:"#154B52",setPackToneOverrides:{"riftbound-ogn":{midTone:"#231A3D",crimpTone:"#352759"},"riftbound-sfd":{midTone:"#0C3832",crimpTone:"#135249"},"riftbound-unl":{midTone:"#421622",crimpTone:"#5E2031"},"riftbound-ven":{midTone:"#2B1319",crimpTone:"#421D26"},"riftbound-rad":{midTone:"#2E1A47",crimpTone:"#4A2B70"}},enterLabel:"\u8FDB\u5165\u7B26\u6587\u6218\u573A\u9986",soulArtifactLabel:"\u7075\u9B42\u5723\u7269 \xB7 \u6D77\u514B\u65AF\u5B9D\u7BB1 \xB7 \u8F7B\u89E6\u6216\u4E0A\u6ED1\u5165\u9986"}},_t=Object.values(H);function ct(r){return _t.find(e=>r===e.id||r.startsWith(e.setPrefix))?.id}function Lt(r,e){let t=typeof r=="string"?"":r.franchiseId??"";if(t&&t in H)return t;let a=typeof r=="string"?r:r.id,s=e??(typeof r=="string"?void 0:r.ritualType);return a in H?a:s==="clow_book"?"sakura":s==="mtg_grimoire"?"mtg":s==="hextech_core"?"riftbound":ct(a)||t||"pokemon"}function zt(r,e){let t=Lt(r,e);return H[t]??lt}function G(r){let e=zt(r);return{aspectRatio:e.defaultAspectRatio,cornerRadiusRatio:e.defaultCornerRadiusRatio}}var pt={steel:["bt1-025","bt1-044","bt1-114","bt1-025-p1","bt1-025-p2","bt1-044-p1","bt5-019-p1","bt5-081-p2","bt5-087-p1","bt5-087-p2","bt5-111","bt6-016-p1","bt6-030-p1","bt6-078-p1","bt6-111","bt7-013-p1","bt7-016-p1","bt7-026-p1","bt7-040-p1","bt7-041-p1","bt7-065-p1","bt7-112-p2","bt8-032-p1","bt8-038-p1","bt8-069-p1","bt8-070-p1","bt8-070-p2","bt8-112","bt8-112-p1","bt8-038-p3","bt9-016-p1","bt9-017-p1","bt9-031-p1","bt9-044-p1","bt9-055-p1","bt9-068-p1","bt9-111","bt9-111-p1","bt10-013-p1","bt10-024-p1","bt10-024-p2","bt10-041-p1","bt10-068-p1","bt10-069-p1","bt10-086-p1","bt10-086-p2","bt13-020-p1","bt13-033-p1","bt13-058-p1","bt13-075-p2","bt13-111-p2","bt14-014-p2","bt14-026-p1","bt14-026-p2","bt14-056-p1","bt14-068-p1","bt14-081-p1","bt14-101","bt14-101-p1","bt14-014-p3","bt14-014-p4","bt14-026-p3","bt15-026-p1","bt15-026-p2","bt15-101","bt15-101-p1","bt17-028-p1","bt17-040-p1","bt17-041-p1","bt17-051-p1","bt17-076-p1","bt17-078-p1","bt17-078-p3","bt17-078-p4","ex1-073","ex1-073-p1","ex1-073-p3","ex2-011-p1","ex2-038-p1","ex2-073","ex2-073-p1","ex2-074","ex4-012-p1","ex4-021-p1","ex4-022-p1","ex4-030-p1","ex4-049-p1","ex4-051-p1","ex4-058-p1","ex4-073","ex4-073-p1","ex4-074","ex4-074-p1","ex4-074-p2","ex4-074-p3","ex4-074-p4","ex6-027-p1","ex6-043-p1","ex6-062-p1"],cut:["bt17-018-p3","bt5-081-p1","bt5-112","bt5-112-p1","bt5-112-p2","bt6-111-p1","bt6-112","bt7-063-p1","bt8-111-p1","bt9-081-p1","bt9-109-p2","bt9-112","bt9-112-p1","bt9-112-p2","bt10-057-p1","bt10-112","bt13-007-p1","bt13-091-p1","bt13-092-p1","bt14-081-p2","bt14-101-p3","bt14-101-p4","bt15-064-p1","bt15-076-p1","bt15-102","bt15-102-p1","bt17-060-p1","bt17-073-p1","bt17-101","bt17-101-p1","ex1-065-p1","ex1-073-p4","ex2-012-p1","ex2-043-p1","ex2-044-p1","ex2-074-p1","ex4-060-p1","ex4-073-p2","ex6-043-p2","ex6-054-p2","ex6-073"],gild:["bt1-063","bt1-084","bt1-084-p1","bt5-086-p2","bt6-086-p1","bt7-111-p1","bt7-112-p1","bt8-039-p1","bt8-039-p2","bt8-082-p1","bt8-038-p4","bt10-042-p2","bt13-020-p2","bt13-033-p2","bt13-040-p2","bt13-046-p1","bt13-075-p1","bt13-077-p1","bt13-111","bt13-111-p1","bt13-112","bt13-112-p1","bt14-037-p2","bt15-014-p2","bt17-017-p1","bt17-077-p1","bt17-077-p3","bt17-077-p4","bt17-101-p2","bt17-102-p2","bt17-102-p3","ex1-073-p2","ex2-024-p2","ex2-044-p2","ex2-073-p2","ex6-011-p1","ex6-030-p1","ex6-031-p1","ex6-057-p2","ex6-073-p1","ex6-074-p2"],noir:["bt6-111-p2","bt10-042-p3","bt10-057-p2","bt10-112-p2","ex6-073-p2","ex6-035-p3"],cameo:["bt1-084-p2","bt8-112-p3","bt13-112-p2","bt14-101-p2","bt15-101-p2","bt17-078-p2"],scarlet:["bt17-018-p2","bt17-041-p2"],pearl:["bt1-060-p1","bt1-060-p2","bt5-001-p2","bt5-020-p2","bt5-021-p2","bt5-033-p2","bt5-092-p2","bt6-044-p1","bt6-064-p1","bt8-008-p2","bt8-059-p2","bt8-071-p2","bt9-004-p2","bt9-082-p1","bt9-083-p1","bt10-042-p1","bt13-060-p1","bt13-060-p2","bt13-093-p2","bt13-100-p2","bt14-001-p2","bt14-007-p1","bt14-009-p2","bt14-020-p1","bt14-033-p1","bt14-033-p2","bt14-037-p1","bt14-044-p1","bt14-049-p1","bt14-102","bt14-102-p1","bt14-037-p3","bt14-049-p3","bt15-007-p1","bt15-020-p1","bt15-037-p1","bt15-038-p1","bt17-018-p1","ex2-001-p2","ex2-006-p2","ex2-019-p2","ex2-025-p2","ex6-015-p1","ex6-029-p1","ex6-035-p1"],portrait:["bt5-088-p2","bt5-090-p2","bt8-091-p2","bt8-092-p2","bt10-083-p1","bt13-095-p2","bt14-085-p2","ex2-056-p2","ex2-061-p2","ex6-074","ex6-074-p1"],enamel:["bt1-082","bt1-082-p1","bt5-007-p2","bt6-018-p1","bt6-067-p1","bt6-081-p1","bt7-079-p1","bt7-112","bt8-012-p2","bt8-013-p2","bt8-095-p2","bt8-108-p2","bt8-111","bt10-016-p1","bt10-111","bt10-111-p1","bt13-008-p2","bt13-012-p2","bt13-015-p2","bt13-018-p2","bt13-019-p2","bt13-092-p2","bt14-049-p2","bt14-071-p1","bt15-014-p1","bt15-038-p2","bt15-043-p1","bt15-049-p1","bt15-049-p2","bt15-056-p1","bt17-018-p4","bt17-030-p1","bt17-102","bt17-102-p1","bt17-102-p4","ex2-008-p2","ex2-010-p2","ex2-017-p1","ex2-039-p2","ex2-071-p2","ex4-013-p1","ex4-037-p1","ex6-054-p1","ex6-057-p1","ex6-059-p1"],twins:["bt8-057-p1","bt8-083-p1","bt8-084-p1","bt13-007-p2","bt13-110-p2","ex6-054-p3"],pixel:["bt1-114-p1","bt1-115-p2","bt5-111-p1","bt8-038-p2","bt15-102-p2","ex1-009-p1","ex1-021-p1","ex1-022-p1","ex1-029-p1","ex1-030-p1","ex1-043-p1","ex1-063-p1"],opal:["bt15-081-p1","bt17-077-p2","ex6-011-p2","ex6-027-p2","ex6-028-p2","ex6-029-p2","ex6-035-p2"],ink:["bt6-081-p2","ex2-074-p2"],armor:["bt9-016-p2"],original:["bt1-115","bt1-083-p1","bt1-114-p2","bt1-115-p1","bt5-085-p1","bt5-086-p1","bt5-111-p2","bt6-112-p1","bt7-029-p1","bt7-111","bt8-082-p2","bt10-112-p1","bt13-087-p2","bt14-014-p1","ex2-024-p1","ex2-029-p1","ex6-029-p3"]},ft=new Map;for(let r of Object.keys(pt))for(let e of pt[r])ft.set(e,r);var O=[["Common","N","\u5E73\u5370","paper"],["Rare","R","\u94F6\u5B57","silver"],["Super Rare","SR","\u9762\u95EA","satin"],["Ultra Rare","UR","\u91D1\u5B57\u9762\u95EA","gilt"],["Secret Rare","SCR","\u659C\u7EB9\u788E\u95EA","prism"],["Ultimate Rare","UTR","\u6D6E\u96D5\u8680\u523B","engraving"],["Ghost Rare","HR","\u5E7B\u5F71\u5168\u606F","nacre"],["Collector's Rare","CR","\u6536\u85CF\u8680\u7EB9","etched"],["Platinum Secret Rare","PSR","\u767D\u91D1\u788E\u95EA","silver"],["Quarter Century Secret Rare","QCSR","\u5468\u5E74\u91D1\u788E","gilt"],["Starlight Rare","StR","\u661F\u5149\u788E\u95EA","glass"],["Prismatic Secret Rare","PrSR","\u68F1\u955C\u788E\u95EA","prism"]],po=Object.fromEntries(O.map(([,r,e])=>[r,e])),dt=new Map(O.map(([r],e)=>[r,e])),$=new Map(O.map(([,r],e)=>[r,e]));dt.set("Short Print",0);dt.set("Super Short Print",0);$.set("SER",4);$.set("SP",0);$.set("SSP",0);var ut={T1:"\u53E4\u7C4D\u7F8A\u76AE\u539F\u5178",T2:"\u8FB9\u6846\u938F\u91D1\u53CD\u95EA",T3:"\u65E5\u6708\u6D6E\u96D5\u91C9\u5149",T4:"\u5723\u6D01\u661F\u8F89\u79D8\u5370"};var mt={T1:"\u51B3\u6597\u539F\u5178 N/R",T2:"\u94F6\u5B57\u9762\u95EA SR",T3:"\u6D6E\u96D5\u91D1\u95EA UR/UTR",T4:"25\u5468\u5E74\u91D1\u788E\u661F\u94BB QCSR"};var Ft={T1:"\u661F\u4E4B\u539F\u5178",T2:"\u6A31\u6846\u938F\u91D1\u538B\u7EB9",T3:"\u6A31\u8272\u73E0\u5149\u91C9\u95EA",T4:"\u661F\u8292\u79D8\u5370\u5168\u606F"},w={T1:"\u51B3\u6597\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R / SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u9690\u79D8\u788E\u95EA SCR"},U={...w,T4:"\u9690\u79D8\u788E\u95EA SCR / \u767D\u788E HR"},T={T1:"\u6570\u7801\u539F\u5178 C / U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u91D1\u95EA SR / \u5F02\u753B",T4:"\u7A76\u6781 SEC / SR \u5F02\u753B"},m={T1:"\u539F\u58A8 C / U",T2:"\u58A8\u5F69\u94F6\u8FB9 Rare",T3:"\u938F\u91D1 SR / \u4F20\u5947",T4:"\u5E7B\u5F69\u5168\u56FE Enchanted"},k={...m,T3:"\u938F\u91D1 SR / \u4F20\u5947 / \u53F2\u8BD7",T4:"\u5E7B\u5F69 Enchanted / Iconic"},Ht={"pokemon-base3":{T1:"\u5316\u77F3\u539F\u5178 C / U",T2:"\u5316\u77F3\u539F\u5370 Rare",T3:"\u5316\u77F3\u661F\u8292\u5168\u606F",T4:"\u4F20\u8BF4\u5178\u85CF\u5168\u606F"},"pokemon-base5":{T1:"\u706B\u7BAD\u961F\u539F\u5178 C / U",T2:"\u706B\u7BAD\u961F\u539F\u5370 Rare",T3:"\u6697\u9ED1\u661F\u8292\u5168\u606F",T4:"\u6697\u9ED1\u5178\u85CF / \u79D8\u7A00"},"pokemon-neo4":{T1:"\u91D1\u94F6\u539F\u5178 C / U",T2:"\u5149\u6697\u539F\u5370 Rare",T3:"\u5149\u6697\u5B87\u5B99\u5168\u606F",T4:"\u5F02\u8272\u95EA\u8000 Shining"},"pokemon-ex6":{T1:"\u706B\u7EA2\u53F6\u7EFF C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u94F6\u8FB9\u5168\u606F ex",T4:"\u5178\u85CF ex / \u79D8\u7A00"},"pokemon-ex8":{T1:"\u4E30\u7F18\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u94F6\u8FB9\u5168\u606F ex",T4:"\u91D1\u661F \u2605 / \u79D8\u7A00"},"pokemon-bw9":{T1:"\u7B49\u79BB\u5B50\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"ACE / EX / \u5168\u56FE",T4:"\u51B0\u5C01\u91D1\u8FB9\u79D8\u7A00"},"pokemon-xy12":{T1:"\u590D\u523B\u539F\u5178 C / U",T2:"\u590D\u523B\u539F\u5370 / \u5168\u606F",T3:"BREAK / EX / \u5168\u56FE",T4:"\u590D\u523B\u5178\u85CF / \u79D8\u7A00"},"pokemon-sm115":{T1:"\u65E5\u6708\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u5F02\u8272 / GX / \u5168\u56FE",T4:"\u5F02\u8272 GX / \u8679\u95EA / \u79D8\u7A00"},"pokemon-swsh8":{T1:"\u878D\u5408\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"V / VMAX / \u5168\u56FE",T4:"\u5F02\u753B / \u8679\u95EA / \u79D8\u7A00"},"pokemon-swsh11":{T1:"\u5931\u843D\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u5149\u8F89 / V / VSTAR",T4:"\u5F02\u753B / \u8679\u95EA / \u79D8\u7A00"},"pokemon-swsh12pt5":{T1:"\u738B\u51A0\u539F\u5178 C / U",T2:"\u73CD\u7A00\u539F\u5370 / \u5168\u606F",T3:"\u5149\u8F89 / V / \u753B\u5ECA\u7279\u7ED8",T4:"\u5168\u56FE\u79D8\u7A00 / \u9EC4\u91D1 VSTAR"},"yugioh-mrd":w,"yugioh-mrl":w,"yugioh-psv":w,"yugioh-mfc":w,"yugioh-ioc":w,"yugioh-tlm":{T1:"GX \u539F\u5178 N",T2:"\u94F6\u5B57\u7A00\u6709 R",T3:"\u955C\u9762\u9762\u95EA SR",T4:"\u82F1\u96C4\u70EB\u91D1\u95EA UR"},"yugioh-csoc":U,"yugioh-ptdn":U,"yugioh-ltgy":U,"yugioh-duea":U,"yugioh-ldk2":{T1:"\u4F20\u5947\u5361\u7EC4 N",T2:"\u7ECF\u5178\u738B\u724C N",T3:"\u70EB\u91D1\u95EA UR",T4:"\u5E7B\u795E UR / \u788E\u95EA SCR"},"yugioh-cotd":{...w,T1:"\u8FDE\u63A5\u539F\u5178 N"},"digimon-bt06":T,"digimon-bt07":T,"digimon-ex01":T,"digimon-bt10":T,"digimon-ex04":T,"digimon-bt15":T,"digimon-bt17":T,"mtg-usg":{T1:"\u4E4C\u5C14\u624E\u539F\u5178 Common",T2:"\u94F6\u5370 Uncommon",T3:"\u91D1\u5370 Rare",T4:"\u4F20\u5947\u91D1\u5370\u5178\u85CF Rare"},"mtg-rav":{T1:"\u516C\u4F1A\u539F\u5178 Common",T2:"\u516C\u4F1A\u94F6\u5370 Uncommon",T3:"\u516C\u4F1A\u91D1\u5370 Rare",T4:"\u62C9\u5C3C\u5361\u5178\u85CF Rare"},"mtg-roe":{T1:"\u8D5E\u8FEA\u5361\u539F\u5178 Common",T2:"\u6676\u77F3\u94F6\u5370 Uncommon",T3:"\u6676\u77F3\u91D1\u5370 Rare",T4:"\u5965\u672D\u5947\u79D8\u7A00 Mythic"},"mtg-war":{T1:"\u706B\u82B1\u539F\u5178 Common",T2:"\u706B\u82B1\u94F6\u5370 Uncommon",T3:"\u706B\u82B1\u91D1\u5370 Rare",T4:"\u706B\u82B1\u79D8\u7A00 Mythic"},"mtg-stx":{T1:"\u5B66\u9662\u539F\u5178 Common",T2:"\u5B66\u9662\u94F6\u5370 Uncommon",T3:"\u5B66\u9662\u91D1\u5370 Rare",T4:"\u5B66\u9662\u79D8\u7A00 Mythic"},"mtg-2x2":{T1:"\u53CC\u661F\u539F\u5178 Common",T2:"\u53CC\u661F\u94F6\u5370 Uncommon",T3:"\u53CC\u661F\u91D1\u5370 Rare",T4:"\u53CC\u661F\u79D8\u7A00 Mythic"},"mtg-woe":{T1:"\u827E\u5353\u539F\u5178 Common",T2:"\u4ED9\u8E2A\u94F6\u5370 Uncommon",T3:"\u4ED9\u8E2A\u91D1\u5370 Rare",T4:"\u79D8\u7A00 Mythic / \u5178\u85CF Rare"},"lorcana-01":m,"lorcana-02":m,"lorcana-03":m,"lorcana-04":m,"lorcana-05":m,"lorcana-06":m,"lorcana-07":m,"lorcana-08":m,"lorcana-09":k,"lorcana-10":k,"lorcana-11":k,"lorcana-12":k,"lorcana-13":k,"lorcana-14":k,"sgs-generals":{T1:"\u751F\u5BA3\u6E05\u6F06",T2:"\u7EE2\u9762\u6D6E\u5370",T3:"\u7EC7\u9526\u6D6E\u96D5",T4:"\u9526\u7EE3\u5D4C\u5F69"},"sgs-legends":{T1:"\u751F\u5BA3\u6E05\u6F06",T2:"\u7EE2\u9762\u6D6E\u5370",T3:"\u7EC7\u9526\u6D6E\u96D5",T4:"\u9526\u7EE3\u5D4C\u5F69"},"pokemon-base1":{T1:"\u521D\u4EE3\u539F\u5178 C/U/R",T2:"\u521D\u4EE3\u73CD\u7A00\u539F\u5370",T3:"\u521D\u4EE3\u661F\u8292\u5168\u606F",T4:"\u521D\u4EE3\u5178\u85CF\u661F\u8292"},"pokemon-neo1":{T1:"\u91D1\u94F6\u539F\u5178 C/U",T2:"\u91D1\u94F6\u73CD\u7A00\u539F\u5370",T3:"\u91D1\u94F6\u5B87\u5B99\u5168\u606F Holo",T4:"\u91D1\u94F6\u5178\u85CF\u5B87\u5B99\u95EA"},"pokemon-xy7":{T1:"XY \u539F\u5178 C/U",T2:"\u5168\u606F / EX \u95EA\u5361",T3:"\u5168\u56FE\u6D6E\u96D5 Ultra Rare",T4:"\u5F02\u8272\u91D1\u8FB9\u79D8\u7A00 / \u738B\u724C UR"},"pokemon-sm12":{T1:"\u65E5\u6708\u539F\u5178 C/U",T2:"\u5168\u606F / TAG TEAM GX",T3:"\u5168\u56FE UR / \u4EBA\u7269\u5168\u56FE CHR",T4:"\u5F02\u753B\u738B\u724C / \u8679\u95EA / \u8680\u91D1"},"pokemon-swsh7":{T1:"\u5251\u76FE\u539F\u5178 C/U",T2:"\u955C\u9762 Holo / V",T3:"\u5168\u56FE SR / VMAX",T4:"\u5F02\u753B / \u5F69\u8679 / \u8680\u91D1"},"pokemon-sv3pt5":{T1:"\u6731\u7D2B\u539F\u5178 C/U",T2:"\u95EA\u5361 Rare / RR",T3:"\u5168\u56FE\u63D2\u753B IR / UR",T4:"\u7279\u7ED8 SIR / \u8680\u91D1 HR"},"pokemon-sv8pt5":{T1:"\u592A\u6676\u539F\u5178 C/U",T2:"\u592A\u6676\u95EA\u5361 Rare / RR",T3:"\u5168\u56FE UR / ACE SPEC",T4:"\u5F69\u7A97\u7279\u7ED8 SIR / \u8680\u91D1 HR"},"pokemon-cel25":{T1:"25\u5468\u5E74\u5168\u606F Rare",T2:"25\u5468\u5E74\u68F1\u955C Holo",T3:"\u7ECF\u5178\u590D\u523B / V",T4:"\u5468\u5E74\u5178\u85CF / \u91D1\u5361"},"yugioh-lob":{T1:"\u521D\u4EE3\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u521D\u4EE3\u70EB\u91D1\u95EA UR",T4:"\u521D\u4EE3\u9690\u79D8\u788E\u95EA SCR/UR"},"yugioh-crv":{T1:"GX \u539F\u5178 N",T2:"\u94F6\u5B57\u7A00\u6709 R",T3:"\u9762\u95EA / \u6D6E\u96D5 SR/UTR",T4:"\u7ACB\u4F53\u6D6E\u96D5 UTR / UR"},"yugioh-dm25":mt,"yugioh-tdgs":{T1:"\u51B3\u6597\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u9690\u79D8\u788E\u95EA SCR / \u767D\u788E HR"},"yugioh-prio":{T1:"\u8D85\u91CF\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u9690\u79D8\u788E\u95EA SCR / \u767D\u788E HR"},"yugioh-flod":{T1:"\u8FDE\u63A5\u539F\u5178 N",T2:"\u94F6\u5B57 / \u9762\u95EA R/SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u659C\u7EB9\u788E\u95EA SCR"},"yugioh-pote":{T1:"\u51B3\u6597\u539F\u5178 N",T2:"\u955C\u9762\u9762\u95EA SR",T3:"\u70EB\u91D1\u95EA UR",T4:"\u659C\u7EB9\u788E\u95EA SCR / SER"},"yugioh-ra01":{T1:"25\u5468\u5E74\u539F\u5178 N/SR",T2:"\u6CDB\u7528\u9762\u95EA SR",T3:"\u70EB\u91D1\u6D6E\u96D5 UR/UTR",T4:"25\u5468\u5E74\u91D1\u788E\u661F\u94BB QCSR"},"digimon-bt01":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0\u91D1\u95EA SR",T4:"\u7A76\u6781\u661F\u94BB SEC"},"digimon-bt05":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0 SR / \u5F02\u753B P1",T4:"\u7A76\u6781 SEC / \u5F02\u753B P2"},"digimon-bt08":{T1:"\u89C9\u9192\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u5408\u4F53 SR / \u5F02\u753B P1",T4:"\u5723\u9A91 SEC / \u5F02\u753B P2"},"digimon-bt09":{T1:"X\u6297\u4F53\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"X\u6297\u4F53 SR / \u5F02\u753B P1",T4:"\u738B\u9F99\u5251 SEC / \u5F02\u753B P2"},"digimon-bt13":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0 SR / \u5F02\u753B P1",T4:"\u7A76\u6781 SEC / \u5F02\u753B P2"},"digimon-bt14":{T1:"\u738B\u724C\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"ACE SR / \u5F02\u753B P1",T4:"\u738B\u724C SEC / \u5F02\u753B P2"},"digimon-ex02":{T1:"\u6570\u7801\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u788E\u51B0 SR / \u5F02\u753B P1",T4:"\u7A76\u6781 SEC / \u5F02\u753B P2"},"digimon-ex06":{T1:"\u70BC\u72F1\u539F\u5178 C/U",T2:"\u62C9\u4E1D\u9540\u94F6 R",T3:"\u9B54\u738B \xB7 \u5929\u4F7F ACE / P1",T4:"\u5965\u53E4\u90FD SEC / \u5F02\u753B P2"},"mtg-alpha":{T1:"\u521D\u4EE3\u539F\u5178 Common",T2:"\u521D\u4EE3\u79D8\u672F Uncommon",T3:"\u521D\u4EE3\u7A00\u6709 Rare",T4:"Power Nine / \u521D\u4EE3\u4F20\u5947"},"mtg-isd":{T1:"\u4F9D\u5C3C\u7FE0\u539F\u5178 Common",T2:"\u6708\u8680\u9540\u8FB9 Uncommon",T3:"\u54E5\u7279\u6CB9\u5F69 Rare",T4:"\u6697\u591C\u79D8\u7A00 Mythic / \u9E4F\u6D1B\u5BA2"},"mtg-neo":{T1:"\u795E\u6CB3\u539F\u5178 Common",T2:"\u9713\u8679\u9540\u8FB9 Uncommon",T3:"\u9713\u8679\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u548C\u98CE\u5F02\u753B"},"mtg-ltr":{T1:"\u4E2D\u571F\u539F\u5178 Common",T2:"\u938F\u8FB9\u79D8\u672F Uncommon",T3:"\u53E4\u5377\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u5F02\u753B\u5B64\u54C1"},"mtg-mh3":{T1:"\u65B0\u7BC7\u539F\u5178 Common",T2:"\u68F1\u955C\u9540\u8FB9 Uncommon",T3:"\u627E\u5730\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u65E0\u6846\u6CF0\u5766"},"mtg-blb":{T1:"\u6797\u5730\u539F\u5178 Common",T2:"\u56DB\u5B63\u9540\u8FB9 Uncommon",T3:"\u7ED8\u672C\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u6797\u5730\u5F02\u753B"},"mtg-tdm":{T1:"\u9791\u5951\u539F\u5178 Common",T2:"\u9F99\u5C9A\u9540\u8FB9 Uncommon",T3:"\u90E8\u65CF\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u9F99\u65CF\u5F02\u753B"},"mtg-fin":{T1:"\u5E7B\u60F3\u539F\u5178 Common",T2:"\u6676\u8F89\u9540\u8FB9 Uncommon",T3:"\u6676\u5F69\u6CB9\u5F69 Rare",T4:"\u79D8\u7A00 Mythic / \u65E0\u6846\u5F02\u753B"},"sakura-clow":ut,"sakura-cards":Ft,"riftbound-ogn":{T1:"\u8D77\u6E90\u539F\u5178 C/U",T2:"\u6D77\u514B\u65AF\u68F1\u95EA Rare",T3:"\u8680\u91D1\u94ED\u6587 Epic / \u5F02\u753B",T4:"\u8D77\u6E90\u8D85\u7F16\u53F7 / \u7B7E\u540D\u7248"},"riftbound-sfd":{T1:"\u7075\u94F8\u539F\u5178 C/U",T2:"\u7FE0\u91D1\u68F1\u95EA Rare",T3:"\u7075\u94F8\u8680\u91D1 Epic / \u5F02\u753B",T4:"\u7075\u94F8\u8D85\u7F16\u53F7 / \u7B7E\u540D\u7248"},"riftbound-unl":{T1:"\u72C2\u6F6E\u539F\u5178 C/U",T2:"\u88C2\u9699\u68F1\u95EA Rare",T3:"\u88C2\u9699\u8680\u91D1 Epic / \u5F02\u753B",T4:"\u72C2\u6F6E\u8D85\u7F16\u53F7 / \u7B7E\u540D\u7248 / \u7EC8\u6781\u7248"},"riftbound-ven":{T1:"\u5BBF\u6028\u539F\u5178 C/U",T2:"\u6697\u91D1\u68F1\u95EA Rare",T3:"\u5F71\u8680\u94ED\u6587 Epic / \u5F02\u753B",T4:"\u5BBF\u6028\u8D85\u7F16\u53F7 / \u7279\u5178 SP"},"riftbound-rad":{T1:"\u8F89\u8000\u539F\u5178 C/U",T2:"\u661F\u8F89\u68F1\u95EA Rare",T3:"\u7480\u74A8\u8680\u91D1 Epic / \u5F02\u753B",T4:"\u8F89\u8000\u8D85\u7F16\u53F7 / K/DA \u7279\u5178 SP"}};var S={aspectRatio:.716,cornerRadiusRatio:.053,thickness:.018,orientation:"portrait",backMode:"shared"};var Ut=2.26,Mt=3.16;function N(r=S){let e=P.clamp(r.aspectRatio||.716,.35,1.5),t=Math.min(Mt,Ut/e),a=t*e,s=Math.min(a,t)*P.clamp(r.cornerRadiusRatio,.015,.12),l=P.clamp(r.thickness||.018,.014,.048);return{width:a,height:t,depth:l,cornerRadius:s}}var ht=xe+R.replace("renderScene(vUv)","throughSpark(vUv)"),Bt={W:[1.14,.87,.39],U:[.21,.7,1.18],B:[.54,.21,.87],R:[1.3,.28,.063],G:[.13,.94,.46],C:[.65,.82,.96]},vt=r=>N({...S,...G(r)}),It=vt("yugioh"),Dt=vt("riftbound"),gt=Math.tan(19*Math.PI/180),bt=class{constructor(e,t,a){c(this,"uniforms",de());c(this,"scatter");c(this,"boughs");c(this,"flux");c(this,"laminae");c(this,"spray");c(this,"crown");c(this,"nativeDims");c(this,"dims");c(this,"root");c(this,"running",!1);c(this,"hasScatter",!1);c(this,"hasBoughs",!1);c(this,"hasFlux",!1);c(this,"specimen");c(this,"wood");this.dims=this.nativeDims=N({...S,...G(t==="relic"||t==="poly"||t==="triad"||t==="mono"?"mtg":t)});let s=["mono","mtg","triad"].includes(t)?ht:R;this.root=ue(e,this.uniforms,"PrismField/"+t,s),a&&(this.crown=a(this.uniforms),this.root.add(this.crown.mesh)),t==="mtg"&&(this.scatter=nt(this.uniforms),this.boughs=at(this.uniforms),this.flux=new f(this.root.geometry,new p({name:"ManaFlow",uniforms:this.uniforms,vertexShader:_,fragmentShader:L+Ze+ht,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})),this.flux.frustumCulled=!1,this.flux.renderOrder=-2,this.flux.visible=!1,this.spray=Je(this.uniforms),this.laminae=Ue(this.uniforms),this.root.add(this.scatter,this.boughs,this.flux,this.spray,this.laminae))}withLeafMap(e,t){return this.wood?.dispose(),this.wood=t,t?this.root.material.uniforms.uRootstock={value:t}:delete this.root.material.uniforms.uRootstock,this.specimen?.dispose(),this.specimen=e,this.root.material.uniforms.uLeafScan={value:e},this}variant(e,t){return new p({name:e,uniforms:this.uniforms,vertexShader:_,fragmentShader:L+t+R,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})}setPrint(e,t=!1){this.dims=e.includes("[origin:rb]")?Dt:e.includes("[origin:ygo]")?It:this.nativeDims;let a=/\[spark:([WUBRGC]+)\] \[(?:mono|field|triad|forge):/.exec(e)?.[1],s=this.uniforms.uSpark.value.set(0,0,0);if(this.uniforms.uIgnition.value=a?1:0,a){for(let d of a){let M=Bt[d];s.x+=M[0],s.y+=M[1],s.z+=M[2]}s.multiplyScalar(1/Math.max(s.x,s.y,s.z))}this.uniforms.uPrevious.value=t?1:0,this.uniforms.uHabit.value=Number(/\[growth:([1-3])\] \[mono:4,/.exec(e)?.[1]??0);let l=Y(e)??Q(e);if(l){this.uniforms.uSeed.value=l.seed/8388593;return}let n=/\[arrival:[0-5],(\d+)\]$/.exec(e);if(n){this.uniforms.uSeed.value=Number(n[1])/8388593;return}let h=/\[mono:([0-4]),(\d+),(\d+),(\d+)\]$/.exec(e),y=Z.exec(e)??te.exec(e)??ee.exec(e)??J.exec(e);if(y){let d=this.uniforms;d.uA.value=Number(y[1]),d.uB.value=Number(y[2]),d.uCut.value=e.includes("[extract] [poly:")?1:0,d.uSeed.value=Number(y[3])/8388593;return}if(h){let d=this.uniforms;d.uA.value=Number(h[1]),d.uB.value=Number(h[2]),d.uCut.value=Number(h[3]),d.uSeed.value=Number(h[4])/8388593;return}let u=/\[field:[012],(\d+),(-?\d+),(\d+)\]$/.exec(e),C=this.uniforms;this.hasScatter=!!this.scatter&&/\[field:0,(2|8),/.test(u?.[0]??""),this.hasBoughs=!!this.boughs&&u?.[0].startsWith("[field:0,3,")===!0,this.hasFlux=!!this.flux&&/\[field:0,(1|6|7|9),/.test(u?.[0]??""),C.uCut.value=Number(/\[temper:(\d)\] \[field:/.exec(e)?.[1]??0),C.uA.value=Number(u?.[1]??0),C.uB.value=Number(u?.[2]??0),C.uSeed.value=Number(u?.[3]??0)/997}trigger(e){if(this.running=e>1,this.root.visible=!1,this.crown){let{mesh:t,limits:a}=this.crown,s=this.uniforms;t.visible=this.running&&(s.uB.value===1||s.uHabit.value===2),t.geometry.instanceCount=t.visible?a[e]:0}if(this.scatter){let t=this.uniforms.uA.value;this.scatter.visible=this.running&&!this.uniforms.uPrevious.value&&this.hasScatter,this.scatter.geometry.instanceCount=t===2?[0,0,10,33,81][e]:[0,0,5,15,38][e]}if(this.boughs&&(this.boughs.visible=this.running&&!this.uniforms.uPrevious.value&&this.hasBoughs,this.boughs.geometry.instanceCount=[0,0,12,48,120][e]),this.flux&&this.spray&&this.laminae){let t=this.uniforms.uA.value,a=this.running&&!this.uniforms.uPrevious.value&&this.hasFlux;this.root.material.visible=!a,this.flux.visible=a,this.spray.visible=a&&(t===6||t===7),this.laminae.visible=a&&(t===1||t===9),this.laminae.geometry.instanceCount=(t===1?[0,0,5,17,39]:[0,0,3,15,33])[e],this.spray.geometry.instanceCount=(t===6?[0,0,26,68,156]:[0,0,11,35,78])[e]}this.uniforms.uTier.value=e,this.uniforms.uReveal.value=0,this.uniforms.uAge.value=0}update(e){if(!this.running)return;if(e.level===2&&e.age>=2.3){this.clear();return}let t=this.uniforms;t.uReveal.value=e.age;let a=e.level===2?.22:e.level===3?.38:.46;t.uAge.value=t.uIgnition.value?Math.max(0,e.age-a)*(e.level===2?1.16:1):e.age,t.uAspect.value=e.visHalfW/e.visHalfH;let l=.5/(Math.max(1,e.visHalfH/gt-.85)*gt),n=l/t.uAspect.value,h=Math.min(.46,n*.47*this.dims.width),y=Math.min(.355,l*.47*this.dims.height),u=.5+.17*l;t.uCard.value.set(.5-h,u-y,.5+h,u+y),this.root.visible=!0}clear(){this.running=!1,this.root.visible=!1,this.crown&&(this.crown.mesh.visible=!1,this.crown.mesh.geometry.instanceCount=0),this.scatter&&(this.scatter.visible=!1),this.boughs&&(this.boughs.visible=!1),this.root.material.visible=!0,this.flux&&(this.flux.visible=!1),this.spray&&(this.spray.visible=!1),this.laminae&&(this.laminae.visible=!1)}dispose(){this.clear(),this.uniforms.uNoise.value.dispose(),this.wood?.dispose(),this.specimen?.dispose(),this.crown?.mesh.geometry.dispose(),this.crown?.mesh.material.dispose(),this.scatter?.geometry.dispose(),this.scatter?.material.dispose(),this.boughs?.geometry.dispose(),this.boughs?.material.dispose(),this.flux?.material.dispose(),this.spray?.geometry.dispose(),this.spray?.material.dispose(),this.laminae?.geometry.dispose(),this.laminae?.material.dispose(),this.root.geometry.dispose(),this.root.material.dispose()}};export{bt as Field};
