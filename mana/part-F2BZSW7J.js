import{a as te,c as ae,e as oe}from"./part-SP7QUYQJ.js";import{A as _,B as j,D as U,G as V,j as L,s as R,u as C,w as G,x as W}from"./part-ZUDLCE6G.js";import{a as K}from"./part-XM75MKU7.js";import{b as O}from"./part-R5KVU4ZU.js";import{A as I,E as N,T as m,a as k,b as S,d as M,e as P,o as D,r as q,v,x as p,y as f}from"./part-LFO5RIDC.js";import{a as X,b as Y,c as J,d as Q,e as Z,i as ee}from"./part-TSWE62BF.js";import{a as n}from"./part-K4CUX6EG.js";function re(){let c=new Uint8Array(262144),e=2084777950;for(let a=0;a<c.length;a++)e^=e<<13,e^=e>>>17,e^=e<<5,c[a]=e>>>24;let t=new N(c,256,256);return t.wrapS=t.wrapT=M,t.minFilter=t.magFilter=P,t.generateMipmaps=!1,t.needsUpdate=!0,t}var T=`
varying vec2 vUv;
void main(){
  vUv=uv;
  vec4 centre=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
  gl_Position=vec4(position.xy*2.,centre.z/max(.001,centre.w),1.);
}`,z=`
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
`,w=`
void main(){
  vec3 c=max(renderScene(vUv),vec3(0.));
  float m=max(c.r,max(c.g,c.b));
  float h=max(0.,m-.76);
  c*=1.-h*h/((.24+h)*max(.001,m));
  float alpha=smoothstep(.0,.21,uReveal);
  if(uTier<2.5) alpha*=1.-smoothstep(1.75,2.30,uReveal);
  c+=(hash21(gl_FragCoord.xy)-.5)/255.;
  gl_FragColor=vec4(c,alpha*uHandoff);
}`;function ie(){return{uHandoff:{value:1},uIgnition:{value:0},uSpark:{value:new q},uReveal:{value:0},uHabit:{value:0},uCut:{value:0},uPrevious:{value:0},uTier:{value:1},uAge:{value:0},uAspect:{value:.48},uCard:{value:new D(.15,.25,.85,.78)},uSeed:{value:0},uA:{value:0},uB:{value:0},uNoise:{value:re()}}}function le(c,e,t="Motion",a=w){let s=new f({name:t,uniforms:e,vertexShader:T,fragmentShader:z+c+a,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1}),r=new p(new I(1,1),s);return r.position.z=-.91,r.frustumCulled=!1,r.visible=!1,r.renderOrder=-2,r}var se=`float pwSoft(float x){return exp2(-x*x);}
float pwDisc(vec2 p){return exp2(-dot(p,p));}
vec4 pwNoise(vec2 p){
 vec2 f=fract(p);
 return texture2D(uNoise,(floor(p)+.5+f*f*(3.-2.*f))/256.);
}`,ne=`// Fixed points in the moving plane. Light falls off over the head and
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
}`,ce=`vec3 throughSpark(vec2 uv){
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
float pwRate(){return uTier<2.5?1.39:uTier<3.5?1.12:1.;}`,pe=`float pwAxis(float y){
  float side=cos(11.*uSeed)<0.?-1.:1.;
  return side*(.203*y+.036*sin(y*9.2))*.25/max(.25,uAspect)
   +.021*(sin(y*13.+uSeed*11.)-sin(uSeed*11.));
}
float pwDelay(vec2 d){
  float across=abs(d.x-pwAxis(d.y));
  return .417*abs(d.y)+across*(1.46+.59*abs(d.y))+.22*across*across;
}`,ue=`float enteredPlane(vec2 clip){
  if(uIgnition<.5)return 1.;
  vec2 d=vec2(clip.x*uAspect*.5,clip.y*.5+.5-pwOrigin());
  float age=(uReveal-pwStart())*pwRate()-pwDelay(d);
  return smoothstep(.045,.189,age);
}`;var F=`
${fe}
${pe}
`,g=`
uniform float uIgnition,uReveal;
uniform vec4 uCard;
${F}
${ue}
`;var de=`
uniform vec3 uSpark;
uniform float uIgnition;
${F}
${se}
${ne}
${ce}
`;var he=`  vec4 laminaRand(float id){
    vec4 r=fract((id+17.18*uSeed)*vec4(.11138,.1089,.15961,.13679));
    r+=dot(r,r.ywxz+19.23);
    return fract((r.xxyz+r.zyww)*r.wyzx);
  }
  vec2 leafTurn(float angle,vec2 p){
    float c=cos(angle),s=sin(angle);
    return vec2(c*p.x-s*p.y,s*p.x+c*p.y);
  }`,ve=`
  vec2 unfoldSeed(float id,float a,float v,vec4 r,float full,float high){
    float t=rgTime();
    float group=id<7.?0.:id<15.?1.:id<24.?2.:3.;
    float first=group<.5?.0:group<1.5?7.:group<2.5?15.:24.;
    float slot=id-first;
    float count=group<.5?mix(2.,6.,full):group<1.5?7.:8.;
    bool stem=slot<.5;
    float width=min(.619,uAspect);
    float side=group==0.||group==3.?1.:-1.;
    float low=step(2.5,group);
    float phase=2.43*group+13.19*uSeed;
    vec2 base=vec2(-.532*side*width,group==0.?.977:group==1.?.887:group==2.?1.016:.034);
    vec2 span=vec2(.282*width*side,-.061);
    if(group==1.)span=vec2(-.203*width,.012);
    if(group==2.)span=vec2(-.401*width,-.073);
    if(group==3.)span=vec2(.259*width,.117);
    float node=stem?a:floor(5.5+13.*(slot-1.)/(count-1.))/18.;
    float u=node*node;
    float waveX=base.x+span.x*node;
    vec3 pulse=rgSignal(base.y+span.y*node,waveX);
    float gust=pulse.x+.43*pulse.z-.78*pulse.y;
    float bend=rgBend(t,node,phase,gust);
    float arch=mix(-.034,.063,low);
    // No displacement at the base. Leaf stations coincide with explicit
    // vertices of the eighteen-section stem throughout its deflection.
    vec2 point=base+span*node+vec2(-side*.42*bend,arch*node*(1.-node)*3.15+bend);
    float slope=span.y+3.15*arch*(1.-2.*node)+2.*bend/max(.1,node);
    vec2 axis=normalize(vec2(span.x,slope));
    float wind=rgBreeze(t-.215*node+.41*group);
    float turn=.0,light=.0;
    if(stem){
      float girth=mix(.00271,.00079,node)*(1.+.24*low);
      point+=vec2(-axis.y,axis.x)*(girth*v);
      light=.29+.26*node;
    }else{
      float bank=mod(slot,2.)<.5?-1.:1.;
      float curl=sin(2.67*t+5.36*r.x-.97*node);
      float vane=bank*(.494+.57*r.z)+(.12*wind+.16*gust+.063*curl)*node;
      vane*=mix(1.,.37,step(.99,node));
      vec2 shoot=leafTurn(vane,axis);
      vec2 normal=vec2(-shoot.y,shoot.x);
      float size=(.041+.039*r.y)*(.79+.24*node)*(.87+.23*low);
      float archLeaf=4.*a*(1.-a);
      float petiole=smoothstep(.111,.366,a);
      float blade=petiole*archLeaf*(1.363-.77*a);
      float breadth=.013*(1.-a)+blade*(.132+.107*r.w)*(.972+.028*sin(28.36*a+3.43*r.x));
      turn=.7*(r.x-.5)+.39*bank+.246*curl+.28*wind+.327*gust+.21*a;
      float fold=.133+.867*cos(clamp(turn+.237*v,-1.446,1.446));
      float dent=bank*(.057+.039*r.y)*archLeaf+.086*a*a*curl;
      point+=size*(a*shoot+(v*breadth*fold+dent)*normal);
      point.y-=size*a*a*(.16+.281*r.w-.21*wind-.24*gust);
      light=.36+.36*r.y+.18*node+.18*sin(turn+.51*v);
    }
    float sun=bell((point.x-rgGap.x)*6.71);
    vSky=vec3(light,sun,turn);
    vSheet=vec4(a,v,r.x,r.z);
    vTurn=vec4(pulse.y,pulse.x+.52*pulse.z,1.,cos(turn));
    vKind=vec4(stem?1.:0.,low,r.y,r.w);
    return vec2(point.x*rgHand()*uAspect/width,point.y-.5);
  }`,me=`  vec2 peelGold(float id,float a,float v,vec4 r,float full,float high){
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
  }`,ge=O+`  float flare(float x){return exp2(-x*x);}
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
      float low=vKind.y;
      float node=vSky.x;
      float sun=vSky.y;
      float turn=vSky.z;
      vec3 fire=vec3(.98,.286,.031);
      vec3 spring=vec3(.791,.957,.277);
      float blaze=.138+.65*heat+.43*open;
      float back=(.28+.51*sun+.27*blaze)*(.57+.36*node);
      if(vKind.x>.5){
        float side=flare((v+.41)*2.73);
        color=vec3(.042,.037,.013)*(.42+.71*flake.b);
        color+=mix(vec3(.38,.395,.074),fire,low)*(.38+.61*slice.b)*side*(.38+.62*back);
        color+=fire*rim*(.17+.26*blaze)*(.28+.72*low);
      }else{
        float u=clamp((a-.131)/.869,.0,1.);
        vec4 veins=leafRibs(vec2(u,v),flake,slice,6.3+3.1*r);
        float facingLight=sin(turn+.38*v);
        float ridge=.28+.51*node+.079*veins.z+.143*facingLight;
        float gleam=flare((turn+.27*v-.21+.34*a)*4.1);
        float translucence=flare((u-.57+.086*facingLight)*2.56);
        float edge=flare((v-.796+.149*u)*8.7);
        vec3 dark=vec3(.014,.073,.033);
        vec3 hue=mix(vec3(.081,.366,.096),vec3(.643,.688,.134),vKind.w*.54);
        color=mix(dark,hue,clamp(ridge*ridge*(.37+back),.0,1.));
        color*=.654+.32*flake.y+.17*slice.w+.19*translucence;
        float resolved=1.-smoothstep(.125,.625,fwidth(v));
        float body=resolved*(.23*veins.x+.078*veins.y+.065*edge);
        color+=spring*(body+.136*gleam)*(.32+.59*back);
        color+=vec3(.946,.914,.37)*(.097*rim+.116*edge)*(.31+back)*resolved;
        color+=fire*low*(.17+.66*blaze)*(.44+rim*.341+.42*translucence);
        color=mix(mix(vec3(.113,.126,.025),spring,.37*back),color,smoothstep(.104,.214,a));
        opacity=.87+.119*resolved;
      }
    }
    float visible=smoothstep(.08,.31,uAge);
    if(uTier<2.5)visible*=1.-smoothstep(1.64,2.29,uAge);
    color/=1.+max(.0,max(color.r,max(color.g,color.b))-.91)*.71;
    gl_FragColor=vec4(color,vTurn.z*min(1.,opacity)*visible*(1.-smoothstep(.81,1.,abs(v))));
  }`;var xe=`
vec3 transmit(float d){
 float clock=uAge/speed(),start=.245+1.49*d;
 float outbound=peak(clock-start,.226,.439)*(.52+.48*full());
 float returnAt=2.10+1.13*(1.-d);
 float inbound=high()*peak(clock-returnAt,.25,.619);
 float hold=peak(clock-start-.12,.32,1.33);
 float residual=full()*smoothstep(1.42,3.98,clock);
 float w=.5+.5*cos(1.09*uAge-5.74*d+.32*sin(.72*uAge));
 float echo=.5+.5*cos(.93*uAge+4.85*d+.5);
 float resting=(.13+.165*w*w+high()*.114*echo*echo)*residual;
 return vec3(outbound,inbound,resting+hold*(.27+.5*full())+.68*high()*peak(clock-returnAt-.18,.32,1.47));
}
`;var ye=`
  float rgHand(){return uSeed>.65?-1.:1.;}
  float rgTime(){return uAge*(uB==1.?1.062:uB==4.?.967:1.);}
  float rgBreeze(float t){
    return sin(1.27*t+uSeed*11.)+.46*sin(2.13*t-uSeed*13.);
  }
  const vec2 rgGap=vec2(-.031,.886);
`,we=K+xe+`
  vec3 rgSignal(float y,float x){
    float reach=.097+.843*clamp(y,.0,1.)+.112*x+.029*sin(6.17*y+11.*uSeed);
    return transmit(clamp(reach,.0,1.));
  }
`,be=`
  float rgBend(float t,float station,float phase,float load){
    float age=t-.178*station;
    float sway=sin(1.58*age+phase)+.38*sin(2.97*age-.76*phase);
    return station*station*(.0124*sway+.024*load);
  }
`,ke=`
  vec3 rgGlow(float h){
    float v=clamp(h,.0,1.),q=v*v;
    return vec3(.796,.068,.017)*v+vec3(.974,.319,.023)*q+vec3(.59,.84,.388)*q*q;
  }
`,Se=`
  uniform sampler2D uWildfire;
  uniform float uWildReady;
  // Inverse perspective on the y=0 plane of the baked height field. Position
  // and gradient are always evaluated in river space, even behind the print.
  float rgFault(float z){
    return (.381*sin(1.44*z-.563)+.049*sin(2.19*z-1.23)+.014*z)*dFall(7.,22.,z);
  }
  vec3 rgCrust(vec2 p){
    vec2 pad=vec2(.008);
    vec2 tile=mix(pad,1.-pad,fract(p));
    vec2 scale=vec2(.5,320./1344.);
    // Fract would select the coarsest mip on every tile boundary.
    return textureGrad(uWildfire,vec2(.5,1024./1344.)+tile*scale,
      dFdx(p)*scale,dFdy(p)*scale).rgb;
  }
  vec3 rgFire(vec3 base,vec2 p,vec2 uv,float coverage,vec3 pulse,float t){
    float y=p.y;
    vec2 tc=vec2(clamp(uv.x,.004,.996)*.5,(1026.+min(.992,2.*y)*316.)/1344.);
    vec3 bank=texture2D(uWildfire,tc).rgb;
    float z=1.67664/max(.057,.516-y);
    float u=p.x*z/.998-rgFault(z);
    float reach=log2(z*.302);
    float home=bank.g;
    // Core and cooled lip move at different speeds without integrating
    // per-pixel phase differences. The channel aperture stays on the rocks.
    vec2 st=vec2(u*.989+.448,reach*1.27+.071*t);
    vec3 lava=rgCrust(st);
    vec3 crust=rgCrust(vec2(st.x*1.14+.71,reach*1.58+.023*t+.357));
    vec3 chip=rgCrust(st*vec2(2.1,2.36)+.138);
    vec3 skin=mix(crust,lava,smoothstep(.11,.87,home));
    float relief=skin.g-.5+.34*(chip.g-.5);
    float split=skin.r+.24*relief-.26*skin.b+.07*(chip.g-.53);
    float heat=clamp(.97*pulse.x+.79*pulse.y+.53*pulse.z,.0,1.42);
    float crack=dFall(.011,.204,split-.062*heat);
    float orange=dFall(-.062,.082,split-.036*heat);
    vec3 plate=vec3(.072,.039,.051)+vec3(.215,.167,.142)*clamp(.46+3.7*relief,.0,1.7);
    plate+=vec3(.624,.081,.012)*(.15+.51*skin.b+.23*home+.089*heat);
    float far=smoothstep(.19,.434,y);
    float incandescence=(.344+.231*home+.21*orange+.176*heat)*(.77+.23*full());
    vec3 melt=mix(plate,rgGlow(incandescence),crack*(.43+.57*smoothstep(.0,.39,home)));
    melt=mix(melt,vec3(.79,.216,.047)*(.54+.31*heat+.28*crack),far);
    melt+=vec3(.44,.087,.014)*(.113+.31*home+.22*heat);
    // Warmth received by the bank was baked from its visible surface.
    // Only the narrow gas above the near bend has an upward velocity.
    float warmth=(.127+.36*heat+.049*sin(6.31*t+21.*p.x))*(.52+.48*full());
    base+=vec3(.97,.211,.042)*bank.r*(.24+1.31*base.r)*warmth;
    vec3 color=mix(base,melt,coverage);
    float flare=dLobe((uAge/speed()-.836)*3.21)+high()*.679*dLobe((uAge-3.014)*2.52);
    float h=y-.145-.261*p.x-.018*sin(18.*p.x+1.714);
    vec2 v=vec2(p.x-.069*h,h);
    float time=1.61*t+.79*smoothstep(.22,1.4,t);
    vec4 loft=dTap(v*vec2(14.,6.1)-vec2(.31*t,time));
    vec4 curl=dTap(v*vec2(35.,13.9)-vec2(.54*t,2.34*time)+loft.gb*1.82);
    vec4 tip=dTap(v*vec2(89.,39.)-vec2(.34*t,5.79*time)+curl.yx*1.96);
    vec4 fray=dTap(v*vec2(138.,68.)-vec2(.52*t,9.43*time)+tip.bg*1.39);
    float gas=.29*loft.x+.32*curl.b+.26*tip.y+.13*fray.x;
    float source=.84*dLobe((p.x+.122+.019*(tip.g-.5))*21.)+1.05*dLobe((p.x-.092+.032*(curl.r-.5))*16.);
    float height=.069+.121*flare+.027*high();
    float tongue=smoothstep(.247,.734,gas-.35*max(.0,h)/height);
    float wick=dLobe((gas-.498-.31*max(.0,h)/height)*15.);
    float fire=(.601+.92*flare+.29*heat)*source*smoothstep(-.029,.019,h+.013*(tip.r-.5))*dFall(.147,.297,h);
    fire*=(.711+.294*fray.g+.166*tip.w)*(.66+.34*full());
    float flux=(tongue+.143*wick)*fire;
    color+=rgGlow(1.06*flux/(1.+.72*flux))*(.74+.26*bank.b);
    color+=vec3(.811,.126,.021)*(.098+.33*flare)*source*dLobe(h*7.)*(.32+.87*loft.y);
    return mix(color,base,smoothstep(.455,.497,y));
  }
`,Te=`
  float rgSunlight(vec2 r,float breeze){
    float slope=r.x/max(.023,-r.y);
    vec4 veil=dTap(vec2(slope*6.57+.229*breeze,8.34));
    vec4 slit=dTap(vec2(slope*17.96-.26*breeze,6.21));
    float rays=.048+.72*veil.r*veil.r+.32*slit.z*slit.z;
    return rays*(.28+.71*dLobe((slope-.51)*4.)+.36*dLobe((slope+.39)*6.))
      *smoothstep(.008,.091,-r.y)*dLobe(slope*.87);
  }
`,ze=`
  vec3 rgGlade(vec3 c,vec2 p,float depth,float t,vec3 signal){
    vec2 r=p-rgGap;
    float y=p.y;
    float canopy=smoothstep(.26,.844,y);
    float sky=smoothstep(.41,.926,depth);
    float leaf=smoothstep(.013,.183,c.g-c.r);
    float wind=rgBreeze(t);
    float opening=signal.x+.84*signal.y+.51*signal.z;
    float gleam=dSpot(r*vec2(6.4,7.9));
    float shaft=rgSunlight(r,wind);
    vec4 air=dTap(p*vec2(9.6,8.)+vec2(-.33*t,.087*wind));
    vec3 sun=vec3(1.,.891,.443);
    // Keep the bark fixed and darker than the distant layers. The warm
    // upstroke reaches the sapwood before the cooler leaves catch the light.
    float sap=max(.0,c.b-.218*c.r-.318*c.g-.029);
    vec3 dye=vec3(.722*c.r,.855*c.g,.291*c.r+.422*c.g);
    dye*=.68+.24*canopy+.25*air.r+.146*wind*leaf;
    dye+=vec3(.214,.726,.241)*leaf*(.061+.26*opening)*(.22+.69*air.g);
    float wall=(.26+.74*smoothstep(.059,.317,abs(p.x)))*dLobe((y-.389)*3.59);
    float wood=smoothstep(.048,.303,c.r)*(1.-.73*leaf);
    dye+=vec3(.84,.182,.049)*wall*(.047+.95*wood)*(.23+.87*signal.x+.48*signal.z);
    dye+=vec3(.348,.796,.293)*wood*canopy*(.072+.464*signal.y+.27*signal.x);
    // The fine split runs over the actual bark. Its position does not change
    // when an updraft lights the lower lip or a cooler pulse comes back.
    vec3 amber=vec3(1.,.318,.043);
    vec3 lime=vec3(.497,1.,.187);
    float shift=smoothstep(.42,.824,y+.29*signal.y);
    vec3 light=mix(amber,lime,shift);
    float charge=.195+1.48*signal.x+1.12*signal.y+.72*signal.z;
    dye+=light*charge*sap*(.73+.49*air.b);
    dye+=vec3(.69,.339,.074)*sap*sap*charge*(.46+.54*air.y);
    float aerial=smoothstep(.168,.921,depth)*smoothstep(.174,.512,y);
    vec3 haze=mix(vec3(.29,.125,.093),vec3(.092,.337,.318),smoothstep(.392,.758,y));
    haze+=sun*gleam*(.26+.274*opening);
    dye=mix(dye,haze,aerial*.86);
    float daylight=.4+.34*smoothstep(.42,1.94,t)+.47*opening+.097*wind;
    dye+=sun*daylight*(gleam*(.046+.111*sky)+shaft*(.181+.537*depth)*canopy);
    float hole=dSpot(r*vec2(28.,31.))+.884*dSpot(r*vec2(62.,58.));
    dye+=vec3(1.,.985,.697)*hole*daylight*(.093+.731*sky);
    return dye;
  }
`,Ae=`
  vec3 samaraScene(vec2 uv){
    float t=rgTime();
    float halfWidth=.5*min(.619,uAspect);
    vec2 p=vec2((uv.x-.5)*rgHand()*2.*halfWidth,uv.y);
    vec3 signal=rgSignal(p.y,p.x);
    vec2 tc=vec2(.5+1.6*p.x,clamp(p.y,.002,.998));
    if(uWildReady<.5){
      float shine=dSpot((p-rgGap)*6.);
      return mix(vec3(.34,.059,.023),vec3(.021,.113,.072),smoothstep(.0,.6,p.y))
        +vec3(.556,.206,.028)*dSpot((p-vec2(.0,.139))*6.)*(.27+.54*signal.x)
        +vec3(.511,.731,.232)*shine*(.23+.37*signal.x);
    }
    vec4 land=texture2D(uWildfire,tc*vec2(1.,1024./1344.));
    float depth=sat(land.a*2.-1.);
    float coverage=sat((.5-land.a)/.47);
    vec3 color=rgGlade(land.rgb,p,depth,t,signal);
    if(p.y<.5){
      color=rgFire(color,p,tc,coverage,signal,t);
    }
    // At the far end the hot channel and the crossing trunks vanish in
    // the same warm haze. Never push their silhouettes with the vapour.
    if(p.y>.292&&p.y<.552){
      vec4 steam=dTap(p*vec2(14.7,23.2)-vec2(.09,.42)*t);
      float fog=dLobe((p.x-.001)*11.3)*smoothstep(.292,.429,p.y)*dFall(.444,.552,p.y);
      vec3 haze=vec3(.326,.164,.099)+vec3(.24,.096,.04)*steam.g*(.51+.49*signal.x);
      color=mix(color,haze,fog*(.54+.34*steam.r+.119*coverage));
    }
    float margin=dFall(.167,.327,abs(p.x));
    float foot=smoothstep(.0,.116,p.y);
    return color*(.78+.22*margin)*(.43+.57*foot)*(.59+.259*full()+.151*high());
  }
`;var A=`
${ye}
${we}
${be}
`,Ee=`
${ke}
${Se}
${Te}
${ze}
${Ae}
`;var E=`
${X}
${Y}
`,He=`
${J}
${Q}
`;var lt=`
  uniform float uAge,uTier,uAspect,uSeed,uA,uB;
  ${g}
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
  ${A}
  ${E}
${he}
${ve}
${me}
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
`,st=`
  precision highp float;
  uniform float uA,uTier,uAge;
  uniform sampler2D uNoise;
  varying vec4 vSheet,vTurn,vKind;
  varying vec3 vSky;
${ge}
`;function Le(c){let e=new m,t=[],a=[];for(let o=0;o<=18;o++)t.push(o/18,-1,0,o/18,1,0),o<18&&a.push(2*o,2*o+1,2*o+2,2*o+2,2*o+1,2*o+3);e.setIndex(a),e.setAttribute("position",new v(t,3)),e.instanceCount=0;let s=new f({name:"ManaLaminae",uniforms:c,vertexShader:lt,fragmentShader:st,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:k});s.forceSinglePass=!0;let r=new p(e,s);return r.position.z=.008,r.frustumCulled=!1,r.renderOrder=-1,r.visible=!1,r}var Re=`  vec4 sprayRandom(float i){
    vec4 r=fract((i+uSeed*53.)*vec4(.1031,.13271,.11369,.1098));
    r+=dot(r,r.wzxy+15.24);
    return fract((r.yxxz+r.xzzw)*r.wzyx);
  }`,Ce=`  vec3 throughGill(float t,float b,vec4 rand,float lane){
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
  }`;var Fe=`  float ugTime(){return uAge*(uB==1.?1.13:uB==9.?.92:1.);}
  float ugHand(){return uSeed>.59||uB==7.?-1.:1.;}
  float ugPulse(float z){return exp2(-z*z);}
  float ugInlet(float b){return .49+.053*sin(17.*uSeed+2.3*b)+.055*b;}
  float ugPhase(float t,float b){
    float lag=(uB==11.?2.2:2.84)*b;
    return 2.11*(t-3.15)-lag+.22*sin(1.07*t+uSeed*6.4);
  }`,Be=`  // xy = expansion and discharge, z = integrated travel, w = incident water.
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
  }`,$e=`  float ugStream(float x,float t,float b){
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
  }`,Me=`  // Accumulate optical depth and local refraction before sampling the current.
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
  }`,Pe=`  vec3 ugChannel(vec3 col,vec2 p,float bank,float t,float full,float high){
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
  }`,De=`  vec3 gillScene(vec2 uv){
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
${Fe}
${Be}
${$e}
`,qe=`
${Me}
${Pe}
${De}
`;var Ie=`  float coalTime(){return uAge*(uB==1.?1.11:uB==4.?.933:1.);}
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
  }`,Ne=`  // x = ignition time relative to the front, y = start height,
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
  }`,Ge=`  vec3 cinder(float t,vec4 r,float i){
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
  }`,We=`  // Slow, broad rolls of gas at the top. Counter-rotating ridges in a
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
  }`,_e=`  vec3 brHearth(vec3 c,vec2 p,float t,float full,float high){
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
  }`,je=`  vec3 coalScene(vec2 uv){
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
  }`;var $=`
${Ie}
${Ne}
${Ge}
`,Ue=`
${ee}${We}
${_e}
${je}
`;var Ve=`
  ${Z}
  ${B}
  ${qe}
  ${$}
  ${Ue}
  ${E}
  ${He}
  ${A}
  ${Ee}
  vec3 renderScene(vec2 uv){
    if(uA==1.)return titheScene(uv);
    if(uA==9.)return samaraScene(uv);
    if(uA==6.)return gillScene(uv);
    return coalScene(uv);
  }
`,nt=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA;
  ${g}
  varying vec2 spot;
  varying vec3 radiance;
  ${B}
  ${$}
