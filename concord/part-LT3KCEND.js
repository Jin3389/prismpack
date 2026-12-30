import{A as U,B as _,D as V,G as W,j as E,s as H,u as F,w as G,x as j}from"./part-O6XFWC5A.js";import{a as K,b as Y,c as X,d as J,e as Q,i as Z,k as ee,n as te}from"./part-STTRKBDT.js";import{A as O,E as N,T as g,a as $,b as k,d as M,e as D,o as I,r as P,v,x as d,y as p}from"./part-SXXYK5FG.js";import{a as f}from"./part-K4CUX6EG.js";function ae(){let n=new Uint8Array(262144),e=2084777950;for(let a=0;a<n.length;a++)e^=e<<13,e^=e>>>17,e^=e<<5,n[a]=e>>>24;let t=new N(n,256,256);return t.wrapS=t.wrapT=M,t.minFilter=t.magFilter=D,t.generateMipmaps=!1,t.needsUpdate=!0,t}var S=`
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
  gl_Position=vec4(position.xy*2.,centre.z/max(.001,centre.w),1.);
}`,T=`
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
`,y=`
void main(){
  vec3 c=max(renderScene(vUv),vec3(0.));
  float m=max(c.r,max(c.g,c.b));
  float h=max(0.,m-.76);
  c*=1.-h*h/((.24+h)*max(.001,m));
  float alpha=smoothstep(.0,.21,uReveal);
  if(uTier<2.5) alpha*=1.-smoothstep(1.75,2.30,uReveal);
  c+=(hash21(gl_FragCoord.xy)-.5)/255.;
  gl_FragColor=vec4(c,alpha*uHandoff);
}`;function oe(){return{uHandoff:{value:1},uIgnition:{value:0},uSpark:{value:new P},uReveal:{value:0},uHabit:{value:0},uCut:{value:0},uPrevious:{value:0},uTier:{value:1},uAge:{value:0},uAspect:{value:.48},uCard:{value:new I(.15,.25,.85,.78)},uSeed:{value:0},uA:{value:0},uB:{value:0},uNoise:{value:ae()}}}function re(n,e,t="Motion",a=y){let l=new p({name:t,uniforms:e,vertexShader:S,fragmentShader:T+n+a,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1}),i=new d(new O(1,1),l);return i.position.z=-.91,i.frustumCulled=!1,i.visible=!1,i.renderOrder=-2,i}var le=`float pwSoft(float x){return exp2(-x*x);}
float pwDisc(vec2 p){return exp2(-dot(p,p));}
vec4 pwNoise(vec2 p){
 vec2 f=fract(p);
 return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.);
}`,ie=`// Fixed points in the moving plane. Light falls off over the head and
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
}`,se=`vec3 throughSpark(vec2 uv){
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
}`;var fe=`float pwOrigin(){return clamp(uCard.w+.104,.846,.899);}
float pwStart(){return uTier<2.5?.229:uTier<3.5?.365:.471;}
float pwRate(){return uTier<2.5?1.39:uTier<3.5?1.12:1.;}`,ne=`float pwAxis(float y){
  float side=cos(11.*uSeed)<0.?-1.:1.;
  return side*(.203*y+.036*sin(y*9.2))*.25/max(.25,uAspect)
   +.021*(sin(y*13.+uSeed*11.)-sin(uSeed*11.));
}
float pwDelay(vec2 d){
  float across=abs(d.x-pwAxis(d.y));
  return .417*abs(d.y)+across*(1.46+.59*abs(d.y))+.22*across*across;
}`,ce=`float enteredPlane(vec2 clip){
  if(uIgnition<.5)return 1.;
  vec2 d=vec2(clip.x*uAspect*.5,clip.y*.5+.5-pwOrigin());
  float age=(uReveal-pwStart())*pwRate()-pwDelay(d);
  return smoothstep(.045,.189,age);
}`;var R=`
${fe}
${ne}
`,x=`
uniform float uIgnition,uReveal;
uniform vec4 uCard;
${R}
${ce}
`;var pe=`
uniform vec3 uSpark;
uniform float uIgnition;
${R}
${le}
${ie}
${se}
`;var C=`
  uniform sampler2D uLeafScan;
  vec2 bladeSample(float lengthwise,float across,float key){
    float row=floor(4.*fract(.7192*key+.31));
    vec2 pos=vec2(.5+63.*clamp(lengthwise,.0,1.),row*48.+24.+clamp(across,-1.,1.)*21.);
    return texture2D(uLeafScan,pos/vec2(64.,192.)).rg;
  }
`,Ft=C+`
  void flyingLeaf(inout vec3 col,vec2 d,vec2 axis,float len,float key,
                  float roll,float flex,float sun,float opacity,vec3 pollen,vec3 newLeaf,vec3 tipLight){
    vec2 uv=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)))/len;
    float u=uv.x+.44;
    if(u<-.14||u>1.)return;
    float k=fract(.743*key+.27);
    if(u<.0){
      float petiole=dLobe((uv.y-u*.034*flex)/.012)*smoothstep(-.14,-.08,u);
      col=mix(col,mix(vec3(.162,.099,.032),pollen,.37*sun),petiole*opacity);
      return;
    }
    float arch=4.*u*(1.-u);
    float phi=roll+flex*(u-.17)*.95+.19*sin(3.*u+key);
    float c=cos(phi),s=sin(phi);
    float bend=arch*(.041*flex+.023*sin(4.9*u+key))+.061*s*u*u;
    float y=uv.y-bend,hand=sign(y);
    float tilt=.35+.14*sin(3.*u+key);
    float fold=c*cos(tilt)+hand*s*sin(tilt);
    float type=fract(key*.38197+.18);
    float width=mix(.127,.289,smoothstep(.17,.76,type));
    float wide=width*(.13+.87*abs(fold));
    if(abs(y)>wide*1.22)return;
    float v=y/max(.001,wide);
    vec2 sheet=bladeSample(u,v,key);
    float profile=mix(sqrt(arch)*(1.17-.31*u),sheet.g,.79);
    float r=abs(v)/max(.056,profile);
    if(r>1.22)return;
    vec2 cell=bladeSample(u,v/max(.13,profile),key);
    float spine=dLobe(v*(19.+9.*u))*(1.-.64*u);
    float fanning=u-.124*r-.079*r*r+.038*hand+.021*(cell.r-.45);
    float channels=sin((7.7+1.45*k)*3.141593*fanning+key);
    float veins=dLobe(4.7*channels)*dFall(.47,1.,r);
    float rib=.87*spine+.44*veins;
    float dew=dLobe((v-.36*hand)*4.)*dLobe((fold-.57)*2.8);
    float back=1.-smoothstep(-.7,.19,c);
    float thin=.17+.83*sun;
    float edge=smoothstep(.72,1.,r);
    float sky=clamp(.43+.28*fold+.23*hand*s+.18*sun,.0,1.);
    vec3 shade=vec3(.008,.054,.029);
    vec3 green=mix(vec3(.129,.467,.074),vec3(.636,.739,.105),k*k);
    vec3 hue=mix(green,.59*green+.41*newLeaf,.42*back);
    vec3 surface=mix(shade,hue,(.19+.59*sky*sky+.22*back)*thin);
    surface*=.96+.92*(cell.r-.45)+.17*back;
    surface+=vec3(.137,.275,.069)*(dew+.35*back)*thin;
    float rim=dLobe((r-.9)*12.)*dFall(.91,1.,u);
    surface+=mix(newLeaf,tipLight,.31)*(.18+.42*back)*rim*sun;
    surface+=mix(tipLight,hue,.34)*thin*(.58*rib+.115*edge*(.38+back));
    surface+=pollen*sun*(.077+.164*back)*dLobe((u-.83)*4.)*max(.0,fold);
    float mask=dFall(.87,1.061,r)*dFall(.956,1.,u);
    col=mix(col,surface,opacity*mask);
  }
`;var de=`  vec4 laminaRand(float id){
    vec4 r=fract((id+17.18*uSeed)*vec4(.11138,.1089,.15961,.13679));
    r+=dot(r,r.ywxz+19.23);
    return fract((r.xxyz+r.zyww)*r.wyzx);
  }
  vec2 leafTurn(float angle,vec2 p){
    float c=cos(angle),s=sin(angle);
    return vec2(c*p.x-s*p.y,s*p.x+c*p.y);
  }`,ue=`  vec2 unfoldSeed(float id,float a,float v,vec4 r,float full,float high){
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
    float terminal=.96+.768*r.x+.128*r.w;
    float rise=rgRise(flight,terminal);
    float heat=rgBell((dt-.08)*4.1);
    float base=rgLog(origin)-.005+.007*sin(groupId*11.+uSeed*16.);
    float ceiling=.795+.051*high+.074*r.y;
    float seedBand=fract(.353+groupId*.381966+uSeed*1.763);
    float port=.148+.704*seedBand;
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
        x=origin+side*.167*climb-side*.214*drift*drift;
        y=mix(base,.19+.009*r.y,climb)-.106*drift*drift;
        angle=1.57+side*1.34*bankLite-.19*side*sin(6.1*drift);
        tilt=mix(.94,-.46,bankLite)+.31*sin(5.7*drift);
        open=.96*bankLite;
        slip=.11*bankLite;
      }else{
        // A swept family of stream lines. Only the outside of each
        // bank grazes the card. The other seeds travel behind the face.
        float carry=flight-terminal;
        float after=max(.0,carry);
        float flex=sin(4.08*flight+6.283*r.w);
        float lane=.53+.585*fract(r.z+.31*groupId);
        float crest=rgTrack(rise,side);
        float lift=smoothstep(.0,.49,flight);
        float bank=smoothstep(.52,1.,rise);
        x=mix(origin,.5+(crest-.5)*lane,lift);
        x=mix(x,port,smoothstep(.46,1.0,rise));
        x+=lift*(.037*flex+.109*bank*(r.w-.5));
        float sail=1.-exp(-after*(.496+.669*r.z));
        x+=sail*(.144*(r.x-.47)-side*(.142+.089*r.y));
        float roll=sin((3.77+1.42*r.z)*flight+6.283*r.x);
        float rocking=.021*roll+.014*sin(flight*3.2+5.*r.w);
        y=mix(base,ceiling,rise)+bank*rocking-.065*after*after*(.74+.49*r.z);
        float turn=smoothstep(.29,.96,rise);
        tilt=mix(.53+.27*flex,.53*roll+.51*cos(2.37*flight+r.y*5.2),turn);
        angle=1.57-.53*side*handOff+side*1.73*turn+(.27+.416*bank)*roll;
        open=smoothstep(.026,.847,rise)*(.89+.11*high);
        weight=(1.-smoothstep(.38,1.45,carry))*(.583+.36*r.w);
        weight*=mix(1.,.73,repeatFlight);
        slip=.124*roll*turn;
      }
    }else{
      y+=flight*(.214+.235*r.x-(.614+.48*r.y)*flight);
      x+=hand*flight*(.11+.37*r.z)+flight*.046;
      angle=1.57+hand*(.26+.29*r.w+flight*(2.15+r.x*4.1));
      tilt=.34+.74*sin(flight*5.7+r.z*3.);
      weight=1.-smoothstep(.39,.86,flight);
    }
    weight*=mix(1.,smoothstep(-.47,-.15,dt),repeatFlight);
    // The flanks part briefly. They stay lit by the coal bed and subside
    // before the wing is fully open, leaving the fruit to carry the eye.
    weight*=1.-shell*(.32+.55*repeatFlight);
    weight*=1.-shell*smoothstep(.22,.54,flight);
    float almond=sqrt(max(.0,4.*a*(1.-a)));
    float spread=full>.5?smoothstep(.435,.819,y):smoothstep(.12,.65,flight);
    float plane=.67+.295*r.w+.096*r.z;
    y+=full*spread*open*(.041*(r.w-.5)+.016*(r.x-.5));
    weight*=1.-spread*open*.17*(1.-r.w);

    // Samara anatomy: a convex seed, thick straight leading rib, broad
    // trailing membrane. Bank the trailing edge without flattening the nut.
    float shellLen=.018+.008*r.z;
    float seedLen=full>.5?.045+.035*r.x+.018*high*r.y:.086;
    float span=mix(shellLen,seedLen*plane,open);
    float bulb=sqrt(max(.0,1.-(a*7.35-1.)*(a*7.35-1.)));
    float core=.088*bulb;
    float blade=clamp((a-.118)/.882,.0,1.);
    float foil=4.*blade*(1.-blade);
    float area=(.152+.116*blade)*(.37*sqrt(foil)+.63*foil)*(.759+.285*r.z);
    float fold=tilt+(.12+.55*r.y)*a+1.33*slip;
    float projection=sqrt(.041+.959*cos(fold)*cos(fold));
    float chord=area*projection;
    float width=span*max(core+.19*chord,chord);
    float ridge=.41*chord+foil*(.023+.101*(r.w-.49));
    float lift=.173*slip*foil+.69*slip*blade*blade;
    // The free tip curls away from the stiff margin when the pod opens.
    float bend=span*(ridge+lift+.041*sin(5.8*a+r.w*5.)*foil);
    float casing=.0052*almond*(v*(.76+.22*cos(fold))+.82*shell*hand);
    float offset=mix(casing,width*v+bend,open);
    vec2 delta=leafTurn(angle+cant,vec2(span*(a-.135),offset));
    float ray=rgIncident(vec2(x*uAspect,y)+delta);
    float sun=rgShaft(ray,rgBreeze(t));
    vSky=vec3(spread,sun,sin(fold+.61*angle+.21*cant));
    float glow=(.184+.63*heat+.49*handOff*(1.-open))*(1.-.19*repeatFlight);
    vSheet=vec4(a,v,r.x,r.z);
    vTurn=vec4(open,glow,weight,cos(fold));
    vKind=vec4(nut,shell,r.y,r.w);
    return vec2(((x-.5)*uAspect+delta.x)*rgHand(),y-.5+delta.y);
  }`,he=`  vec2 peelGold(float id,float a,float v,vec4 r,float full,float high){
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
  }`,me=`
${C}
  float flare(float x){return exp2(-x*x);}
  void main(){
    float a=vSheet.x,v=vSheet.y,q=vSheet.z,r=vSheet.w;
    float open=vTurn.x,heat=vTurn.y;
    float facing=vTurn.w;
    float rim=smoothstep(.57,.92,abs(v));
    vec4 flake=texture2D(uNoise,vec2(a*17.+r*65.,v*3.29+q*87.)/256.);
    vec4 slice=texture2D(uNoise,vec2(a*39.+r*103.,v*6.+q*7.)/256.);
    vec3 color;
    float opacity=1.;
    if(uA==1.){
      float shine=flare((facing-.356+.227*v)*7.4);
      float light=.24+.42*abs(facing)+.33*flake.z;
      vec3 gold=mix(vec3(.31,.115,.017),vec3(1.,.72,.184),light);
      color=gold*(.58+.31*heat+.42*rim+.47*slice.z);
      color+=vec3(1.,.934,.754)*(shine+.74*rim+.14*heat)*(.39+.72*flake.x);
      opacity=.69+.27*flake.w;
    }else{
      // Sample one side of a scanned leaf for its vascular tissue. An
      // asymmetric samara has a reinforced leading edge, not a leaf midrib.
      float wing=vKind.x,depth=vKind.w;
      float tilt=vSky.z;
      float beam=vSky.y*(.5+.5*vSky.x);
      float u=clamp((a-.145)/.855,.0,1.);
      float strip=.5+.5*v;
      float rib=.187+.097*sin(u*3.7+r*4.);
      float path=(strip-rib)/(.87+.37*u);
      float along=.063+.853*u-.103*path;
      float tissue=bladeSample(along,path*1.12,2.9*r+q).r;
      // Attenuate features narrower than a pixel as the vane rolls.
      float footprint=fwidth(strip);
      float broad=inversesqrt(1.+68.*footprint*footprint);
      float relief=(tissue-.307)*(.83+.49*broad);
      float grain=(.69*flake.y+.31*slice.g-.5)*broad;
      float port=path+.047*relief+.019*grain;
      float stem=flare(port*(17.*broad))*(1.-.67*u)*broad;
      // Shallow veins diverge from the nut. Adaptive width keeps a
      // half-turned vane from sparkling at the panel's pixel pitch.
      float radial=(port+.033*relief)/(.48+u)+.144*u;
      float filament=sin(radial*22.+.18*grain);
      float fibre=flare(filament*(3.87*broad))*smoothstep(.02,.28,path);
      fibre*=broad*broad*smoothstep(.07,.3,u)*(1.-smoothstep(.74,1.,strip));
      float seam=flare((port-.056)*13.*broad)*broad*(1.-.46*u);
      float rimLight=flare((strip-.067)*15.*broad)*broad;
      float shin=smoothstep(.01,.32,strip)*(1.-smoothstep(.54,1.,strip));
      float sky=clamp(.51+.31*tilt+.24*facing-.42*path+.14*beam,.0,1.);
      float rollShade=flare((path-.31+.32*tilt)*4.);
      float back=clamp(.47+.47*tilt,.0,1.);
      float clear=clamp((.31+.41*sky+.22*beam)*(.84+relief+.22*grain),.0,1.);
      float angle=.36+.64*abs(facing);
      vec3 dark=vec3(.022,.085,.034);
      vec3 body=mix(vec3(.055,.352,.12),vec3(.54,.446,.036),r*r);
      vec3 sunlit=mix(vec3(.794,.924,.187),vec3(1.,.611,.073),r);
      vec3 surface=mix(dark,body,clear*(.29+.79*sky));
      surface*=.91+.81*relief+.24*grain+.29*shin-.29*seam;
      // Light seeps through the thin trailing part, darkening at veins
      // and warming at the thicker, still resinous shoulder.
      float trans=(.147+.394*back+.22*beam)*(.56+.44*angle);
      surface+=sunlit*(.51*rollShade+.26*shin+.17*u)*trans*(.83+relief);
      surface+=vec3(.697,.934,.428)*(.47*stem+.131*rimLight+.188*fibre)*(.58+.46*sky);
      surface+=vec3(.935,.389,.051)*heat*(.29+.21*shin+.31*stem)*(1.-u);
      // A round, darker embryo is visible through the thin inner casing.
      float axial=mix(2.*a-1.,(a-.122)*3.89,open);
      float oval=clamp(1.-.92*v*v-axial*axial,.0,1.);
      float flareSide=flare((v+.32+.24*tilt)*2.43);
      float cheek=(.39+.61*oval)*(.19+.36*flareSide+.31*sky);
      float suture=flare((strip-.14)*8.72);
      float amber=(.36+.82*heat)*(.58+.51*cheek+.41*relief+.18*grain);
      vec3 hull=vec3(.054,.039,.015)+vec3(.679,.413,.105)*amber;
      hull+=vec3(.973,.613,.15)*(.52*suture+.49*flareSide*oval+.33*rim)*(.16+.93*heat);
      hull*=.78+.27*oval+.21*grain+.21*relief;
      float blade=wing*smoothstep(.06,.64,open)*smoothstep(.116,.364,a+.078*relief+.07*stem);
      color=mix(hull,surface,blade);
      float veil=.84+.154*stem+.06*seam+.073*shin+.081*depth-.257*back*strip;
      float casing=mix(.55,.969,wing);
      opacity=mix(casing,veil,blade);
    }
    float visible=smoothstep(.08,.31,uAge);
    if(uTier<2.5)visible*=1.-smoothstep(1.64,2.29,uAge);
    color/=1.+max(.0,max(color.r,max(color.g,color.b))-.91)*.71;
    gl_FragColor=vec4(color,vTurn.z*min(1.,opacity)*visible*(1.-smoothstep(.81,1.,abs(v))));
  }`;var ve=`  float rgTime(){return uAge*(uB==1.?1.104:uB==4.?.943:1.);}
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
  }`,ge=`  float rgLog(float x){
    return .113+.071*x+.022*sin(x*6.64+uSeed*9.)+.008*sin(18.17*x+uSeed*11.);
  }
  // Two shoulders draw from the same seam. The second, cooler flank
  // does not ignite until the first plume has climbed past the coals.
  float rgDelay(float bank){
    return .44+.076*uSeed+bank*(uTier>3.5?.494:.154);
  }
  float rgSpark(float x){
    float bank=smoothstep(.387,.634,x);
    if(uTier<2.5)return .35+.24*x;
    return rgDelay(bank)+.53*abs(x-.5)+.034*sin(19.*x+uSeed*11.);
  }
  float rgTrack(float h,float hand){
    float dist=h-.466;
    float drift=.044*sin(6.1*h+uSeed*7.)*h;
    return .5+hand*(.409-1.049*dist*dist)+drift;
  }`,xe=`  float rgInterval(){return 7.38+.45*uSeed;}
  float rgSlot(float id){
    if(uTier<2.5)return .409+.138*id;
    float bank=mod(id,2.);
    float shift=.337*fract(.518+id*.381966+.097*sin(17.*id+uSeed*18.));
    return .5+(2.*bank-1.)*(.068+shift);
  }
  float rgTimeOfFlight(float t,float id){
    float start=rgSpark(rgSlot(id));
    float first=t-start;
    if(id>mix(.5,1.5,step(3.5,uTier))||uTier<2.5)return first;
    float again=t-6.24-3.12*id-.24*sin(11.*id+8.*uSeed);
    float stepTime=rgInterval();
    return again<-.48?first:mod(again+.48,stepTime)-.48;
  }
  float rgRise(float dt,float top){
    float k=clamp(dt/top,.0,1.);
    return k*k*(3.-2.*k);
  }`,be=`  vec3 rgGlow(float y){
    float w=clamp(y,.0,1.);
    float q=w*w;
    return vec3(.927,.149,.017)*w+vec3(1.,.58,.064)*q+vec3(.946,.969,.612)*q*q;
  }`,ye=`  vec3 rgFire(vec3 night,vec2 p,float t,float full,float high){
    float x=p.x,y=p.y;
    float stem=rgLog(x);
    float h=y-stem;
    float first=t-rgSpark(x);
    float local=dLobe((x-rgSlot(0.))*6.4);
    if(full<.5)local=dLobe((x-.477)*4.18);
    float landing=mix(local,.87+.13*high,full);
    float wave=dLobe((first-.067)*4.87);
    float thrust=dLobe((first-.326)*3.41);
    float dying=dLobe((first-.697)*2.26);
    float coal=smoothstep(1.6,3.16,t);
    float pulse=.0;
    if(full>.5&&t>4.89){
      float rest=rgTimeOfFlight(t,.0);
      pulse=local*dLobe(rest*3.29);
      if(high>.5){
        pulse+=dLobe((x-rgSlot(1.))*6.42)*dLobe(rgTimeOfFlight(t,1.)*3.1);
      }
    }
    float warmth=(wave+.67*thrust+.28*dying)*landing+pulse*.17;
    float wake=.11+.1*sin(x*17.+.8*t)+.06*sin(x*11.-1.41*t);
    float live=(.166+coal*wake*.78+.77*warmth)*(.584+.183*full+.233*high);
    float clock=.63*t+.94*(1.-exp(-1.37*t));
    // Curling sheets of hot air lift away from stationary black bark.
    vec2 hot=vec2(x*uAspect,h);
    vec2 loft=hot*vec2(11.6,5.77)+vec2(uSeed*7.,-clock);
    vec4 plume=dTap(loft);
    vec4 roll=dTap(2.29*loft+1.59*plume.yz-vec2(.21*t,.36*t));
    vec4 fold=dTap(4.74*loft+1.37*roll.rg+.97*plume.xy);
    vec4 spin=dTap(10.82*loft+1.87*fold.zx);
    float fuel=.38*plume.y+.31*roll.g+.179*fold.r+.131*spin.w;
    float shoulder=.036+.112*warmth+.018*high;
    float flame=smoothstep(.16,.694,fuel-.36*max(.0,h)/shoulder);
    float tongue=dLobe((fuel-.397-.28*max(.0,h)/shoulder)*13.);
    // Fire moves across first. The surviving seam catches the wind
    // in that same bed, later and from one end to the other.
    float ground=x+.043*sin(8.37*x+6.*uSeed);
    float gust=t-(1.21+.956*ground+.14*high);
    if(full<.5)gust=t-(.921+.34*ground);
    float quiet=smoothstep(.13,.67,gust);
    live*=1.-.49*quiet;
    float power=live*flame*(.71+.62*plume.z+.17*spin.y);
    float curl=live*tongue*(.31+.43*roll.w+.36*fold.x);
    vec3 heat=rgGlow(power+.51*curl+.07*spin.y*live);
    heat+=vec3(.82,.103,.013)*live*dLobe(h*7.)*(.37+.47*plume.g);
    vec3 c=night+heat*dFall(.055,.36,h);
    // A dry layer of cracked pod scales. Inner seams glow in advance
    // of the opening wave. The hulls themselves are in the mesh pass.
    if(h<.168){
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
      // A trace of emerald light first travels INSIDE the charred seam.
      // Only after that light has passed can the signal unfurl into air.
      float rest=.49+.29*sin(1.53*t-7.31*x)+.17*sin(.93*t+11.*x);
      float shoot=rgBell((gust-.26)*3.31);
      float leaf=smoothstep(-.17,.41,gust);
      float broke=rgBell(gust*6.4);
      float emerging=full>.5?1.:.68*dLobe((x-.502)*4.);
      float through=.68*broke+.89*shoot+quiet*(.263+.184*rest);
      float warmth=emerging*through;
      float seam=dLobe(z*172.)*(.38+.62*dust.g);
      float vein=dLobe(z*34.);
      c+=vec3(.165,.792,.327)*(vein*(.16+.48*fissure)+.76*seam)*warmth;
      c+=vec3(.911,1.,.487)*seam*broke*emerging*(.41+.61*bark.w);
      // Red remains in the same fissures even when the surface has cooled.
      float bankHeat=smoothstep(.014,.09,-z)*dFall(.136,.203,-z);
      float ember=.55+.32*rest+.33*burl.z;
      c+=vec3(1.17,.154,.031)*bankHeat*quiet*ember*(.039+.46*fissure+.12*bark.w*bark.w);
      if(z>-.039&&h<.163&&gust>-.17){
        float grow=smoothstep(-.108,.358,gust);
        float billow=sin(11.*x-1.76*t+uSeed*2.)+.51*sin(17.*x-.93*t);
        float lengthOfBlade=(.041+.009*billow+.024*high*shoot)*(.33+.67*grow);
        float d=max(.0,h)/lengthOfBlade;
        vec2 bend=vec2(uAspect*x-.018*d*d-.006*d*billow-.016*t,h);
        vec4 b0=dTap(bend*vec2(18.,14.)+uSeed);
        vec4 b1=dTap(bend*vec2(51.,27.)+.74*b0.zw);
        vec4 b2=dTap(bend*vec2(116.,57.)+.89*b1.zw);
        float ridge=d+.83*(b0.x-.5)+.46*(b1.y-.5)+.29*(b2.z-.5);
        float curl=dLobe((ridge-.54)*6.72);
        float fibres=.29*b0.y+.46*b1.w+.25*b2.x;
        float veil=dLobe((ridge-.48)*2.03);
        float root=smoothstep(-.009,.018,z)*dFall(.117,.159,h);
        root*=(.28+.72*smoothstep(.18,.731,b0.w*.74+.26*b1.g));
        root*=.76+.24*full;
        vec3 glint=mix(vec3(.005,.204,.121),vec3(.54,.814,.189),fibres*fibres);
        vec3 arc=glint*(veil*(.33+fibres)+curl*.45)+vec3(.387,.72,.183)*dLobe((ridge-.339)*4.6)*fibres;
        c=mix(c,c*.41+arc*(.36+.26*rest),root*quiet*emerging*.76);
        c+=root*arc*(.83*shoot+.237*leaf)*emerging;
      }
    }
    return c;
  }`,we=`
  vec4 rgGrain(vec2 p){
    return texture2D(uNoise,(p+.5)/256.)-.5;
  }
  vec4 rgCloud(vec2 p){
    vec4 a=rgGrain(p);
    vec4 b=rgGrain(mat2(1.64,1.35,-1.35,1.64)*p+.66*a.xw);
    vec4 c=rgGrain(mat2(-.34,4.18,-4.18,-.34)*p+.74*b.zy);
    return .54*a+.301*b+.159*c;
  }
  float rgArc(float h){
    // Soft inverse of cubic ascent, used to time illumination along
    // a branch before the first blade reaches it.
    float y=clamp(h,.0,1.);
    return y+.393*y*(1.-y)*(1.-2.*y);
  }
`,ke=`
  vec3 rgGlade(vec2 p,float t,float high,float day,vec4 air){
    float breeze=rgBreeze(t);
    float full=step(2.5,uTier);
    float first=t-rgDelay(.0)-1.252;
    float second=t-rgDelay(1.)-1.264;
    float spring=t-2.34-.73*(p.x/uAspect+.5);
    float returnLight=rgBell((spring-.17)*2.76)*full;
    float glow=.46*rgBell(first*2.21)*full+.41*high*rgBell(second*2.59)+.754*returnLight;
    float seed=rgBell((first-.03)*4.13)*full;
    float renew=high*rgBell((second-.11)*3.41);
    float delayed=step(5.12,t)*full;
    float repeatA=rgTimeOfFlight(t,.0);
    float repeatB=rgTimeOfFlight(t,1.);
    float lifted=delayed*(rgBell((repeatA-1.31)*2.54)+high*rgBell((repeatB-1.28)*2.49));
    glow+=.31*lifted;
    // A shallow slash opens across the crown, following the rising heat.
    // The two lips settle apart at different heights after both impulses.
    float shear=.198*p.x;
    float rise=p.y-.881-shear;
    float offset=rise+.021*sin(p.x*14.+uSeed*7.)-.009*breeze;
    float open=.004+(.008+.022*high)*day+.015*glow;
    float shoulder=smoothstep(.11,.58,p.x/uAspect+.5);
    float lit=mix(rgBell(first*2.),rgBell(second*2.16),shoulder);
    float shove=(.76*lit+.22*day+.31*lifted)*(.52+.48*high);
    vec2 q=vec2(p.x*16.+.83*uSeed,offset*27.);
    q.y-=sign(offset)*smoothstep(.0,.066,abs(offset))*.49*shove;
    vec4 mass=rgCloud(q+vec2(.069*breeze,uSeed*13.));
    vec4 arch=rgCloud(mat2(1.22,1.94,-1.94,1.22)*q+1.93*mass.xw+uSeed*5.);
    vec4 fringe=rgCloud(q*6.79+1.12*arch.wy+.74*mass.wz);
    float edge=abs(offset)-open+.146*mass.w+.071*arch.y+.031*fringe.x+.086*abs(p.x);
    float aperture=1.-smoothstep(-.022,.036,edge);
    float blade=dLobe(edge*126.);
    float nearCloud=smoothstep(.037,.143,edge+.096*arch.z);
    float base=.033+.056*(1.-full)+(.241+.11*high)*day+.18*glow;
    float eye=dSpot(vec2((p.x-.031-.016*breeze)*7.,offset*17.));
    float centre=clamp(.34+1.29*mass.r+.97*arch.g+.74*fringe.w,.0,1.);
    vec3 c=vec3(.004,.057,.052)+vec3(.039,.296,.127)*centre*(.33+base)*(.16+.78*aperture);
    c+=vec3(.197,.448,.132)*blade*base*(.079+.814*centre);
    c+=vec3(.084,.424,.224)*aperture*(.08+.88*centre)*base;
    // The ember starts to glow between branches. A separate, deeper
    // layer occludes portions of the opening, casting a feathered rim.
    vec4 fibre=rgCloud(q*vec2(2.31,2.01)+.91*mass.zy+.055*t);
    float veil=smoothstep(-.18,.23,fibre.g+.76*arch.w+.24*fringe.w);
    float seam=offset-.048*arch.z+.017*sin(p.x*31.+uSeed*17.)+.021*fibre.y;
    float fold=1.-smoothstep(.0,.085,abs(seam));
    float leafFace=.21+.728*veil;
    c+=vec3(.406,.683,.312)*eye*(.09+.86*aperture)*leafFace*base;
    c+=vec3(.413,.67,.14)*dLobe((fibre.g+.74*arch.w)*12.)*eye*centre*.37*base;
    float twine=dLobe(seam*147.);
    vec3 tint=mix(vec3(.977,.364,.044),vec3(.909,.947,.335),.47+.41*day);
    float gold=.39*day*high+.64*seed+.534*renew+.163*lifted;
    c+=tint*(.77*twine+.394*fold)*(.15+.946*veil)*gold;
    c+=vec3(1.,.551,.131)*dLobe((seam+.013*mass.b)*47.)*eye*glow*(.39+.477*centre);
    c*=.71+.29*leafFace;

    // Shaft direction is set by the opening. Only the gap breathes;
    // the distant layer never ripples with falling particles.
    float axis=(p.x-.034)/max(.155,1.125-p.y);
    vec4 apertureLight=rgCloud(vec2(axis*12.8+.099*breeze,uSeed*17.));
    float shaft=dLobe((axis+.145)*1.9)*(.23+1.78*apertureLight.z+.61*apertureLight.x);
    float leaf=.54+mass.z+.34*arch.w+.29*air.y;
    float volume=smoothstep(.38,.86,p.y)*dFall(-.03,.058,offset);
    c+=vec3(.704,.914,.348)*max(.0,shaft)*(.09+.34*leaf+.27*glow)*volume*base;
    float rim=dLobe((edge-.017*fringe.z-.016)*208.);
    // Heat catches the discontinuous tips, then refracts deeper into the opening.
    c+=vec3(.62,.991,.271)*rim*centre*base*(.26+.8*eye+.184*arch.g);
    c*=1.-.68*nearCloud;
    vec3 coal=c*vec3(.91,.281,.125)+vec3(.074,.007,.002)*glow*fold;
    return mix(coal,c,smoothstep(-.64,.19,spring));
  }
  vec3 rgThermal(vec2 p,float t,float bank,float high,vec4 air){
    float side=bank*2.-1.;
    float h=(p.y-.142)/.76;
    float cycle=t-rgDelay(bank)-.118;
    float dt=cycle-1.238*rgArc(h);
    float repeatAge=rgTimeOfFlight(t,bank)-1.281*rgArc(h);
    float start=smoothstep(-.31,.02,dt);
    float power=rgBell((dt-.039)*2.57)*(.62+.38*high);
    power+=.128*step(5.04,t)*rgBell(repeatAge*2.73);
    float breath=.51+.231*sin(.87*t+bank*1.68)+.126*sin(1.47*t+uSeed*16.);
    float wind=t-1.68-bank*.526-h*.912;
    float spring=rgBell(wind*3.21);
    float heat=power+.111*start*breath+.69*spring;
    float axis=(p.x-rgTrack(h,side))*uAspect;
    vec2 loft=vec2(axis*24.,h*5.75-3.33*cycle);
    vec4 silk=rgCloud(loft+vec2(uSeed*29.,bank*3.9)+.37*air.zw);
    vec4 fold=rgGrain(2.87*loft+silk.xy*3.23);
    float track=axis+.128*air.x+.097*silk.z+.014*fold.x;
    float rib=dLobe((track-.009+.029*silk.w)*133.);
    float body=dLobe(track*13.);
    float veils=dLobe((track+.03*side+.051*silk.y)*19.);
    float fuel=clamp(.41+1.11*silk.r+.96*silk.w+.44*air.g+.327*fold.z,.0,1.);
    float red=(1.-smoothstep(-.71,-.19,wind))*(1.-smoothstep(.61,1.06,h-.10*silk.x));
    vec3 dye=mix(vec3(.167,.768,.191),vec3(1.05,.265,.026),red);
    vec3 shine=mix(vec3(.983,.934,.437),vec3(1.,.54,.107),red);
    vec3 light=dye*body*(.16+.62*fuel*fuel)+shine*(.34*veils+.47*rib)*fuel;
    light+=vec3(1.,.372,.054)*dLobe((track+.026)*6.5)*.084;
    float gleam=dLobe((track+.029+.068*silk.r)*97.);
    light+=shine*gleam*fuel*fuel*.51;
    return light*heat*smoothstep(-.052,.153,h)*dFall(.744,1.104,h);
  }
`,Se=`
  vec3 samaraScene(vec2 uv){
    float full=step(2.5,uTier),high=step(3.5,uTier);
    float x=.5+(uv.x-.5)*rgHand(),y=uv.y,t=rgTime();
    vec2 p=vec2(x*uAspect,y);
    float day=smoothstep(1.92,3.12,t)*full+.31*(1.-full)*dLobe((t-1.28)*2.45);
    vec4 air=rgCloud(p*vec2(4.16,3.13)+vec2(.069*t,11.*uSeed-.093*t));
    vec3 c=mix(vec3(.056,.009,.016),vec3(.004,.046,.042),smoothstep(.171,.683,y));
    c+=vec3(.031,.075,.054)*(.41+.94*air.w+.33*air.z)*(.48+day);
    if(y>.364){
      vec3 grove=rgGlade(p-vec2(.5*uAspect,.0),t,high,day,air);
      c=mix(c,grove,smoothstep(.371,.789,y));
    }
    if(y<.515)c=mix(c,rgFire(c,vec2(x,y),t,full,high),dFall(.364,.51,y));
    if(full>.5){
      c+=rgThermal(vec2(x,y),t,.0,high,air);
      c+=rgThermal(vec2(x,y),t,1.,high,air)*(.32+.68*high);
    }
    // Independent suspended specks drift ballistically, never displaced by the plume.
    vec2 wind=vec2(.02*t,.058*t+.162*smoothstep(.57,2.61,t));
    float sparks=dDust(p-wind,22.,t,.078);
    float embers=rgBell((y-.2-.437*(t-.547))*4.83);
    c+=mix(vec3(1.,.362,.045),vec3(.866,.989,.363),smoothstep(.29,.78,y))*sparks*(.17+.37*embers)*full;
    return c*(.48+.52*smoothstep(.0,.129,y))*(.64+.22*full+.14*high);
  }
`;var z=`
${ve}
${ge}
${xe}
`,Te=`
${be}
${ye}
${we}
${ke}
${Se}
`;var L=`
${K}
${Y}
`,ze=`
${X}
${J}
`;var Ze=`
  uniform float uAge,uTier,uAspect,uSeed,uA,uB;
  ${x}
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
  ${z}
  ${L}
${de}
${ue}
${he}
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
`,et=`
  precision highp float;
  uniform float uA,uTier,uAge;
  uniform sampler2D uNoise;
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
${me}
`;function Le(n){let e=new g,t=[],a=[];for(let s=0;s<=18;s++)t.push(s/18,-1,0,s/18,1,0),s<18&&a.push(2*s,2*s+1,2*s+2,2*s+2,2*s+1,2*s+3);e.setIndex(a),e.setAttribute("position",new v(t,3)),e.instanceCount=0;let l=new p({name:"ManaLaminae",uniforms:n,vertexShader:Ze,fragmentShader:et,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:$});l.forceSinglePass=!0;let i=new d(e,l);return i.position.z=.008,i.frustumCulled=!1,i.renderOrder=-1,i.visible=!1,i}var Ae=`  vec4 sprayRandom(float i){
    vec4 r=fract((i+uSeed*53.)*vec4(.1031,.13271,.11369,.1098));
    r+=dot(r,r.wzxy+15.24);
    return fract((r.yxxz+r.xzzw)*r.wzyx);
  }`,Ee=`  vec3 throughGill(float t,float b,vec4 rand,float lane){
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
  }`;var He=`  float ugTime(){return uAge*(uB==1.?1.13:uB==9.?.92:1.);}
  float ugHand(){return uSeed>.59||uB==7.?-1.:1.;}
  float ugPulse(float z){return exp2(-z*z);}
  float ugInlet(float b){return .49+.053*sin(17.*uSeed+2.3*b)+.055*b;}
  float ugPhase(float t,float b){
    float lag=(uB==11.?2.2:2.84)*b;
    return 2.11*(t-3.15)-lag+.22*sin(1.07*t+uSeed*6.4);
  }`,Fe=`  // xy = expansion and discharge, z = integrated travel, w = incident water.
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
  }`,Re=`  float ugStream(float x,float t,float b){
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
  }`,Ce=`  // Accumulate optical depth and local refraction before sampling the current.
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
  }`,Be=`  vec3 ugChannel(vec3 col,vec2 p,float bank,float t,float full,float high){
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
  }`,qe=`  vec3 gillScene(vec2 uv){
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
  }`;var B=`
${He}
${Fe}
${Re}
`,$e=`
${Ce}
${Be}
${qe}
`;var Me=`  float coalTime(){return uAge*(uB==1.?1.11:uB==4.?.933:1.);}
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
  }`,De=`  // x = ignition time relative to the front, y = start height,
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
  }`,Ie=`  vec3 cinder(float t,vec4 r,float i){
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
  }`,Pe=`  // Slow, broad rolls of gas at the top. Counter-rotating ridges in a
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
  }`,Oe=`  vec3 brHearth(vec3 c,vec2 p,float t,float full,float high){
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
  }`,Ne=`  vec3 coalScene(vec2 uv){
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
  }`;var q=`
${Me}
${De}
${Ie}
`,Ge=`
${Z}${Pe}
${Oe}
${Ne}
`;var je=`
  ${Q}
  ${B}
  ${$e}
  ${q}
  ${Ge}
  ${L}
  ${ze}
  ${z}
  ${Te}
  vec3 renderScene(vec2 uv){
    if(uA==1.)return titheScene(uv);
    if(uA==9.)return samaraScene(uv);
    if(uA==6.)return gillScene(uv);
    return coalScene(uv);
  }
`,tt=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA;
  ${x}
  varying vec2 spot;
  varying vec3 radiance;
  ${B}
  ${q}