${Re}
${Ce}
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
`,ct=`
  precision highp float;
  varying vec2 spot;
  varying vec3 radiance;
  void main(){
    float f=dot(spot,spot);
    float core=exp2(-11.*f)+.24*exp2(-4.*f);
    gl_FragColor=vec4(radiance,core*(.78+.22*spot.y));
  }
`;function Oe(c){let e=new m;e.setAttribute("position",new v([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),e.setIndex([0,1,2,2,1,3]),e.instanceCount=0;let t=new f({name:"ManaSuspension",vertexShader:nt,fragmentShader:ct,uniforms:c,blending:S,depthWrite:!1,depthTest:!0,transparent:!0,toneMapped:!1}),a=new p(e,t);return a.position.z=.008,a.frustumCulled=!1,a.renderOrder=-1,a.visible=!1,a}var Ke=`  vec4 wgHash(float id){
    vec4 n=fract((id+uSeed*17.3)*vec4(.1071,.1173,.0927,.1389));
    n+=dot(n,n.wzyx+21.42);
    return fract((n.yxwy+n.xzzw)*n.zyxx);
  }`,Xe=`  void main(){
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
  }`,Ye=`  void main(){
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
  }`;var ft=`
  uniform float uAge,uTier,uSeed,uAspect,uB;
  ${g}
  varying vec4 vBlade;
  varying vec4 vLight;
  varying vec3 vAir;
  varying float vPassage;
  ${te}