${Ae}
${Ee}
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
`,at=`
  precision highp float;
  varying vec2 spot;
  varying vec3 radiance;
  void main(){
    float f=dot(spot,spot);
    float core=exp2(-11.*f)+.24*exp2(-4.*f);
    gl_FragColor=vec4(radiance,core*(.78+.22*spot.y));
  }
`;function Ue(n){let e=new g;e.setAttribute("position",new v([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),e.setIndex([0,1,2,2,1,3]),e.instanceCount=0;let t=new p({name:"ManaSuspension",vertexShader:tt,fragmentShader:at,uniforms:n,blending:k,depthWrite:!1,depthTest:!0,transparent:!0,toneMapped:!1}),a=new d(e,t);return a.position.z=.008,a.frustumCulled=!1,a.renderOrder=-1,a.visible=!1,a}var _e=`  vec4 sampleDrop(float id){
    vec4 r=fract((id+13.*uSeed)*vec4(.1031,.13787,.0998,.11369));
    r+=dot(r,r.ywxz+19.19);
    return fract((r.xxyz+r.yzzw)*r.zywx);
  }`,Ve=`  vec2 molten(float t,vec4 rnd,float high,float spare,float ember){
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
  }`,We=`  vec2 crumble(float phase,vec4 r,float side){
    float k=clamp(phase,0.,1.);
    float start=mix(.068+.238*r.x,.284+.139*r.x,side);
    float x=mix(start,.027+.044*r.y,smoothstep(.0,.39,k));
    x+=.017*sin(k*9.+r.z*5.)+.011*cos(k*18.+r.x*4.);
    float end=leafRoot(phase)+.041*(r.x-.42);
    x=mix(x,end,smoothstep(.875,1.,k));
    x=mix(x,1.-x,side);
    float y=mix(.922+.039*r.z-.032*r.x-.064*side,.109,k*(.29+.71*k));
    return vec2(x,y);
  }`;var ot=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA,uCut;
  ${x}
  varying vec2 vLocal;
  varying vec4 vMatter;
  varying float vHeat;
  ${ee}
  ${te}
${_e}
${Ve}
${We}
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
`,rt=`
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
`;function Ke(n){let e=new g;e.setIndex([0,1,2,2,1,3]),e.setAttribute("position",new v([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),e.instanceCount=81;let t=new p({name:"ManaScatter",uniforms:n,vertexShader:ot,fragmentShader:rt,transparent:!0,blending:k,depthWrite:!1,depthTest:!0,toneMapped:!1}),a=new d(e,t);return a.frustumCulled=!1,a.position.z=.008,a.renderOrder=-1,a.visible=!1,a}var Ye=pe+y.replace("renderScene(vUv)","throughSpark(vUv)"),lt={W:[1.14,.87,.39],U:[.21,.7,1.18],B:[.54,.21,.87],R:[1.3,.28,.063],G:[.13,.94,.46],C:[.65,.82,.96]},Qe=n=>F({...H,...E(n)}),it=Qe("yugioh"),st=Qe("riftbound"),Xe=Math.tan(19*Math.PI/180),Je=class{constructor(e,t,a){f(this,"uniforms",oe());f(this,"scatter");f(this,"flux");f(this,"laminae");f(this,"spray");f(this,"crown");f(this,"nativeDims");f(this,"dims");f(this,"root");f(this,"running",!1);f(this,"hasScatter",!1);f(this,"hasFlux",!1);f(this,"specimen");f(this,"wood");this.dims=this.nativeDims=F({...H,...E(t==="relic"||t==="poly"||t==="triad"||t==="mono"?"mtg":t)});let l=["mono","mtg","triad"].includes(t)?Ye:y;this.root=re(e,this.uniforms,"PrismField/"+t,l),a&&(this.crown=a(this.uniforms),this.root.add(this.crown.mesh)),t==="mtg"&&(this.scatter=Ke(this.uniforms),this.flux=new d(this.root.geometry,new p({name:"ManaFlow",uniforms:this.uniforms,vertexShader:S,fragmentShader:T+je+Ye,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})),this.flux.frustumCulled=!1,this.flux.renderOrder=-2,this.flux.visible=!1,this.spray=Ue(this.uniforms),this.laminae=Le(this.uniforms),this.root.add(this.scatter,this.flux,this.spray,this.laminae))}withLeafMap(e,t){return this.wood?.dispose(),this.wood=t,t?this.root.material.uniforms.uRootstock={value:t}:delete this.root.material.uniforms.uRootstock,this.specimen?.dispose(),this.specimen=e,this.root.material.uniforms.uLeafScan={value:e},this}variant(e,t){return new p({name:e,uniforms:this.uniforms,vertexShader:S,fragmentShader:T+t+y,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})}setPrint(e,t=!1){this.dims=e.includes("[origin:rb]")?st:e.includes("[origin:ygo]")?it:this.nativeDims;let a=/\[spark:([WUBRGC]+)\] \[(?:mono|field|triad|forge):/.exec(e)?.[1],l=this.uniforms.uSpark.value.set(0,0,0);if(this.uniforms.uIgnition.value=a?1:0,a){for(let c of a){let A=lt[c];l.x+=A[0],l.y+=A[1],l.z+=A[2]}l.multiplyScalar(1/Math.max(l.x,l.y,l.z))}this.uniforms.uPrevious.value=t?1:0,this.uniforms.uHabit.value=Number(/\[growth:([1-3])\] \[mono:4,/.exec(e)?.[1]??0);let i=G(e)??j(e);if(i){this.uniforms.uSeed.value=i.seed/8388593;return}let s=/\[arrival:[0-5],(\d+)\]$/.exec(e);if(s){this.uniforms.uSeed.value=Number(s[1])/8388593;return}let u=/\[mono:([0-4]),(\d+),(\d+),(\d+)\]$/.exec(e),m=U.exec(e)??W.exec(e)??V.exec(e)??_.exec(e);if(m){let c=this.uniforms;c.uA.value=Number(m[1]),c.uB.value=Number(m[2]),c.uCut.value=e.includes("[extract] [poly:")?1:0,c.uSeed.value=Number(m[3])/8388593;return}if(u){let c=this.uniforms;c.uA.value=Number(u[1]),c.uB.value=Number(u[2]),c.uCut.value=Number(u[3]),c.uSeed.value=Number(u[4])/8388593;return}let h=/\[field:[012],(\d+),(-?\d+),(\d+)\]$/.exec(e),w=this.uniforms;this.hasScatter=!!this.scatter&&/\[field:0,(2|8),/.test(h?.[0]??""),this.hasFlux=!!this.flux&&/\[field:0,(1|6|7|9),/.test(h?.[0]??""),w.uCut.value=Number(/\[temper:(\d)\] \[field:/.exec(e)?.[1]??0),w.uA.value=Number(h?.[1]??0),w.uB.value=Number(h?.[2]??0),w.uSeed.value=Number(h?.[3]??0)/997}trigger(e){if(this.running=e>1,this.root.visible=!1,this.crown){let{mesh:t,limits:a}=this.crown,l=this.uniforms;t.visible=this.running&&(l.uB.value===1||l.uHabit.value===2),t.geometry.instanceCount=t.visible?a[e]:0}if(this.scatter){let t=this.uniforms.uA.value;this.scatter.visible=this.running&&!this.uniforms.uPrevious.value&&this.hasScatter,this.scatter.geometry.instanceCount=t===2?[0,0,10,33,81][e]:[0,0,5,15,38][e]}if(this.flux&&this.spray&&this.laminae){let t=this.uniforms.uA.value,a=this.running&&!this.uniforms.uPrevious.value&&this.hasFlux;this.root.material.visible=!a,this.flux.visible=a,this.spray.visible=a&&(t===6||t===7),this.laminae.visible=a&&(t===1||t===9),this.laminae.geometry.instanceCount=(t===1?[0,0,5,17,39]:[0,0,3,15,33])[e],this.spray.geometry.instanceCount=(t===6?[0,0,26,68,156]:[0,0,11,35,78])[e]}this.uniforms.uTier.value=e,this.uniforms.uReveal.value=0,this.uniforms.uAge.value=0}update(e){if(!this.running)return;if(e.level===2&&e.age>=2.3){this.clear();return}let t=this.uniforms;t.uReveal.value=e.age;let a=e.level===2?.22:e.level===3?.38:.46;t.uAge.value=t.uIgnition.value?Math.max(0,e.age-a)*(e.level===2?1.16:1):e.age,t.uAspect.value=e.visHalfW/e.visHalfH;let i=.5/(Math.max(1,e.visHalfH/Xe-.85)*Xe),s=i/t.uAspect.value,u=Math.min(.46,s*.47*this.dims.width),m=Math.min(.355,i*.47*this.dims.height),h=.5+.17*i;t.uCard.value.set(.5-u,h-m,.5+u,h+m),this.root.visible=!0}clear(){this.running=!1,this.root.visible=!1,this.crown&&(this.crown.mesh.visible=!1,this.crown.mesh.geometry.instanceCount=0),this.scatter&&(this.scatter.visible=!1),this.root.material.visible=!0,this.flux&&(this.flux.visible=!1),this.spray&&(this.spray.visible=!1),this.laminae&&(this.laminae.visible=!1)}dispose(){this.clear(),this.uniforms.uNoise.value.dispose(),this.wood?.dispose(),this.specimen?.dispose(),this.crown?.mesh.geometry.dispose(),this.crown?.mesh.material.dispose(),this.scatter?.geometry.dispose(),this.scatter?.material.dispose(),this.flux?.material.dispose(),this.spray?.geometry.dispose(),this.spray?.material.dispose(),this.laminae?.geometry.dispose(),this.laminae?.material.dispose(),this.root.geometry.dispose(),this.root.material.dispose()}};export{ae as a,T as b,y as c,pe as d,C as e,Ft as f,Je as g};