${Ke}
${Xe}
`,pt=`
  precision highp float;
  uniform float uAge,uTier;
  uniform sampler2D uNoise;
  varying vec4 vBlade;
  varying vec4 vLight;
  varying vec3 vAir;
  varying float vPassage;
${Ye}
`;function Je(c){let e=new m,t=[],a=[];for(let o=0;o<=16;o++)t.push(o/16,-1,0,o/16,1,0),o<16&&a.push(2*o,2*o+1,2*o+2,2*o+2,2*o+1,2*o+3);e.setIndex(a),e.setAttribute("position",new v(t,3)),e.instanceCount=120;let s=new f({name:"ManaBoughs",uniforms:c,vertexShader:ft,fragmentShader:pt,transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:k});s.forceSinglePass=!0;let r=new p(e,s);return r.frustumCulled=!1,r.position.z=.008,r.renderOrder=-1,r.visible=!1,r}var Qe=`  vec4 sampleDrop(float id){
    vec4 r=fract((id+13.*uSeed)*vec4(.1031,.13787,.0998,.11369));
    r+=dot(r,r.ywxz+19.19);
    return fract((r.xxyz+r.yzzw)*r.zywx);
  }`,Ze=`  vec2 molten(float t,vec4 rnd,float high,float spare,float ember){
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
  }`,et=`  vec2 crumble(float phase,vec4 r,float side){
    float k=clamp(phase,0.,1.);
    float start=mix(.068+.238*r.x,.284+.139*r.x,side);
    float x=mix(start,.027+.044*r.y,smoothstep(.0,.39,k));
    x+=.017*sin(k*9.+r.z*5.)+.011*cos(k*18.+r.x*4.);
    float end=leafRoot(phase)+.041*(r.x-.42);
    x=mix(x,end,smoothstep(.875,1.,k));
    x=mix(x,1.-x,side);
    float y=mix(.922+.039*r.z-.032*r.x-.064*side,.109,k*(.29+.71*k));
    return vec2(x,y);
  }`;var ut=`
  uniform float uAge,uTier,uAspect,uSeed,uB,uA,uCut;
  ${g}
  varying vec2 vLocal;
  varying vec4 vMatter;
  varying float vHeat;
  ${ae}
  ${oe}
${Qe}
${Ze}
${et}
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
`,dt=`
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
`;function tt(c){let e=new m;e.setIndex([0,1,2,2,1,3]),e.setAttribute("position",new v([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),e.instanceCount=81;let t=new f({name:"ManaScatter",uniforms:c,vertexShader:ut,fragmentShader:dt,transparent:!0,blending:S,depthWrite:!1,depthTest:!0,toneMapped:!1}),a=new p(e,t);return a.frustumCulled=!1,a.position.z=.008,a.renderOrder=-1,a.visible=!1,a}var at=de+w.replace("renderScene(vUv)","throughSpark(vUv)"),ht={W:[1.14,.87,.39],U:[.21,.7,1.18],B:[.54,.21,.87],R:[1.3,.28,.063],G:[.13,.94,.46],C:[.65,.82,.96]},it=c=>C({...R,...L(c)}),vt=it("yugioh"),mt=it("riftbound"),ot=Math.tan(19*Math.PI/180),rt=class{constructor(e,t,a){n(this,"uniforms",ie());n(this,"scatter");n(this,"boughs");n(this,"flux");n(this,"laminae");n(this,"spray");n(this,"crown");n(this,"nativeDims");n(this,"dims");n(this,"root");n(this,"running",!1);n(this,"hasScatter",!1);n(this,"hasBoughs",!1);n(this,"hasFlux",!1);n(this,"specimen");n(this,"wood");this.dims=this.nativeDims=C({...R,...L(t==="relic"||t==="poly"||t==="triad"||t==="mono"?"mtg":t)});let s=["mono","mtg","triad"].includes(t)?at:w;this.root=le(e,this.uniforms,"PrismField/"+t,s),a&&(this.crown=a(this.uniforms),this.root.add(this.crown.mesh)),t==="mtg"&&(this.scatter=tt(this.uniforms),this.boughs=Je(this.uniforms),this.flux=new p(this.root.geometry,new f({name:"ManaFlow",uniforms:this.uniforms,vertexShader:T,fragmentShader:z+Ve+at,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})),this.flux.frustumCulled=!1,this.flux.renderOrder=-2,this.flux.visible=!1,this.spray=Oe(this.uniforms),this.laminae=Le(this.uniforms),this.root.add(this.scatter,this.boughs,this.flux,this.spray,this.laminae))}withLeafMap(e,t){return this.wood?.dispose(),this.wood=t,t?this.root.material.uniforms.uRootstock={value:t}:delete this.root.material.uniforms.uRootstock,this.specimen?.dispose(),this.specimen=e,this.root.material.uniforms.uLeafScan={value:e},this}variant(e,t){return new f({name:e,uniforms:this.uniforms,vertexShader:T,fragmentShader:z+t+w,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1})}setPrint(e,t=!1){this.dims=e.includes("[origin:rb]")?mt:e.includes("[origin:ygo]")?vt:this.nativeDims;let a=/\[spark:([WUBRGC]+)\] \[(?:mono|field|triad|forge):/.exec(e)?.[1],s=this.uniforms.uSpark.value.set(0,0,0);if(this.uniforms.uIgnition.value=a?1:0,a){for(let u of a){let H=ht[u];s.x+=H[0],s.y+=H[1],s.z+=H[2]}s.multiplyScalar(1/Math.max(s.x,s.y,s.z))}this.uniforms.uPrevious.value=t?1:0,this.uniforms.uHabit.value=Number(/\[growth:([1-3])\] \[mono:4,/.exec(e)?.[1]??0);let r=G(e)??W(e);if(r){this.uniforms.uSeed.value=r.seed/8388593;return}let o=/\[arrival:[0-5],(\d+)\]$/.exec(e);if(o){this.uniforms.uSeed.value=Number(o[1])/8388593;return}let h=/\[mono:([0-4]),(\d+),(\d+),(\d+)\]$/.exec(e),x=_.exec(e)??V.exec(e)??U.exec(e)??j.exec(e);if(x){let u=this.uniforms;u.uA.value=Number(x[1]),u.uB.value=Number(x[2]),u.uCut.value=e.includes("[extract] [poly:")?1:0,u.uSeed.value=Number(x[3])/8388593;return}if(h){let u=this.uniforms;u.uA.value=Number(h[1]),u.uB.value=Number(h[2]),u.uCut.value=Number(h[3]),u.uSeed.value=Number(h[4])/8388593;return}let d=/\[field:[012],(\d+),(-?\d+),(\d+)\]$/.exec(e),b=this.uniforms;this.hasScatter=!!this.scatter&&/\[field:0,(2|8),/.test(d?.[0]??""),this.hasBoughs=!!this.boughs&&d?.[0].startsWith("[field:0,3,")===!0,this.hasFlux=!!this.flux&&/\[field:0,(1|6|7|9),/.test(d?.[0]??""),b.uCut.value=Number(/\[temper:(\d)\] \[field:/.exec(e)?.[1]??0),b.uA.value=Number(d?.[1]??0),b.uB.value=Number(d?.[2]??0),b.uSeed.value=Number(d?.[3]??0)/997}trigger(e){if(this.running=e>1,this.root.visible=!1,this.crown){let{mesh:t,limits:a}=this.crown,s=this.uniforms;t.visible=this.running&&(s.uB.value===1||s.uHabit.value===2),t.geometry.instanceCount=t.visible?a[e]:0}if(this.scatter){let t=this.uniforms.uA.value;this.scatter.visible=this.running&&!this.uniforms.uPrevious.value&&this.hasScatter,this.scatter.geometry.instanceCount=t===2?[0,0,10,33,81][e]:[0,0,5,15,38][e]}if(this.boughs&&(this.boughs.visible=this.running&&!this.uniforms.uPrevious.value&&this.hasBoughs,this.boughs.geometry.instanceCount=[0,0,12,48,120][e]),this.flux&&this.spray&&this.laminae){let t=this.uniforms.uA.value,a=this.running&&!this.uniforms.uPrevious.value&&this.hasFlux;this.root.material.visible=!a,this.flux.visible=a,this.spray.visible=a&&(t===6||t===7),this.laminae.visible=a&&(t===1||t===9),this.laminae.geometry.instanceCount=(t===1?[0,0,5,17,39]:[0,0,3,15,33])[e],this.spray.geometry.instanceCount=(t===6?[0,0,26,68,156]:[0,0,11,35,78])[e]}this.uniforms.uTier.value=e,this.uniforms.uReveal.value=0,this.uniforms.uAge.value=0}update(e){if(!this.running)return;if(e.level===2&&e.age>=2.3){this.clear();return}let t=this.uniforms;t.uReveal.value=e.age;let a=e.level===2?.22:e.level===3?.38:.46;t.uAge.value=t.uIgnition.value?Math.max(0,e.age-a)*(e.level===2?1.16:1):e.age,t.uAspect.value=e.visHalfW/e.visHalfH;let r=.5/(Math.max(1,e.visHalfH/ot-.85)*ot),o=r/t.uAspect.value,h=Math.min(.46,o*.47*this.dims.width),x=Math.min(.355,r*.47*this.dims.height),d=.5+.17*r;t.uCard.value.set(.5-h,d-x,.5+h,d+x),this.root.visible=!0}clear(){this.running=!1,this.root.visible=!1,this.crown&&(this.crown.mesh.visible=!1,this.crown.mesh.geometry.instanceCount=0),this.scatter&&(this.scatter.visible=!1),this.boughs&&(this.boughs.visible=!1),this.root.material.visible=!0,this.flux&&(this.flux.visible=!1),this.spray&&(this.spray.visible=!1),this.laminae&&(this.laminae.visible=!1)}dispose(){this.clear(),this.uniforms.uNoise.value.dispose(),this.wood?.dispose(),this.specimen?.dispose(),this.crown?.mesh.geometry.dispose(),this.crown?.mesh.material.dispose(),this.scatter?.geometry.dispose(),this.scatter?.material.dispose(),this.boughs?.geometry.dispose(),this.boughs?.material.dispose(),this.flux?.material.dispose(),this.spray?.geometry.dispose(),this.spray?.material.dispose(),this.laminae?.geometry.dispose(),this.laminae?.material.dispose(),this.root.geometry.dispose(),this.root.material.dispose()}};export{rt as a};
